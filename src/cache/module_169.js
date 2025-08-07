var jPe = he((Rzt, qPe) => {
  var jOn = za();
  var {
    parseCacheControlHeader: UOn,
    parseVaryHeader: SOn,
    isEtagUsable: zOn
  } = Pie();
  var {
    parseHttpDate: LPe
  } = GPe();
  function ROn() {}
  var HOn = [200, 203, 204, 206, 300, 301, 308, 404, 405, 410, 414, 501];
  var YOn = 2147483647000;
  class MPe {
    #e;
    #n;
    #t;
    #a;
    #r;
    #i;
    constructor({
      store: e,
      type: n,
      cacheByDefault: t
    }, a, r) {
      this.#a = e;
      this.#n = n;
      this.#t = t;
      this.#e = a;
      this.#r = r;
    }
    onRequestStart(e, n) {
      this.#i?.destroy();
      this.#i = undefined;
      this.#r.onRequestStart?.(e, n);
    }
    onRequestUpgrade(e, n, t, a) {
      this.#r.onRequestUpgrade?.(e, n, t, a);
    }
    onResponseStart(e, n, t, a) {
      let r = () => this.#r.onResponseStart?.(e, n, t, a);
      if (!jOn.safeHTTPMethods.includes(this.#e.method) && n >= 200 && n <= 399) {
        try {
          this.#a.delete(this.#e)?.catch?.(ROn);
        } catch {}
        return r();
      }
      let o = t["cache-control"];
      let c = t["last-modified"] && HOn.includes(n);
      if (!o && !t.expires && !c && !this.#t) {
        return r();
      }
      let s = o ? UOn(o) : {};
      if (!OOn(this.#n, n, t, s)) {
        return r();
      }
      let A = Date.now();
      let l = t.age ? ZOn(t.age) : undefined;
      if (l && l >= YOn) {
        return r();
      }
      let p = typeof t.date === "string" ? LPe(t.date) : undefined;
      let g = JOn(this.#n, A, l, t, p, s) ?? this.#t;
      if (g === undefined || l && l > g) {
        return r();
      }
      let b = p ? p.getTime() : A;
      let f = g + b;
      if (A >= f) {
        return r();
      }
      let h;
      if (this.#e.headers && t.vary) {
        h = SOn(t.vary, this.#e.headers);
        if (!h) {
          return r();
        }
      }
      let y = KOn(b, s, f);
      let w = POn(t, s);
      let C = {
        statusCode: n,
        statusMessage: a,
        headers: w,
        vary: h,
        cacheControlDirectives: s,
        cachedAt: l ? A - l : A,
        staleAt: f,
        deleteAt: y
      };
      if (typeof t.etag === "string" && zOn(t.etag)) {
        C.etag = t.etag;
      }
      this.#i = this.#a.createWriteStream(this.#e, C);
      if (!this.#i) {
        return r();
      }
      let Q = this;
      this.#i.on("drain", () => e.resume()).on("error", function () {
        Q.#i = undefined;
        Q.#a.delete(Q.#e);
      }).on("close", function () {
        if (Q.#i === this) {
          Q.#i = undefined;
        }
        e.resume();
      });
      return r();
    }
    onResponseData(e, n) {
      if (this.#i?.write(n) === false) {
        e.pause();
      }
      this.#r.onResponseData?.(e, n);
    }
    onResponseEnd(e, n) {
      this.#i?.end();
      this.#r.onResponseEnd?.(e, n);
    }
    onResponseError(e, n) {
      this.#i?.destroy(n);
      this.#i = undefined;
      this.#r.onResponseError?.(e, n);
    }
  }
  function OOn(e, n, t, a) {
    if (n !== 200 && n !== 307) {
      return false;
    }
    if (a["no-store"]) {
      return false;
    }
    if (e === "shared" && a.private === true) {
      return false;
    }
    if (t.vary?.includes("*")) {
      return false;
    }
    if (t.authorization) {
      if (!a.public || typeof t.authorization !== "string") {
        return false;
      }
      if (Array.isArray(a["no-cache"]) && a["no-cache"].includes("authorization")) {
        return false;
      }
      if (Array.isArray(a.private) && a.private.includes("authorization")) {
        return false;
      }
    }
    return true;
  }
  function ZOn(e) {
    let n = parseInt(Array.isArray(e) ? e[0] : e);
    if (isNaN(n)) {
      return undefined;
    } else {
      return n * 1000;
    }
  }
  function JOn(e, n, t, a, r, o) {
    if (e === "shared") {
      let s = o["s-maxage"];
      if (s !== undefined) {
        if (s > 0) {
          return s * 1000;
        } else {
          return undefined;
        }
      }
    }
    let c = o["max-age"];
    if (c !== undefined) {
      if (c > 0) {
        return c * 1000;
      } else {
        return undefined;
      }
    }
    if (typeof a.expires === "string") {
      let s = LPe(a.expires);
      if (s) {
        if (n >= s.getTime()) {
          return;
        }
        if (r) {
          if (r >= s) {
            return;
          }
          if (t !== undefined && t > s - r) {
            return;
          }
        }
        return s.getTime() - n;
      }
    }
    if (typeof a["last-modified"] === "string") {
      let s = new Date(a["last-modified"]);
      if (TOn(s)) {
        if (s.getTime() >= n) {
          return;
        }
        return (n - s.getTime()) * 0.1;
      }
    }
    if (o.immutable) {
      return 31536000;
    }
    return;
  }
  function KOn(e, n, t) {
    let a = -Infinity;
    let r = -Infinity;
    let o = -Infinity;
    if (n["stale-while-revalidate"]) {
      a = t + n["stale-while-revalidate"] * 1000;
    }
    if (n["stale-if-error"]) {
      r = t + n["stale-if-error"] * 1000;
    }
    if (a === -Infinity && r === -Infinity) {
      o = e + 31536000000;
    }
    return Math.max(t, a, r, o);
  }
  function POn(e, n) {
    let t = ["connection", "proxy-authenticate", "proxy-authentication-info", "proxy-authorization", "proxy-connection", "te", "transfer-encoding", "upgrade", "age"];
    if (e.connection) {
      if (Array.isArray(e.connection)) {
        t.push(...e.connection.map(r => r.trim()));
      } else {
        t.push(...e.connection.split(",").map(r => r.trim()));
      }
    }
    if (Array.isArray(n["no-cache"])) {
      t.push(...n["no-cache"]);
    }
    if (Array.isArray(n.private)) {
      t.push(...n.private);
    }
    let a;
    for (let r of t) {
      if (e[r]) {
        a ??= {
          ...e
        };
        delete a[r];
      }
    }
    return a ?? e;
  }
  function TOn(e) {
    return e instanceof Date && Number.isFinite(e.valueOf());
  }
  qPe.exports = MPe;
});
