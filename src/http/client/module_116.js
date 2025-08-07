var hie = he((ZSt, MYe) => {
  var MUn = wn("node:net");
  var GYe = wn("node:assert");
  var LYe = za();
  var {
    InvalidArgumentError: qUn
  } = hi();
  var P0e;
  var T0e;
  if (global.FinalizationRegistry && !process.env.NODE_V8_COVERAGE && !process.env.UNDICI_NO_FG) {
    T0e = class e {
      constructor(n) {
        this._maxCachedSessions = n;
        this._sessionCache = new Map();
        this._sessionRegistry = new global.FinalizationRegistry(t => {
          if (this._sessionCache.size < this._maxCachedSessions) {
            return;
          }
          let a = this._sessionCache.get(t);
          if (a !== undefined && a.deref() === undefined) {
            this._sessionCache.delete(t);
          }
        });
      }
      get(n) {
        let t = this._sessionCache.get(n);
        if (t) {
          return t.deref();
        } else {
          return null;
        }
      }
      set(n, t) {
        if (this._maxCachedSessions === 0) {
          return;
        }
        this._sessionCache.set(n, new WeakRef(t));
        this._sessionRegistry.register(t, n);
      }
    };
  } else {
    T0e = class e {
      constructor(n) {
        this._maxCachedSessions = n;
        this._sessionCache = new Map();
      }
      get(n) {
        return this._sessionCache.get(n);
      }
      set(n, t) {
        if (this._maxCachedSessions === 0) {
          return;
        }
        if (this._sessionCache.size >= this._maxCachedSessions) {
          let {
            value: a
          } = this._sessionCache.keys().next();
          this._sessionCache.delete(a);
        }
        this._sessionCache.set(n, t);
      }
    };
  }
  function jUn({
    allowH2: e,
    maxCachedSessions: n,
    socketPath: t,
    timeout: a,
    session: r,
    ...o
  }) {
    if (n != null && (!Number.isInteger(n) || n < 0)) {
      throw new qUn("maxCachedSessions must be a positive integer or zero");
    }
    let c = {
      path: t,
      ...o
    };
    let s = new T0e(n == null ? 100 : n);
    a = a == null ? 10000 : a;
    e = e ?? false;
    return function A({
      hostname: l,
      host: p,
      protocol: g,
      port: b,
      servername: f,
      localAddress: h,
      httpSocket: y
    }, w) {
      let C;
      if (g === "https:") {
        if (!P0e) {
          P0e = wn("node:tls");
        }
        f = f || c.servername || LYe.getServerName(p) || null;
        let I = f || l;
        GYe(I);
        let M = r || s.get(I) || null;
        b = b || 443;
        C = P0e.connect({
          highWaterMark: 16384,
          ...c,
          servername: f,
          session: M,
          localAddress: h,
          ALPNProtocols: e ? ["http/1.1", "h2"] : ["http/1.1"],
          socket: y,
          port: b,
          host: l
        });
        C.on("session", function (v) {
          s.set(I, v);
        });
      } else {
        GYe(!y, "httpSocket can only be sent on TLS update");
        b = b || 80;
        C = MUn.connect({
          highWaterMark: 65536,
          ...c,
          localAddress: h,
          port: b,
          host: l
        });
      }
      if (c.keepAlive == null || c.keepAlive) {
        let I = c.keepAliveInitialDelay === undefined ? 60000 : c.keepAliveInitialDelay;
        C.setKeepAlive(true, I);
      }
      let Q = LYe.setupConnectTimeout(new WeakRef(C), {
        timeout: a,
        hostname: l,
        port: b
      });
      C.setNoDelay(true).once(g === "https:" ? "secureConnect" : "connect", function () {
        queueMicrotask(Q);
        if (w) {
          let I = w;
          w = null;
          I(null, this);
        }
      }).on("error", function (I) {
        queueMicrotask(Q);
        if (w) {
          let M = w;
          w = null;
          M(I);
        }
      });
      return C;
    };
  }
  MYe.exports = jUn;
});
