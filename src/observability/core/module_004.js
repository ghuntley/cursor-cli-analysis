/**
 * Module wrapper that provides ES6 module compatibility and export functionality
 * This appears to be a CommonJS to ES6 module adapter
 */
var moduleExports = he(exports => {
  
  /**
   * Creates property bindings between objects, supporting both modern and legacy environments
   * @param {Object} target - The target object to bind properties to
   * @param {Object} source - The source object to bind properties from
   * @param {string} sourceKey - The key in the source object
   * @param {string} targetKey - The key in the target object (defaults to sourceKey)
   */
  var createBinding = exports && exports.__createBinding || (Object.create ? 
    function (target, source, sourceKey, targetKey = sourceKey) {
      // Modern approach using Object.defineProperty for getter-based binding
      Object.defineProperty(target, targetKey, {
        enumerable: true,
        get: function () {
          return source[sourceKey];
        }
      });
    } : 
    function (target, source, sourceKey, targetKey = sourceKey) {
      // Legacy approach using direct property assignment
      target[targetKey] = source[sourceKey];
    }
  );
  
  /**
   * Exports all properties from a module except 'default'
   * Similar to 'export * from "module"' syntax
   * @param {Object} sourceModule - The module to export from
   * @param {Object} targetExports - The target exports object
   */
  var exportStar = exports && exports.__exportStar || function (sourceModule, targetExports) {
    for (var propertyName in sourceModule) {
      // Skip 'default' export and properties that already exist in target
      if (propertyName !== "default" && !Object.prototype.hasOwnProperty.call(targetExports, propertyName)) {
        createBinding(targetExports, sourceModule, propertyName);
      }
    }
  };
  
  // Mark this module as an ES6 module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Export all properties from Q6e module
  exportStar(Q6e(), exports);
});
