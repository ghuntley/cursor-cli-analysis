/**
 * FetchUpload - HTTP Fetch Module
 * Auto-generated stub for fetch API functionality
 */

export default class FetchUpload {
  constructor(options = {}) {
    this.options = options;
    console.warn('FetchUpload is a stub implementation');
  }

  async fetch(input, init) {
    console.warn('FetchUpload.fetch() is not implemented');
    return new Response(null, { status: 200 });
  }

  configure(options) {
    Object.assign(this.options, options);
  }

  reset() {
    this.options = {};
  }
}

export const FETCHUPLOAD_VERSION = '1.0.0-stub';

// For factory.js and polyfill.js
if (path.includes('factory.js')) {
  export function createFetchUpload(options) {
    return new FetchUpload(options);
  }
}

if (path.includes('polyfill.js')) {
  export function polyfillFetch() {
    if (typeof global !== 'undefined' && !global.fetch) {
      global.fetch = (...args) => new FetchUpload().fetch(...args);
    }
  }
}
