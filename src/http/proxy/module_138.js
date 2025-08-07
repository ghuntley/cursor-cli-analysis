var bJe = he((dzt, gJe) => {
  var XHn = L2();
  var {
    kClose: VHn,
    kDestroy: e5n,
    kClosed: pJe,
    kDestroyed: mJe,
    kDispatch: n5n,
    kNoProxyAgent: Uie,
    kHttpProxyAgent: F_,
    kHttpsProxyAgent: K2
  } = yr();
  var uJe = YIe();
  var t5n = M5();
  var a5n = {
    "http:": 80,
    "https:": 443
  };
  class dJe extends XHn {
    #e = null;
    #n = null;
    #t = null;
    constructor(e = {}) {
      super();
      this.#t = e;
      let {
        httpProxy: n,
        httpsProxy: t,
        noProxy: a,
        ...r
      } = e;
      this[Uie] = new t5n(r);
      let o = n ?? process.env.http_proxy ?? process.env.HTTP_PROXY;
      if (o) {
        this[F_] = new uJe({
          ...r,
          uri: o
        });
      } else {
        this[F_] = this[Uie];
      }
      let c = t ?? process.env.https_proxy ?? process.env.HTTPS_PROXY;
      if (c) {
        this[K2] = new uJe({
          ...r,
          uri: c
        });
      } else {
        this[K2] = this[F_];
      }
      this.#i();
    }
    [n5n](e, n) {
      let t = new URL(e.origin);
      return this.#a(t).dispatch(e, n);
    }
    async [VHn]() {
      await this[Uie].close();
      if (!this[F_][pJe]) {
        await this[F_].close();
      }
      if (!this[K2][pJe]) {
        await this[K2].close();
      }
    }
    async [e5n](e) {
      await this[Uie].destroy(e);
      if (!this[F_][mJe]) {
        await this[F_].destroy(e);
      }
      if (!this[K2][mJe]) {
        await this[K2].destroy(e);
      }
    }
    #a(e) {
      let {
        protocol: n,
        host: t,
        port: a
      } = e;
      t = t.replace(/:\d*$/, "").toLowerCase();
      a = Number.parseInt(a, 10) || a5n[n] || 0;
      if (!this.#r(t, a)) {
        return this[Uie];
      }
      if (n === "https:") {
        return this[K2];
      }
      return this[F_];
    }
    #r(e, n) {
      if (this.#A) {
        this.#i();
      }
      if (this.#n.length === 0) {
        return true;
      }
      if (this.#e === "*") {
        return false;
      }
      for (let t = 0; t < this.#n.length; t++) {
        let a = this.#n[t];
        if (a.port && a.port !== n) {
          continue;
        }
        if (!/^[.*]/.test(a.hostname)) {
          if (e === a.hostname) {
            return false;
          }
        } else if (e.endsWith(a.hostname.replace(/^\*/, ""))) {
          return false;
        }
      }
      return true;
    }
    #i() {
      let e = this.#t.noProxy ?? this.#o;
      let n = e.split(/[,\s]/);
      let t = [];
      for (let a = 0; a < n.length; a++) {
        let r = n[a];
        if (!r) {
          continue;
        }
        let o = r.match(/^(.+):(\d+)$/);
        t.push({
          hostname: (o ? o[1] : r).toLowerCase(),
          port: o ? Number.parseInt(o[2], 10) : 0
        });
      }
      this.#e = e;
      this.#n = t;
    }
    get #A() {
      if (this.#t.noProxy !== undefined) {
        return false;
      }
      return this.#e !== this.#o;
    }
    get #o() {
      return process.env.no_proxy ?? process.env.NO_PROXY ?? "";
    }
  }
  gJe.exports = dJe;
});
