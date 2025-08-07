/**
 * Graphql Schema Factory
 */

export default class GraphqlSchemaFactory {
  constructor(options = {}) {
    this.options = options;
  }

  createGraphqlSchema(definition) {
    return {
      type: 'graphql',
      definition,
      validate: (data) => ({ valid: true, errors: [] })
    };
  }

  fromGraphql(source) {
    return this.createGraphqlSchema(source);
  }
}

export const createGraphqlFactory = (options) => new GraphqlSchemaFactory(options);
