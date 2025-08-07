/**
 * Module exporter with ES6 and CommonJS compatibility
 * 
 * This module provides utilities for creating bindings and exporting all
 * properties from one module to another, with fallbacks for older environments.
 */
var moduleExporter = (function(exports) {
  /**
   * Creates a property binding on the target object that references
   * a property from the source object. Uses Object.defineProperty when
   * available, otherwise falls back to direct assignment.
   * 
   * @param {Object} target - The object to create the binding on
   * @param {Object} source - The source object containing the property
   * @param {string} sourceKey - The property key on the source object
   * @param {string} targetKey - The property key on the target object (defaults to sourceKey)
   */
  var createBinding = exports && exports.__createBinding || (Object.create ? 
    function(target, source, sourceKey, targetKey = sourceKey) {
      Object.defineProperty(target, targetKey, {
        enumerable: true,
        get: function() {
          return source[sourceKey];
        }
      });
    } : 
    function(target, source, sourceKey, targetKey = sourceKey) {
      target[targetKey] = source[sourceKey];
    }
  );

  /**
   * Exports all enumerable properties from the source object to the target object,
   * excluding the 'default' property to avoid conflicts with ES6 default exports.
   * 
   * @param {Object} source - The source object to export from
   * @param {Object} target - The target object to export to
   */
  var exportAllProperties = exports && exports.__exportStar || function(source, target) {
    for (var propertyKey in source) {
      if (propertyKey !== "default" && !Object.prototype.hasOwnProperty.call(target, propertyKey)) {
        createBinding(target, source, propertyKey);
      }
    }
  };

  // Mark this module as an ES6 module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Export all properties from the imported module E6e
  exportAllProperties(E6e(), exports);
});
