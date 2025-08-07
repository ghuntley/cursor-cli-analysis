/**
 * Disposal Symbols
 * 
 * This module exports the disposal symbols used for resource cleanup
 * and disposal patterns in the application.
 */

/**
 * Symbol for synchronous disposal
 * Uses the standard Symbol.dispose if available, otherwise creates a symbol
 * with the same well-known symbol key
 */
export const P8n = Symbol.dispose || Symbol.for("Symbol.dispose");

/**
 * Symbol for asynchronous disposal
 * Uses the standard Symbol.asyncDispose if available, otherwise creates a symbol
 * with the same well-known symbol key
 */
export const T8n = Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose");

/**
 * Convenience exports with more descriptive names
 */
export const DISPOSE_SYMBOL = P8n;
export const ASYNC_DISPOSE_SYMBOL = T8n;
