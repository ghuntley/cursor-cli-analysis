var metricsApiModule = he(exports => {
  // Export module configuration
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize MetricsAPI export
  exports.MetricsAPI = undefined;
  
  // Import dependencies
  var noopProvider = $Le();     // NOOP provider utilities
  var globalRegistry = Rk();    // Global registry for providers
  var diagApi = Hk();          // Diagnostics API
  
  // Constants
  var METRICS_KEY = "metrics";
  
  /**
   * MetricsAPI class - Singleton pattern implementation
   * Manages global meter provider registration and access
   */
  class MetricsAPI {
    constructor() {
      // Empty constructor for singleton pattern
    }
    
    /**
     * Get the singleton instance of MetricsAPI
     * @returns {MetricsAPI} The singleton instance
     */
    static getInstance() {
      if (!this._instance) {
        this._instance = new MetricsAPI();
      }
      return this._instance;
    }
    
    /**
     * Set the global meter provider
     * @param {MeterProvider} meterProvider - The meter provider to register globally
     * @returns {boolean} Success status of registration
     */
    setGlobalMeterProvider(meterProvider) {
      return globalRegistry.registerGlobal(
        METRICS_KEY, 
        meterProvider, 
        diagApi.DiagAPI.instance()
      );
    }
    
    /**
     * Get the current global meter provider
     * @returns {MeterProvider} The global meter provider or NOOP provider
     */
    getMeterProvider() {
      return globalRegistry.getGlobal(METRICS_KEY) || noopProvider.NOOP_METER_PROVIDER;
    }
    
    /**
     * Get a meter instance from the global provider
     * @param {string} name - The meter name
     * @param {string} version - The meter version
     * @param {object} options - Additional options
     * @returns {Meter} A meter instance
     */
    getMeter(name, version, options) {
      return this.getMeterProvider().getMeter(name, version, options);
    }
    
    /**
     * Disable the global meter provider
     * Unregisters the provider from the global registry
     */
    disable() {
      globalRegistry.unregisterGlobal(METRICS_KEY, diagApi.DiagAPI.instance());
    }
  }
  
  // Export the MetricsAPI class
  exports.MetricsAPI = MetricsAPI;
});
