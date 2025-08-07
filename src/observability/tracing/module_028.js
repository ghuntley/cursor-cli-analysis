/**
 * ProxyTracer module - provides a proxy implementation for OpenTelemetry tracers
 * This allows for lazy initialization of actual tracers while providing a consistent interface
 */
var proxyTracerModule = moduleHelper(exports => {
  // Mark this module as ES6 module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize export
  exports.ProxyTracer = undefined;
  
  // Import the tracer utilities module
  var tracerUtils = getTracerUtilities();
  
  // Create a no-op tracer fallback for when no real tracer is available
  var noOpTracer = new tracerUtils.NoopTracer();
  
  /**
   * ProxyTracer class - acts as a proxy to the actual tracer implementation
   * Allows for lazy initialization and delegation to real tracers when available
   */
  class ProxyTracer {
    /**
     * Constructor for ProxyTracer
     * @param {Object} provider - The tracer provider instance
     * @param {string} name - The name of the tracer
     * @param {string} version - The version of the tracer
     * @param {Object} options - Additional configuration options
     */
    constructor(provider, name, version, options) {
      this._provider = provider;
      this.name = name;
      this.version = version;
      this.options = options;
    }
    
    /**
     * Start a new span with the given name and options
     * @param {string} spanName - Name for the span
     * @param {Object} spanOptions - Options for span creation
     * @param {Object} context - Context for the span
     * @returns {Object} The created span
     */
    startSpan(spanName, spanOptions, context) {
      return this._getTracer().startSpan(spanName, spanOptions, context);
    }
    
    /**
     * Start an active span that automatically becomes the active span in context
     * @param {string} spanName - Name for the span
     * @param {Object} spanOptions - Options for span creation
     * @param {Object} context - Context for the span
     * @param {Function} callback - Function to execute with the active span
     * @returns {*} Result of the callback execution
     */
    startActiveSpan(spanName, spanOptions, context, callback) {
      let tracer = this._getTracer();
      // Use Reflect.apply to maintain proper 'this' context and arguments
      return Reflect.apply(tracer.startActiveSpan, tracer, arguments);
    }
    
    /**
     * Get the actual tracer implementation, creating delegate if needed
     * @private
     * @returns {Object} The tracer implementation (either delegate or no-op)
     */
    _getTracer() {
      // Return existing delegate if available
      if (this._delegate) {
        return this._delegate;
      }
      
      // Try to get a delegate tracer from the provider
      let delegateTracer = this._provider.getDelegateTracer(this.name, this.version, this.options);
      
      // If no delegate available, return the no-op tracer
      if (!delegateTracer) {
        return noOpTracer;
      }
      
      // Cache and return the delegate tracer
      this._delegate = delegateTracer;
      return this._delegate;
    }
  }
  
  // Export the ProxyTracer class
  exports.ProxyTracer = ProxyTracer;
});
