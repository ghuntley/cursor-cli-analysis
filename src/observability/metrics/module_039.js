/**
 * OpenTelemetry NoOp Meter Provider Module
 * 
 * This module exports a no-operation meter provider that returns
 * a NOOP meter for all meter requests. Used when telemetry is
 * disabled or not configured.
 */
var $Le = he(exports => {
  // Define module as ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Initialize exports
  exports.NOOP_METER_PROVIDER = exports.NoopMeterProvider = undefined;

  // Import the NOOP meter from related module
  var noopMeterModule = Qke();

  /**
   * No-operation Meter Provider class
   * 
   * Provides a meter provider that always returns a NOOP meter.
   * This is used when telemetry measurement is disabled or not needed.
   */
  class NoopMeterProvider {
    /**
     * Get a meter instance (always returns NOOP meter)
     * 
     * @param {string} meterName - The name of the meter
     * @param {string} version - The version of the meter
     * @param {object} options - Additional meter options
     * @returns {object} A NOOP meter instance
     */
    getMeter(meterName, version, options) {
      return noopMeterModule.NOOP_METER;
    }
  }

  // Export the NoopMeterProvider class
  exports.NoopMeterProvider = NoopMeterProvider;

  // Export a singleton instance of the NOOP meter provider
  exports.NOOP_METER_PROVIDER = new NoopMeterProvider();
});
