var nKe = he((_zt, eKe) => {
  var {
    Readable: TJe,
    Duplex: L5n,
    PassThrough: M5n
  } = wn("node:stream");
  var q5n = wn("node:assert");
  var {
    AsyncResource: j5n
  } = wn("node:async_hooks");
  var {
    InvalidArgumentError: Hie,
    InvalidReturnValueError: U5n,
    RequestAbortedError: exe
  } = hi();
  var ab = za();
  var {
    addSignal: S5n,
    removeSignal: z5n
  } = Rie();
  function PJe() {}
  var R5 = Symbol("resume");
  class WJe extends TJe {
    constructor() {
      super({
        autoDestroy: true
      });
      this[R5] = null;
    }
    _read() {
      let {
        [R5]: e
      } = this;
      if (e) {
        this[R5] = null;
        e();
      }
    }
    _destroy(e, n) {
      this._read();
      n(e);
    }
  }
  class XJe extends TJe {
    constructor(e) {
      super({
        autoDestroy: true
      });
      this[R5] = e;
    }
    _read() {
      this[R5]();
    }
    _destroy(e, n) {
      if (!e && !this._readableState.endEmitted) {
        e = new exe();
      }
      n(e);
    }
  }
  class VJe extends j5n {
    constructor(e, n) {
      if (!e || typeof e !== "object") {
        throw new Hie("invalid opts");
      }
      if (typeof n !== "function") {
        throw new Hie("invalid handler");
      }
      let {
        signal: t,
        method: a,
        opaque: r,
        onInfo: o,
        responseHeaders: c
      } = e;
      if (t && typeof t.on !== "function" && typeof t.addEventListener !== "function") {
        throw new Hie("signal must be an EventEmitter or EventTarget");
      }
      if (a === "CONNECT") {
        throw new Hie("invalid method");
      }
      if (o && typeof o !== "function") {
        throw new Hie("invalid onInfo callback");
      }
      super("UNDICI_PIPELINE");
      this.opaque = r || null;
      this.responseHeaders = c || null;
      this.handler = n;
      this.abort = null;
      this.context = null;
      this.onInfo = o || null;
      this.req = new WJe().on("error", PJe);
      this.ret = new L5n({
        readableObjectMode: e.objectMode,
        autoDestroy: true,
        read: () => {
          let {
            body: s
          } = this;
          if (s?.resume) {
            s.resume();
          }
        },
        write: (s, A, l) => {
          let {
            req: p
          } = this;
          if (p.push(s, A) || p._readableState.destroyed) {
            l();
          } else {
            p[R5] = l;
          }
        },
        destroy: (s, A) => {
          let {
            body: l,
            req: p,
            res: g,
            ret: b,
            abort: f
          } = this;
          if (!s && !b._readableState.endEmitted) {
            s = new exe();
          }
          if (f && s) {
            f();
          }
          ab.destroy(l, s);
          ab.destroy(p, s);
          ab.destroy(g, s);
          z5n(this);
          A(s);
        }
      }).on("prefinish", () => {
        let {
          req: s
        } = this;
        s.push(null);
      });
      this.res = null;
      S5n(this, t);
    }
    onConnect(e, n) {
      let {
        res: t
      } = this;
      if (this.reason) {
        e(this.reason);
        return;
      }
      q5n(!t, "pipeline cannot be retried");
      this.abort = e;
      this.context = n;
    }
    onHeaders(e, n, t) {
      let {
        opaque: a,
        handler: r,
        context: o
      } = this;
      if (e < 200) {
        if (this.onInfo) {
          let s = this.responseHeaders === "raw" ? ab.parseRawHeaders(n) : ab.parseHeaders(n);
          this.onInfo({
            statusCode: e,
            headers: s
          });
        }
        return;
      }
      this.res = new XJe(t);
      let c;
      try {
        this.handler = null;
        let s = this.responseHeaders === "raw" ? ab.parseRawHeaders(n) : ab.parseHeaders(n);
        c = this.runInAsyncScope(r, null, {
          statusCode: e,
          headers: s,
          opaque: a,
          body: this.res,
          context: o
        });
      } catch (s) {
        this.res.on("error", PJe);
        throw s;
      }
      if (!c || typeof c.on !== "function") {
        throw new U5n("expected Readable");
      }
      c.on("data", s => {
        let {
          ret: A,
          body: l
        } = this;
        if (!A.push(s) && l.pause) {
          l.pause();
        }
      }).on("error", s => {
        let {
          ret: A
        } = this;
        ab.destroy(A, s);
      }).on("end", () => {
        let {
          ret: s
        } = this;
        s.push(null);
      }).on("close", () => {
        let {
          ret: s
        } = this;
        if (!s._readableState.ended) {
          ab.destroy(s, new exe());
        }
      });
      this.body = c;
    }
    onData(e) {
      let {
        res: n
      } = this;
      return n.push(e);
    }
    onComplete(e) {
      let {
        res: n
      } = this;
      n.push(null);
    }
    onError(e) {
      let {
        ret: n
      } = this;
      this.handler = null;
      ab.destroy(n, e);
    }
  }
  function R5n(e, n) {
    try {
      let t = new VJe(e, n);
      this.dispatch({
        ...e,
        body: t.req
      }, t);
      return t.ret;
    } catch (t) {
      return new M5n().destroy(t);
    }
  }
  eKe.exports = R5n;
});
