var Pie = he((Szt, FPe) => {
  var {
    safeHTTPMethods: DPe
  } = za();
  function BOn(e) {
    if (!e.origin) {
      throw new Error("opts.origin is undefined");
    }
    return {
      origin: e.origin.toString(),
      method: e.method,
      path: e.path,
      headers: e.headers
    };
  }
  function _On(e) {
    let n;
    if (e.headers == null) {
      n = {};
    } else if (typeof e.headers[Symbol.iterator] === "function") {
      n = {};
      for (let t of e.headers) {
        if (!Array.isArray(t)) {
          throw new Error("opts.headers is not a valid header map");
        }
        let [a, r] = t;
        if (typeof a !== "string" || typeof r !== "string") {
          throw new Error("opts.headers is not a valid header map");
        }
        n[a.toLowerCase()] = r;
      }
    } else if (typeof e.headers === "object") {
      n = {};
      for (let t of Object.keys(e.headers)) {
        n[t.toLowerCase()] = e.headers[t];
      }
    } else {
      throw new Error("opts.headers is not an object");
    }
    return n;
  }
  function COn(e) {
    if (typeof e !== "object") {
      throw new TypeError(`expected key to be object, got ${typeof e}`);
    }
    for (let n of ["origin", "method", "path"]) {
      if (typeof e[n] !== "string") {
        throw new TypeError(`expected key.${n} to be string, got ${typeof e[n]}`);
      }
    }
    if (e.headers !== undefined && typeof e.headers !== "object") {
      throw new TypeError(`expected headers to be object, got ${typeof e}`);
    }
  }
  function kOn(e) {
    if (typeof e !== "object") {
      throw new TypeError(`expected value to be object, got ${typeof e}`);
    }
    for (let n of ["statusCode", "cachedAt", "staleAt", "deleteAt"]) {
      if (typeof e[n] !== "number") {
        throw new TypeError(`expected value.${n} to be number, got ${typeof e[n]}`);
      }
    }
    if (typeof e.statusMessage !== "string") {
      throw new TypeError(`expected value.statusMessage to be string, got ${typeof e.statusMessage}`);
    }
    if (e.headers != null && typeof e.headers !== "object") {
      throw new TypeError(`expected value.rawHeaders to be object, got ${typeof e.headers}`);
    }
    if (e.vary !== undefined && typeof e.vary !== "object") {
      throw new TypeError(`expected value.vary to be object, got ${typeof e.vary}`);
    }
    if (e.etag !== undefined && typeof e.etag !== "string") {
      throw new TypeError(`expected value.etag to be string, got ${typeof e.etag}`);
    }
  }
  function EOn(e) {
    let n = {};
    let t;
    if (Array.isArray(e)) {
      t = [];
      for (let a of e) {
        t.push(...a.split(","));
      }
    } else {
      t = e.split(",");
    }
    for (let a = 0; a < t.length; a++) {
      let r = t[a].toLowerCase();
      let o = r.indexOf("=");
      let c;
      let s;
      if (o !== -1) {
        c = r.substring(0, o).trimStart();
        s = r.substring(o + 1);
      } else {
        c = r.trim();
      }
      switch (c) {
        case "min-fresh":
        case "max-stale":
        case "max-age":
        case "s-maxage":
        case "stale-while-revalidate":
        case "stale-if-error":
          {
            if (s === undefined || s[0] === " ") {
              continue;
            }
            if (s.length >= 2 && s[0] === "\"" && s[s.length - 1] === "\"") {
              s = s.substring(1, s.length - 1);
            }
            let A = parseInt(s, 10);
            if (A !== A) {
              continue;
            }
            if (c === "max-age" && c in n && n[c] >= A) {
              continue;
            }
            n[c] = A;
            break;
          }
        case "private":
        case "no-cache":
          if (s) {
            if (s[0] === "\"") {
              let A = [s.substring(1)];
              let l = s[s.length - 1] === "\"";
              if (!l) {
                for (let p = a + 1; p < t.length; p++) {
                  let g = t[p];
                  let b = g.length;
                  A.push(g.trim());
                  if (b !== 0 && g[b - 1] === "\"") {
                    l = true;
                    break;
                  }
                }
              }
              if (l) {
                let p = A[A.length - 1];
                if (p[p.length - 1] === "\"") {
                  p = p.substring(0, p.length - 1);
                  A[A.length - 1] = p;
                }
                if (c in n) {
                  n[c] = n[c].concat(A);
                } else {
                  n[c] = A;
                }
              }
            } else if (c in n) {
              n[c] = n[c].concat(s);
            } else {
              n[c] = [s];
            }
            break;
          }
        case "public":
        case "no-store":
        case "must-revalidate":
        case "proxy-revalidate":
        case "immutable":
        case "no-transform":
        case "must-understand":
        case "only-if-cached":
          if (s) {
            continue;
          }
          n[c] = true;
          break;
        default:
          continue;
      }
    }
    return n;
  }
  function QOn(e, n) {
    if (typeof e === "string" && e.includes("*")) {
      return n;
    }
    let t = {};
    let a = typeof e === "string" ? e.split(",") : e;
    for (let r of a) {
      let o = r.trim().toLowerCase();
      t[o] = n[o] ?? null;
    }
    return t;
  }
  function IOn(e) {
    if (e.length <= 2) {
      return false;
    }
    if (e[0] === "\"" && e[e.length - 1] === "\"") {
      return e[1] !== "\"" && !e.startsWith("\"W/");
    }
    if (e.startsWith("W/\"") && e[e.length - 1] === "\"") {
      return e.length !== 4;
    }
    return false;
  }
  function xOn(e, n = "CacheStore") {
    if (typeof e !== "object" || e === null) {
      throw new TypeError(`expected type of ${n} to be a CacheStore, got ${e === null ? "null" : typeof e}`);
    }
    for (let t of ["get", "createWriteStream", "delete"]) {
      if (typeof e[t] !== "function") {
        throw new TypeError(`${n} needs to have a \`${t}()\` function`);
      }
    }
  }
  function vOn(e, n = "CacheMethods") {
    if (!Array.isArray(e)) {
      throw new TypeError(`expected type of ${n} needs to be an array, got ${e === null ? "null" : typeof e}`);
    }
    if (e.length === 0) {
      throw new TypeError(`${n} needs to have at least one method`);
    }
    for (let t of e) {
      if (!DPe.includes(t)) {
        throw new TypeError(`element of ${n}-array needs to be one of following values: ${DPe.join(", ")}, got ${t}`);
      }
    }
  }
  FPe.exports = {
    makeCacheKey: BOn,
    normaliseHeaders: _On,
    assertCacheKey: COn,
    assertCacheValue: kOn,
    parseCacheControlHeader: EOn,
    parseVaryHeader: QOn,
    isEtagUsable: IOn,
    assertCacheMethods: vOn,
    assertCacheStore: xOn
  };
});
