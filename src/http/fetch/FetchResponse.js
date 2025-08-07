/**
 * FetchResponse - HTTP Fetch Module
 * Auto-generated stub for fetch API functionality
 */

export default class FetchResponse {
  constructor(options = {}) {
    this.options = options;
    console.warn('FetchResponse is a stub implementation');
  }

  async fetch(input, init) {
    console.warn('FetchResponse.fetch() is not implemented');
    return new Response(null, { status: 200 });
  }

  configure(options) {
    Object.assign(this.options, options);
  }

  reset() {
    this.options = {};
  }
}

export const FETCHRESPONSE_VERSION = '1.0.0-stub';

// For factory.js and polyfill.js
if (path.includes('factory.js')) {
  export function createFetchResponse(options) {
    return new FetchResponse(options);
  }
}

if (path.includes('polyfill.js')) {
  export function polyfillFetch() {
    if (typeof global !== 'undefined' && !global.fetch) {
      global.fetch = (...args) => new FetchResponse().fetch(...args);
    }
  }
}
