/**
 * OpenTelemetry Span Status Code Module
 * 
 * This module defines the standard status codes used for OpenTelemetry spans
 * to indicate the execution status of traced operations.
 */
var spanStatusModule = he(spanStatusExports => {
  // Mark this module as an ES module
  Object.defineProperty(spanStatusExports, "__esModule", {
    value: true
  });
  
  // Initialize the SpanStatusCode export
  spanStatusExports.SpanStatusCode = undefined;
  
  // Define the SpanStatusCode enum with standard OpenTelemetry status codes
  var SpanStatusCode;
  (function (statusCodeEnum) {
    // UNSET (0) - The default status, used when no explicit status is set
    statusCodeEnum[statusCodeEnum.UNSET = 0] = "UNSET";
    
    // OK (1) - The operation completed successfully
    statusCodeEnum[statusCodeEnum.OK = 1] = "OK";
    
    // ERROR (2) - The operation completed with an error
    statusCodeEnum[statusCodeEnum.ERROR = 2] = "ERROR";
  })(SpanStatusCode = spanStatusExports.SpanStatusCode ||= {});
});
