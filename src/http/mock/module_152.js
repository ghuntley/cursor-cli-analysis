var Yie = he((Izt, DKe) => {
  var {
    MockNotMatchedError: W2
  } = axe();
  var {
    kDispatches: ige,
    kMockAgent: aYn,
    kOriginalDispatch: iYn,
    kOrigin: rYn,
    kGetNetConnect: oYn
  } = T2();
  var {
    serializePathWithQuery: cYn
  } = za();
  var {
    STATUS_CODES: sYn
  } = wn("node:http");
  var {
    types: {
      isPromise: AYn
    }
  } = wn("node:util");
  var {
    InvalidArgumentError: yKe
  } = hi();
  function ib(e, n) {
    if (typeof e === "string") {
      return e === n;
    }
    if (e instanceof RegExp) {
      return e.test(n);
    }
    if (typeof e === "function") {
      return e(n) === true;
    }
    return false;
  }
  function BKe(e) {
    return Object.fromEntries(Object.entries(e).map(([n, t]) => {
      return [n.toLocaleLowerCase(), t];
    }));
  }
  function _Ke(e, n) {
    if (Array.isArray(e)) {
      for (let t = 0; t < e.length; t += 2) {
        if (e[t].toLocaleLowerCase() === n.toLocaleLowerCase()) {
          return e[t + 1];
        }
      }
      return;
    } else if (typeof e.get === "function") {
      return e.get(n);
    } else {
      return BKe(e)[n.toLocaleLowerCase()];
    }
  }
  function cxe(e) {
    let n = e.slice();
    let t = [];
    for (let a = 0; a < n.length; a += 2) {
      t.push([n[a], n[a + 1]]);
    }
    return Object.fromEntries(t);
  }
  function CKe(e, n) {
    if (typeof e.headers === "function") {
      if (Array.isArray(n)) {
        n = cxe(n);
      }
      return e.headers(n ? BKe(n) : {});
    }
    if (typeof e.headers === "undefined") {
      return true;
    }
    if (typeof n !== "object" || typeof e.headers !== "object") {
      return false;
    }
    for (let [t, a] of Object.entries(e.headers)) {
      let r = _Ke(n, t);
      if (!ib(a, r)) {
        return false;
      }
    }
    return true;
  }
  function lYn(e) {
    if (typeof e !== "string") {
      return e;
    }
    let n = new URLSearchParams(e);
    let t = new URLSearchParams();
    for (let [a, r] of n.entries()) {
      a = a.replace("[]", "");
      if (/^(['"]).*\1$/.test(r)) {
        t.append(a, r);
        continue;
      }
      if (r.includes(",")) {
        let c = r.split(",");
        for (let s of c) {
          t.append(a, s);
        }
        continue;
      }
      t.append(a, r);
    }
    return t;
  }
  function ixe(e) {
    if (typeof e !== "string") {
      return e;
    }
    let n = e.split("?", 3);
    if (n.length !== 2) {
      return e;
    }
    let t = new URLSearchParams(n.pop());
    t.sort();
    return [...n, t.toString()].join("?");
  }
  function pYn(e, {
    path: n,
    method: t,
    body: a,
    headers: r
  }) {
    let o = ib(e.path, n);
    let c = ib(e.method, t);
    let s = typeof e.body !== "undefined" ? ib(e.body, a) : true;
    let A = CKe(e, r);
    return o && c && s && A;
  }
  function kKe(e) {
    if (Buffer.isBuffer(e)) {
      return e;
    } else if (e instanceof Uint8Array) {
      return e;
    } else if (e instanceof ArrayBuffer) {
      return e;
    } else if (typeof e === "object") {
      return JSON.stringify(e);
    } else if (e) {
      return e.toString();
    } else {
      return "";
    }
  }
  function EKe(e, n) {
    let t = n.query ? cYn(n.path, n.query) : n.path;
    let a = typeof t === "string" ? ixe(t) : t;
    let r = wKe(a);
    let o = e.filter(({
      consumed: c
    }) => !c).filter(({
      path: c,
      ignoreTrailingSlash: s
    }) => {
      if (s) {
        return ib(wKe(ixe(c)), r);
      } else {
        return ib(ixe(c), a);
      }
    });
    if (o.length === 0) {
      throw new W2(`Mock dispatch not matched for path '${a}'`);
    }
    o = o.filter(({
      method: c
    }) => ib(c, n.method));
    if (o.length === 0) {
      throw new W2(`Mock dispatch not matched for method '${n.method}' on path '${a}'`);
    }
    o = o.filter(({
      body: c
    }) => typeof c !== "undefined" ? ib(c, n.body) : true);
    if (o.length === 0) {
      throw new W2(`Mock dispatch not matched for body '${n.body}' on path '${a}'`);
    }
    o = o.filter(c => CKe(c, n.headers));
    if (o.length === 0) {
      let c = typeof n.headers === "object" ? JSON.stringify(n.headers) : n.headers;
      throw new W2(`Mock dispatch not matched for headers '${c}' on path '${a}'`);
    }
    return o[0];
  }
  function mYn(e, n, t, a) {
    let r = {
      timesInvoked: 0,
      times: 1,
      persist: false,
      consumed: false,
      ...a
    };
    let o = typeof t === "function" ? {
      callback: t
    } : {
      ...t
    };
    let c = {
      ...r,
      ...n,
      pending: true,
      data: {
        error: null,
        ...o
      }
    };
    e.push(c);
    return c;
  }
  function rxe(e, n) {
    let t = e.findIndex(a => {
      if (!a.consumed) {
        return false;
      }
      return pYn(a, n);
    });
    if (t !== -1) {
      e.splice(t, 1);
    }
  }
  function wKe(e) {
    while (e.endsWith("/")) {
      e = e.slice(0, -1);
    }
    if (e.length === 0) {
      e = "/";
    }
    return e;
  }
  function QKe(e) {
    let {
      path: n,
      method: t,
      body: a,
      headers: r,
      query: o
    } = e;
    return {
      path: n,
      method: t,
      body: a,
      headers: r,
      query: o
    };
  }
  function oxe(e) {
    let n = Object.keys(e);
    let t = [];
    for (let a = 0; a < n.length; ++a) {
      let r = n[a];
      let o = e[r];
      let c = Buffer.from(`${r}`);
      if (Array.isArray(o)) {
        for (let s = 0; s < o.length; ++s) {
          t.push(c, Buffer.from(`${o[s]}`));
        }
      } else {
        t.push(c, Buffer.from(`${o}`));
      }
    }
    return t;
  }
  function IKe(e) {
    return sYn[e] || "unknown";
  }
  async function uYn(e) {
    let n = [];
    for await (let t of e) {
      n.push(t);
    }
    return Buffer.concat(n).toString("utf8");
  }
  function xKe(e, n) {
    let t = QKe(e);
    let a = EKe(this[ige], t);
    a.timesInvoked++;
    if (a.data.callback) {
      a.data = {
        ...a.data,
        ...a.data.callback(e)
      };
    }
    let {
      data: {
        statusCode: r,
        data: o,
        headers: c,
        trailers: s,
        error: A
      },
      delay: l,
      persist: p
    } = a;
    let {
      timesInvoked: g,
      times: b
    } = a;
    a.consumed = !p && g >= b;
    a.pending = g < b;
    if (A !== null) {
      rxe(this[ige], t);
      n.onError(A);
      return true;
    }
    if (typeof l === "number" && l > 0) {
      setTimeout(() => {
        f(this[ige]);
      }, l);
    } else {
      f(this[ige]);
    }
    function f(y, w = o) {
      let C = Array.isArray(e.headers) ? cxe(e.headers) : e.headers;
      let Q = typeof w === "function" ? w({
        ...e,
        headers: C
      }) : w;
      if (AYn(Q)) {
        Q.then(F => f(y, F));
        return;
      }
      let I = kKe(Q);
      let M = oxe(c);
      let v = oxe(s);
      n.onConnect?.(F => n.onError(F), null);
      n.onHeaders?.(r, M, h, IKe(r));
      n.onData?.(Buffer.from(I));
      n.onComplete?.(v);
      rxe(y, t);
    }
    function h() {}
    return true;
  }
  function dYn() {
    let e = this[aYn];
    let n = this[rYn];
    let t = this[iYn];
    return function a(r, o) {
      if (e.isMockActive) {
        try {
          xKe.call(this, r, o);
        } catch (c) {
          if (c instanceof W2) {
            let s = e[oYn]();
            if (s === false) {
              throw new W2(`${c.message}: subsequent request to origin ${n} was not allowed (net.connect disabled)`);
            }
            if (vKe(s, n)) {
              t.call(this, r, o);
            } else {
              throw new W2(`${c.message}: subsequent request to origin ${n} was not allowed (net.connect is not enabled for this origin)`);
            }
          } else {
            throw c;
          }
        }
      } else {
        t.call(this, r, o);
      }
    };
  }
  function vKe(e, n) {
    let t = new URL(n);
    if (e === true) {
      return true;
    } else if (Array.isArray(e) && e.some(a => ib(a, t.host))) {
      return true;
    }
    return false;
  }
  function gYn(e) {
    if (e) {
      let {
        agent: n,
        ...t
      } = e;
      if ("enableCallHistory" in t && typeof t.enableCallHistory !== "boolean") {
        throw new yKe("options.enableCallHistory must to be a boolean");
      }
      if ("acceptNonStandardSearchParameters" in t && typeof t.acceptNonStandardSearchParameters !== "boolean") {
        throw new yKe("options.acceptNonStandardSearchParameters must to be a boolean");
      }
      return t;
    }
  }
  DKe.exports = {
    getResponseData: kKe,
    getMockDispatch: EKe,
    addMockDispatch: mYn,
    deleteMockDispatch: rxe,
    buildKey: QKe,
    generateKeyValues: oxe,
    matchValue: ib,
    getResponse: uYn,
    getStatusText: IKe,
    mockDispatch: xKe,
    buildMockDispatch: dYn,
    checkNetConnect: vKe,
    buildAndValidateMockOptions: gYn,
    getHeaderByName: _Ke,
    buildHeadersFromArray: cxe,
    normalizeSearchParams: lYn
  };
});
