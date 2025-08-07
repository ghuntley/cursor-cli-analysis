var Mnn = he((vKt, Lnn) => {
  var {
    kForOnEventAttribute: cse,
    kListener: c1e
  } = hy();
  var xnn = Symbol("kCode");
  var vnn = Symbol("kData");
  var Dnn = Symbol("kError");
  var Fnn = Symbol("kMessage");
  var $nn = Symbol("kReason");
  var gT = Symbol("kTarget");
  var Nnn = Symbol("kType");
  var Gnn = Symbol("kWasClean");
  class BC {
    constructor(e) {
      this[gT] = null;
      this[Nnn] = e;
    }
    get target() {
      return this[gT];
    }
    get type() {
      return this[Nnn];
    }
  }
  Object.defineProperty(BC.prototype, "target", {
    enumerable: true
  });
  Object.defineProperty(BC.prototype, "type", {
    enumerable: true
  });
  class bT extends BC {
    constructor(e, n = {}) {
      super(e);
      this[xnn] = n.code === undefined ? 0 : n.code;
      this[$nn] = n.reason === undefined ? "" : n.reason;
      this[Gnn] = n.wasClean === undefined ? false : n.wasClean;
    }
    get code() {
      return this[xnn];
    }
    get reason() {
      return this[$nn];
    }
    get wasClean() {
      return this[Gnn];
    }
  }
  Object.defineProperty(bT.prototype, "code", {
    enumerable: true
  });
  Object.defineProperty(bT.prototype, "reason", {
    enumerable: true
  });
  Object.defineProperty(bT.prototype, "wasClean", {
    enumerable: true
  });
  class sse extends BC {
    constructor(e, n = {}) {
      super(e);
      this[Dnn] = n.error === undefined ? null : n.error;
      this[Fnn] = n.message === undefined ? "" : n.message;
    }
    get error() {
      return this[Dnn];
    }
    get message() {
      return this[Fnn];
    }
  }
  Object.defineProperty(sse.prototype, "error", {
    enumerable: true
  });
  Object.defineProperty(sse.prototype, "message", {
    enumerable: true
  });
  class dfe extends BC {
    constructor(e, n = {}) {
      super(e);
      this[vnn] = n.data === undefined ? null : n.data;
    }
    get data() {
      return this[vnn];
    }
  }
  Object.defineProperty(dfe.prototype, "data", {
    enumerable: true
  });
  var _et = {
    addEventListener(e, n, t = {}) {
      for (let r of this.listeners(e)) {
        if (!t[cse] && r[c1e] === n && !r[cse]) {
          return;
        }
      }
      let a;
      if (e === "message") {
        a = function r(o, c) {
          let s = new dfe("message", {
            data: c ? o : o.toString()
          });
          s[gT] = this;
          ufe(n, this, s);
        };
      } else if (e === "close") {
        a = function r(o, c) {
          let s = new bT("close", {
            code: o,
            reason: c.toString(),
            wasClean: this._closeFrameReceived && this._closeFrameSent
          });
          s[gT] = this;
          ufe(n, this, s);
        };
      } else if (e === "error") {
        a = function r(o) {
          let c = new sse("error", {
            error: o,
            message: o.message
          });
          c[gT] = this;
          ufe(n, this, c);
        };
      } else if (e === "open") {
        a = function r() {
          let o = new BC("open");
          o[gT] = this;
          ufe(n, this, o);
        };
      } else {
        return;
      }
      a[cse] = !!t[cse];
      a[c1e] = n;
      if (t.once) {
        this.once(e, a);
      } else {
        this.on(e, a);
      }
    },
    removeEventListener(e, n) {
      for (let t of this.listeners(e)) {
        if (t[c1e] === n && !t[cse]) {
          this.removeListener(e, t);
          break;
        }
      }
    }
  };
  Lnn.exports = {
    CloseEvent: bT,
    ErrorEvent: sse,
    Event: BC,
    EventTarget: _et,
    MessageEvent: dfe
  };
  function ufe(e, n, t) {
    if (typeof e === "object" && e.handleEvent) {
      e.handleEvent.call(e, t);
    } else {
      e.call(n, t);
    }
  }
});
