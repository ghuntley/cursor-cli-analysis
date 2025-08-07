/**
 * Sampling Decision Module
 * Defines the enumeration for different sampling decision states
 * used in tracing/monitoring systems.
 */
var samplingDecisionModule = he(moduleExports => {
  // Mark this module as an ES module
  Object.defineProperty(moduleExports, "__esModule", {
    value: true
  });
  
  // Initialize the SamplingDecision export
  moduleExports.SamplingDecision = undefined;
  
  // Define the SamplingDecision enum
  var SamplingDecisionEnum;
  
  /**
   * Immediately Invoked Function Expression (IIFE) to define the SamplingDecision enum
   * @param {Object} enumObject - The enum object to populate
   */
  (function (enumObject) {
    // Do not record the trace
    enumObject[enumObject.NOT_RECORD = 0] = "NOT_RECORD";
    
    // Record the trace but do not sample
    enumObject[enumObject.RECORD = 1] = "RECORD";
    
    // Record the trace and include it in sampling
    enumObject[enumObject.RECORD_AND_SAMPLED = 2] = "RECORD_AND_SAMPLED";
  })(SamplingDecisionEnum = moduleExports.SamplingDecision ||= {});
});
