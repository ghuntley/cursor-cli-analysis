/**
 * Openapi - Validation Module
 */

export default class Openapi {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Openapi.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const OPENAPI_VERSION = '1.0.0-stub';
