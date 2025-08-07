/**
 * Context API Module
 * Provides context management functionality for OpenTelemetry or similar tracing systems
 */
var LV = he(exports => {
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Export the main ContextAPI class
  exports.ContextAPI = undefined;

  // Import dependencies
  var contextManagerModule = EGe(); // Core context manager functionality
  var globalRegistry = Rk(); // Global registry utilities
  var diagnosticsAPI = Hk(); // Diagnostics API

  // Constants
  var CONTEXT_MANAGER_KEY = "context";
  var noopContextManager = new contextManagerModule.NoopContextManager();

  /**
   * ContextAPI - Main class for managing execution contexts
   * This is a singleton class that provides context management capabilities
   */
  class ContextAPI {
    constructor() {
      // Private constructor for singleton pattern
    }

    /**
     * Get the singleton instance of ContextAPI
     * @returns {ContextAPI} The singleton instance
     */
    static getInstance() {
      if (!this._instance) {
        this._instance = new ContextAPI();
      }
      return this._instance;
    }

    /**
     * Set the global context manager
     * @param {ContextManager} contextManager - The context manager to register globally
     * @returns {boolean} True if registration was successful
     */
    setGlobalContextManager(contextManager) {
      return globalRegistry.registerGlobal(
        CONTEXT_MANAGER_KEY,
        contextManager,
        diagnosticsAPI.DiagAPI.instance()
      );
    }

    /**
     * Get the currently active context
     * @returns {Context} The active context
     */
    active() {
      return this._getContextManager().active();
    }

    /**
     * Execute a function within a specific context
     * @param {Context} context - The context to execute within
     * @param {Function} fn - The function to execute
     * @param {*} thisArg - The 'this' argument for the function
     * @param {...*} args - Additional arguments to pass to the function
     * @returns {*} The result of the function execution
     */
    with(context, fn, thisArg, ...args) {
      return this._getContextManager().with(context, fn, thisArg, ...args);
    }

    /**
     * Bind a function to a specific context
     * @param {Context} context - The context to bind to
     * @param {Function} target - The function to bind
     * @returns {Function} The bound function
     */
    bind(context, target) {
      return this._getContextManager().bind(context, target);
    }

    /**
     * Get the current context manager (private method)
     * @returns {ContextManager} The context manager or noop if none registered
     */
    _getContextManager() {
      return globalRegistry.getGlobal(CONTEXT_MANAGER_KEY) || noopContextManager;
    }

    /**
     * Disable the context manager and unregister it globally
     */
    disable() {
      this._getContextManager().disable();
      globalRegistry.unregisterGlobal(
        CONTEXT_MANAGER_KEY,
        diagnosticsAPI.DiagAPI.instance()
      );
    }
  }

  // Export the ContextAPI class
  exports.ContextAPI = ContextAPI;
});
