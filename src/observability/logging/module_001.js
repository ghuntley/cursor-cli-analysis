var _6e = he(exports => {
  // Set up ES module exports
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Export the logger key and create function
  exports.loggerKey = undefined;
  exports.createLogger = createLoggerInstance;
  
  // Import the dependency injection container
  var dependencyContainer = Lw();
  
  // Default console logger backend implementation
  var defaultLoggerBackend = {
    log: (context, logEntry) => {
      console.log(logEntry);
    }
  };
  
  // Create a dependency injection key for the logger backend
  exports.loggerKey = dependencyContainer.createKey(Symbol("loggerBackend"), defaultLoggerBackend);
  
  /**
   * Gets the logger backend from the dependency injection context
   * @param {Object} context - The dependency injection context
   * @returns {Object} The logger backend instance
   */
  function getLoggerBackend(context) {
    return context.get(exports.loggerKey);
  }
  
  /**
   * Creates a new logger instance
   * @param {Object} options - Logger configuration options
   * @returns {Object} Logger instance with debug, info, warn, and error methods
   */
  function createLoggerInstance(options) {
    /**
     * Internal log function that adds timestamp and forwards to backend
     * @param {Object} context - The logging context
     * @param {Object} logData - The log entry data
     */
    function logWithTimestamp(context, logData) {
      let timestamp = new Date();
      getLoggerBackend(context).log(context, {
        ...logData,
        timestamp: timestamp
      });
    }
    
    return {
      /**
       * Log a debug message
       * @param {Object} context - The logging context
       * @param {string} message - The debug message
       * @param {Object} metadata - Additional metadata
       */
      debug: (context, message, metadata) => {
        logWithTimestamp(context, {
          level: "debug",
          message: message,
          context: context,
          metadata: metadata
        });
      },
      
      /**
       * Log an info message
       * @param {Object} context - The logging context
       * @param {string} message - The info message
       * @param {Object} metadata - Additional metadata
       */
      info: (context, message, metadata) => {
        logWithTimestamp(context, {
          level: "info",
          message: message,
          context: context,
          metadata: metadata
        });
      },
      
      /**
       * Log a warning message
       * @param {Object} context - The logging context
       * @param {string} message - The warning message
       * @param {Object} metadata - Additional metadata
       */
      warn: (context, message, metadata) => {
        logWithTimestamp(context, {
          level: "warn",
          message: message,
          context: context,
          metadata: metadata
        });
      },
      
      /**
       * Log an error message
       * @param {Object} context - The logging context
       * @param {string} message - The error message
       * @param {Error} error - The error object
       * @param {Object} metadata - Additional metadata
       */
      error: (context, message, error, metadata) => {
        logWithTimestamp(context, {
          level: "error",
          message: message,
          context: context,
          error: error,
          metadata: metadata
        });
      }
    };
  }
});
