/**
 * OpenTelemetry Proxy Tracer Provider Module
 * 
 * This module implements a proxy pattern for tracer providers that allows
 * delegation to a real tracer provider while providing fallback functionality.
 */
var proxyTracerProviderModule = (function(exports) {
  // Mark this as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize exports
  exports.ProxyTracerProvider = undefined;
  
  // Import dependencies
  var proxyTracerModule = Ske(); // ProxyTracer implementation
  var noopTracerModule = nLe();  // NoopTracer implementation
  
  // Create a default noop tracer provider as fallback
  var defaultNoopTracerProvider = new noopTracerModule.NoopTracerProvider();
  
  /**
   * ProxyTracerProvider class that implements the tracer provider interface
   * while allowing delegation to another tracer provider.
   * 
   * This follows the proxy pattern to provide a transparent interface
   * that can be switched between different implementations at runtime.
   */
  class ProxyTracerProvider {
    /**
     * Get a tracer instance for the given name, version, and options
     * 
     * @param {string} tracerName - The name of the tracer
     * @param {string} tracerVersion - The version of the tracer  
     * @param {object} tracerOptions - Additional options for the tracer
     * @returns {Tracer} A tracer instance (either delegated or proxy)
     */
    getTracer(tracerName, tracerVersion, tracerOptions) {
      // Try to get a tracer from the delegate first
      var delegateTracer = this.getDelegateTracer(tracerName, tracerVersion, tracerOptions);
      
      // If no delegate tracer available, return a proxy tracer
      return delegateTracer ?? new proxyTracerModule.ProxyTracer(
        this, 
        tracerName, 
        tracerVersion, 
        tracerOptions
      );
    }
    
    /**
     * Get the current delegate tracer provider
     * 
     * @returns {TracerProvider} The delegate tracer provider or default noop provider
     */
    getDelegate() {
      return this._delegate ?? defaultNoopTracerProvider;
    }
    
    /**
     * Set the delegate tracer provider
     * 
     * @param {TracerProvider} delegateProvider - The tracer provider to delegate to
     */
    setDelegate(delegateProvider) {
      this._delegate = delegateProvider;
    }
    
    /**
     * Get a tracer from the delegate provider if available
     * 
     * @param {string} tracerName - The name of the tracer
     * @param {string} tracerVersion - The version of the tracer
     * @param {object} tracerOptions - Additional options for the tracer
     * @returns {Tracer|undefined} A tracer from the delegate or undefined if no delegate
     */
    getDelegateTracer(tracerName, tracerVersion, tracerOptions) {
      var delegate = this._delegate;
      
      // Check if delegate exists and is not null/undefined
      if (delegate === null || delegate === undefined) {
        return undefined;
      } else {
        // Delegate the tracer creation to the delegate provider
        return delegate.getTracer(tracerName, tracerVersion, tracerOptions);
      }
    }
  }
  
  // Export the ProxyTracerProvider class
  exports.ProxyTracerProvider = ProxyTracerProvider;
});
