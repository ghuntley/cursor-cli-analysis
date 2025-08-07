/**
 * Application Services Index
 * Exports all application services and provides integration helpers
 */

// Export individual services
export * from './auth.js';
export * from './chat.js';
export * from './diagnostics.js';
export * from './workspace.js';

// Re-export main service creators for convenience
export {
  createAuthService,
  createCredentialManager,
  authenticateWithApiKey,
  isAuthenticated as isUserAuthenticated,
  logout as logoutUser
} from './auth.js';

export {
  createChatService,
  createAgentStore,
  createConversationState,
  createUserMessage,
  createAssistantMessage
} from './chat.js';

export {
  createDiagnosticProvider,
  initializeDiagnostics,
  handleDiagnosticError
} from './diagnostics.js';

export {
  createWorkspaceManager,
  isRepository,
  findRepositoryRoot,
  detectProjectRoot,
  getWorkspaceInfo,
  workspace
} from './workspace.js';

/**
 * Application service container for managing all services
 */
class ApplicationServices {
  constructor() {
    this.services = {
      auth: null,
      chat: null,
      diagnostics: null,
      workspace: null
    };
    this.initialized = false;
  }

  /**
   * Initialize all services
   */
  async initialize(config = {}) {
    const {
      workspacePath = process.cwd(),
      credentialManager,
      blobStore,
      metadataStore
    } = config;

    // Initialize workspace service
    const { createWorkspaceManager } = await import('./workspace.js');
    this.services.workspace = createWorkspaceManager(workspacePath);

    // Initialize authentication service
    const { createAuthService, createCredentialManager } = await import('./auth.js');
    const creds = credentialManager || createCredentialManager();
    this.services.auth = createAuthService(creds);

    // Initialize chat service
    const { createChatService } = await import('./chat.js');
    this.services.chat = createChatService({
      blobStore,
      metadataStore
    });

    // Initialize diagnostics service
    const { initializeDiagnostics } = await import('./diagnostics.js');
    this.services.diagnostics = await initializeDiagnostics(workspacePath);

    this.initialized = true;
    return this;
  }

  /**
   * Get authentication service
   */
  getAuthService() {
    this.checkInitialized();
    return this.services.auth;
  }

  /**
   * Get chat service
   */
  getChatService() {
    this.checkInitialized();
    return this.services.chat;
  }

  /**
   * Get diagnostics service
   */
  getDiagnosticsService() {
    this.checkInitialized();
    return this.services.diagnostics;
  }

  /**
   * Get workspace service
   */
  getWorkspaceService() {
    this.checkInitialized();
    return this.services.workspace;
  }

  /**
   * Check if user is authenticated
   */
  async isAuthenticated() {
    return await this.services.auth.isAuthenticated();
  }

  /**
   * Get workspace information
   */
  async getWorkspaceInfo() {
    return await this.services.workspace.getWorkspaceInfo();
  }

  /**
   * Start a chat session
   */
  async startChat(prompt, options = {}) {
    return await this.services.chat.startChat(prompt, options);
  }

  /**
   * Get diagnostics for a file
   */
  async getDiagnostics(filePath, signal) {
    return await this.services.diagnostics.getDiagnostics(filePath, signal);
  }

  /**
   * Dispose of all services
   */
  async dispose() {
    for (const service of Object.values(this.services)) {
      if (service && typeof service.dispose === 'function') {
        await service.dispose();
      }
    }
    this.services = {};
    this.initialized = false;
  }

  /**
   * Check if services are initialized
   */
  checkInitialized() {
    if (!this.initialized) {
      throw new Error('Application services not initialized. Call initialize() first.');
    }
  }
}

/**
 * Create and initialize application services
 */
export async function createApplicationServices(config = {}) {
  const services = new ApplicationServices();
  await services.initialize(config);
  return services;
}

/**
 * Default application services instance
 */
export const applicationServices = new ApplicationServices();

/**
 * Initialize default services with workspace detection
 */
export async function initializeDefaultServices() {
  const workspacePath = process.cwd();
  return await applicationServices.initialize({ workspacePath });
}

// Export the main application services class
export { ApplicationServices };
