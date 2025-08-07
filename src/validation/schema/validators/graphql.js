/**
 * Graphql Validator
 */

export default class GraphqlValidator {
  constructor(schema, options = {}) {
    this.schema = schema;
    this.options = options;
  }

  validate(data) {
    console.warn('GraphqlValidator.validate() is a stub implementation');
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

export const createGraphqlValidator = (schema, options) => new GraphqlValidator(schema, options);
