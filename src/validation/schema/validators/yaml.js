/**
 * Yaml Validator
 */

export default class YamlValidator {
  constructor(schema, options = {}) {
    this.schema = schema;
    this.options = options;
  }

  validate(data) {
    console.warn('YamlValidator.validate() is a stub implementation');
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

export const createYamlValidator = (schema, options) => new YamlValidator(schema, options);
