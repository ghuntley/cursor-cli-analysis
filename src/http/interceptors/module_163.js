var wPe = he((Mzt, yPe) => {
  var lOn = Jie();
  var {
    ResponseError: pOn
  } = hi();
  class hPe extends lOn {
    #e;
    #n;
    #t;
    #a;
    #r;
    constructor(e, {
      handler: n
    }) {
      super(n);
    }
    #i(e) {
      return (this.#n ?? "").indexOf(e) === 0;
    }
    onRequestStart(e, n) {
      this.#e = 0;
      this.#n = null;
      this.#t = null;
      this.#a = null;
      this.#r = "";
      return super.onRequestStart(e, n);
    }
    onResponseStart(e, n, t, a) {
      this.#e = n;
      this.#a = t;
      this.#n = t["content-type"];
      if (this.#e < 400) {
        return super.onResponseStart(e, n, t, a);
      }
      if (this.#i("application/json") || this.#i("text/plain")) {
        this.#t = new TextDecoder("utf-8");
      }
    }
    onResponseData(e, n) {
      if (this.#e < 400) {
        return super.onResponseData(e, n);
      }
      this.#r += this.#t?.decode(n, {
        stream: true
      }) ?? "";
    }
    onResponseEnd(e, n) {
      if (this.#e >= 400) {
        this.#r += this.#t?.decode(undefined, {
          stream: false
        }) ?? "";
        if (this.#i("application/json")) {
          try {
            this.#r = JSON.parse(this.#r);
          } catch {}
        }
        let t;
        let a = Error.stackTraceLimit;
        Error.stackTraceLimit = 0;
        try {
          t = new pOn("Response Error", this.#e, {
            body: this.#r,
            headers: this.#a
          });
        } finally {
          Error.stackTraceLimit = a;
        }
        super.onResponseError(e, t);
      } else {
        super.onResponseEnd(e, n);
      }
    }
    onResponseError(e, n) {
      super.onResponseError(e, n);
    }
  }
  yPe.exports = () => {
    return e => {
      return function n(t, a) {
        return e(t, new hPe(t, {
          handler: a
        }));
      };
    };
  };
});
