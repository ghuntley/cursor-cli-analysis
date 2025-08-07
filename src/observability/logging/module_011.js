var Hk = he(exports => {
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.DiagAPI = undefined;
  
  // Import dependencies
  var DiagComponentLogger = S6e();
  var logLevelUtils = Y6e();
  var DiagLogLevel = kme();
  var globalUtils = Rk();
  
  // Global key for storing diagnostic API instance
  var DIAG_GLOBAL_KEY = "diag";

  /**
   * Diagnostic API class that provides centralized logging functionality
   * for OpenTelemetry instrumentation and SDK components.
   */
  class DiagnosticAPI {
    constructor() {
      // Create proxy functions for each log level that delegate to the global logger
      function createLoggerProxy(logLevel) {
        return function (...args) {
          let globalDiagnostic = globalUtils.getGlobal("diag");
          if (!globalDiagnostic) {
            return;
          }
          return globalDiagnostic[logLevel](...args);
        };
      }

      let self = this;
      
      /**
       * Sets a new logger for the diagnostic API
       * @param {Object} logger - The logger implementation to use
       * @param {Object|number} options - Configuration options or log level
       * @returns {boolean} - True if logger was set successfully
       */
      let setLogger = (logger, options = { logLevel: DiagLogLevel.DiagLogLevel.INFO }) => {
        // Prevent self-reference to avoid infinite recursion
        if (logger === self) {
          let errorMessage = new Error(
            "Cannot use diag as the logger for itself. Please use a DiagLogger implementation like ConsoleDiagLogger or a custom implementation"
          );
          self.error(errorMessage.stack ?? errorMessage.message);
          return false;
        }

        // Handle legacy numeric log level parameter
        if (typeof options === "number") {
          options = {
            logLevel: options
          };
        }

        let currentGlobalLogger = globalUtils.getGlobal("diag");
        let wrappedLogger = logLevelUtils.createLogLevelDiagLogger(
          options.logLevel ?? DiagLogLevel.DiagLogLevel.INFO, 
          logger
        );

        // Warn about logger override unless suppressed
        if (currentGlobalLogger && !options.suppressOverrideMessage) {
          let stackTrace = new Error().stack ?? "<failed to generate stacktrace>";
          currentGlobalLogger.warn(`Current logger will be overwritten from ${stackTrace}`);
          wrappedLogger.warn(`Current logger will overwrite one already registered from ${stackTrace}`);
        }

        return globalUtils.registerGlobal("diag", wrappedLogger, self, true);
      };

      // Assign methods to instance
      self.setLogger = setLogger;
      
      /**
       * Disables the diagnostic API by unregistering the global logger
       */
      self.disable = () => {
        globalUtils.unregisterGlobal(DIAG_GLOBAL_KEY, self);
      };

      /**
       * Creates a component-specific logger with namespace support
       * @param {Object} options - Component logger configuration
       * @returns {DiagComponentLogger} - New component logger instance
       */
      self.createComponentLogger = options => {
        return new DiagComponentLogger.DiagComponentLogger(options);
      };

      // Create proxy methods for each log level
      self.verbose = createLoggerProxy("verbose");
      self.debug = createLoggerProxy("debug");
      self.info = createLoggerProxy("info");
      self.warn = createLoggerProxy("warn");
      self.error = createLoggerProxy("error");
    }

    /**
     * Gets or creates the singleton DiagnosticAPI instance
     * @returns {DiagnosticAPI} - The singleton instance
     */
    static instance() {
      if (!this._instance) {
        this._instance = new DiagnosticAPI();
      }
      return this._instance;
    }
  }

  // Export the DiagnosticAPI class
  exports.DiagAPI = DiagnosticAPI;
});
