/**
 * OpenTelemetry Trace API Module
 * Provides a singleton API for managing tracing operations and tracer providers
 */

var traceAPIModule = he(traceAPIExports => {
  Object.defineProperty(traceAPIExports, "__esModule", {
    value: true
  });
  
  traceAPIExports.TraceAPI = undefined;
  
  // Import dependencies
  var globalAPI = Rk();
  var proxyTracer = zke();
  var spanContextUtils = vme();
  var contextAPI = Mke();
  var diagAPI = Hk();
  
  // Global key for trace provider registration
  var TRACE_API_KEY = "trace";
  
  /**
   * TraceAPI class - Singleton implementation for OpenTelemetry tracing API
   * Manages global tracer provider and provides access to tracing operations
   */
  class TraceAPI {
    constructor() {
      // Initialize with a proxy tracer provider that can be delegated later
      this._proxyTracerProvider = new proxyTracer.ProxyTracerProvider();
      
      // Bind span context utility methods
      this.wrapSpanContext = spanContextUtils.wrapSpanContext;
      this.isSpanContextValid = spanContextUtils.isSpanContextValid;
      
      // Bind context API methods for span management
      this.deleteSpan = contextAPI.deleteSpan;
      this.getSpan = contextAPI.getSpan;
      this.getActiveSpan = contextAPI.getActiveSpan;
      this.getSpanContext = contextAPI.getSpanContext;
      this.setSpan = contextAPI.setSpan;
      this.setSpanContext = contextAPI.setSpanContext;
    }
    
    /**
     * Get the singleton instance of TraceAPI
     * @returns {TraceAPI} The singleton instance
     */
    static getInstance() {
      if (!this._instance) {
        this._instance = new TraceAPI();
      }
      return this._instance;
    }
    
    /**
     * Set the global tracer provider
     * @param {TracerProvider} tracerProvider - The tracer provider to set globally
     * @returns {boolean} True if successfully registered, false otherwise
     */
    setGlobalTracerProvider(tracerProvider) {
      // Register the proxy tracer provider globally
      let registrationSuccess = globalAPI.registerGlobal(
        TRACE_API_KEY, 
        this._proxyTracerProvider, 
        diagAPI.DiagAPI.instance()
      );
      
      // If registration successful, delegate to the provided tracer provider
      if (registrationSuccess) {
        this._proxyTracerProvider.setDelegate(tracerProvider);
      }
      
      return registrationSuccess;
    }
    
    /**
     * Get the current global tracer provider
     * @returns {TracerProvider} The current tracer provider or proxy if none set
     */
    getTracerProvider() {
      return globalAPI.getGlobal(TRACE_API_KEY) || this._proxyTracerProvider;
    }
    
    /**
     * Get a tracer instance
     * @param {string} name - Name of the tracer (usually library/module name)
     * @param {string} [version] - Version of the tracer/library
     * @returns {Tracer} A tracer instance
     */
    getTracer(name, version) {
      return this.getTracerProvider().getTracer(name, version);
    }
    
    /**
     * Disable the trace API and reset to initial state
     * Unregisters the global tracer provider and creates a new proxy
     */
    disable() {
      globalAPI.unregisterGlobal(TRACE_API_KEY, diagAPI.DiagAPI.instance());
      this._proxyTracerProvider = new proxyTracer.ProxyTracerProvider();
    }
  }
  
  // Export the TraceAPI class
  traceAPIExports.TraceAPI = TraceAPI;
});
