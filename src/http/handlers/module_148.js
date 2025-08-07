var dKe = he((kzt, uKe) => {
  var Z5n = wn("node:assert");
  var {
    AsyncResource: J5n
  } = wn("node:async_hooks");
  var {
    InvalidArgumentError: txe,
    SocketError: K5n
  } = hi();
  var AKe = za();
  var {
    addSignal: P5n,
    removeSignal: lKe
  } = Rie();
  class pKe extends J5n {
    constructor(e, n) {
      if (!e || typeof e !== "object") {
        throw new txe("invalid opts");
      }
      if (typeof n !== "function") {
        throw new txe("invalid callback");
      }
      let {
        signal: t,
        opaque: a,
        responseHeaders: r
      } = e;
      if (t && typeof t.on !== "function" && typeof t.addEventListener !== "function") {
        throw new txe("signal must be an EventEmitter or EventTarget");
      }
      super("UNDICI_CONNECT");
      this.opaque = a || null;
      this.responseHeaders = r || null;
      this.callback = n;
      this.abort = null;
      P5n(this, t);
    }
    onConnect(e, n) {
      if (this.reason) {
        e(this.reason);
        return;
      }
      Z5n(this.callback);
      this.abort = e;
      this.context = n;
    }
    onHeaders() {
      throw new K5n("bad connect", null);
    }
    onUpgrade(e, n, t) {
      let {
        callback: a,
        opaque: r,
        context: o
      } = this;
      lKe(this);
      this.callback = null;
      let c = n;
      if (c != null) {
        c = this.responseHeaders === "raw" ? AKe.parseRawHeaders(n) : AKe.parseHeaders(n);
      }
      this.runInAsyncScope(a, null, null, {
        statusCode: e,
        headers: c,
        socket: t,
        opaque: r,
        context: o
      });
    }
    onError(e) {
      let {
        callback: n,
        opaque: t
      } = this;
      lKe(this);
      if (n) {
        this.callback = null;
        queueMicrotask(() => {
          this.runInAsyncScope(n, null, e, {
            opaque: t
          });
        });
      }
    }
  }
  function mKe(e, n) {
    if (n === undefined) {
      return new Promise((t, a) => {
        mKe.call(this, e, (r, o) => {
          if (r) {
            return a(r);
          } else {
            return t(o);
          }
        });
      });
    }
    try {
      let t = new pKe(e, n);
      let a = {
        ...e,
        method: "CONNECT"
      };
      this.dispatch(a, t);
    } catch (t) {
      if (typeof n !== "function") {
        throw t;
      }
      let a = e?.opaque;
      queueMicrotask(() => n(t, {
        opaque: a
      }));
    }
  }
  uKe.exports = mKe;
});
