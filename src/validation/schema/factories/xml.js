/**
 * Xml Schema Factory
 */

export default class XmlSchemaFactory {
  constructor(options = {}) {
    this.options = options;
  }

  createXmlSchema(definition) {
    return {
      type: 'xml',
      definition,
      validate: (data) => ({ valid: true, errors: [] })
    };
  }

  fromXml(source) {
    return this.createXmlSchema(source);
  }
}

export const createXmlFactory = (options) => new XmlSchemaFactory(options);
