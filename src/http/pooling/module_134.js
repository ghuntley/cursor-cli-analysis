var L5 = he((lzt, qZe) => {
  var {
    PoolBase: bHn,
    kClients: Jde,
    kNeedDrain: fHn,
    kAddClient: hHn,
    kGetDispatcher: yHn,
    kRemoveClient: wHn
  } = qIe();
  var BHn = O2();
  var {
    InvalidArgumentError: jIe
  } = hi();
  var NZe = za();
  var {
    kUrl: GZe
  } = yr();
  var _Hn = hie();
  var Kde = Symbol("options");
  var UIe = Symbol("connections");
  var LZe = Symbol("factory");
  function CHn(e, n) {
    return new BHn(e, n);
  }
  class MZe extends bHn {
    constructor(e, {
      connections: n,
      factory: t = CHn,
      connect: a,
      connectTimeout: r,
      tls: o,
      maxCachedSessions: c,
      socketPath: s,
      autoSelectFamily: A,
      autoSelectFamilyAttemptTimeout: l,
      allowH2: p,
      clientTtl: g,
      ...b
    } = {}) {
      if (n != null && (!Number.isFinite(n) || n < 0)) {
        throw new jIe("invalid connections");
      }
      if (typeof t !== "function") {
        throw new jIe("factory must be a function.");
      }
      if (a != null && typeof a !== "function" && typeof a !== "object") {
        throw new jIe("connect must be a function or an object");
      }
      super();
      if (typeof a !== "function") {
        a = _Hn({
          ...o,
          maxCachedSessions: c,
          allowH2: p,
          socketPath: s,
          timeout: r,
          ...(typeof A === "boolean" ? {
            autoSelectFamily: A,
            autoSelectFamilyAttemptTimeout: l
          } : undefined),
          ...a
        });
      }
      this[UIe] = n || null;
      this[GZe] = NZe.parseOrigin(e);
      this[Kde] = {
        ...NZe.deepClone(b),
        connect: a,
        allowH2: p,
        clientTtl: g
      };
      this[Kde].interceptors = b.interceptors ? {
        ...b.interceptors
      } : undefined;
      this[LZe] = t;
      this.on("connect", (f, h) => {
        if (g != null && g > 0) {
          for (let y of h) {
            Object.assign(y, {
              ttl: Date.now()
            });
          }
        }
      });
      this.on("connectionError", (f, h, y) => {
        for (let w of h) {
          let C = this[Jde].indexOf(w);
          if (C !== -1) {
            this[Jde].splice(C, 1);
          }
        }
      });
    }
    [yHn]() {
      let e = this[Kde].clientTtl;
      for (let n of this[Jde]) {
        if (e != null && e > 0 && n.ttl && Date.now() - n.ttl > e) {
          this[wHn](n);
        } else if (!n[fHn]) {
          return n;
        }
      }
      if (!this[UIe] || this[Jde].length < this[UIe]) {
        let n = this[LZe](this[GZe], this[Kde]);
        this[hHn](n);
        return n;
      }
    }
  }
  qZe.exports = MZe;
});
