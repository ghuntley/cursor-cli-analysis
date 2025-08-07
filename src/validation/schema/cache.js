/**
 * Cache - Validation Module
 */

export default class Cache {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Cache.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const CACHE_VERSION = '1.0.0-stub';
