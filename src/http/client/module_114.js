var FYe = he((YSt, DYe) => {
  var {
    parseHeaders: Z0e
  } = za();
  var {
    InvalidArgumentError: vUn
  } = hi();
  var J0e = Symbol("resume");
  class vYe {
    #e = false;
    #n = null;
    #t = false;
    #a;
    [J0e] = null;
    constructor(e) {
      this.#a = e;
    }
    pause() {
      this.#e = true;
    }
    resume() {
      if (this.#e) {
        this.#e = false;
        this[J0e]?.();
      }
    }
    abort(e) {
      if (!this.#t) {
        this.#t = true;
        this.#n = e;
        this.#a(e);
      }
    }
    get aborted() {
      return this.#t;
    }
    get reason() {
      return this.#n;
    }
    get paused() {
      return this.#e;
    }
  }
  DYe.exports = class e {
    #e;
    #n;
    constructor(n) {
      this.#e = n;
    }
    static unwrap(n) {
      if (!n.onRequestStart) {
        return n;
      } else {
        return new e(n);
      }
    }
    onConnect(n, t) {
      this.#n = new vYe(n);
      this.#e.onRequestStart?.(this.#n, t);
    }
    onUpgrade(n, t, a) {
      this.#e.onRequestUpgrade?.(this.#n, n, Z0e(t), a);
    }
    onHeaders(n, t, a, r) {
      this.#n[J0e] = a;
      this.#e.onResponseStart?.(this.#n, n, Z0e(t), r);
      return !this.#n.paused;
    }
    onData(n) {
      this.#e.onResponseData?.(this.#n, n);
      return !this.#n.paused;
    }
    onComplete(n) {
      this.#e.onResponseEnd?.(this.#n, Z0e(n));
    }
    onError(n) {
      if (!this.#e.onResponseError) {
        throw new vUn("invalid onError method");
      }
      this.#e.onResponseError?.(this.#n, n);
    }
  };
});
