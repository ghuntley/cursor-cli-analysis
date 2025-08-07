/**
 * NoopTracerProvider module - provides a no-operation tracer implementation
 * This is typically used as a fallback when no actual tracing is needed
 */
var noopTracerProviderModule = moduleHelper(exports => {
  // Mark this as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize the NoopTracerProvider export
  exports.NoopTracerProvider = undefined;
  
  // Import the noop tracer utilities
  var noopTracerUtils = getNoopTracerUtils();
  
  /**
   * NoopTracerProvider class - implements a tracer provider that does nothing
   * Used when tracing is disabled or not available
   */
  class NoopTracerProvider {
    /**
     * Get a tracer instance
     * @param {string} tracerName - Name identifier for the tracer
     * @param {string} version - Version of the tracer
     * @param {object} options - Additional tracer options
     * @returns {NoopTracer} A no-operation tracer instance
     */
    getTracer(tracerName, version, options) {
      return new noopTracerUtils.NoopTracer();
    }
  }
  
  // Export the NoopTracerProvider class
  exports.NoopTracerProvider = NoopTracerProvider;
});
