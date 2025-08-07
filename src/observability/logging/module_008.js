var S6e = he(j6e => {
  Object.defineProperty(j6e, "__esModule", {
    value: true
  });
  j6e.DiagComponentLogger = undefined;
  
  // Import global utilities
  var globalUtils = Rk();
  
  /**
   * Diagnostic Component Logger class
   * Provides logging functionality with namespace support for diagnostic purposes
   */
  class DiagComponentLogger {
    constructor(options) {
      // Set namespace for this logger instance, default to "DiagComponentLogger"
      this._namespace = options.namespace || "DiagComponentLogger";
    }
    
    /**
     * Log debug message
     * @param {...any} args - Arguments to log
     */
    debug(...args) {
      return logWithLevel("debug", this._namespace, args);
    }
    
    /**
     * Log error message
     * @param {...any} args - Arguments to log
     */
    error(...args) {
      return logWithLevel("error", this._namespace, args);
    }
    
    /**
     * Log info message
     * @param {...any} args - Arguments to log
     */
    info(...args) {
      return logWithLevel("info", this._namespace, args);
    }
    
    /**
     * Log warning message
     * @param {...any} args - Arguments to log
     */
    warn(...args) {
      return logWithLevel("warn", this._namespace, args);
    }
    
    /**
     * Log verbose message
     * @param {...any} args - Arguments to log
     */
    verbose(...args) {
      return logWithLevel("verbose", this._namespace, args);
    }
  }
  
  // Export the DiagComponentLogger class
  j6e.DiagComponentLogger = DiagComponentLogger;
  
  /**
   * Internal function to log messages with a specific level
   * @param {string} logLevel - The logging level (debug, error, info, warn, verbose)
   * @param {string} namespace - The namespace for the log message
   * @param {any[]} arguments - Array of arguments to log
   */
  function logWithLevel(logLevel, namespace, arguments) {
    // Get the global diagnostic logger
    let globalDiagLogger = globalUtils.getGlobal("diag");
    
    // If no global logger is available, exit early
    if (!globalDiagLogger) {
      return;
    }
    
    // Prepend namespace to the arguments
    arguments.unshift(namespace);
    
    // Call the appropriate logging method on the global logger
    return globalDiagLogger[logLevel](...arguments);
  }
});
