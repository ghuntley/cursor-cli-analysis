var mZe = he((ozt, pZe) => {
  var fm = wn("node:assert");
  var {
    pipeline: aRn
  } = wn("node:stream");
  var zi = za();
  var {
    RequestContentLengthMismatchError: kIe,
    RequestAbortedError: iRn,
    SocketError: Iie,
    InformationalError: zde
  } = hi();
  var {
    kUrl: Qie,
    kReset: Hde,
    kClient: R2,
    kRunning: Yde,
    kPending: rRn,
    kQueue: I_,
    kPendingIdx: QIe,
    kRunningIdx: Yu,
    kError: Ou,
    kSocket: Oo,
    kStrictContentLength: oRn,
    kOnError: Ode,
    kMaxConcurrentStreams: lZe,
    kHTTP2Session: eb,
    kResume: Jh,
    kSize: cRn,
    kHTTPContext: IIe,
    kClosed: EIe,
    kBodyTimeout: sRn
  } = yr();
  var {
    channels: oZe
  } = Hh();
  var bm = Symbol("open streams");
  var cZe;
  var Rde;
  try {
    Rde = wn("node:http2");
  } catch {
    Rde = {
      constants: {}
    };
  }
  var {
    constants: {
      HTTP2_HEADER_AUTHORITY: ARn,
      HTTP2_HEADER_METHOD: lRn,
      HTTP2_HEADER_PATH: pRn,
      HTTP2_HEADER_SCHEME: mRn,
      HTTP2_HEADER_CONTENT_LENGTH: uRn,
      HTTP2_HEADER_EXPECT: dRn,
      HTTP2_HEADER_STATUS: gRn
    }
  } = Rde;
  function bRn(e) {
    let n = [];
    for (let [t, a] of Object.entries(e)) {
      if (Array.isArray(a)) {
        for (let r of a) {
          n.push(Buffer.from(t), Buffer.from(r));
        }
      } else {
        n.push(Buffer.from(t), Buffer.from(a));
      }
    }
    return n;
  }
  async function fRn(e, n) {
    e[Oo] = n;
    let t = Rde.connect(e[Qie], {
      createConnection: () => n,
      peerMaxConcurrentStreams: e[lZe],
      settings: {
        enablePush: false
      }
    });
    t[bm] = 0;
    t[R2] = e;
    t[Oo] = n;
    t[eb] = null;
    zi.addListener(t, "error", yRn);
    zi.addListener(t, "frameError", wRn);
    zi.addListener(t, "end", BRn);
    zi.addListener(t, "goaway", _Rn);
    zi.addListener(t, "close", CRn);
    t.unref();
    e[eb] = t;
    n[eb] = t;
    zi.addListener(n, "error", ERn);
    zi.addListener(n, "end", QRn);
    zi.addListener(n, "close", kRn);
    n[EIe] = false;
    n.on("close", IRn);
    return {
      version: "h2",
      defaultPipelining: Infinity,
      write(a) {
        return vRn(e, a);
      },
      resume() {
        hRn(e);
      },
      destroy(a, r) {
        if (n[EIe]) {
          queueMicrotask(r);
        } else {
          n.destroy(a).on("close", r);
        }
      },
      get destroyed() {
        return n.destroyed;
      },
      busy() {
        return false;
      }
    };
  }
  function hRn(e) {
    let n = e[Oo];
    if (n?.destroyed === false) {
      if (e[cRn] === 0 || e[lZe] === 0) {
        n.unref();
        e[eb].unref();
      } else {
        n.ref();
        e[eb].ref();
      }
    }
  }
  function yRn(e) {
    fm(e.code !== "ERR_TLS_CERT_ALTNAME_INVALID");
    this[Oo][Ou] = e;
    this[R2][Ode](e);
  }
  function wRn(e, n, t) {
    if (t === 0) {
      let a = new zde(`HTTP/2: "frameError" received - type ${e}, code ${n}`);
      this[Oo][Ou] = a;
      this[R2][Ode](a);
    }
  }
  function BRn() {
    let e = new Iie("other side closed", zi.getSocketInfo(this[Oo]));
    this.destroy(e);
    zi.destroy(this[Oo], e);
  }
  function _Rn(e) {
    let n = this[Ou] || new Iie(`HTTP/2: "GOAWAY" frame received with code ${e}`, zi.getSocketInfo(this[Oo]));
    let t = this[R2];
    t[Oo] = null;
    t[IIe] = null;
    this.close();
    this[eb] = null;
    zi.destroy(this[Oo], n);
    if (t[Yu] < t[I_].length) {
      let a = t[I_][t[Yu]];
      t[I_][t[Yu]++] = null;
      zi.errorRequest(t, a, n);
      t[QIe] = t[Yu];
    }
    fm(t[Yde] === 0);
    t.emit("disconnect", t[Qie], [t], n);
    t.emit("connectionError", t[Qie], [t], n);
    t[Jh]();
  }
  function CRn() {
    let {
      [R2]: e
    } = this;
    let {
      [Oo]: n
    } = e;
    let t = this[Oo][Ou] || this[Ou] || new Iie("closed", zi.getSocketInfo(n));
    e[Oo] = null;
    e[IIe] = null;
    if (e.destroyed) {
      fm(e[rRn] === 0);
      let a = e[I_].splice(e[Yu]);
      for (let r = 0; r < a.length; r++) {
        let o = a[r];
        zi.errorRequest(e, o, t);
      }
    }
  }
  function kRn() {
    let e = this[Ou] || new Iie("closed", zi.getSocketInfo(this));
    let n = this[eb][R2];
    n[Oo] = null;
    n[IIe] = null;
    if (this[eb] !== null) {
      this[eb].destroy(e);
    }
    n[QIe] = n[Yu];
    fm(n[Yde] === 0);
    n.emit("disconnect", n[Qie], [n], e);
    n[Jh]();
  }
  function ERn(e) {
    fm(e.code !== "ERR_TLS_CERT_ALTNAME_INVALID");
    this[Ou] = e;
    this[R2][Ode](e);
  }
  function QRn() {
    zi.destroy(this, new Iie("other side closed", zi.getSocketInfo(this)));
  }
  function IRn() {
    this[EIe] = true;
  }
  function xRn(e) {
    return e !== "GET" && e !== "HEAD" && e !== "OPTIONS" && e !== "TRACE" && e !== "CONNECT";
  }
  function vRn(e, n) {
    let t = n.bodyTimeout ?? e[sRn];
    let a = e[eb];
    let {
      method: r,
      path: o,
      host: c,
      upgrade: s,
      expectContinue: A,
      signal: l,
      headers: p
    } = n;
    let {
      body: g
    } = n;
    if (s) {
      zi.errorRequest(e, n, new Error("Upgrade not supported for H2"));
      return false;
    }
    let b = {};
    for (let v = 0; v < p.length; v += 2) {
      let F = p[v + 0];
      let E = p[v + 1];
      if (Array.isArray(E)) {
        for (let z = 0; z < E.length; z++) {
          if (b[F]) {
            b[F] += `, ${E[z]}`;
          } else {
            b[F] = E[z];
          }
        }
      } else if (b[F]) {
        b[F] += `, ${E}`;
      } else {
        b[F] = E;
      }
    }
    let f = null;
    let {
      hostname: h,
      port: y
    } = e[Qie];
    b[ARn] = c || `${h}${y ? `:${y}` : ""}`;
    b[lRn] = r;
    let w = v => {
      if (n.aborted || n.completed) {
        return;
      }
      v = v || new iRn();
      zi.errorRequest(e, n, v);
      if (f != null) {
        f.removeAllListeners("data");
        f.close();
        e[Ode](v);
        e[Jh]();
      }
      zi.destroy(g, v);
    };
    try {
      n.onConnect(w);
    } catch (v) {
      zi.errorRequest(e, n, v);
    }
    if (n.aborted) {
      return false;
    }
    if (r === "CONNECT") {
      a.ref();
      f = a.request(b, {
        endStream: false,
        signal: l
      });
      if (!f.pending) {
        n.onUpgrade(null, null, f);
        ++a[bm];
        e[I_][e[Yu]++] = null;
      } else {
        f.once("ready", () => {
          n.onUpgrade(null, null, f);
          ++a[bm];
          e[I_][e[Yu]++] = null;
        });
      }
      f.once("close", () => {
        a[bm] -= 1;
        if (a[bm] === 0) {
          a.unref();
        }
      });
      f.setTimeout(t);
      return true;
    }
    b[pRn] = o;
    b[mRn] = "https";
    let C = r === "PUT" || r === "POST" || r === "PATCH";
    if (g && typeof g.read === "function") {
      g.read(0);
    }
    let Q = zi.bodyLength(g);
    if (zi.isFormDataLike(g)) {
      cZe ??= v5().extractBody;
      let [v, F] = cZe(g);
      b["content-type"] = F;
      g = v.stream;
      Q = v.length;
    }
    if (Q == null) {
      Q = n.contentLength;
    }
    if (Q === 0 || !C) {
      Q = null;
    }
    if (xRn(r) && Q > 0 && n.contentLength != null && n.contentLength !== Q) {
      if (e[oRn]) {
        zi.errorRequest(e, n, new kIe());
        return false;
      }
      process.emitWarning(new kIe());
    }
    if (Q != null) {
      fm(g, "no body must not have content length");
      b[uRn] = `${Q}`;
    }
    a.ref();
    if (oZe.sendHeaders.hasSubscribers) {
      let v = "";
      for (let F in b) {
        v += `${F}: ${b[F]}\r
`;
      }
      oZe.sendHeaders.publish({
        request: n,
        headers: v,
        socket: a[Oo]
      });
    }
    let I = r === "GET" || r === "HEAD" || g === null;
    if (A) {
      b[dRn] = "100-continue";
      f = a.request(b, {
        endStream: I,
        signal: l
      });
      f.once("continue", M);
    } else {
      f = a.request(b, {
        endStream: I,
        signal: l
      });
      M();
    }
    ++a[bm];
    f.setTimeout(t);
    f.once("response", v => {
      let {
        [gRn]: F,
        ...E
      } = v;
      n.onResponseStarted();
      if (n.aborted) {
        f.removeAllListeners("data");
        return;
      }
      if (n.onHeaders(Number(F), bRn(E), f.resume.bind(f), "") === false) {
        f.pause();
      }
    });
    f.on("data", v => {
      if (n.onData(v) === false) {
        f.pause();
      }
    });
    f.once("end", v => {
      f.removeAllListeners("data");
      if (f.state?.state == null || f.state.state < 6) {
        if (!n.aborted && !n.completed) {
          n.onComplete({});
        }
        e[I_][e[Yu]++] = null;
        e[Jh]();
      } else {
        --a[bm];
        if (a[bm] === 0) {
          a.unref();
        }
        w(v ?? new zde("HTTP/2: stream half-closed (remote)"));
        e[I_][e[Yu]++] = null;
        e[QIe] = e[Yu];
        e[Jh]();
      }
    });
    f.once("close", () => {
      f.removeAllListeners("data");
      a[bm] -= 1;
      if (a[bm] === 0) {
        a.unref();
      }
    });
    f.once("error", function (v) {
      f.removeAllListeners("data");
      w(v);
    });
    f.once("frameError", (v, F) => {
      f.removeAllListeners("data");
      w(new zde(`HTTP/2: "frameError" received - type ${v}, code ${F}`));
    });
    f.on("aborted", () => {
      f.removeAllListeners("data");
    });
    f.on("timeout", () => {
      let v = new zde(`HTTP/2: "stream timeout after ${t}"`);
      f.removeAllListeners("data");
      a[bm] -= 1;
      if (a[bm] === 0) {
        a.unref();
      }
      w(v);
    });
    f.once("trailers", v => {
      if (n.aborted || n.completed) {
        return;
      }
      n.onComplete(v);
    });
    return true;
    function M() {
      if (!g || Q === 0) {
        sZe(w, f, null, e, n, e[Oo], Q, C);
      } else if (zi.isBuffer(g)) {
        sZe(w, f, g, e, n, e[Oo], Q, C);
      } else if (zi.isBlobLike(g)) {
        if (typeof g.stream === "function") {
          AZe(w, f, g.stream(), e, n, e[Oo], Q, C);
        } else {
          FRn(w, f, g, e, n, e[Oo], Q, C);
        }
      } else if (zi.isStream(g)) {
        DRn(w, e[Oo], C, f, g, e, n, Q);
      } else if (zi.isIterable(g)) {
        AZe(w, f, g, e, n, e[Oo], Q, C);
      } else {
        fm(false);
      }
    }
  }
  function sZe(e, n, t, a, r, o, c, s) {
    try {
      if (t != null && zi.isBuffer(t)) {
        fm(c === t.byteLength, "buffer body must have content length");
        n.cork();
        n.write(t);
        n.uncork();
        n.end();
        r.onBodySent(t);
      }
      if (!s) {
        o[Hde] = true;
      }
      r.onRequestSent();
      a[Jh]();
    } catch (A) {
      e(A);
    }
  }
  function DRn(e, n, t, a, r, o, c, s) {
    fm(s !== 0 || o[Yde] === 0, "stream body cannot be pipelined");
    let A = aRn(r, a, p => {
      if (p) {
        zi.destroy(A, p);
        e(p);
      } else {
        zi.removeAllListeners(A);
        c.onRequestSent();
        if (!t) {
          n[Hde] = true;
        }
        o[Jh]();
      }
    });
    zi.addListener(A, "data", l);
    function l(p) {
      c.onBodySent(p);
    }
  }
  async function FRn(e, n, t, a, r, o, c, s) {
    fm(c === t.size, "blob body must have content length");
    try {
      if (c != null && c !== t.size) {
        throw new kIe();
      }
      let A = Buffer.from(await t.arrayBuffer());
      n.cork();
      n.write(A);
      n.uncork();
      n.end();
      r.onBodySent(A);
      r.onRequestSent();
      if (!s) {
        o[Hde] = true;
      }
      a[Jh]();
    } catch (A) {
      e(A);
    }
  }
  async function AZe(e, n, t, a, r, o, c, s) {
    fm(c !== 0 || a[Yde] === 0, "iterator body cannot be pipelined");
    let A = null;
    function l() {
      if (A) {
        let g = A;
        A = null;
        g();
      }
    }
    let p = () => new Promise((g, b) => {
      fm(A === null);
      if (o[Ou]) {
        b(o[Ou]);
      } else {
        A = g;
      }
    });
    n.on("close", l).on("drain", l);
    try {
      for await (let g of t) {
        if (o[Ou]) {
          throw o[Ou];
        }
        let b = n.write(g);
        r.onBodySent(g);
        if (!b) {
          await p();
        }
      }
      n.end();
      r.onRequestSent();
      if (!s) {
        o[Hde] = true;
      }
      a[Jh]();
    } catch (g) {
      e(g);
    } finally {
      n.off("close", l).off("drain", l);
    }
  }
  pZe.exports = fRn;
});
