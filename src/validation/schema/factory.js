/**
 * Factory - Validation Module
 */

export default class Factory {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Factory.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const FACTORY_VERSION = '1.0.0-stub';
