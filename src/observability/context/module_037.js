/**
 * Context API Module
 * 
 * This module exports a context instance from the OpenTelemetry Context API.
 * It provides access to the singleton context manager for tracing and telemetry.
 */

var contextModule = he(contextExports => {
  // Define the module as an ES module
  Object.defineProperty(contextExports, "__esModule", {
    value: true
  });
  
  // Initialize context as undefined
  contextExports.context = undefined;
  
  // Import the OpenTelemetry Context API
  var contextAPI = LV();
  
  // Export the singleton context instance
  contextExports.context = contextAPI.ContextAPI.getInstance();
});
