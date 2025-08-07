/**
 * OpenTelemetry Tracing Constants Module
 * 
 * Defines invalid span context constants used throughout the tracing system.
 * These constants represent default/invalid values for trace IDs, span IDs,
 * and span contexts when no valid tracing data is available.
 */
var openTelemetryTracingConstants = he(exports => {
  // Mark this module as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Initialize exports to undefined (will be set below)
  exports.INVALID_SPAN_CONTEXT = exports.INVALID_TRACEID = exports.INVALID_SPANID = undefined;

  // Import trace flags from the core tracing module
  var tracingCore = Nke();

  // Define invalid span ID constant - 16 zeros (8 bytes in hex)
  exports.INVALID_SPANID = "0000000000000000";
  
  // Define invalid trace ID constant - 32 zeros (16 bytes in hex)
  exports.INVALID_TRACEID = "00000000000000000000000000000000";
  
  // Define invalid span context object with all invalid values
  exports.INVALID_SPAN_CONTEXT = {
    traceId: exports.INVALID_TRACEID,
    spanId: exports.INVALID_SPANID,
    traceFlags: tracingCore.TraceFlags.NONE
  };
});
