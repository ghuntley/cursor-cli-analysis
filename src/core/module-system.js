/**
 * Module System Core Functions
 * 
 * This module contains the core functions for handling module loading,
 * property binding, and module exports in the application.
 */

/**
 * Object utility functions from the original deobfuscated code
 */
const Y8n = Object.create;
const {
  getPrototypeOf: O8n,
  defineProperty: pke,
  getOwnPropertyNames: Z8n
} = Object;
const J8n = Object.prototype.hasOwnProperty;

/**
 * Creates a module namespace with default export handling
 * @param {any} e - The module to wrap
 * @param {boolean} n - Whether to force default export
 * @param {any} t - Optional target object
 * @returns {Object} Namespace object with proper exports
 */
export const nt = (e, n, t) => {
  t = e != null ? Y8n(O8n(e)) : {};
  let a = n || !e || !e.__esModule ? pke(t, "default", {
    value: e,
    enumerable: true
  }) : t;
  for (let r of Z8n(e)) {
    if (!J8n.call(a, r)) {
      pke(a, r, {
        get: () => e[r],
        enumerable: true
      });
    }
  }
  return a;
};

/**
 * Creates a lazy module loader that caches exports
 * @param {Function} e - Module initialization function
 * @param {Object} n - Module exports cache
 * @returns {Function} Loader function that returns cached exports
 */
export const he = (e, n) => () => {
  if (!n) {
    e((n = {
      exports: {}
    }).exports, n);
  }
  return n.exports;
};

/**
 * Defines getter/setter properties on target object
 * @param {Object} e - Target object
 * @param {Object} n - Properties to define
 */
export const $e = (e, n) => {
  for (var t in n) {
    pke(e, t, {
      get: n[t],
      enumerable: true,
      configurable: true,
      set: a => n[t] = () => a
    });
  }
};

/**
 * Creates a lazy initialization function
 * @param {Function} e - Initialization function
 * @param {any} n - Cached result
 * @returns {Function} Function that initializes once and returns cached result
 */
export const G = (e, n) => () => {
  if (e) {
    n = e(e = 0);
  }
  return n;
};
