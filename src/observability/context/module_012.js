var BaggageModule = he(exports => {
  // Set up ES module exports
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  exports.BaggageImpl = undefined;
  
  /**
   * BaggageImpl - Implementation of a baggage system for storing key-value pairs
   * with metadata. Provides immutable operations for managing entries.
   */
  class BaggageImpl {
    /**
     * Creates a new BaggageImpl instance
     * @param {Map|Array} entries - Optional initial entries as Map or array of [key, value] pairs
     */
    constructor(entries) {
      // Initialize internal entries map with provided entries or empty map
      this._entries = entries ? new Map(entries) : new Map();
    }
    
    /**
     * Retrieves a copy of the entry for the given key
     * @param {string} key - The key to look up
     * @returns {Object|undefined} A copy of the entry object, or undefined if not found
     */
    getEntry(key) {
      let entry = this._entries.get(key);
      if (!entry) {
        return;
      }
      // Return a shallow copy to prevent external modification
      return Object.assign({}, entry);
    }
    
    /**
     * Gets all entries as an array of [key, value] pairs
     * @returns {Array} Array of [key, entry] tuples
     */
    getAllEntries() {
      return Array.from(this._entries.entries()).map(([key, entry]) => [key, entry]);
    }
    
    /**
     * Creates a new BaggageImpl instance with the specified entry added/updated
     * @param {string} key - The key for the entry
     * @param {Object} entry - The entry object to store
     * @returns {BaggageImpl} New BaggageImpl instance with the entry set
     */
    setEntry(key, entry) {
      // Create new instance with current entries
      let newBaggage = new BaggageImpl(this._entries);
      // Set the new entry
      newBaggage._entries.set(key, entry);
      return newBaggage;
    }
    
    /**
     * Creates a new BaggageImpl instance with the specified entry removed
     * @param {string} key - The key of the entry to remove
     * @returns {BaggageImpl} New BaggageImpl instance with the entry removed
     */
    removeEntry(key) {
      // Create new instance with current entries
      let newBaggage = new BaggageImpl(this._entries);
      // Remove the specified entry
      newBaggage._entries.delete(key);
      return newBaggage;
    }
    
    /**
     * Creates a new BaggageImpl instance with multiple entries removed
     * @param {...string} keys - The keys of the entries to remove
     * @returns {BaggageImpl} New BaggageImpl instance with the entries removed
     */
    removeEntries(...keys) {
      // Create new instance with current entries
      let newBaggage = new BaggageImpl(this._entries);
      // Remove each specified entry
      for (let key of keys) {
        newBaggage._entries.delete(key);
      }
      return newBaggage;
    }
    
    /**
     * Creates a new empty BaggageImpl instance
     * @returns {BaggageImpl} New empty BaggageImpl instance
     */
    clear() {
      return new BaggageImpl();
    }
  }
  
  // Export the BaggageImpl class
  exports.BaggageImpl = BaggageImpl;
});
