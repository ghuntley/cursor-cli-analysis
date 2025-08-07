/**
 * Global This Polyfill Module
 * Provides a cross-environment way to access the global object
 */
var globalThisPolyfill = (function(moduleExports) {
  // Mark this as an ES module
  Object.defineProperty(moduleExports, "__esModule", {
    value: true
  });
  
  // Initialize _globalThis property
  moduleExports._globalThis = undefined;
  
  // Set _globalThis to the appropriate global object
  // Use globalThis if available (modern environments), otherwise fall back to global (Node.js)
  moduleExports._globalThis = typeof globalThis === "object" ? globalThis : global;
  
  return moduleExports;
});
