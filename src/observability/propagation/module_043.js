/**
 * OpenTelemetry Baggage Module
 * Provides functionality for managing baggage context in OpenTelemetry
 * Baggage is used to store cross-cutting concerns like user ID, request ID, etc.
 */
var baggageModule = he(baggageExports => {
  // Define module as ES module with proper exports
  Object.defineProperty(baggageExports, "__esModule", {
    value: true
  });
  
  // Export all baggage-related functions
  baggageExports.deleteBaggage = baggageExports.setBaggage = baggageExports.getActiveBaggage = baggageExports.getBaggage = undefined;
  
  // Import required dependencies
  var contextAPI = LV(); // Context API module
  var contextUtils = NV(); // Context utilities module
  
  // Create a unique context key for OpenTelemetry baggage storage
  var baggageContextKey = contextUtils.createContextKey("OpenTelemetry Baggage Key");
  
  /**
   * Retrieves baggage from a given context
   * @param {Context} context - The context to retrieve baggage from
   * @returns {Baggage|undefined} The baggage object or undefined if not found
   */
  function getBaggage(context) {
    return context.getValue(baggageContextKey) || undefined;
  }
  baggageExports.getBaggage = getBaggage;
  
  /**
   * Gets the baggage from the currently active context
   * @returns {Baggage|undefined} The active baggage or undefined
   */
  function getActiveBaggage() {
    return getBaggage(contextAPI.ContextAPI.getInstance().active());
  }
  baggageExports.getActiveBaggage = getActiveBaggage;
  
  /**
   * Sets baggage in a given context
   * @param {Context} context - The context to set baggage in
   * @param {Baggage} baggage - The baggage object to set
   * @returns {Context} A new context with the baggage set
   */
  function setBaggage(context, baggage) {
    return context.setValue(baggageContextKey, baggage);
  }
  baggageExports.setBaggage = setBaggage;
  
  /**
   * Removes baggage from a given context
   * @param {Context} context - The context to remove baggage from
   * @returns {Context} A new context with baggage removed
   */
  function deleteBaggage(context) {
    return context.deleteValue(baggageContextKey);
  }
  baggageExports.deleteBaggage = deleteBaggage;
});
