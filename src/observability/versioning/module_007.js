/**
 * OpenTelemetry API Global Registry Module
 * Manages global registration, retrieval, and cleanup of OpenTelemetry APIs
 */
var OpenTelemetryGlobalRegistry = he(exports => {
  // Export module as ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize exported functions as undefined
  exports.unregisterGlobal = exports.getGlobal = exports.registerGlobal = undefined;
  
  // Import required modules
  var platformModule = I6e();
  var versionModule = uke();
  var compatibilityModule = G6e();
  
  // Extract major version from the VERSION string
  var majorVersion = versionModule.VERSION.split(".")[0];
  
  // Create a unique symbol key for this API version
  var globalRegistrySymbol = Symbol.for(`opentelemetry.js.api.${majorVersion}`);
  
  // Get reference to global object (window, global, etc.)
  var globalObject = platformModule._globalThis;
  
  /**
   * Registers a global API instance
   * @param {string} apiName - Name of the API being registered
   * @param {Object} apiInstance - The API instance to register
   * @param {Object} logger - Logger instance for debug/error messages
   * @param {boolean} allowOverwrite - Whether to allow overwriting existing registrations
   * @returns {boolean} - True if registration succeeded, false otherwise
   */
  function registerGlobal(apiName, apiInstance, logger, allowOverwrite = false) {
    // Initialize or get existing global registry
    let globalRegistry = globalObject[globalRegistrySymbol] = globalObject[globalRegistrySymbol] ?? {
      version: versionModule.VERSION
    };
    
    // Check for duplicate registration (unless overwrite is allowed)
    if (!allowOverwrite && globalRegistry[apiName]) {
      let errorMessage = new Error(`@opentelemetry/api: Attempted duplicate registration of API: ${apiName}`);
      logger.error(errorMessage.stack || errorMessage.message);
      return false;
    }
    
    // Check for version mismatch
    if (globalRegistry.version !== versionModule.VERSION) {
      let versionMismatchError = new Error(`@opentelemetry/api: Registration of version v${globalRegistry.version} for ${apiName} does not match previously registered API v${versionModule.VERSION}`);
      logger.error(versionMismatchError.stack || versionMismatchError.message);
      return false;
    }
    
    // Register the API instance
    globalRegistry[apiName] = apiInstance;
    logger.debug(`@opentelemetry/api: Registered a global for ${apiName} v${versionModule.VERSION}.`);
    return true;
  }
  
  // Export registerGlobal function
  exports.registerGlobal = registerGlobal;
  
  /**
   * Retrieves a globally registered API instance
   * @param {string} apiName - Name of the API to retrieve
   * @returns {Object|undefined} - The registered API instance or undefined if not found/incompatible
   */
  function getGlobal(apiName) {
    // Get the version from global registry
    let registeredVersion = globalObject[globalRegistrySymbol]?.version;
    
    // Check if version exists and is compatible
    if (!registeredVersion || !compatibilityModule.isCompatible(registeredVersion)) {
      return;
    }
    
    // Return the requested API instance
    return globalObject[globalRegistrySymbol]?.[apiName];
  }
  
  // Export getGlobal function
  exports.getGlobal = getGlobal;
  
  /**
   * Unregisters a global API instance
   * @param {string} apiName - Name of the API to unregister
   * @param {Object} logger - Logger instance for debug messages
   */
  function unregisterGlobal(apiName, logger) {
    logger.debug(`@opentelemetry/api: Unregistering a global for ${apiName} v${versionModule.VERSION}.`);
    
    // Get reference to global registry
    let globalRegistry = globalObject[globalRegistrySymbol];
    
    // Remove the API instance if registry exists
    if (globalRegistry) {
      delete globalRegistry[apiName];
    }
  }
  
  // Export unregisterGlobal function
  exports.unregisterGlobal = unregisterGlobal;
});
