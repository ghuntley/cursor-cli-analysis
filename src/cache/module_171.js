var OPe = he((Yzt, YPe) => {
  var eZn = wn("node:assert");
  class HPe {
    #e = false;
    #n;
    #t;
    #a;
    #r;
    constructor(e, n, t) {
      if (typeof e !== "function") {
        throw new TypeError("callback must be a function");
      }
      this.#n = e;
      this.#t = n;
      this.#r = t;
    }
    onRequestStart(e, n) {
      this.#e = false;
      this.#a = n;
    }
    onRequestUpgrade(e, n, t, a) {
      this.#t.onRequestUpgrade?.(e, n, t, a);
    }
    onResponseStart(e, n, t, a) {
      eZn(this.#n != null);
      this.#e = n === 304 || this.#r && n >= 500 && n <= 504;
      this.#n(this.#e, this.#a);
      this.#n = null;
      if (this.#e) {
        return true;
      }
      this.#t.onRequestStart?.(e, this.#a);
      this.#t.onResponseStart?.(e, n, t, a);
    }
    onResponseData(e, n) {
      if (this.#e) {
        return;
      }
      return this.#t.onResponseData?.(e, n);
    }
    onResponseEnd(e, n) {
      if (this.#e) {
        return;
      }
      this.#t.onResponseEnd?.(e, n);
    }
    onResponseError(e, n) {
      if (this.#e) {
        return;
      }
      if (this.#n) {
        this.#n(false);
        this.#n = null;
      }
      if (typeof this.#t.onResponseError === "function") {
        this.#t.onResponseError(e, n);
      } else {
        throw n;
      }
    }
  }
  YPe.exports = HPe;
});
