/**
 * TraceState implementation module
 * Handles W3C Trace Context trace state functionality
 */
var traceStateModule = he(exports => {
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  exports.TraceStateImpl = undefined;
  
  // Import validation utilities
  var validationUtils = uLe();
  
  // Constants for trace state limits
  var MAX_MEMBER_COUNT = 32;     // Maximum number of trace state members
  var MAX_HEADER_LENGTH = 512;   // Maximum length of trace state header
  var MEMBER_SEPARATOR = ",";    // Separator between trace state members
  var KEY_VALUE_SEPARATOR = "="; // Separator between key and value in a member
  
  /**
   * Implementation of W3C Trace Context TraceState
   * Manages a collection of key-value pairs that travel with a trace
   */
  class TraceStateImpl {
    /**
     * Creates a new TraceState instance
     * @param {string} traceStateHeader - Optional trace state header string to parse
     */
    constructor(traceStateHeader) {
      this._internalState = new Map();
      if (traceStateHeader) {
        this._parseTraceStateHeader(traceStateHeader);
      }
    }
    
    /**
     * Sets a key-value pair in the trace state
     * @param {string} key - The key to set
     * @param {string} value - The value to set
     * @returns {TraceStateImpl} A new TraceState instance with the key-value pair added
     */
    set(key, value) {
      let clonedTraceState = this._cloneTraceState();
      
      // Remove existing entry if it exists to update its position
      if (clonedTraceState._internalState.has(key)) {
        clonedTraceState._internalState.delete(key);
      }
      
      // Add the new key-value pair
      clonedTraceState._internalState.set(key, value);
      return clonedTraceState;
    }
    
    /**
     * Removes a key from the trace state
     * @param {string} key - The key to remove
     * @returns {TraceStateImpl} A new TraceState instance with the key removed
     */
    unset(key) {
      let clonedTraceState = this._cloneTraceState();
      clonedTraceState._internalState.delete(key);
      return clonedTraceState;
    }
    
    /**
     * Gets the value for a specific key
     * @param {string} key - The key to look up
     * @returns {string|undefined} The value associated with the key, or undefined if not found
     */
    get(key) {
      return this._internalState.get(key);
    }
    
    /**
     * Serializes the trace state to a string format
     * @returns {string} The serialized trace state header
     */
    serialize() {
      return this._getKeysInOrder().reduce((membersList, key) => {
        membersList.push(key + KEY_VALUE_SEPARATOR + this.get(key));
        return membersList;
      }, []).join(MEMBER_SEPARATOR);
    }
    
    /**
     * Parses a trace state header string into the internal state
     * @param {string} traceStateHeader - The trace state header to parse
     * @private
     */
    _parseTraceStateHeader(traceStateHeader) {
      // Check if header exceeds maximum length
      if (traceStateHeader.length > MAX_HEADER_LENGTH) {
        return;
      }
      
      // Parse the trace state header
      // Split by comma, reverse to maintain proper order, then process each member
      this._internalState = traceStateHeader.split(MEMBER_SEPARATOR).reverse().reduce((stateMap, member) => {
        let trimmedMember = member.trim();
        let separatorIndex = trimmedMember.indexOf(KEY_VALUE_SEPARATOR);
        
        if (separatorIndex !== -1) {
          let key = trimmedMember.slice(0, separatorIndex);
          let value = trimmedMember.slice(separatorIndex + 1, member.length);
          
          // Validate key and value before adding to state
          if (validationUtils.validateKey(key) && validationUtils.validateValue(value)) {
            stateMap.set(key, value);
          }
        }
        
        return stateMap;
      }, new Map());
      
      // Enforce maximum member count limit
      if (this._internalState.size > MAX_MEMBER_COUNT) {
        this._internalState = new Map(
          Array.from(this._internalState.entries())
            .reverse()
            .slice(0, MAX_MEMBER_COUNT)
        );
      }
    }
    
    /**
     * Gets all keys in the correct order (reverse of insertion order)
     * @returns {string[]} Array of keys in proper order
     * @private
     */
    _getKeysInOrder() {
      return Array.from(this._internalState.keys()).reverse();
    }
    
    /**
     * Creates a clone of the current trace state
     * @returns {TraceStateImpl} A new TraceState instance with the same internal state
     * @private
     */
    _cloneTraceState() {
      let clonedInstance = new TraceStateImpl();
      clonedInstance._internalState = new Map(this._internalState);
      return clonedInstance;
    }
  }
  
  // Export the TraceStateImpl class
  exports.TraceStateImpl = TraceStateImpl;
});
