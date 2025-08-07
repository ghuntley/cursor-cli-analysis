/**
 * Compiler - Validation Module
 */

export default class Compiler {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Compiler.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const COMPILER_VERSION = '1.0.0-stub';
