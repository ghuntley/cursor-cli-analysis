/**
 * Builder - Validation Module
 */

export default class Builder {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Builder.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const BUILDER_VERSION = '1.0.0-stub';
