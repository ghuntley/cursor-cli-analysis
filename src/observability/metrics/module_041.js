/**
 * Metrics Module
 * 
 * This module exports a metrics instance for collecting and tracking application metrics.
 * It initializes and provides access to the MetricsAPI singleton instance.
 */

var metricsModule = (function(exports) {
  // Define this module as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Initialize metrics export as undefined
  exports.metrics = undefined;

  // Import the metrics library (likely from module MLe)
  var metricsLibrary = MLe();

  // Get the singleton instance of MetricsAPI and assign it to exports
  exports.metrics = metricsLibrary.MetricsAPI.getInstance();

  return exports;
})({})
