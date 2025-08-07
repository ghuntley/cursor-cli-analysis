/**
 * Propagation API Module
 * 
 * This module exports a singleton instance of the PropagationAPI.
 * The PropagationAPI likely handles event or data propagation across the application.
 */

var propagationModule = moduleLoader(function(exports) {
  // Define this as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Initialize propagation property
  exports.propagation = undefined;

  // Import the main API module (likely contains PropagationAPI class)
  var mainApiModule = requireMainApiModule();

  // Export the singleton instance of PropagationAPI
  exports.propagation = mainApiModule.PropagationAPI.getInstance();
});
