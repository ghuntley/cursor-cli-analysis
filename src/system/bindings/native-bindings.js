import fs from "fs";
import path from "path";
import { fileUriToPath } from "../files/uri-converter.js";

const join = path.join;
const dirname = path.dirname;

// File existence check with fallbacks
const fileExists = fs.accessSync && function (filePath) {
  try {
    fs.accessSync(filePath);
  } catch (error) {
    return false;
  }
  return true;
} || fs.existsSync || path.existsSync;

// Default configuration for bindings
const defaultConfig = {
  arrow: process.env.NODE_BINDINGS_ARROW || " → ",
  compiled: process.env.NODE_BINDINGS_COMPILED_DIR || "compiled",
  platform: process.platform,
  arch: process.arch,
  nodePreGyp: "node-v" + process.versions.modules + "-" + process.platform + "-" + process.arch,
  version: process.versions.node,
  bindings: "bindings.node",
  try: [
    ["module_root", "build", "bindings"],
    ["module_root", "build", "Debug", "bindings"],
    ["module_root", "build", "Release", "bindings"],
    ["module_root", "out", "Debug", "bindings"],
    ["module_root", "Debug", "bindings"],
    ["module_root", "out", "Release", "bindings"],
    ["module_root", "Release", "bindings"],
    ["module_root", "build", "default", "bindings"],
    ["module_root", "compiled", "version", "platform", "arch", "bindings"],
    ["module_root", "addon-build", "release", "install-root", "bindings"],
    ["module_root", "addon-build", "debug", "install-root", "bindings"],
    ["module_root", "addon-build", "default", "install-root", "bindings"],
    ["module_root", "lib", "binding", "nodePreGyp", "bindings"]
  ]
};

/**
 * Main bindings function that attempts to load a native module
 * @param {string|object} options - Binding name or configuration object
 * @returns {any} The loaded native module
 * @throws {Error} If the bindings file cannot be located
 */
function loadBindings(options) {
  if (typeof options === "string") {
    options = { bindings: options };
  } else if (!options) {
    options = {};
  }

  // Merge with default configuration
  Object.keys(defaultConfig).forEach(function (key) {
    if (!(key in options)) {
      options[key] = defaultConfig[key];
    }
  });

  // Set module root if not provided
  if (!options.module_root) {
    options.module_root = getModuleRoot(getCallerFileName());
  }

  // Ensure .node extension
  if (path.extname(options.bindings) !== ".node") {
    options.bindings += ".node";
  }

  // Use appropriate require function
  const requireFunc = typeof __webpack_require__ === "function" ? __non_webpack_require__ : require;
  const attemptedPaths = [];
  let moduleExports;
  let resolvedPath;

  // Try each path configuration
  for (let i = 0; i < options.try.length; i++) {
    const pathTemplate = options.try[i];
    const attemptPath = join.apply(null, pathTemplate.map(function (segment) {
      return options[segment] || segment;
    }));
    
    attemptedPaths.push(attemptPath);
    
    try {
      resolvedPath = options.path ? requireFunc.resolve(attemptPath) : requireFunc(attemptPath);
      
      if (!options.path) {
        resolvedPath.path = attemptPath;
      }
      
      return resolvedPath;
    } catch (error) {
      if (error.code !== "MODULE_NOT_FOUND" && 
          error.code !== "QUALIFIED_PATH_RESOLUTION_FAILED" && 
          !/not find/i.test(error.message)) {
        throw error;
      }
    }
  }

  // Create comprehensive error message
  const errorMessage = `Could not locate the bindings file. Tried:\n${
    attemptedPaths.map(function (attemptPath) {
      return options.arrow + attemptPath;
    }).join('\n')
  }`;
  
  const error = new Error(errorMessage);
  error.tries = attemptedPaths;
  throw error;
}

/**
 * Gets the filename of the calling module
 * @param {string} [requiredFileName] - Optional required filename to match
 * @returns {string} The caller's filename
 */
loadBindings.getFileName = function getFileName(requiredFileName) {
  const originalPrepare = Error.prepareStackTrace;
  const originalLimit = Error.stackTraceLimit;
  const errorObj = {};
  let callerFileName;

  Error.stackTraceLimit = 10;
  Error.prepareStackTrace = function (error, structuredStackTrace) {
    for (let i = 0; i < structuredStackTrace.length; i++) {
      callerFileName = structuredStackTrace[i].getFileName();
      
      if (callerFileName !== __filename) {
        if (requiredFileName) {
          if (callerFileName !== requiredFileName) {
            return;
          }
        } else {
          return;
        }
      }
    }
  };

  Error.captureStackTrace(errorObj);
  errorObj.stack; // Force stack trace generation

  Error.prepareStackTrace = originalPrepare;
  Error.stackTraceLimit = originalLimit;

  // Handle file:// URLs
  const fileProtocol = "file://";
  if (callerFileName.indexOf(fileProtocol) === 0) {
    callerFileName = fileUriToPath(callerFileName);
  }

  return callerFileName;
};

/**
 * Finds the module root directory by looking for package.json or node_modules
 * @param {string} fileName - Starting filename to search from
 * @returns {string} The module root directory path
 * @throws {Error} If module root cannot be found
 */
loadBindings.getRoot = function getRoot(fileName) {
  let currentPath = dirname(fileName);
  let previousPath;

  while (true) {
    if (currentPath === ".") {
      currentPath = process.cwd();
    }

    if (fileExists(join(currentPath, "package.json")) || 
        fileExists(join(currentPath, "node_modules"))) {
      return currentPath;
    }

    if (previousPath === currentPath) {
      throw new Error(`Could not find module root given file: "${fileName}". Do you have a \`package.json\` file?`);
    }

    previousPath = currentPath;
    currentPath = join(currentPath, "..");
  }
};

function getCallerFileName() {
  return loadBindings.getFileName();
}

export default loadBindings;
export { loadBindings };
