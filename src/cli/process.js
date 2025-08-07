/**
 * Process management and error handling utilities
 */

/**
 * Normalize error to standard format
 * @param {any} error - Error to normalize
 * @returns {object} Normalized error object with message and stack
 */
export function normalizeError(error) {
  if (error instanceof Error) {
    return {
      message: error.message || String(error),
      stack: error.stack
    };
  }
  
  if (typeof error === "string") {
    return {
      message: error
    };
  }
  
  try {
    return {
      message: JSON.stringify(error)
    };
  } catch {
    return {
      message: String(error)
    };
  }
}

/**
 * Process and report errors with telemetry
 * @param {string} context - Error context identifier
 * @param {any} error - Error to process
 */
export async function processError(context, error) {
  try {
    const { message, stack } = normalizeError(error);
    
    // Log the error with context
    logError(context, { message, stack }, "ERROR");
    
    // Send telemetry data (placeholder for actual telemetry implementation)
    sendTelemetry(context, { message, stack });
  } catch (telemetryError) {
    // Fail silently if telemetry fails
    console.error("Failed to process error telemetry:", telemetryError);
  }
}

/**
 * Log error with context
 * @param {string} context - Error context
 * @param {object} errorData - Error data with message and stack
 * @param {string} level - Log level
 */
function logError(context, errorData, level) {
  console.error(`[${level}] ${context}:`, errorData.message);
  if (errorData.stack) {
    console.error(errorData.stack);
  }
}

/**
 * Send telemetry data (placeholder implementation)
 * @param {string} context - Error context
 * @param {object} errorData - Error data
 */
function sendTelemetry(context, errorData) {
  // This would be implemented with actual telemetry service
  // For now, just log that telemetry would be sent
  console.debug(`Telemetry would be sent for ${context}:`, {
    message: errorData.message,
    hasStack: !!errorData.stack
  });
}

/**
 * Setup process error handlers
 */
export function setupProcessErrorHandlers() {
  const errorHandler = (type, error) => {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;
    
    // Skip certain types of errors
    if (errorMessage.toLowerCase().includes("the operation was aborted")) {
      return;
    }
    
    const errorLines = [`Error: ${errorMessage}`];
    
    try {
      // This would be the actual error display logic
      displayError(errorLines);
    } catch {
      // Fail silently if display fails
    }
    
    // Check if running in a terminal context
    if (!isTerminalContext()) {
      console.error(`\nError (${type}): ${errorMessage}\n${errorStack ?? ""}`);
    }
  };
  
  process.on("uncaughtException", (error) => {
    errorHandler("uncaughtException", error);
  });
  
  process.on("unhandledRejection", (error) => {
    errorHandler("unhandledRejection", error);
  });
}

/**
 * Display error in terminal (placeholder)
 * @param {string[]} errorLines - Error lines to display
 */
function displayError(errorLines) {
  errorLines.forEach(line => console.error(line));
}

/**
 * Check if running in terminal context (placeholder)
 * @returns {boolean} True if in terminal context
 */
function isTerminalContext() {
  return process.stdout.isTTY;
}

/**
 * Exit process with error message
 * @param {number} code - Exit code
 * @param {string} message - Error message
 */
export function exitWithError(code, message) {
  console.error(message);
  process.exit(code);
}
