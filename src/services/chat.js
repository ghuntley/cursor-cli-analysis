/**
 * Chat and Interaction Service
 * Manages chat sessions, conversation state, and user interactions
 */

import { randomUUID } from "crypto";
import { join } from "path";

/**
 * Chat configuration
 */
const CHAT_CONFIG = {
  defaultMode: "foreground",
  defaultOutputFormat: "stream-json",
  mcpToolTimeout: 4000,
  exitOnCtrlC: false,
  patchConsole: false
};

/**
 * Conversation state structure
 */
class ConversationStateStructure {
  constructor() {
    this.turns = [];
    this.todos = [];
    this.metadata = new Map();
  }

  addTurn(turnId) {
    this.turns.push(turnId);
  }

  addTodo(todoId) {
    this.todos.push(todoId);
  }

  getTurns() {
    return [...this.turns];
  }

  getTodos() {
    return [...this.todos];
  }

  clear() {
    this.turns = [];
    this.todos = [];
    this.metadata.clear();
  }
}

/**
 * Chat message types
 */
class UserMessage {
  constructor(content, timestamp = new Date()) {
    this.content = content;
    this.timestamp = timestamp;
    this.type = "user";
  }
}

class AssistantMessage {
  constructor(content, timestamp = new Date()) {
    this.content = content;
    this.timestamp = timestamp;
    this.type = "assistant";
    this.steps = [];
  }

  addStep(step) {
    this.steps.push(step);
  }
}

class ConversationTurn {
  constructor(userMessage, assistantSteps = []) {
    this.userMessage = userMessage;
    this.steps = assistantSteps;
    this.id = randomUUID();
  }
}

/**
 * Agent store for managing conversation state and persistence
 */
class AgentStore {
  constructor(blobStore, metadataStore) {
    this.blobStore = blobStore;
    this.metadataStore = metadataStore;
    this.conversationStateStructure = new ConversationStateStructure();
    this.subscriptions = new Map();
  }

  /**
   * Subscribe to metadata changes
   */
  subscribeToMetadata(key, callback) {
    if (!this.subscriptions.has(key)) {
      this.subscriptions.set(key, new Set());
    }
    this.subscriptions.get(key).add(callback);

    // Return unsubscribe function
    return () => {
      const callbacks = this.subscriptions.get(key);
      if (callbacks) {
        callbacks.delete(callback);
        if (callbacks.size === 0) {
          this.subscriptions.delete(key);
        }
      }
    };
  }

  /**
   * Set metadata value
   */
  setMetadata(key, value) {
    this.metadataStore.set(key, value);
    
    // Notify subscribers
    const callbacks = this.subscriptions.get(key);
    if (callbacks) {
      callbacks.forEach(callback => callback(value));
    }
  }

  /**
   * Get metadata value
   */
  getMetadata(key) {
    return this.metadataStore.get(key);
  }

  /**
   * Get conversation ID
   */
  getId() {
    return this.getMetadata("agentId");
  }

  /**
   * Get blob store instance
   */
  getBlobStore() {
    return this.blobStore;
  }

  /**
   * Get conversation state structure
   */
  getConversationStateStructure() {
    return this.conversationStateStructure;
  }

  /**
   * Get full conversation with all turns and messages
   */
  async getFullConversation() {
    const conversation = {
      turns: [],
      todos: []
    };

    // Load all turns
    for (const turnId of this.conversationStateStructure.turns) {
      try {
        const turnData = await this.blobStore.getBlob(turnId);
        if (turnData) {
          // Deserialize turn data and add to conversation
          const turn = this.deserializeTurn(turnData);
          conversation.turns.push(turn);
        }
      } catch (error) {
        console.warn(`Failed to load turn ${turnId}:`, error);
      }
    }

    // Load all todos
    for (const todoId of this.conversationStateStructure.todos) {
      try {
        const todoData = await this.blobStore.getBlob(todoId);
        if (todoData) {
          const todo = this.deserializeTodo(todoData);
          conversation.todos.push(todo);
        }
      } catch (error) {
        console.warn(`Failed to load todo ${todoId}:`, error);
      }
    }

    return conversation;
  }

  /**
   * Handle conversation checkpoint
   */
  async handleCheckpoint(stateStructure) {
    this.conversationStateStructure = stateStructure;
    
    // Serialize and store the state
    const serializedState = this.serializeState(stateStructure);
    const stateId = await this.generateStateId(serializedState);
    
    await this.blobStore.setBlob(stateId, serializedState);
    this.setMetadata("latestRootBlobId", stateId);
  }

  /**
   * Reset conversation state from stored data
   */
  async resetFromDb() {
    const rootBlobId = this.getMetadata("latestRootBlobId");
    
    if (!rootBlobId) {
      this.conversationStateStructure = new ConversationStateStructure();
      return;
    }

    try {
      const stateData = await this.blobStore.getBlob(rootBlobId);
      if (stateData) {
        this.conversationStateStructure = this.deserializeState(stateData);
      } else {
        this.conversationStateStructure = new ConversationStateStructure();
      }
    } catch (error) {
      console.warn("Failed to restore conversation state:", error);
      this.conversationStateStructure = new ConversationStateStructure();
    }
  }

  /**
   * Dispose of resources
   */
  async dispose() {
    this.subscriptions.clear();
    if (this.blobStore && typeof this.blobStore.dispose === "function") {
      await this.blobStore.dispose();
    }
  }

  // Serialization helpers
  serializeState(state) {
    return JSON.stringify({
      turns: state.turns,
      todos: state.todos,
      metadata: Object.fromEntries(state.metadata)
    });
  }

  deserializeState(data) {
    const parsed = JSON.parse(data);
    const state = new ConversationStateStructure();
    state.turns = parsed.turns || [];
    state.todos = parsed.todos || [];
    state.metadata = new Map(Object.entries(parsed.metadata || {}));
    return state;
  }

