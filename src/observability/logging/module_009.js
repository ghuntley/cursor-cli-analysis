/**
 * Diagnostic logging level enumeration module
 * Defines different levels of logging for diagnostic purposes
 */
var diagnosticModule = he(moduleExports => {
  // Set up ES module exports
  Object.defineProperty(moduleExports, "__esModule", {
    value: true
  });
  
  // Initialize DiagLogLevel export
  moduleExports.DiagLogLevel = undefined;
  
  var DiagLogLevel;
  
  /**
   * Diagnostic logging levels enumeration
   * Defines severity levels for diagnostic logging from most restrictive (NONE) to most verbose (ALL)
   */
  (function (logLevel) {
    // No logging
    logLevel[logLevel.NONE = 0] = "NONE";
    
    // Error level - critical issues only
    logLevel[logLevel.ERROR = 30] = "ERROR";
    
    // Warning level - potential issues
    logLevel[logLevel.WARN = 50] = "WARN";
    
    // Info level - general information
    logLevel[logLevel.INFO = 60] = "INFO";
    
    // Debug level - detailed debugging information
    logLevel[logLevel.DEBUG = 70] = "DEBUG";
    
    // Verbose level - extensive detailed output
    logLevel[logLevel.VERBOSE = 80] = "VERBOSE";
    
    // All levels - maximum logging
    logLevel[logLevel.ALL = 9999] = "ALL";
  })(DiagLogLevel = moduleExports.DiagLogLevel ||= {});
});
