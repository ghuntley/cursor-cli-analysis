/**
 * Registry - Validation Module
 */

export default class Registry {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Registry.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const REGISTRY_VERSION = '1.0.0-stub';
