/**
 * Json Validator
 */

export default class JsonValidator {
  constructor(schema, options = {}) {
    this.schema = schema;
    this.options = options;
  }

  validate(data) {
    console.warn('JsonValidator.validate() is a stub implementation');
    return {
      valid: true,
      errors: [],
      warnings: []
    };
  }

  async validateAsync(data) {
    return this.validate(data);
  }

  getSchema() {
    return this.schema;
  }

  setSchema(schema) {
    this.schema = schema;
  }
}

export const createJsonValidator = (schema, options) => new JsonValidator(schema, options);
