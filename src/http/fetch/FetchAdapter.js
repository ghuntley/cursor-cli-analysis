/**
 * FetchAdapter - HTTP Fetch Module
 * Auto-generated stub for fetch API functionality
 */

export default class FetchAdapter {
  constructor(options = {}) {
    this.options = options;
    console.warn('FetchAdapter is a stub implementation');
  }

  async fetch(input, init) {
    console.warn('FetchAdapter.fetch() is not implemented');
    return new Response(null, { status: 200 });
  }

  configure(options) {
    Object.assign(this.options, options);
  }

  reset() {
    this.options = {};
  }
}

export const FETCHADAPTER_VERSION = '1.0.0-stub';

// For factory.js and polyfill.js
if (path.includes('factory.js')) {
  export function createFetchAdapter(options) {
    return new FetchAdapter(options);
  }
}

if (path.includes('polyfill.js')) {
  export function polyfillFetch() {
    if (typeof global !== 'undefined' && !global.fetch) {
      global.fetch = (...args) => new FetchAdapter().fetch(...args);
    }
  }
}