  deserializeTurn(data) {
    return JSON.parse(data);
  }

  deserializeTodo(data) {
    return JSON.parse(data);
  }

  async generateStateId(data) {
    // Simple hash-based ID generation
    const encoder = new TextEncoder();
    const dataBuffer = encoder.encode(data);
    const hashBuffer = await crypto.subtle.digest('SHA-256', dataBuffer);
    return new Uint8Array(hashBuffer);
  }
}

/**
 * Chat session manager
 */
class ChatSessionManager {
  constructor() {
    this.activeSessions = new Map();
  }

  /**
   * Create a new chat session
   */
  async createSession(sessionId, blobStore, metadataStore) {
    const agentStore = new AgentStore(blobStore, metadataStore);
    
    if (sessionId) {
      // Resume existing session
      await agentStore.resetFromDb();
    } else {
      // Create new session
      sessionId = randomUUID();
    }

    agentStore.setMetadata("agentId", sessionId);
    this.activeSessions.set(sessionId, agentStore);
    
    return {
      sessionId,
      agentStore
    };
  }

  /**
   * Get active session
   */
  getSession(sessionId) {
    return this.activeSessions.get(sessionId);
  }

  /**
   * Close and cleanup session
   */
  async closeSession(sessionId) {
    const session = this.activeSessions.get(sessionId);
    if (session) {
      await session.dispose();
      this.activeSessions.delete(sessionId);
    }
  }

  /**
   * List active sessions
   */
  getActiveSessions() {
    return Array.from(this.activeSessions.keys());
  }
}

/**
 * Chat service for managing interactions
 */
class ChatService {
  constructor(options = {}) {
    this.sessionManager = new ChatSessionManager();
    this.config = { ...CHAT_CONFIG, ...options };
  }

  /**
   * Start a new chat session
   */
  async startChat(prompt, options = {}) {
    const {
      sessionId,
      mode = this.config.defaultMode,
      fullscreen = false,
      debug = false,
      print = false,
      outputFormat = this.config.defaultOutputFormat,
      credentialManager,
      configProvider,
      backendUrl,
      model
    } = options;

    // Create or resume session
    const session = await this.sessionManager.createSession(
      sessionId,
      options.blobStore,
      options.metadataStore
    );

    const chatContext = {
      sessionId: session.sessionId,
      agentStore: session.agentStore,
      prompt,
      mode,
      fullscreen,
      debug,
      print,
      outputFormat,
      credentialManager,
      configProvider,
      backendUrl,
      model
    };

    if (print) {
      return await this.runPrintMode(chatContext);
    } else {
      return await this.runInteractiveMode(chatContext);
    }
  }

  /**
   * Run chat in print mode (non-interactive)
   */
  async runPrintMode(context) {
    const { sessionId, prompt, outputFormat, agentStore } = context;
    
    // Process the prompt and return formatted response
    console.log(`Processing: ${prompt}`);
    
    // This would integrate with the actual agent processing
    const response = {
      sessionId,
      output: `Processed: ${prompt}`,
      format: outputFormat
    };

    return response;
  }

  /**
   * Run chat in interactive mode
   */
  async runInteractiveMode(context) {
    const { sessionId, fullscreen, debug } = context;
    
    // Setup interactive terminal interface
    if (process.stdin.isTTY) {
      try {
        process.stdin.resume();
      } catch (error) {
        console.warn("Failed to resume stdin:", error);
      }
    }

    // Setup debug mode if enabled
    if (debug) {
      console.log("Debug mode enabled");
    }

    // Create the interactive chat interface
    const chatInterface = {
      sessionId,
      waitUntilExit: async () => {
        // Main interactive loop would go here
        console.log("Interactive chat started. Type 'exit' to quit.");
        
        // This would be replaced with actual terminal interface
        return new Promise((resolve) => {
          process.stdin.on('data', (data) => {
            const input = data.toString().trim();
            if (input === 'exit') {
              resolve();
            } else {
              console.log(`You said: ${input}`);
            }
          });
        });
      }
    };

    await chatInterface.waitUntilExit();
    return sessionId;
  }

  /**
   * Resume an existing chat session
   */
  async resumeChat(sessionId, options = {}) {
    return await this.startChat("", { ...options, sessionId });
  }

  /**
   * Get chat history for a session
   */
  async getChatHistory(sessionId) {
    const session = this.sessionManager.getSession(sessionId);
    if (!session) {
      throw new Error(`Session ${sessionId} not found`);
    }

    return await session.getFullConversation();
  }

  /**
   * Close a chat session
   */
  async closeChat(sessionId) {
    await this.sessionManager.closeSession(sessionId);
  }

  /**
   * List all active chat sessions
   */
  getActiveSessions() {
    return this.sessionManager.getActiveSessions();
  }
}

/**
 * Creates a chat service instance
 */
export function createChatService(options = {}) {
  return new ChatService(options);
}

/**
 * Creates an agent store instance
 */
export function createAgentStore(blobStore, metadataStore) {
  return new AgentStore(blobStore, metadataStore);
}

/**
 * Creates a conversation state structure
 */
export function createConversationState() {
  return new ConversationStateStructure();
}

/**
 * Message factory functions
 */
export function createUserMessage(content) {
  return new UserMessage(content);
}

export function createAssistantMessage(content) {
  return new AssistantMessage(content);
}

export function createConversationTurn(userMessage, assistantSteps = []) {
  return new ConversationTurn(userMessage, assistantSteps);
}

// Export main classes
export {
  ChatService,
  AgentStore,
  ConversationStateStructure,
  ChatSessionManager,
  UserMessage,
  AssistantMessage,
  ConversationTurn
};
