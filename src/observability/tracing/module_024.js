/**
 * Non-Recording Span Module
 * 
 * This module implements a non-recording span for OpenTelemetry tracing.
 * Non-recording spans are used when tracing is disabled or for performance
 * optimization when detailed tracing data is not needed.
 */

var nonRecordingSpanModule = he(spanExports => {
  // Define this module as an ES module
  Object.defineProperty(spanExports, "__esModule", {
    value: true
  });
  
  // Initialize the export
  spanExports.NonRecordingSpan = undefined;
  
  // Import span context utilities
  var spanContextUtils = Ime();
  
  /**
   * NonRecordingSpan Class
   * 
   * A no-op implementation of a span that doesn't record any tracing data.
   * All methods are implemented but perform no actual operations, making
   * this suitable for use when tracing is disabled.
   */
  class NonRecordingSpan {
    /**
     * Constructor for NonRecordingSpan
     * @param {Object} spanContext - The span context, defaults to invalid context
     */
    constructor(spanContext = spanContextUtils.INVALID_SPAN_CONTEXT) {
      this._spanContext = spanContext;
    }
    
    /**
     * Returns the span context
     * @returns {Object} The span context
     */
    spanContext() {
      return this._spanContext;
    }
    
    /**
     * Sets an attribute on the span (no-op)
     * @param {string} key - The attribute key
     * @param {any} value - The attribute value
     * @returns {NonRecordingSpan} Returns this for method chaining
     */
    setAttribute(key, value) {
      return this;
    }
    
    /**
     * Sets multiple attributes on the span (no-op)
     * @param {Object} attributes - Object containing key-value pairs of attributes
     * @returns {NonRecordingSpan} Returns this for method chaining
     */
    setAttributes(attributes) {
      return this;
    }
    
    /**
     * Adds an event to the span (no-op)
     * @param {string} name - The event name
     * @param {any} attributesOrTimestamp - Event attributes or timestamp
     * @returns {NonRecordingSpan} Returns this for method chaining
     */
    addEvent(name, attributesOrTimestamp) {
      return this;
    }
    
    /**
     * Adds a link to another span (no-op)
     * @param {Object} spanContext - The span context to link to
     * @returns {NonRecordingSpan} Returns this for method chaining
     */
    addLink(spanContext) {
      return this;
    }
    
    /**
     * Adds multiple links to other spans (no-op)
     * @param {Array} links - Array of span contexts to link to
     * @returns {NonRecordingSpan} Returns this for method chaining
     */
    addLinks(links) {
      return this;
    }
    
    /**
     * Sets the status of the span (no-op)
     * @param {Object} status - The status object
     * @returns {NonRecordingSpan} Returns this for method chaining
     */
    setStatus(status) {
      return this;
    }
    
    /**
     * Updates the name of the span (no-op)
     * @param {string} name - The new span name
     * @returns {NonRecordingSpan} Returns this for method chaining
     */
    updateName(name) {
      return this;
    }
    
    /**
     * Ends the span (no-op)
     * @param {number} endTime - Optional end time
     */
    end(endTime) {
      // No operation performed
    }
    
    /**
     * Indicates whether this span is recording
     * @returns {boolean} Always returns false for non-recording spans
     */
    isRecording() {
      return false;
    }
    
    /**
     * Records an exception on the span (no-op)
     * @param {Error} exception - The exception to record
     * @param {number} time - Optional timestamp
     */
    recordException(exception, time) {
      // No operation performed
    }
  }
  
  // Export the NonRecordingSpan class
  spanExports.NonRecordingSpan = NonRecordingSpan;
});
