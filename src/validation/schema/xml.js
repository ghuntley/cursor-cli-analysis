/**
 * Xml - Validation Module
 */

export default class Xml {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Xml.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const XML_VERSION = '1.0.0-stub';
