var sKe = he((Czt, cKe) => {
  var {
    InvalidArgumentError: nxe,
    SocketError: H5n
  } = hi();
  var {
    AsyncResource: Y5n
  } = wn("node:async_hooks");
  var tKe = wn("node:assert");
  var aKe = za();
  var {
    addSignal: O5n,
    removeSignal: iKe
  } = Rie();
  class rKe extends Y5n {
    constructor(e, n) {
      if (!e || typeof e !== "object") {
        throw new nxe("invalid opts");
      }
      if (typeof n !== "function") {
        throw new nxe("invalid callback");
      }
      let {
        signal: t,
        opaque: a,
        responseHeaders: r
      } = e;
      if (t && typeof t.on !== "function" && typeof t.addEventListener !== "function") {
        throw new nxe("signal must be an EventEmitter or EventTarget");
      }
      super("UNDICI_UPGRADE");
      this.responseHeaders = r || null;
      this.opaque = a || null;
      this.callback = n;
      this.abort = null;
      this.context = null;
      O5n(this, t);
    }
    onConnect(e, n) {
      if (this.reason) {
        e(this.reason);
        return;
      }
      tKe(this.callback);
      this.abort = e;
      this.context = null;
    }
    onHeaders() {
      throw new H5n("bad upgrade", null);
    }
    onUpgrade(e, n, t) {
      tKe(e === 101);
      let {
        callback: a,
        opaque: r,
        context: o
      } = this;
      iKe(this);
      this.callback = null;
      let c = this.responseHeaders === "raw" ? aKe.parseRawHeaders(n) : aKe.parseHeaders(n);
      this.runInAsyncScope(a, null, null, {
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
      iKe(this);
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
  function oKe(e, n) {
    if (n === undefined) {
      return new Promise((t, a) => {
        oKe.call(this, e, (r, o) => {
          if (r) {
            return a(r);
          } else {
            return t(o);
          }
        });
      });
    }
    try {
      let t = new rKe(e, n);
      let a = {
        ...e,
        method: e.method || "GET",
        upgrade: e.protocol || "Websocket"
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
  cKe.exports = oKe;
});
