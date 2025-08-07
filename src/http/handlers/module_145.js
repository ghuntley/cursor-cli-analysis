var KJe = he((Bzt, JJe) => {
  var v5n = wn("node:assert");
  var {
    finished: D5n
  } = wn("node:stream");
  var {
    AsyncResource: F5n
  } = wn("node:async_hooks");
  var {
    InvalidArgumentError: z5,
    InvalidReturnValueError: $5n
  } = hi();
  var Wh = za();
  var {
    addSignal: N5n,
    removeSignal: YJe
  } = Rie();
  function G5n() {}
  class OJe extends F5n {
    constructor(e, n, t) {
      if (!e || typeof e !== "object") {
        throw new z5("invalid opts");
      }
      let {
        signal: a,
        method: r,
        opaque: o,
        body: c,
        onInfo: s,
        responseHeaders: A
      } = e;
      try {
        if (typeof t !== "function") {
          throw new z5("invalid callback");
        }
        if (typeof n !== "function") {
          throw new z5("invalid factory");
        }
        if (a && typeof a.on !== "function" && typeof a.addEventListener !== "function") {
          throw new z5("signal must be an EventEmitter or EventTarget");
        }
        if (r === "CONNECT") {
          throw new z5("invalid method");
        }
        if (s && typeof s !== "function") {
          throw new z5("invalid onInfo callback");
        }
        super("UNDICI_STREAM");
      } catch (l) {
        if (Wh.isStream(c)) {
          Wh.destroy(c.on("error", G5n), l);
        }
        throw l;
      }
      this.responseHeaders = A || null;
      this.opaque = o || null;
      this.factory = n;
      this.callback = t;
      this.res = null;
      this.abort = null;
      this.context = null;
      this.trailers = null;
      this.body = c;
      this.onInfo = s || null;
      if (Wh.isStream(c)) {
        c.on("error", l => {
          this.onError(l);
        });
      }
      N5n(this, a);
    }
    onConnect(e, n) {
      if (this.reason) {
        e(this.reason);
        return;
      }
      v5n(this.callback);
      this.abort = e;
      this.context = n;
    }
    onHeaders(e, n, t, a) {
      let {
        factory: r,
        opaque: o,
        context: c,
        responseHeaders: s
      } = this;
      let A = s === "raw" ? Wh.parseRawHeaders(n) : Wh.parseHeaders(n);
      if (e < 200) {
        if (this.onInfo) {
          this.onInfo({
            statusCode: e,
            headers: A
          });
        }
        return;
      }
      this.factory = null;
      if (r === null) {
        return;
      }
      let l = this.runInAsyncScope(r, null, {
        statusCode: e,
        headers: A,
        opaque: o,
        context: c
      });
      if (!l || typeof l.write !== "function" || typeof l.end !== "function" || typeof l.on !== "function") {
        throw new $5n("expected Writable");
      }
      D5n(l, {
        readable: false
      }, g => {
        let {
          callback: b,
          res: f,
          opaque: h,
          trailers: y,
          abort: w
        } = this;
        this.res = null;
        if (g || !f.readable) {
          Wh.destroy(f, g);
        }
        this.callback = null;
        this.runInAsyncScope(b, null, g || null, {
          opaque: h,
          trailers: y
        });
        if (g) {
          w();
        }
      });
      l.on("drain", t);
      this.res = l;
      return (l.writableNeedDrain !== undefined ? l.writableNeedDrain : l._writableState?.needDrain) !== true;
    }
    onData(e) {
      let {
        res: n
      } = this;
      if (n) {
        return n.write(e);
      } else {
        return true;
      }
    }
    onComplete(e) {
      let {
        res: n
      } = this;
      YJe(this);
      if (!n) {
        return;
      }
      this.trailers = Wh.parseHeaders(e);
      n.end();
    }
    onError(e) {
      let {
        res: n,
        callback: t,
        opaque: a,
        body: r
      } = this;
      YJe(this);
      this.factory = null;
      if (n) {
        this.res = null;
        Wh.destroy(n, e);
      } else if (t) {
        this.callback = null;
        queueMicrotask(() => {
          this.runInAsyncScope(t, null, e, {
            opaque: a
          });
        });
      }
      if (r) {
        this.body = null;
        Wh.destroy(r, e);
      }
    }
  }
  function ZJe(e, n, t) {
    if (t === undefined) {
      return new Promise((a, r) => {
        ZJe.call(this, e, n, (o, c) => {
          if (o) {
            return r(o);
          } else {
            return a(c);
          }
        });
      });
    }
    try {
      let a = new OJe(e, n, t);
      this.dispatch(e, a);
    } catch (a) {
      if (typeof t !== "function") {
        throw a;
      }
      let r = e?.opaque;
      queueMicrotask(() => t(a, {
        opaque: r
      }));
    }
  }
  JJe.exports = ZJe;
});
