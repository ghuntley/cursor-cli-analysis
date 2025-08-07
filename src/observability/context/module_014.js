/**
 * Baggage utilities module
 * Provides functionality for creating and managing OpenTelemetry baggage objects
 * and handling baggage entry metadata
 */
var bke = he(baggageExports => {
  // Define module as ES Module
  Object.defineProperty(baggageExports, "__esModule", {
    value: true
  });
  
  // Initialize exported functions as undefined
  baggageExports.baggageEntryMetadataFromString = baggageExports.createBaggage = undefined;
  
  // Import required dependencies
  var diagApi = Hk();           // Diagnostic API
  var baggageImpl = T6e();      // Baggage implementation
  var baggageSymbols = V6e();   // Baggage symbols and constants
  
  // Get the diagnostic API instance for error logging
  var diagnosticLogger = diagApi.DiagAPI.instance();
  
  /**
   * Creates a new baggage object from an optional entries object
   * @param {Object} entries - Optional object containing key-value pairs to initialize baggage
   * @returns {BaggageImpl} A new baggage implementation instance
   */
  function createBaggage(entries = {}) {
    return new baggageImpl.BaggageImpl(new Map(Object.entries(entries)));
  }
  
  // Export the createBaggage function
  baggageExports.createBaggage = createBaggage;
  
  /**
   * Creates baggage entry metadata from a string value
   * @param {string} metadataString - The metadata string to convert
   * @returns {Object} Metadata object with toString method and type symbol
   */
  function baggageEntryMetadataFromString(metadataString) {
    // Validate input parameter
    if (typeof metadataString !== "string") {
      diagnosticLogger.error(`Cannot create baggage metadata from unknown type: ${typeof metadataString}`);
      metadataString = "";
    }
    
    // Return metadata object with type symbol and toString method
    return {
      __TYPE__: baggageSymbols.baggageEntryMetadataSymbol,
      toString() {
        return metadataString;
      }
    };
  }
  
  // Export the baggageEntryMetadataFromString function
  baggageExports.baggageEntryMetadataFromString = baggageEntryMetadataFromString;
});
