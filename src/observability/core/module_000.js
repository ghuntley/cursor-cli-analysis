/**
 * Module 000: Core Runtime Utilities
 * 
 * This module provides essential runtime utilities including:
 * - ES module interop helpers
 * - Module caching and loading
 * - Symbol disposal patterns for resource management
 * - Property definition utilities
 */

import { createRequire as createNodeRequire } from "node:module";

// Core Object utilities
var createObject = Object.create;
var {
  getPrototypeOf: getObjectPrototype,
  defineProperty: defineObjectProperty,
  getOwnPropertyNames: getObjectPropertyNames
} = Object;
var hasOwnProperty = Object.prototype.hasOwnProperty;

/**
 * Creates an ES module interop wrapper for CommonJS modules
 * Handles both default and named exports properly
 */
var createModuleInterop = (module, isNamedExport, target) => {
  // Create target object with proper prototype chain
  target = module != null ? createObject(getObjectPrototype(module)) : {};
  
  // Handle default export for CommonJS modules
  let result = isNamedExport || !module || !module.__esModule 
    ? defineObjectProperty(target, "default", {
        value: module,
        enumerable: true
      }) 
    : target;
  
  // Copy all named exports
  for (let propertyName of getObjectPropertyNames(module)) {
    if (!hasOwnProperty.call(result, propertyName)) {
      defineObjectProperty(result, propertyName, {
        get: () => module[propertyName],
        enumerable: true
      });
    }
  }
  
  return result;
};

/**
 * Creates a lazy-loaded module factory
 * Ensures module is only executed once and cached
 */
var createLazyModule = (moduleFactory, moduleCache) => () => {
  if (!moduleCache) {
    moduleFactory((moduleCache = { exports: {} }).exports, moduleCache);
  }
  return moduleCache.exports;
};

/**
 * Creates property getters/setters for module exports
 * Used for re-exporting functionality from other modules
 */
var createExportGetters = (targetModule, exportGetters) => {
  for (var exportName in exportGetters) {
    defineObjectProperty(targetModule, exportName, {
      get: exportGetters[exportName],
      enumerable: true,
      configurable: true,
      set: newValue => exportGetters[exportName] = () => newValue
    });
  }
};

/**
 * Creates a lazy-initialized value getter
 * Executes factory function only once and caches result
 */
var createLazyGetter = (factory, cachedValue) => () => {
  if (factory) {
    cachedValue = factory(factory = 0);
  }
  return cachedValue;
};

// Node.js require function for this module
var nodeRequire = createNodeRequire(import.meta.url);

// Symbol disposal patterns for resource management
var DISPOSE_SYMBOL = Symbol.dispose || Symbol.for("Symbol.dispose");
var ASYNC_DISPOSE_SYMBOL = Symbol.asyncDispose || Symbol.for("Symbol.asyncDispose");

/**
 * Registers a resource for disposal using the "using" declaration pattern
 * Supports both sync and async disposal
 */
var registerDisposableResource = (disposalStack, resource, isAsync) => {
  if (resource != null) {
    if (typeof resource !== "object" && typeof resource !== "function") {
      throw TypeError("Object expected to be assigned to \"using\" declaration");
    }
    
    var disposeMethod;
    if (isAsync) {
      disposeMethod = resource[ASYNC_DISPOSE_SYMBOL];
    }
    if (disposeMethod === undefined) {
      disposeMethod = resource[DISPOSE_SYMBOL];
    }
    if (typeof disposeMethod !== "function") {
      throw TypeError("Object not disposable");
    }
    
    disposalStack.push([isAsync, disposeMethod, resource]);
  } else if (isAsync) {
    disposalStack.push([isAsync]);
  }
  
  return resource;
};

/**
 * Executes disposal of all registered resources
 * Handles error suppression during disposal chain
 */
var executeDisposal = (disposalStack, suppressedError, hasError) => {
  // Create SuppressedError constructor if not available
  var SuppressedErrorConstructor = typeof SuppressedError === "function" 
    ? SuppressedError 
    : function (error, suppressed, message, result) {
        result = Error(message);
        result.name = "SuppressedError";
        result.error = error;
        result.suppressed = suppressed;
        return result;
      };
  
  // Error handler that creates suppressed errors
  var handleError = error => suppressedError = hasError 
    ? new SuppressedErrorConstructor(error, suppressedError, "An error was suppressed during disposal") 
    : (hasError = true, error);
  
  // Disposal executor that processes the stack
  var executeNext = continuation => {
    while (continuation = disposalStack.pop()) {
      try {
        var disposalResult = continuation[1] && continuation[1].call(continuation[2]);
        if (continuation[0]) {
          // Async disposal
          return Promise.resolve(disposalResult).then(executeNext, asyncError => {
            handleError(asyncError);
            return executeNext();
          });
        }
      } catch (syncError) {
        handleError(syncError);
      }
    }
    
    if (hasError) {
      throw suppressedError;
    }
  };
  
  return executeNext();
};
