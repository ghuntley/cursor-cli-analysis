/**
 * OpenTelemetry Propagation API Module
 * Provides context propagation functionality for distributed tracing
 */
var PropagationAPIModule = he(exports => {
  // Export configuration
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  exports.PropagationAPI = undefined;

  // Import dependencies
  var globalRegistry = Rk();                    // Global registry for API instances
  var noopPropagator = HLe();                  // No-op text map propagator
  var textMapHelpers = xke();                  // Text map getter/setter helpers
  var baggageContext = JLe();                  // Baggage context management
  var baggageUtils = bke();                    // Baggage utility functions
  var diagnostics = Hk();                      // Diagnostics API
  
  // Constants
  var PROPAGATION_API_NAME = "propagation";
  var defaultNoopPropagator = new noopPropagator.NoopTextMapPropagator();

  /**
   * PropagationAPI class - Singleton implementation for context propagation
   * Manages the injection and extraction of context across service boundaries
   */
  class PropagationAPI {
    constructor() {
      // Bind baggage management methods
      this.createBaggage = baggageUtils.createBaggage;
      this.getBaggage = baggageContext.getBaggage;
      this.getActiveBaggage = baggageContext.getActiveBaggage;
      this.setBaggage = baggageContext.setBaggage;
      this.deleteBaggage = baggageContext.deleteBaggage;
    }

    /**
     * Get singleton instance of PropagationAPI
     * @returns {PropagationAPI} The singleton instance
     */
    static getInstance() {
      if (!this._instance) {
        this._instance = new PropagationAPI();
      }
      return this._instance;
    }

    /**
     * Set the global text map propagator
     * @param {TextMapPropagator} propagator - The propagator to register globally
     * @returns {boolean} True if registration was successful
     */
    setGlobalPropagator(propagator) {
      return globalRegistry.registerGlobal(
        PROPAGATION_API_NAME, 
        propagator, 
        diagnostics.DiagAPI.instance()
      );
    }

    /**
     * Inject context into a carrier using the global propagator
     * @param {Context} context - The context to inject
     * @param {any} carrier - The carrier object to inject context into
     * @param {TextMapSetter} setter - Optional text map setter (defaults to defaultTextMapSetter)
     * @returns {void}
     */
    inject(context, carrier, setter = textMapHelpers.defaultTextMapSetter) {
      return this._getGlobalPropagator().inject(context, carrier, setter);
    }

    /**
     * Extract context from a carrier using the global propagator
     * @param {Context} context - The context to extract into
     * @param {any} carrier - The carrier object to extract context from
     * @param {TextMapGetter} getter - Optional text map getter (defaults to defaultTextMapGetter)
     * @returns {Context} The extracted context
     */
    extract(context, carrier, getter = textMapHelpers.defaultTextMapGetter) {
      return this._getGlobalPropagator().extract(context, carrier, getter);
    }

    /**
     * Get the list of fields that will be used by the propagator
     * @returns {string[]} Array of field names
     */
    fields() {
      return this._getGlobalPropagator().fields();
    }

    /**
     * Disable the global propagator by unregistering it
     * @returns {void}
     */
    disable() {
      globalRegistry.unregisterGlobal(PROPAGATION_API_NAME, diagnostics.DiagAPI.instance());
    }

    /**
     * Get the current global propagator, fallback to no-op if none registered
     * @returns {TextMapPropagator} The global propagator or no-op propagator
     * @private
     */
    _getGlobalPropagator() {
      return globalRegistry.getGlobal(PROPAGATION_API_NAME) || defaultNoopPropagator;
    }
  }

  // Export the PropagationAPI class
  exports.PropagationAPI = PropagationAPI;
});
