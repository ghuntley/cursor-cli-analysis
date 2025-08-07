var EPe = he((jzt, kPe) => {
  var {
    InvalidArgumentError: uOn,
    RequestAbortedError: dOn
  } = hi();
  var gOn = Jie();
  class CPe extends gOn {
    #e = 1048576;
    #n = false;
    #t = 0;
    #a = null;
    aborted = false;
    reason = false;
    constructor({
      maxSize: e,
      signal: n
    }, t) {
      if (e != null && (!Number.isFinite(e) || e < 1)) {
        throw new uOn("maxSize must be a number greater than 0");
      }
      super(t);
      this.#e = e ?? this.#e;
    }
    #r(e) {
      this.aborted = true;
      this.reason = e;
    }
    onRequestStart(e, n) {
      e.abort = this.#r.bind(this);
      this.#a = e;
      return super.onRequestStart(e, n);
    }
    onResponseStart(e, n, t, a) {
      let r = t["content-length"];
      if (r != null && r > this.#e) {
        throw new dOn(`Response size (${r}) larger than maxSize (${this.#e})`);
      }
      if (this.aborted === true) {
        return true;
      }
      return super.onResponseStart(e, n, t, a);
    }
    onResponseError(e, n) {
      if (this.#n) {
        return;
      }
      n = this.#a.reason ?? n;
      super.onResponseError(e, n);
    }
    onResponseData(e, n) {
      this.#t = this.#t + n.length;
      if (this.#t >= this.#e) {
        this.#n = true;
        if (this.aborted === true) {
          super.onResponseError(e, this.reason);
        } else {
          super.onResponseEnd(e, {});
        }
      }
      return true;
    }
    onResponseEnd(e, n) {
      if (this.#n) {
        return;
      }
      if (this.#a.aborted === true) {
        super.onResponseError(e, this.reason);
        return;
      }
      super.onResponseEnd(e, n);
    }
  }
  function bOn({
    maxSize: e
  } = {
    maxSize: 1048576
  }) {
    return n => {
      return function t(a, r) {
        let {
          dumpMaxSize: o = e
        } = a;
        let c = new CPe({
          maxSize: o,
          signal: a.signal
        }, r);
        return n(a, c);
      };
    };
  }
  kPe.exports = bOn;
});
