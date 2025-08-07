/**
 * Version module - Exports version information for the application
 * This module defines and exports the current version string
 */

var versionModule = he(exports => {
  // Define the module as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize version property
  exports.VERSION = undefined;
  
  // Set the current application version
  exports.VERSION = "1.9.0";
});
