/**
 * Module 150: MockNotMatchedError - Error class for unmatched mock dispatches
 * 
 * This module exports a custom error class that extends UndiciError
 * for handling cases where mock requests don't match any registered mock dispatches.
 */

var axe = he((MockNotMatchedErrorExports, moduleExports) => {
  var { UndiciError: BaseUndiciError } = hi();
  
  /**
   * Custom error thrown when a mock request doesn't match any registered dispatches
   * Extends the base UndiciError with specific error code and message
   */
  class MockNotMatchedError extends BaseUndiciError {
    constructor(message) {
      super(message);
      this.name = "MockNotMatchedError";
      this.message = message || "The request does not match any registered mock dispatches";
      this.code = "UND_MOCK_ERR_MOCK_NOT_MATCHED";
    }
  }
  
  // Export the error class for use in other modules
  moduleExports.exports = {
    MockNotMatchedError: MockNotMatchedError
  };
});
