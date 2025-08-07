/**
 * Graphql - Validation Module
 */

export default class Graphql {
  constructor(options = {}) {
    this.options = options;
  }

  validate(data) {
    console.warn('Graphql.validate() is not implemented');
    return { valid: true, errors: [] };
  }
}

export const GRAPHQL_VERSION = '1.0.0-stub';
