import util from "util";

const __filename = "/home/runner/_work/everysphere/everysphere/node_modules/.pnpm/sqlite3@5.1.7/node_modules/sqlite3/lib/trace.js";

/**
 * Extends a method with enhanced error stack traces
 * @param {Object} target - The target object containing the method to extend
 * @param {string} methodName - The name of the method to extend
 * @param {number} [callbackIndex] - The index of the callback parameter (default: -1, meaning last parameter)
 */
function extendTrace(target, methodName, callbackIndex) {
  const originalMethod = target[methodName];
  
  target[methodName] = function () {
    const error = new Error();
    const methodCall = target.constructor.name + "#" + methodName + "(" + 
      Array.prototype.slice.call(arguments).map(function (arg) {
        return util.inspect(arg, false, 0);
      }).join(", ") + ")";
    
    if (typeof callbackIndex === "undefined") {
      callbackIndex = -1;
    }
    
    if (callbackIndex < 0) {
      callbackIndex += arguments.length;
    }
    
    const originalCallback = arguments[callbackIndex];
    
    if (typeof arguments[callbackIndex] === "function") {
      arguments[callbackIndex] = function enhancedCallback() {
        const callbackError = arguments[0];
        
        if (callbackError && callbackError.stack && !callbackError.__augmented) {
          callbackError.stack = filterStackTrace(callbackError).join('\n');
          callbackError.stack += '\n--> in ' + methodCall;
          callbackError.stack += '\n' + filterStackTrace(error).slice(1).join('\n');
          callbackError.__augmented = true;
        }
        
        return originalCallback.apply(this, arguments);
      };
    }
    
    return originalMethod.apply(this, arguments);
  };
}

/**
 * Filters the stack trace to remove internal trace utility frames
 * @param {Error} error - The error object with stack trace
 * @returns {Array<string>} Filtered stack trace lines
 */
function filterStackTrace(error) {
  return error.stack.split('\n').filter(function (line) {
    return line.indexOf(__filename) < 0;
  });
}

export { extendTrace };
