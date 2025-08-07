/**
 * FetchInterceptor - HTTP Fetch Module
 * Auto-generated stub for fetch API functionality
 */

export default class FetchInterceptor {
  constructor(options = {}) {
    this.options = options;
    console.warn('FetchInterceptor is a stub implementation');
  }

  async fetch(input, init) {
    console.warn('FetchInterceptor.fetch() is not implemented');
    return new Response(null, { status: 200 });
  }

  configure(options) {
    Object.assign(this.options, options);
  }

  reset() {
    this.options = {};
  }
}

export const FETCHINTERCEPTOR_VERSION = '1.0.0-stub';

// For factory.js and polyfill.js
if (path.includes('factory.js')) {
  export function createFetchInterceptor(options) {
    return new FetchInterceptor(options);
  }
}

if (path.includes('polyfill.js')) {
  export function polyfillFetch() {
    if (typeof global !== 'undefined' && !global.fetch) {
      global.fetch = (...args) => new FetchInterceptor().fetch(...args);
    }
  }
}
