/**
 * Diagnostic Logger Module
 * Creates a logger with configurable log levels based on diagnostic logging standards
 */
var DiagnosticLogger = (function(exports) {
  "use strict";
  
  // Set up ES module exports
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.createLogLevelDiagLogger = undefined;
  
  // Import diagnostic log level constants
  var diagLogLevels = kme();
  
  /**
   * Creates a diagnostic logger with level-based filtering
   * @param {number} logLevel - The minimum log level to output (from DiagLogLevel enum)
   * @param {object} loggerInstance - The logger instance with logging methods
   * @returns {object} Logger object with level-filtered methods
   */
  function createLogLevelDiagLogger(logLevel, loggerInstance) {
    // Ensure log level is within valid bounds
    if (logLevel < diagLogLevels.DiagLogLevel.NONE) {
      logLevel = diagLogLevels.DiagLogLevel.NONE;
    } else if (logLevel > diagLogLevels.DiagLogLevel.ALL) {
      logLevel = diagLogLevels.DiagLogLevel.ALL;
    }
    
    // Default to empty object if no logger instance provided
    loggerInstance = loggerInstance || {};
    
    /**
     * Creates a bound logging function if the log level is appropriate
     * @param {string} methodName - Name of the logging method (error, warn, info, etc.)
     * @param {number} requiredLevel - Minimum level required for this log method
     * @returns {function} Either the bound logging function or a no-op function
     */
    function createLogMethod(methodName, requiredLevel) {
      let logMethod = loggerInstance[methodName];
      
      // Only return actual logging function if:
      // 1. The method exists and is a function
      // 2. Current log level meets or exceeds the required level
      if (typeof logMethod === "function" && logLevel >= requiredLevel) {
        return logMethod.bind(loggerInstance);
      }
      
      // Return no-op function for disabled log levels
      return function() {
        // Do nothing - log level not met
      };
    }
    
    // Return logger object with all standard logging methods
    return {
      error: createLogMethod("error", diagLogLevels.DiagLogLevel.ERROR),
      warn: createLogMethod("warn", diagLogLevels.DiagLogLevel.WARN),
      info: createLogMethod("info", diagLogLevels.DiagLogLevel.INFO),
      debug: createLogMethod("debug", diagLogLevels.DiagLogLevel.DEBUG),
      verbose: createLogMethod("verbose", diagLogLevels.DiagLogLevel.VERBOSE)
    };
  }
  
  // Export the main function
  exports.createLogLevelDiagLogger = createLogLevelDiagLogger;
  
  return exports;
});
