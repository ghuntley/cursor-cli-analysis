var rve = he((d7t, iXe) => {
  var {
    webidl: Zge
  } = ys();
  var {
    validateCloseCodeAndReason: rTn
  } = r8();
  var {
    kConstruct: tXe
  } = yr();
  var {
    kEnumerableProperty: aXe
  } = za();
  class c8 extends DOMException {
    #e;
    #n;
    constructor(e = "", n = undefined) {
      e = Zge.converters.DOMString(e, "WebSocketError", "message");
      super(e, "WebSocketError");
      if (n === tXe) {
        return;
      } else if (n !== null) {
        n = Zge.converters.WebSocketCloseInfo(n);
      }
      let t = n.closeCode ?? null;
      let a = n.reason ?? "";
      rTn(t, a);
      if (a.length !== 0 && t === null) {
        t = 1000;
      }
      this.#e = t;
      this.#n = a;
    }
    get closeCode() {
      return this.#e;
    }
    get reason() {
      return this.#n;
    }
    static createUnvalidatedWebSocketError(e, n, t) {
      let a = new c8(e, tXe);
      a.#e = n;
      a.#n = t;
      return a;
    }
  }
  var {
    createUnvalidatedWebSocketError: oTn
  } = c8;
  delete c8.createUnvalidatedWebSocketError;
  Object.defineProperties(c8.prototype, {
    closeCode: aXe,
    reason: aXe,
    [Symbol.toStringTag]: {
      value: "WebSocketError",
      writable: false,
      enumerable: false,
      configurable: true
    }
  });
  Zge.is.WebSocketError = Zge.util.MakeTypeAssertion(c8);
  iXe.exports = {
    WebSocketError: c8,
    createUnvalidatedWebSocketError: oTn
  };
});
