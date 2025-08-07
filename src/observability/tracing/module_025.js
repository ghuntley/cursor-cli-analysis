/**
 * OpenTelemetry Span Context Management Module
 * 
 * This module provides utilities for managing OpenTelemetry spans and span contexts
 * within the OpenTelemetry tracing framework. It handles storing, retrieving, and
 * manipulating spans in the current execution context.
 */

var OpenTelemetrySpanModule = he(spanExports => {
  // Define this module as an ES module
  Object.defineProperty(spanExports, "__esModule", {
    value: true
  });
  
  // Export all public functions
  spanExports.getSpanContext = spanExports.setSpanContext = spanExports.deleteSpan = spanExports.setSpan = spanExports.getActiveSpan = spanExports.getSpan = undefined;
  
  // Import dependencies
  var contextUtils = NV();        // Context utilities
  var spanUtils = xme();          // Span utilities (NonRecordingSpan)
  var contextAPI = LV();          // Context API
  
  // Create a unique context key for storing spans in the OpenTelemetry context
  var SPAN_CONTEXT_KEY = contextUtils.createContextKey("OpenTelemetry Context Key SPAN");
  
  /**
   * Retrieves a span from the given context
   * @param {Context} context - The context to retrieve the span from
   * @returns {Span|undefined} The span if found, undefined otherwise
   */
  function getSpan(context) {
    return context.getValue(SPAN_CONTEXT_KEY) || undefined;
  }
  spanExports.getSpan = getSpan;
  
  /**
   * Gets the currently active span from the active context
   * @returns {Span|undefined} The active span if any, undefined otherwise
   */
  function getActiveSpan() {
    return getSpan(contextAPI.ContextAPI.getInstance().active());
  }
  spanExports.getActiveSpan = getActiveSpan;
  
  /**
   * Sets a span in the given context
   * @param {Context} context - The context to set the span in
   * @param {Span} span - The span to store in the context
   * @returns {Context} A new context with the span set
   */
  function setSpan(context, span) {
    return context.setValue(SPAN_CONTEXT_KEY, span);
  }
  spanExports.setSpan = setSpan;
  
  /**
   * Removes a span from the given context
   * @param {Context} context - The context to remove the span from
   * @returns {Context} A new context with the span removed
   */
  function deleteSpan(context) {
    return context.deleteValue(SPAN_CONTEXT_KEY);
  }
  spanExports.deleteSpan = deleteSpan;
  
  /**
   * Sets a span context in the given context by creating a NonRecordingSpan
   * @param {Context} context - The context to set the span context in
   * @param {SpanContext} spanContext - The span context to wrap
   * @returns {Context} A new context with the non-recording span set
   */
  function setSpanContext(context, spanContext) {
    return setSpan(context, new spanUtils.NonRecordingSpan(spanContext));
  }
  spanExports.setSpanContext = setSpanContext;
  
  /**
   * Retrieves the span context from a span stored in the given context
   * @param {Context} context - The context to retrieve the span context from
   * @returns {SpanContext|undefined} The span context if found, undefined otherwise
   */
  function getSpanContext(context) {
    var span;
    
    // Get the span from the context
    if ((span = getSpan(context)) === null || span === undefined) {
      return undefined;
    } else {
      // Return the span's context
      return span.spanContext();
    }
  }
  spanExports.getSpanContext = getSpanContext;
});
