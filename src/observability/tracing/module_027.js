/**
 * OpenTelemetry NoopTracer Module
 * Provides a no-operation tracer implementation for cases where tracing is disabled
 */
var Uke = he(exports => {
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  exports.NoopTracer = undefined;
  
  // Import dependencies
  var contextAPI = LV();
  var traceAPI = Mke();
  var spanModule = xme();
  var spanContextUtils = vme();
  
  // Get the global context API instance
  var contextManager = contextAPI.ContextAPI.getInstance();
  
  /**
   * NoopTracer class - A no-operation tracer that creates non-recording spans
   * This is used when tracing is disabled or not configured
   */
  class NoopTracer {
    /**
     * Start a new span
     * @param {string} spanName - Name of the span
     * @param {Object} spanOptions - Optional span configuration
     * @param {Object} parentContext - Parent context (defaults to active context)
     * @returns {NonRecordingSpan} A non-recording span instance
     */
    startSpan(spanName, spanOptions, parentContext = contextManager.active()) {
      // If root span is explicitly requested, create a span without parent
      if (Boolean(spanOptions?.root)) {
        return new spanModule.NonRecordingSpan();
      }
      
      // Extract span context from parent context if available
      let parentSpanContext = parentContext && traceAPI.getSpanContext(parentContext);
      
      // Check if parent span context is valid
      if (isValidSpanContext(parentSpanContext) && spanContextUtils.isSpanContextValid(parentSpanContext)) {
        // Create span with parent context
        return new spanModule.NonRecordingSpan(parentSpanContext);
      } else {
        // Create span without parent
        return new spanModule.NonRecordingSpan();
      }
    }
    
    /**
     * Start an active span and execute a function within its context
     * @param {string} spanName - Name of the span
     * @param {Object|Function} spanOptionsOrCallback - Span options or callback function
     * @param {Object|Function} contextOrCallback - Context or callback function
     * @param {Function} callback - Callback function (when all parameters provided)
     * @returns {*} Result of the callback function execution
     */
    startActiveSpan(spanName, spanOptionsOrCallback, contextOrCallback, callback) {
      let spanOptions;
      let parentContext;
      let callbackFunction;
      
      // Handle different argument patterns
      if (arguments.length < 2) {
        return;
      } else if (arguments.length === 2) {
        // startActiveSpan(name, callback)
        callbackFunction = spanOptionsOrCallback;
      } else if (arguments.length === 3) {
        // startActiveSpan(name, options, callback)
        spanOptions = spanOptionsOrCallback;
        callbackFunction = contextOrCallback;
      } else {
        // startActiveSpan(name, options, context, callback)
        spanOptions = spanOptionsOrCallback;
        parentContext = contextOrCallback;
        callbackFunction = callback;
      }
      
      // Use provided context or fall back to active context
      let currentContext = parentContext ?? contextManager.active();
      
      // Create the span
      let span = this.startSpan(spanName, spanOptions, currentContext);
      
      // Set the span as active in the context
      let spanContext = traceAPI.setSpan(currentContext, span);
      
      // Execute callback with the span context active
      return contextManager.with(spanContext, callbackFunction, undefined, span);
    }
  }
  
  // Export the NoopTracer class
  exports.NoopTracer = NoopTracer;
  
  /**
   * Check if the provided object is a valid span context
   * @param {*} spanContext - Object to validate
   * @returns {boolean} True if valid span context, false otherwise
   */
  function isValidSpanContext(spanContext) {
    return typeof spanContext === "object" && 
           typeof spanContext.spanId === "string" && 
           typeof spanContext.traceId === "string" && 
           typeof spanContext.traceFlags === "number";
  }
});
