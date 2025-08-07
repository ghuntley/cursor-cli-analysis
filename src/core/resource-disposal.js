/**
 * Resource Disposal Functions
 * 
 * This module provides utilities for managing resource disposal using
 * the "using" keyword pattern and proper cleanup of disposable resources.
 */

import { P8n, T8n } from './symbols.js';

/**
 * Registers a disposable resource for cleanup
 * @param {Array} e - Disposal stack to add the resource to
 * @param {any} n - The resource to dispose (must implement disposal symbols)
 * @param {boolean} t - Whether to use async disposal
 * @returns {any} The original resource
 */
export const rL = (e, n, t) => {
  if (n != null) {
    if (typeof n !== "object" && typeof n !== "function") {
      throw TypeError("Object expected to be assigned to \"using\" declaration");
    }
    var a;
    if (t) {
      a = n[T8n];
    }
    if (a === undefined) {
      a = n[P8n];
    }
    if (typeof a !== "function") {
      throw TypeError("Object not disposable");
    }
    e.push([t, a, n]);
  } else if (t) {
    e.push([t]);
  }
  return n;
};

/**
 * Executes disposal of all resources in the disposal stack
 * @param {Array} e - Disposal stack containing resources to dispose
 * @param {Error} n - Current suppressed error
 * @param {boolean} t - Whether an error has been suppressed
 * @returns {Promise|void} Promise if async disposal is needed, void otherwise
 */
export const oL = (e, n, t) => {
  var a = typeof SuppressedError === "function" ? SuppressedError : function (c, s, A, l) {
    l = Error(A);
    l.name = "SuppressedError";
    l.error = c;
    l.suppressed = s;
    return l;
  };
  var r = c => n = t ? new a(c, n, "An error was suppressed during disposal") : (t = true, c);
  var o = c => {
    while (c = e.pop()) {
      try {
        var s = c[1] && c[1].call(c[2]);
        if (c[0]) {
          return Promise.resolve(s).then(o, A => {
            r(A);
            return o();
          });
        }
      } catch (A) {
        r(A);
      }
    }
    if (t) {
      throw n;
    }
  };
  return o();
};

/**
 * Creates a disposable resource wrapper
 * @param {any} resource - The resource to wrap
 * @param {Function} disposeFn - Function to call when disposing the resource
 * @param {boolean} isAsync - Whether disposal is asynchronous
 * @returns {Object} Disposable wrapper with appropriate disposal symbols
 */
export function createDisposable(resource, disposeFn, isAsync = false) {
  const disposable = { resource };
  
  if (isAsync) {
    disposable[T8n] = disposeFn;
  } else {
    disposable[P8n] = disposeFn;
  }
  
  return disposable;
}

/**
 * Creates a disposal stack for managing multiple disposable resources
 * @returns {Object} Disposal stack with add and dispose methods
 */
export function createDisposalStack() {
  const stack = [];
  
  return {
    add(resource, isAsync = false) {
      return rL(stack, resource, isAsync);
    },
    
    dispose() {
      return oL(stack);
    },
    
    get length() {
      return stack.length;
    }
  };
}
