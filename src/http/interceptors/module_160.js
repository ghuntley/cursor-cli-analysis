var Jie = he((Nzt, lPe) => {
  var Xh = wn("node:assert");
  var iOn = _de();
  lPe.exports = class e {
    #e;
    #n = false;
    #t = false;
    #a = false;
    constructor(n) {
      if (typeof n !== "object" || n === null) {
        throw new TypeError("handler must be an object");
      }
      this.#e = iOn.wrap(n);
    }
    onRequestStart(...n) {
      this.#e.onRequestStart?.(...n);
    }
    onRequestUpgrade(...n) {
      Xh(!this.#n);
      Xh(!this.#t);
      return this.#e.onRequestUpgrade?.(...n);
    }
    onResponseStart(...n) {
      Xh(!this.#n);
      Xh(!this.#t);
      Xh(!this.#a);
      this.#a = true;
      return this.#e.onResponseStart?.(...n);
    }
    onResponseData(...n) {
      Xh(!this.#n);
      Xh(!this.#t);
      return this.#e.onResponseData?.(...n);
    }
    onResponseEnd(...n) {
      Xh(!this.#n);
      Xh(!this.#t);
      this.#n = true;
      return this.#e.onResponseEnd?.(...n);
    }
    onResponseError(...n) {
      this.#t = true;
      return this.#e.onResponseError?.(...n);
    }
    onBodySent() {}
  };
});
