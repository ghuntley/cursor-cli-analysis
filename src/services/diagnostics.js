/**
 * Diagnostics Provider Service
 * Manages diagnostic providers and HTTP communication for diagnostic reports
 */

import { spawn } from "child_process";
import { createHash } from "crypto";
import { existsSync } from "fs";
import { mkdir } from "fs/promises";
import { join } from "path";

/**
 * HTTP client for diagnostic communication
 */
class DiagnosticHttpClient {
  constructor(socketPath) {
    this.socketPath = socketPath;
  }

  async post(endpoint, data) {
    // Implementation for HTTP POST to diagnostic endpoint
    // This would normally communicate with a worker server
    throw new Error("Not implemented - requires worker server setup");
  }
}

/**
 * Diagnostic provider that handles communication with worker servers
 */
class DiagnosticProvider {
  constructor(config) {
    this.config = config;
    this.isActive = false;
    this.client = null;
  }

  async initialize() {
    const client = new DiagnosticHttpClient(this.config.socketPath);
    
    // Retry logic for connecting to diagnostic server
    const connectWithRetry = async (method, endpoint, data) => {
      let lastError;
      
      for (let attempt = 0; attempt <= 10; attempt++) {
        try {
          return await client.post(endpoint, data);
        } catch (error) {
          lastError = error;
          
          if (attempt < 10) {
            if (!this.isActive) {
              this.config.startWorkerServer();
              this.isActive = true;
            }
            
            // Exponential backoff with max delay of 512ms
            const delay = Math.min(Math.pow(2, attempt) * 32, 512);
            await new Promise(resolve => setTimeout(resolve, delay));
          }
        }
      }
      
      throw lastError;
    };

    this.client = {
      post: (endpoint, data) => connectWithRetry("POST", endpoint, data)
    };
  }

  async getDiagnostics(filePath, signal) {
    if (!this.client) {
      await this.initialize();
    }
    
    try {
      const response = await this.client.post("/diagnostics", {
        filePath,
        signal: signal?.aborted
      });
      
      return response.diagnostics || [];
    } catch (error) {
      console.warn("Failed to get diagnostics:", error.message);
      return [];
    }
  }

  async open(filePath, signal) {
    // Open file for diagnostic analysis
    if (signal?.aborted) {
      throw new Error("Operation aborted");
    }
    
    // Implementation would prepare file for analysis
    return true;
  }

  convertDiagnostic(diagnostic) {
    // Convert internal diagnostic format to standard format
    return {
      range: diagnostic.range,
      severity: diagnostic.severity,
      message: diagnostic.message,
      source: diagnostic.source || "cursor-agent",
      code: diagnostic.code
    };
  }
}

/**
 * Creates workspace-specific socket path for diagnostic communication
 */
function createWorkspaceSocketPath(workspacePath) {
  const hash = createHash("sha256")
    .update(workspacePath)
    .digest("hex")
    .slice(0, 16);
  
  return join(getWorkersDir(), `workspace-${hash}.sock`);
}

/**
 * Gets the workers directory for socket files
 */
function getWorkersDir() {
  // This would normally use a proper cache directory
  // For now, using a simple path
  return join(process.cwd(), ".cursor", "workers");
}

/**
 * Ensures workers directory exists
 */
async function ensureWorkersDir() {
  const workersDir = getWorkersDir();
  if (!existsSync(workersDir)) {
    await mkdir(workersDir, { recursive: true });
  }
}

/**
 * Creates a worker server launcher function
 */
function createWorkerLauncher(workspacePath) {
  return () => {
    const execPath = process.argv[1];
    const socketPath = createWorkspaceSocketPath(workspacePath);
    
    // Determine if we're running a transpiled file or source
    const args = execPath.endsWith(".tsx") || execPath.endsWith(".js") 
      ? [execPath, "worker-server", socketPath]
      : ["worker-server", socketPath];
    
    spawn(process.execPath, args, {
      stdio: undefined,
      detached: false
    });
  };
}

/**
 * Creates a diagnostic provider for the given workspace
 */
export function createDiagnosticProvider(workspacePath) {
  const socketPath = createWorkspaceSocketPath(workspacePath);
  const startWorkerServer = createWorkerLauncher(workspacePath);
  
  return new DiagnosticProvider({
    socketPath,
    startWorkerServer
  });
}

/**
 * Initializes diagnostic provider setup
 */
export async function initializeDiagnostics(workspacePath) {
  await ensureWorkersDir();
  return createDiagnosticProvider(workspacePath);
}

/**
 * Error handling for diagnostic operations
 */
export function handleDiagnosticError(context, error) {
  const errorInfo = error instanceof Error 
    ? { message: error.message, stack: error.stack }
    : { message: String(error) };
  
  // Log error to diagnostic system
  console.error(`Diagnostic error (${context}):`, errorInfo.message);
  
  if (errorInfo.stack) {
    console.error(errorInfo.stack);
  }
  
  return errorInfo;
}
