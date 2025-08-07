/**
 * TraceFlags module - Defines flags for OpenTelemetry tracing
 * This module exports an enumeration of trace flags used in distributed tracing
 */
var TraceFlagsModule = (function(exports) {
  // Define the module as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize TraceFlags export
  exports.TraceFlags = undefined;
  
  /**
   * TraceFlags enumeration
   * Defines the possible flags for trace sampling
   */
  var TraceFlagsEnum;
  
  (function(traceFlagsEnum) {
    /**
     * NONE (0) - No special trace flags set
     * Indicates that no sampling or special processing should be applied
     */
    traceFlagsEnum[traceFlagsEnum.NONE = 0] = "NONE";
    
    /**
     * SAMPLED (1) - Trace is sampled
     * Indicates that this trace should be sampled and recorded
     */
    traceFlagsEnum[traceFlagsEnum.SAMPLED = 1] = "SAMPLED";
    
  })(TraceFlagsEnum = exports.TraceFlags ||= {});
  
  return exports;
});
