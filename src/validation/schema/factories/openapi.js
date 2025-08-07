/**
 * Openapi Schema Factory
 */

export default class OpenapiSchemaFactory {
  constructor(options = {}) {
    this.options = options;
  }

  createOpenapiSchema(definition) {
    return {
      type: 'openapi',
      definition,
      validate: (data) => ({ valid: true, errors: [] })
    };
  }

  fromOpenapi(source) {
    return this.createOpenapiSchema(source);
  }
}

export const createOpenapiFactory = (options) => new OpenapiSchemaFactory(options);
