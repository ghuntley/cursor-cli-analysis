/**
 * OpenTelemetry Span Context Validation Module
 * 
 * This module provides utilities for validating trace IDs, span IDs,
 * and span contexts, as well as creating non-recording spans.
 */
var spanContextModule = he(exports => {
  // Define module as ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Export function declarations
  exports.wrapSpanContext = exports.isSpanContextValid = exports.isValidSpanId = exports.isValidTraceId = undefined;

  // Import dependencies
  var traceConstants = Ime(); // Trace constants module (contains INVALID_TRACEID, INVALID_SPANID)
  var spanModule = xme(); // Span module (contains NonRecordingSpan class)

  // Regular expression for validating 32-character hexadecimal trace IDs
  var TRACE_ID_REGEX = /^([0-9a-f]{32})$/i;
  
  // Regular expression for validating 16-character hexadecimal span IDs
  var SPAN_ID_REGEX = /^[0-9a-f]{16}$/i;

  /**
   * Validates if a trace ID is valid
   * @param {string} traceId - The trace ID to validate
   * @returns {boolean} True if the trace ID is valid, false otherwise
   */
  function isValidTraceId(traceId) {
    return TRACE_ID_REGEX.test(traceId) && traceId !== traceConstants.INVALID_TRACEID;
  }
  exports.isValidTraceId = isValidTraceId;

  /**
   * Validates if a span ID is valid
   * @param {string} spanId - The span ID to validate
   * @returns {boolean} True if the span ID is valid, false otherwise
   */
  function isValidSpanId(spanId) {
    return SPAN_ID_REGEX.test(spanId) && spanId !== traceConstants.INVALID_SPANID;
  }
  exports.isValidSpanId = isValidSpanId;

  /**
   * Validates if a span context is valid by checking both trace ID and span ID
   * @param {Object} spanContext - The span context object containing traceId and spanId
   * @returns {boolean} True if both trace ID and span ID are valid, false otherwise
   */
  function isSpanContextValid(spanContext) {
    return isValidTraceId(spanContext.traceId) && isValidSpanId(spanContext.spanId);
  }
  exports.isSpanContextValid = isSpanContextValid;

  /**
   * Wraps a span context in a NonRecordingSpan
   * @param {Object} spanContext - The span context to wrap
   * @returns {NonRecordingSpan} A new NonRecordingSpan instance
   */
  function wrapSpanContext(spanContext) {
    return new spanModule.NonRecordingSpan(spanContext);
  }
  exports.wrapSpanContext = wrapSpanContext;
});
