/**
 * Yaml Schema Factory
 */

export default class YamlSchemaFactory {
  constructor(options = {}) {
    this.options = options;
  }

  createYamlSchema(definition) {
    return {
      type: 'yaml',
      definition,
      validate: (data) => ({ valid: true, errors: [] })
    };
  }

  fromYaml(source) {
    return this.createYamlSchema(source);
  }
}

export const createYamlFactory = (options) => new YamlSchemaFactory(options);
