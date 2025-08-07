/**
 * Resolver - Validation Module
 */

export default class Resolver {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Resolver.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const RESOLVER_VERSION = '1.0.0-stub';
