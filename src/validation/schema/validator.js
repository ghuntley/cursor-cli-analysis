/**
 * Validator - Validation Module
 */

export default class Validator {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Validator.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const VALIDATOR_VERSION = '1.0.0-stub';
