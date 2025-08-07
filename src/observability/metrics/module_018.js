/**
 * Value Type Enumeration Module
 * Defines value types for numeric data
 */
var valueTypeModule = he(exports => {
  // Mark as ES module
  Object.defineProperty(exports, "__esModule", {
    value: true
  });

  // Initialize ValueType property
  exports.ValueType = undefined;

  // Define ValueType enumeration
  var ValueType;
  
  // IIFE to populate the ValueType enum
  (function (valueTypeEnum) {
    // Integer value type
    valueTypeEnum[valueTypeEnum.INT = 0] = "INT";
    
    // Double/floating point value type
    valueTypeEnum[valueTypeEnum.DOUBLE = 1] = "DOUBLE";
  })(ValueType = exports.ValueType ||= {});
});
