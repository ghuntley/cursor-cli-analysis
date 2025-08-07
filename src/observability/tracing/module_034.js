/**
 * Module for validating keys and values, likely for cookies or similar key-value pairs
 * This appears to be a validation utility that checks format compliance
 */
var cookieValidatorModule = (function(exports) {
  // Mark this module as an ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });
  
  // Initialize exports
  exports.validateValue = exports.validateKey = undefined;
  
  // Character set pattern for valid characters in keys/names
  // Allows underscore, digits, lowercase letters, hyphens, asterisks, and forward slashes
  var validCharacterPattern = "[_0-9a-z-*/]";
  
  // Pattern for standard key format: starts with lowercase letter, 
  // followed by 0-255 valid characters
  var standardKeyPattern = `[a-z]${validCharacterPattern}{0,255}`;
  
  // Pattern for email-like key format: alphanumeric start, 
  // valid chars (max 240), @ symbol, then domain part (max 13 chars)
  var emailKeyPattern = `[a-z0-9]${validCharacterPattern}{0,240}@[a-z]${validCharacterPattern}{0,13}`;
  
  // Combined regex that matches either standard or email-like key patterns
  var keyValidationRegex = new RegExp(`^(?:${standardKeyPattern}|${emailKeyPattern})$`);
  
  // Value validation regex: printable ASCII characters (32-126), 
  // max 255 chars, must not end with space (33-126 for last char)
  var valueValidationRegex = /^[ -~]{0,255}[!-~]$/;
  
  // Pattern to detect invalid characters (comma and equals) in values
  var invalidValueCharacters = /,|=/;
  
  /**
   * Validates a key according to the defined patterns
   * @param {string} key - The key to validate
   * @returns {boolean} - True if key is valid, false otherwise
   */
  function validateKey(key) {
    return keyValidationRegex.test(key);
  }
  
  // Export the validateKey function
  exports.validateKey = validateKey;
  
  /**
   * Validates a value to ensure it meets format requirements
   * @param {string} value - The value to validate
   * @returns {boolean} - True if value is valid, false otherwise
   */
  function validateValue(value) {
    // Value must match the printable ASCII pattern AND not contain comma or equals
    return valueValidationRegex.test(value) && !invalidValueCharacters.test(value);
  }
  
  // Export the validateValue function
  exports.validateValue = validateValue;
  
  return exports;
});
