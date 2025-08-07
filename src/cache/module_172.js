var TPe = he((Ozt, PPe) => {
  var ZPe = wn("node:assert");
  var {
    Readable: nZn
  } = wn("node:stream");
  var Z5 = za();
  var dge = jPe();
  var tZn = Dxe();
  var aZn = OPe();
  var {
    assertCacheStore: iZn,
    assertCacheMethods: rZn,
    makeCacheKey: oZn,
    normaliseHeaders: cZn,
    parseCacheControlHeader: sZn
  } = Pie();
  var {
    AbortError: AZn
  } = hi();
  function lZn(e, n) {
    if (n?.["no-cache"]) {
      return true;
    }
    if (e.cacheControlDirectives?.["no-cache"] && !Array.isArray(e.cacheControlDirectives["no-cache"])) {
      return true;
    }
    let t = Date.now();
    if (t > e.staleAt) {
      if (n?.["max-stale"]) {
        let a = e.staleAt + n["max-stale"] * 1000;
        return t > a;
      }
      return true;
    }
    if (n?.["min-fresh"]) {
      let a = e.staleAt - t;
      let r = n["min-fresh"] * 1000;
      return a <= r;
    }
    return false;
  }
  function pZn(e, n, t, a, r, o) {
    if (o?.["only-if-cached"]) {
      let c = false;
      try {
        if (typeof a.onConnect === "function") {
          a.onConnect(() => {
            c = true;
          });
          if (c) {
            return;
          }
        }
        if (typeof a.onHeaders === "function") {
          a.onHeaders(504, [], () => {}, "Gateway Timeout");
          if (c) {
            return;
          }
        }
        if (typeof a.onComplete === "function") {
          a.onComplete([]);
        }
      } catch (s) {
        if (typeof a.onError === "function") {
          a.onError(s);
        }
      }
      return true;
    }
    return e(r, new dge(n, t, a));
  }
  function JPe(e, n, t, a, r, o) {
    let c = Z5.isStream(t.body) ? t.body : nZn.from(t.body ?? []);
    ZPe(!c.destroyed, "stream should not be destroyed");
    ZPe(!c.readableDidRead, "stream should not be readableDidRead");
    let s = {
      resume() {
        c.resume();
      },
      pause() {
        c.pause();
      },
      get paused() {
        return c.isPaused();
      },
      get aborted() {
        return c.destroyed;
      },
      get reason() {
        return c.errored;
      },
      abort(l) {
        c.destroy(l ?? new AZn());
      }
    };
    c.on("error", function (l) {
      if (!this.readableEnded) {
        if (typeof e.onResponseError === "function") {
          e.onResponseError(s, l);
        } else {
          throw l;
        }
      }
    }).on("close", function () {
      if (!this.errored) {
        e.onResponseEnd?.(s, {});
      }
    });
    e.onRequestStart?.(s, r);
    if (c.destroyed) {
      return;
    }
    let A = {
      ...t.headers,
      age: String(a)
    };
    if (o) {
      A.warning = "110 - \"response is stale\"";
    }
    e.onResponseStart?.(s, t.statusCode, A, t.statusMessage);
    if (n.method === "HEAD") {
      c.destroy();
    } else {
      c.on("data", function (l) {
        e.onResponseData?.(s, l);
      });
    }
  }
  function KPe(e, n, t, a, r, o, c) {
    if (!c) {
      return pZn(e, n, t, a, r, o);
    }
    let s = Date.now();
    if (s > c.deleteAt) {
      return e(r, new dge(n, t, a));
    }
    let A = Math.round((s - c.cachedAt) / 1000);
    if (o?.["max-age"] && A >= o["max-age"]) {
      return e(r, a);
    }
    if (lZn(c, o)) {
      if (Z5.isStream(r.body) && Z5.bodyLength(r.body) !== 0) {
        return e(r, new dge(n, t, a));
      }
      let l = false;
      let p = c.cacheControlDirectives["stale-if-error"] ?? o?.["stale-if-error"];
      if (p) {
        l = s < c.staleAt + p * 1000;
      }
      let g = {
        ...r.headers,
        "if-modified-since": new Date(c.cachedAt).toUTCString()
      };
      if (c.etag) {
        g["if-none-match"] = c.etag;
      }
      if (c.vary) {
        g = {
          ...g,
          ...c.vary
        };
      }
      return e({
        ...r,
        headers: g
      }, new aZn((b, f) => {
        if (b) {
          JPe(a, r, c, A, f, true);
        } else if (Z5.isStream(c.body)) {
          c.body.on("error", () => {}).destroy();
        }
      }, new dge(n, t, a), l));
    }
    if (Z5.isStream(r.body)) {
      r.body.on("error", () => {}).destroy();
    }
    JPe(a, r, c, A, null, false);
  }
  PPe.exports = (e = {}) => {
    let {
      store: n = new tZn(),
      methods: t = ["GET"],
      cacheByDefault: a = undefined,
      type: r = "shared"
    } = e;
    if (typeof e !== "object" || e === null) {
      throw new TypeError(`expected type of opts to be an Object, got ${e === null ? "null" : typeof e}`);
    }
    iZn(n, "opts.store");
    rZn(t, "opts.methods");
    if (typeof a !== "undefined" && typeof a !== "number") {
      throw new TypeError(`exepcted opts.cacheByDefault to be number or undefined, got ${typeof a}`);
    }
    if (typeof r !== "undefined" && r !== "shared" && r !== "private") {
      throw new TypeError(`exepcted opts.type to be shared, private, or undefined, got ${typeof r}`);
    }
    let o = {
      store: n,
      methods: t,
      cacheByDefault: a,
      type: r
    };
    let c = Z5.safeHTTPMethods.filter(s => t.includes(s) === false);
    return s => {
      return (A, l) => {
        if (!A.origin || c.includes(A.method)) {
          return s(A, l);
        }
        A = {
          ...A,
          headers: cZn(A)
        };
        let p = A.headers?.["cache-control"] ? sZn(A.headers["cache-control"]) : undefined;
        if (p?.["no-store"]) {
          return s(A, l);
        }
        let g = oZn(A);
        let b = n.get(g);
        if (b && typeof b.then === "function") {
          b.then(f => {
            KPe(s, o, g, l, A, p, f);
          });
        } else {
          KPe(s, o, g, l, A, p, b);
        }
        return true;
      };
    };
  };
});
