/**
 * OpenTelemetry No-Op Metrics Module
 * Provides no-operation implementations for metrics functionality
 * Used when metrics are disabled or not available
 */
var Qke = he(exports => {
  // Set up ES module exports
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Export all public APIs
  exports.createNoopMeter = 
  exports.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = 
  exports.NOOP_OBSERVABLE_GAUGE_METRIC = 
  exports.NOOP_OBSERVABLE_COUNTER_METRIC = 
  exports.NOOP_UP_DOWN_COUNTER_METRIC = 
  exports.NOOP_HISTOGRAM_METRIC = 
  exports.NOOP_GAUGE_METRIC = 
  exports.NOOP_COUNTER_METRIC = 
  exports.NOOP_METER = 
  exports.NoopObservableUpDownCounterMetric = 
  exports.NoopObservableGaugeMetric = 
  exports.NoopObservableCounterMetric = 
  exports.NoopObservableMetric = 
  exports.NoopHistogramMetric = 
  exports.NoopGaugeMetric = 
  exports.NoopUpDownCounterMetric = 
  exports.NoopCounterMetric = 
  exports.NoopMetric = 
  exports.NoopMeter = undefined;

  /**
   * No-operation implementation of a Meter
   * Provides stub implementations for all meter creation methods
   */
  class NoopMeter {
    constructor() {}

    /**
     * Creates a no-op gauge metric
     * @param {string} name - The name of the gauge
     * @param {Object} options - Configuration options
     * @returns {Object} A no-op gauge metric instance
     */
    createGauge(name, options) {
      return exports.NOOP_GAUGE_METRIC;
    }

    /**
     * Creates a no-op histogram metric
     * @param {string} name - The name of the histogram
     * @param {Object} options - Configuration options
     * @returns {Object} A no-op histogram metric instance
     */
    createHistogram(name, options) {
      return exports.NOOP_HISTOGRAM_METRIC;
    }

    /**
     * Creates a no-op counter metric
     * @param {string} name - The name of the counter
     * @param {Object} options - Configuration options
     * @returns {Object} A no-op counter metric instance
     */
    createCounter(name, options) {
      return exports.NOOP_COUNTER_METRIC;
    }

    /**
     * Creates a no-op up-down counter metric
     * @param {string} name - The name of the up-down counter
     * @param {Object} options - Configuration options
     * @returns {Object} A no-op up-down counter metric instance
     */
    createUpDownCounter(name, options) {
      return exports.NOOP_UP_DOWN_COUNTER_METRIC;
    }

    /**
     * Creates a no-op observable gauge metric
     * @param {string} name - The name of the observable gauge
     * @param {Object} options - Configuration options
     * @returns {Object} A no-op observable gauge metric instance
     */
    createObservableGauge(name, options) {
      return exports.NOOP_OBSERVABLE_GAUGE_METRIC;
    }

    /**
     * Creates a no-op observable counter metric
     * @param {string} name - The name of the observable counter
     * @param {Object} options - Configuration options
     * @returns {Object} A no-op observable counter metric instance
     */
    createObservableCounter(name, options) {
      return exports.NOOP_OBSERVABLE_COUNTER_METRIC;
    }

    /**
     * Creates a no-op observable up-down counter metric
     * @param {string} name - The name of the observable up-down counter
     * @param {Object} options - Configuration options
     * @returns {Object} A no-op observable up-down counter metric instance
     */
    createObservableUpDownCounter(name, options) {
      return exports.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC;
    }

    /**
     * Adds a batch observable callback (no-op)
     * @param {Function} callback - The callback function
     * @param {Array} observables - Array of observable metrics
     */
    addBatchObservableCallback(callback, observables) {}

    /**
     * Removes a batch observable callback (no-op)
     * @param {Function} callback - The callback function to remove
     */
    removeBatchObservableCallback(callback) {}
  }
  exports.NoopMeter = NoopMeter;

  /**
   * Base class for all no-op metrics
   */
  class NoopMetric {}
  exports.NoopMetric = NoopMetric;

  /**
   * No-operation counter metric implementation
   */
  class NoopCounterMetric extends NoopMetric {
    /**
     * Adds a value to the counter (no-op)
     * @param {number} value - The value to add
     * @param {Object} attributes - Metric attributes
     */
    add(value, attributes) {}
  }
  exports.NoopCounterMetric = NoopCounterMetric;

  /**
   * No-operation up-down counter metric implementation
   */
  class NoopUpDownCounterMetric extends NoopMetric {
    /**
     * Adds a value to the up-down counter (no-op)
     * @param {number} value - The value to add (can be negative)
     * @param {Object} attributes - Metric attributes
     */
    add(value, attributes) {}
  }
  exports.NoopUpDownCounterMetric = NoopUpDownCounterMetric;

  /**
   * No-operation gauge metric implementation
   */
  class NoopGaugeMetric extends NoopMetric {
    /**
     * Records a value for the gauge (no-op)
     * @param {number} value - The value to record
     * @param {Object} attributes - Metric attributes
     */
    record(value, attributes) {}
  }
  exports.NoopGaugeMetric = NoopGaugeMetric;

  /**
   * No-operation histogram metric implementation
   */
  class NoopHistogramMetric extends NoopMetric {
    /**
     * Records a value for the histogram (no-op)
     * @param {number} value - The value to record
     * @param {Object} attributes - Metric attributes
     */
    record(value, attributes) {}
  }
  exports.NoopHistogramMetric = NoopHistogramMetric;

  /**
   * Base class for all no-op observable metrics
   */
  class NoopObservableMetric {
    /**
     * Adds a callback for the observable metric (no-op)
     * @param {Function} callback - The callback function
     */
    addCallback(callback) {}

    /**
     * Removes a callback for the observable metric (no-op)
     * @param {Function} callback - The callback function to remove
     */
    removeCallback(callback) {}
  }
  exports.NoopObservableMetric = NoopObservableMetric;

  /**
   * No-operation observable counter metric implementation
   */
  class NoopObservableCounterMetric extends NoopObservableMetric {}
  exports.NoopObservableCounterMetric = NoopObservableCounterMetric;

  /**
   * No-operation observable gauge metric implementation
   */
  class NoopObservableGaugeMetric extends NoopObservableMetric {}
  exports.NoopObservableGaugeMetric = NoopObservableGaugeMetric;

  /**
   * No-operation observable up-down counter metric implementation
   */
  class NoopObservableUpDownCounterMetric extends NoopObservableMetric {}
  exports.NoopObservableUpDownCounterMetric = NoopObservableUpDownCounterMetric;

  // Create singleton instances of all no-op metrics
  exports.NOOP_METER = new NoopMeter();
  exports.NOOP_COUNTER_METRIC = new NoopCounterMetric();
  exports.NOOP_GAUGE_METRIC = new NoopGaugeMetric();
  exports.NOOP_HISTOGRAM_METRIC = new NoopHistogramMetric();
  exports.NOOP_UP_DOWN_COUNTER_METRIC = new NoopUpDownCounterMetric();
  exports.NOOP_OBSERVABLE_COUNTER_METRIC = new NoopObservableCounterMetric();
  exports.NOOP_OBSERVABLE_GAUGE_METRIC = new NoopObservableGaugeMetric();
  exports.NOOP_OBSERVABLE_UP_DOWN_COUNTER_METRIC = new NoopObservableUpDownCounterMetric();

  /**
   * Factory function to create a new no-op meter
   * @returns {NoopMeter} A no-op meter instance
   */
  function createNoopMeter() {
    return exports.NOOP_METER;
  }
  exports.createNoopMeter = createNoopMeter;
});
