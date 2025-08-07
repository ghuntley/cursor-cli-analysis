/**
 * OpenTelemetry Tracing Module
 * Provides utilities for creating and managing distributed tracing spans
 */
var openTelemetryTracingModule = (function(exports) {
  
  // Set up ES module exports
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize exports
  exports.DisposableSpan = exports.SPAN_KEY = undefined;
  exports.getTracer = getTracer;
  exports.withSpan = withSpan;
  exports.getSpan = getSpan;
  exports.runWithSpan = runWithSpan;
  exports.traced = traced;
  exports.autoTrace = autoTrace;
  exports.createTracedContext = createTracedContext;
  exports.createSpan = createSpan;
  
  // Import OpenTelemetry dependencies
  var openTelemetryApi = oEe(); // OpenTelemetry API
  var contextUtils = Lw();      // Context utilities
  
  // Create a unique key for storing spans in context
  exports.SPAN_KEY = contextUtils.createKey(Symbol("otel.span"), undefined);
  
  /**
   * Gets a tracer instance with the specified name
   * @param {string} tracerName - Name of the tracer (defaults to "context-tracer")
   * @returns {Tracer} OpenTelemetry tracer instance
   */
  function getTracer(tracerName = "context-tracer") {
    return openTelemetryApi.trace.getTracer(tracerName);
  }
  
  /**
   * Creates a new span within the given context
   * @param {Context} context - The context to create the span in
   * @param {object} spanOptions - Options for span creation
   * @returns {Context} New context with the span attached
   */
  function withSpan(context, spanOptions) {
    let tracer = getTracer();
    let parentSpan = context.get(exports.SPAN_KEY);
    let spanName = context.name || "anonymous-context";
    
    // Start a new span with optional parent relationship
    let newSpan = tracer.startSpan(spanName, {
      ...spanOptions,
      ...(parentSpan && {
        parent: parentSpan
      })
    });
    
    // Return context with the new span attached
    return context.with(exports.SPAN_KEY, newSpan);
  }
  
  /**
   * Retrieves the current span from the given context
   * @param {Context} context - The context to get the span from
   * @returns {Span|undefined} The current span or undefined if none exists
   */
  function getSpan(context) {
    return context.get(exports.SPAN_KEY);
  }
  
  /**
   * Runs an async function within a span, handling success and error cases
   * @param {Context} context - The context to run the function in
   * @param {Function} asyncFunction - The async function to execute
   * @param {object} spanOptions - Options for span creation
   * @returns {Promise} The result of the async function
   */
  async function runWithSpan(context, asyncFunction, spanOptions) {
    let spanContext = withSpan(context, spanOptions);
    let currentSpan = getSpan(spanContext);
    
    try {
      // Execute the async function and capture result
      let result = await asyncFunction(spanContext, currentSpan);
      
      // Mark span as successful
      currentSpan.setStatus({
        code: 1 // SUCCESS
      });
      
      return result;
    } catch (error) {
      // Record the exception and mark span as failed
      currentSpan.recordException(error);
      currentSpan.setStatus({
        code: 2, // ERROR
        message: error?.toString()
      });
      
      // Re-throw the error to maintain original behavior
      throw error;
    } finally {
      // Always end the span
      currentSpan.end();
    }
  }
  
  /**
   * Creates a traced context (alias for withSpan with no options)
   * @param {Context} context - The context to trace
   * @returns {Context} Context with span attached
   */
  function traced(context) {
    return withSpan(context);
  }
  
  /**
   * Creates an auto-tracing proxy for a context object
   * @param {Context} context - The context to wrap with auto-tracing
   * @returns {Proxy} Proxied context that automatically creates spans
   */
  function autoTrace(context) {
    let originalWithName = context.withName.bind(context);
    
    return new Proxy(context, {
      get(target, property) {
        if (property === "withName") {
          return (name) => {
            let namedContext = originalWithName(name);
            return withSpan(namedContext);
          };
        }
        return target[property];
      }
    });
  }
  
  /**
   * Creates a new traced context from scratch
   * @returns {Proxy} Auto-tracing context
   */
  function createTracedContext() {
    return autoTrace(contextUtils.createContext());
  }
  
  /**
   * A disposable span that automatically ends when disposed
   * Implements the Symbol.dispose protocol for automatic cleanup
   */
  class DisposableSpan {
    /**
     * @param {Context} context - The context containing the span
     * @param {Span} span - The OpenTelemetry span
     */
    constructor(context, span) {
      this.ctx = context;
      this.span = span;
    }
    
    /**
     * Automatic cleanup when using 'using' declarations
     * Ends the span when the object is disposed
     */
    [Symbol.dispose]() {
      this.span.end();
    }
  }
  
  // Export the DisposableSpan class
  exports.DisposableSpan = DisposableSpan;
  
  /**
   * Creates a disposable span that can be used with 'using' declarations
   * @param {Context} context - The context to create the span in
   * @param {object} spanOptions - Options for span creation
   * @returns {DisposableSpan} A disposable span instance
   */
  function createSpan(context, spanOptions) {
    let spanContext = withSpan(context, spanOptions);
    let currentSpan = getSpan(spanContext);
    return new DisposableSpan(spanContext, currentSpan);
  }
  
});
