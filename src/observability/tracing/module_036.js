/**
 * Trace State Module
 * Creates and manages trace state objects for distributed tracing
 */
var traceStateModule = he(exports => {
  // Mark this module as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize exports
  exports.createTraceState = undefined;
  
  // Import the trace state implementation
  var traceStateLibrary = wLe();
  
  /**
   * Creates a new trace state instance
   * @param {any} initialState - The initial state for the trace
   * @returns {TraceStateImpl} A new trace state implementation instance
   */
  function createTraceState(initialState) {
    return new traceStateLibrary.TraceStateImpl(initialState);
  }
  
  // Export the createTraceState function
  exports.createTraceState = createTraceState;
});
