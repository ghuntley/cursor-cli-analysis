/**
 * Context Management Module
 * Provides functionality for creating and managing execution contexts
 * with key-value storage and immutable updates
 */
var NV = he(contextExports => {
  Object.defineProperty(contextExports, "__esModule", {
    value: true
  });
  
  // Export declarations
  contextExports.ROOT_CONTEXT = contextExports.createContextKey = undefined;
  
  /**
   * Creates a unique context key using Symbol.for
   * @param {string} keyName - The name for the context key
   * @returns {Symbol} A symbol that can be used as a context key
   */
  function createContextKey(keyName) {
    return Symbol.for(keyName);
  }
  
  contextExports.createContextKey = createContextKey;
  
  /**
   * Context class for managing key-value pairs in an immutable way
   * Each operation returns a new context instance rather than modifying the current one
   */
  class Context {
    /**
     * Creates a new Context instance
     * @param {Map} existingContext - Optional existing context map to copy from
     */
    constructor(existingContext) {
      const self = this;
      
      // Initialize the internal context map
      self._currentContext = existingContext ? new Map(existingContext) : new Map();
      
      /**
       * Gets a value from the context by key
       * @param {Symbol} key - The context key to look up
       * @returns {*} The value associated with the key, or undefined if not found
       */
      self.getValue = (key) => {
        return self._currentContext.get(key);
      };
      
      /**
       * Sets a value in the context (immutable operation)
       * @param {Symbol} key - The context key to set
       * @param {*} value - The value to associate with the key
       * @returns {Context} A new Context instance with the updated value
       */
      self.setValue = (key, value) => {
        const newContext = new Context(self._currentContext);
        newContext._currentContext.set(key, value);
        return newContext;
      };
      
      /**
       * Deletes a value from the context (immutable operation)
       * @param {Symbol} key - The context key to delete
       * @returns {Context} A new Context instance with the key removed
       */
      self.deleteValue = (key) => {
        const newContext = new Context(self._currentContext);
        newContext._currentContext.delete(key);
        return newContext;
      };
    }
  }
  
  // Create and export the root context instance
  contextExports.ROOT_CONTEXT = new Context();
});
