/**
 * No-operation Context Manager Module
 * 
 * This module provides a no-op implementation of a context manager
 * that doesn't perform any actual context management operations.
 * It's likely used as a fallback or placeholder implementation.
 */
var contextManagerModule = he(exports => {
  // Set up ES module exports
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize the export as undefined
  exports.NoopContextManager = undefined;
  
  // Import the root context utility
  var rootContextUtil = NV();
  
  /**
   * NoopContextManager - A no-operation context manager implementation
   * 
   * This class provides stub implementations of context management methods
   * that don't perform any actual context switching or management.
   */
  class NoopContextManager {
    /**
     * Returns the currently active context
     * Always returns the root context since this is a no-op implementation
     * @returns {Context} The root context
     */
    active() {
      return rootContextUtil.ROOT_CONTEXT;
    }
    
    /**
     * Executes a function within a specified context
     * In this no-op implementation, simply calls the function without context switching
     * 
     * @param {Context} context - The context to execute within (ignored in no-op)
     * @param {Function} fn - The function to execute
     * @param {any} thisArg - The 'this' value for the function call
     * @param {...any} args - Additional arguments to pass to the function
     * @returns {any} The result of the function call
     */
    with(context, fn, thisArg, ...args) {
      return fn.call(thisArg, ...args);
    }
    
    /**
     * Binds a function to a specific context
     * In this no-op implementation, returns the function unchanged
     * 
     * @param {Context} context - The context to bind to (ignored in no-op)
     * @param {Function} fn - The function to bind
     * @returns {Function} The original function unchanged
     */
    bind(context, fn) {
      return fn;
    }
    
    /**
     * Enables the context manager
     * Returns self for method chaining
     * @returns {NoopContextManager} This instance
     */
    enable() {
      return this;
    }
    
    /**
     * Disables the context manager
     * Returns self for method chaining
     * @returns {NoopContextManager} This instance
     */
    disable() {
      return this;
    }
  }
  
  // Export the NoopContextManager class
  exports.NoopContextManager = NoopContextManager;
});
