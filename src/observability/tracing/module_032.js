/**
 * OpenTelemetry Span Kind Enumeration Module
 * 
 * This module defines the SpanKind enumeration used in OpenTelemetry tracing
 * to categorize different types of spans based on their role in distributed tracing.
 */

var spanKindModule = he(exportObject => {
  // Set up ES module exports
  Object.defineProperty(exportObject, "__esModule", {
    value: true
  });
  
  // Initialize SpanKind export
  exportObject.SpanKind = undefined;
  
  // Define the SpanKind enumeration
  var SpanKindEnum;
  
  /**
   * SpanKind enumeration defines the type of span being traced.
   * This follows OpenTelemetry specifications for span categorization.
   */
  (function (spanKind) {
    // Internal span - represents an operation within the same process
    spanKind[spanKind.INTERNAL = 0] = "INTERNAL";
    
    // Server span - represents a server handling a request
    spanKind[spanKind.SERVER = 1] = "SERVER";
    
    // Client span - represents a client making a request to another service
    spanKind[spanKind.CLIENT = 2] = "CLIENT";
    
    // Producer span - represents a message producer sending a message
    spanKind[spanKind.PRODUCER = 3] = "PRODUCER";
    
    // Consumer span - represents a message consumer receiving a message
    spanKind[spanKind.CONSUMER = 4] = "CONSUMER";
    
  })(SpanKindEnum = exportObject.SpanKind ||= {});
});
