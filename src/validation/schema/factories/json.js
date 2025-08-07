/**
 * Json Schema Factory
 */

export default class JsonSchemaFactory {
  constructor(options = {}) {
    this.options = options;
  }

  createJsonSchema(definition) {
    return {
      type: 'json',
      definition,
      validate: (data) => ({ valid: true, errors: [] })
    };
  }

  fromJson(source) {
    return this.createJsonSchema(source);
  }
}

export const createJsonFactory = (options) => new JsonSchemaFactory(options);
