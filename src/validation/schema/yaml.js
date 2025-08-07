/**
 * Yaml - Validation Module
 */

export default class Yaml {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Yaml.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const YAML_VERSION = '1.0.0-stub';
