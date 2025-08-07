/**
 * Xml Validator
 */

export default class XmlValidator {
  constructor(schema, options = {}) {
    this.schema = schema;
    this.options = options;
  }

  validate(data) {
    console.warn('XmlValidator.validate() is a stub implementation');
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

export const createXmlValidator = (schema, options) => new XmlValidator(schema, options);
