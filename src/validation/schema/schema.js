/**
 * Schema - Validation Module
 */

export default class Schema {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Schema.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const SCHEMA_VERSION = '1.0.0-stub';
