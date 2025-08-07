/**
 * Openapi Validator
 */

export default class OpenapiValidator {
  constructor(schema, options = {}) {
    this.schema = schema;
    this.options = options;
  }

  validate(data) {
    console.warn('OpenapiValidator.validate() is a stub implementation');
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

export const createOpenapiValidator = (schema, options) => new OpenapiValidator(schema, options);
