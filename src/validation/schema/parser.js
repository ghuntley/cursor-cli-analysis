/**
 * Parser - Validation Module
 */

export default class Parser {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Parser.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const PARSER_VERSION = '1.0.0-stub';
