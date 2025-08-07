/**
 * JsonSchema - Validation Module
 */

export default class JsonSchema {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('JsonSchema.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const JSONSCHEMA_VERSION = '1.0.0-stub';
