/**
 * DiagConsoleLogger Module - Diagnostic Console Logger Implementation
 * 
 * This module provides a console-based logger that maps various logging levels
 * to their corresponding console methods with fallback handling.
 */
var cGe = he(moduleExports => {
  // Define module as ES module
  Object.defineProperty(moduleExports, "__esModule", {
    value: true
  });
  
  // Initialize the main export
  moduleExports.DiagConsoleLogger = undefined;
  
  /**
   * Log level configuration mapping
   * Maps internal log level names to their corresponding console method names
   */
  var logLevelMappings = [
    {
      n: "error",    // Internal method name
      c: "error"     // Console method name
    }, 
    {
      n: "warn",
      c: "warn"
    }, 
    {
      n: "info",
      c: "info"
    }, 
    {
      n: "debug",
      c: "debug"
    }, 
    {
      n: "verbose",
      c: "trace"     // Verbose maps to console.trace
    }
  ];
  
  /**
   * DiagConsoleLogger Class
   * 
   * A diagnostic logger that provides multiple logging levels with automatic
   * fallback to console.log when specific console methods are unavailable.
   */
  class DiagConsoleLogger {
    constructor() {
      /**
       * Creates a logging function for a specific console method
       * @param {string} consoleMethodName - The name of the console method to use
       * @returns {Function} A logging function that forwards to the console
       */
      function createLogMethod(consoleMethodName) {
        return function (...logArguments) {
          // Check if console is available
          if (console) {
            // Get the specific console method
            let consoleMethod = console[consoleMethodName];
            
            // Fallback to console.log if method doesn't exist
            if (typeof consoleMethod !== "function") {
              consoleMethod = console.log;
            }
            
            // Execute the console method if it's a function
            if (typeof consoleMethod === "function") {
              return consoleMethod.apply(console, logArguments);
            }
          }
        };
      }
      
      // Initialize all logging methods based on the level mappings
      for (let index = 0; index < logLevelMappings.length; index++) {
        const levelMapping = logLevelMappings[index];
        this[levelMapping.n] = createLogMethod(levelMapping.c);
      }
    }
  }
  
  // Export the DiagConsoleLogger class
  moduleExports.DiagConsoleLogger = DiagConsoleLogger;
});
