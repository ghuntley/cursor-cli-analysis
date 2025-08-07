/**
 * Runtime Setup
 * 
 * This module provides runtime initialization and require functionality
 * for the application's module system.
 */

import { createRequire as K8n } from "node:module";

/**
 * Node.js require function created from the current module URL
 * This enables CommonJS-style require() calls in ES modules
 */
export const wn = K8n(import.meta.url);

/**
 * Creates a require function for a given module URL
 * @param {string} moduleUrl - The module URL to create require for
 * @returns {Function} A require function scoped to the given module
 */
export function createRequireForModule(moduleUrl) {
  return K8n(moduleUrl);
}

/**
 * Gets the default require function for the current module
 * @returns {Function} The default require function
 */
export function getDefaultRequire() {
  return wn;
}

/**
 * Initializes the runtime environment
 * @param {Object} options - Runtime configuration options
 * @returns {Object} Runtime environment object
 */
export function initializeRuntime(options = {}) {
  return {
    require: wn,
    moduleUrl: import.meta.url,
    ...options
  };
}
