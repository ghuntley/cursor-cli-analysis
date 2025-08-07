// Text map propagator implementation module
var textMapPropagatorModule = he(exports => {
  // Define this as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize the export
  exports.NoopTextMapPropagator = undefined;
  
  /**
   * No-operation Text Map Propagator implementation
   * This class provides a default implementation that performs no actual
   * propagation operations, useful as a fallback or default behavior.
   */
  class NoopTextMapPropagator {
    /**
     * Inject context into a carrier (no-op implementation)
     * @param {Object} context - The context to inject
     * @param {Object} carrier - The carrier to inject into
     */
    inject(context, carrier) {
      // No-op: does nothing
    }
    
    /**
     * Extract context from a carrier (no-op implementation)
     * @param {Object} context - The context to extract from
     * @param {Object} carrier - The carrier containing the context
     * @returns {Object} Returns the original context unchanged
     */
    extract(context, carrier) {
      return context;
    }
    
    /**
     * Get the fields that this propagator will read or write
     * @returns {Array} Empty array since this is a no-op implementation
     */
    fields() {
      return [];
    }
  }
  
  // Export the NoopTextMapPropagator class
  exports.NoopTextMapPropagator = NoopTextMapPropagator;
});
