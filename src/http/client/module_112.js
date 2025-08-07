var _de = he((RSt, QYe) => {
  var {
    InvalidArgumentError: EUn
  } = hi();
  QYe.exports = class e {
    #e;
    constructor(n) {
      this.#e = n;
    }
    static wrap(n) {
      if (n.onRequestStart) {
        return n;
      } else {
        return new e(n);
      }
    }
    onConnect(n, t) {
      return this.#e.onConnect?.(n, t);
    }
    onHeaders(n, t, a, r) {
      return this.#e.onHeaders?.(n, t, a, r);
    }
    onUpgrade(n, t, a) {
      return this.#e.onUpgrade?.(n, t, a);
    }
    onData(n) {
      return this.#e.onData?.(n);
    }
    onComplete(n) {
      return this.#e.onComplete?.(n);
    }
    onError(n) {
      if (!this.#e.onError) {
        throw n;
      }
      return this.#e.onError?.(n);
    }
    onRequestStart(n, t) {
      this.#e.onConnect?.(a => n.abort(a), t);
    }
    onRequestUpgrade(n, t, a, r) {
      let o = [];
      for (let [c, s] of Object.entries(a)) {
        o.push(Buffer.from(c), Array.isArray(s) ? s.map(A => Buffer.from(A)) : Buffer.from(s));
      }
      this.#e.onUpgrade?.(t, o, r);
    }
    onResponseStart(n, t, a, r) {
      let o = [];
      for (let [c, s] of Object.entries(a)) {
        o.push(Buffer.from(c), Array.isArray(s) ? s.map(A => Buffer.from(A)) : Buffer.from(s));
      }
      if (this.#e.onHeaders?.(t, o, () => n.resume(), r) === false) {
        n.pause();
      }
    }
    onResponseData(n, t) {
      if (this.#e.onData?.(t) === false) {
        n.pause();
      }
    }
    onResponseEnd(n, t) {
      let a = [];
      for (let [r, o] of Object.entries(t)) {
        a.push(Buffer.from(r), Array.isArray(o) ? o.map(c => Buffer.from(c)) : Buffer.from(o));
      }
      this.#e.onComplete?.(a);
    }
    onResponseError(n, t) {
      if (!this.#e.onError) {
        throw new EUn("invalid onError method");
      }
      this.#e.onError?.(t);
    }
  };
});
