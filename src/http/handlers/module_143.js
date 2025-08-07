var SJe = he((yzt, VIe) => {
  var C5n = wn("node:assert");
  var {
    AsyncResource: k5n
  } = wn("node:async_hooks");
  var {
    Readable: E5n
  } = qJe();
  var {
    InvalidArgumentError: U5,
    RequestAbortedError: jJe
  } = hi();
  var Ku = za();
  function age() {}
  class XIe extends k5n {
    constructor(e, n) {
      if (!e || typeof e !== "object") {
        throw new U5("invalid opts");
      }
      let {
        signal: t,
        method: a,
        opaque: r,
        body: o,
        onInfo: c,
        responseHeaders: s,
        highWaterMark: A
      } = e;
      try {
        if (typeof n !== "function") {
          throw new U5("invalid callback");
        }
        if (A && (typeof A !== "number" || A < 0)) {
          throw new U5("invalid highWaterMark");
        }
        if (t && typeof t.on !== "function" && typeof t.addEventListener !== "function") {
          throw new U5("signal must be an EventEmitter or EventTarget");
        }
        if (a === "CONNECT") {
          throw new U5("invalid method");
        }
        if (c && typeof c !== "function") {
          throw new U5("invalid onInfo callback");
        }
        super("UNDICI_REQUEST");
      } catch (l) {
        if (Ku.isStream(o)) {
          Ku.destroy(o.on("error", age), l);
        }
        throw l;
      }
      this.method = a;
      this.responseHeaders = s || null;
      this.opaque = r || null;
      this.callback = n;
      this.res = null;
      this.abort = null;
      this.body = o;
      this.trailers = {};
      this.context = null;
      this.onInfo = c || null;
      this.highWaterMark = A;
      this.reason = null;
      this.removeAbortListener = null;
      if (t?.aborted) {
        this.reason = t.reason ?? new jJe();
      } else if (t) {
        this.removeAbortListener = Ku.addAbortListener(t, () => {
          this.reason = t.reason ?? new jJe();
          if (this.res) {
            Ku.destroy(this.res.on("error", age), this.reason);
          } else if (this.abort) {
            this.abort(this.reason);
          }
        });
      }
    }
    onConnect(e, n) {
      if (this.reason) {
        e(this.reason);
        return;
      }
      C5n(this.callback);
      this.abort = e;
      this.context = n;
    }
    onHeaders(e, n, t, a) {
      let {
        callback: r,
        opaque: o,
        abort: c,
        context: s,
        responseHeaders: A,
        highWaterMark: l
      } = this;
      let p = A === "raw" ? Ku.parseRawHeaders(n) : Ku.parseHeaders(n);
      if (e < 200) {
        if (this.onInfo) {
          this.onInfo({
            statusCode: e,
            headers: p
          });
        }
        return;
      }
      let g = A === "raw" ? Ku.parseHeaders(n) : p;
      let b = g["content-type"];
      let f = g["content-length"];
      let h = new E5n({
        resume: t,
        abort: c,
        contentType: b,
        contentLength: this.method !== "HEAD" && f ? Number(f) : null,
        highWaterMark: l
      });
      if (this.removeAbortListener) {
        h.on("close", this.removeAbortListener);
        this.removeAbortListener = null;
      }
      this.callback = null;
      this.res = h;
      if (r !== null) {
        this.runInAsyncScope(r, null, null, {
          statusCode: e,
          headers: p,
          trailers: this.trailers,
          opaque: o,
          body: h,
          context: s
        });
      }
    }
    onData(e) {
      return this.res.push(e);
    }
    onComplete(e) {
      Ku.parseHeaders(e, this.trailers);
      this.res.push(null);
    }
    onError(e) {
      let {
        res: n,
        callback: t,
        body: a,
        opaque: r
      } = this;
      if (t) {
        this.callback = null;
        queueMicrotask(() => {
          this.runInAsyncScope(t, null, e, {
            opaque: r
          });
        });
      }
      if (n) {
        this.res = null;
        queueMicrotask(() => {
          Ku.destroy(n.on("error", age), e);
        });
      }
      if (a) {
        this.body = null;
        if (Ku.isStream(a)) {
          a.on("error", age);
          Ku.destroy(a, e);
        }
      }
      if (this.removeAbortListener) {
        this.removeAbortListener();
        this.removeAbortListener = null;
      }
    }
  }
  function UJe(e, n) {
    if (n === undefined) {
      return new Promise((t, a) => {
        UJe.call(this, e, (r, o) => {
          if (r) {
            return a(r);
          } else {
            return t(o);
          }
        });
      });
    }
    try {
      let t = new XIe(e, n);
      this.dispatch(e, t);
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
  VIe.exports = UJe;
  VIe.exports.RequestHandler = XIe;
});
