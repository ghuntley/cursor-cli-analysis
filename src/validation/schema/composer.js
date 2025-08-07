/**
 * Composer - Validation Module
 */

export default class Composer {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Composer.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const COMPOSER_VERSION = '1.0.0-stub';
