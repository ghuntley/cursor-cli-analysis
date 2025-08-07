var rZe = he((rzt, iZe) => {
  var Ea = wn("node:assert");
  var va = za();
  var {
    channels: KOe
  } = Hh();
  var gIe = j0e();
  var {
    RequestContentLengthMismatchError: z2,
    ResponseContentLengthMismatchError: k7n,
    RequestAbortedError: eZe,
    HeadersTimeoutError: E7n,
    HeadersOverflowError: Q7n,
    SocketError: kie,
    InformationalError: D5,
    BodyTimeoutError: I7n,
    HTTPParserError: x7n,
    ResponseExceededMaxSizeError: v7n
  } = hi();
  var {
    kUrl: nZe,
    kReset: pl,
    kClient: _Ie,
    kParser: vo,
    kBlocking: Eie,
    kRunning: Ts,
    kPending: D7n,
    kSize: POe,
    kWriting: Q_,
    kQueue: Hu,
    kNoRef: _ie,
    kKeepAliveDefaultTimeout: F7n,
    kHostHeader: $7n,
    kPendingIdx: N7n,
    kRunningIdx: dm,
    kError: gm,
    kPipelining: jde,
    kSocket: F5,
    kKeepAliveTimeoutValue: Sde,
    kMaxHeadersSize: G7n,
    kKeepAliveMaxTimeout: L7n,
    kKeepAliveTimeoutThreshold: M7n,
    kHeadersTimeout: q7n,
    kBodyTimeout: j7n,
    kStrictContentLength: hIe,
    kMaxRequests: TOe,
    kCounter: U7n,
    kMaxResponseSize: S7n,
    kOnError: z7n,
    kResume: E_,
    kHTTPContext: tZe,
    kClosed: yIe
  } = yr();
  var Wg = ZYe();
  var R7n = Buffer.alloc(0);
  var Mde = Buffer[Symbol.species];
  var H7n = va.removeAllListeners;
  var bIe;
  async function Y7n() {
    let e = process.env.JEST_WORKER_ID ? nIe() : undefined;
    let n;
    try {
      n = await WebAssembly.compile(PYe());
    } catch (t) {
      n = await WebAssembly.compile(e || nIe());
    }
    return await WebAssembly.instantiate(n, {
      env: {
        wasm_on_url: (t, a, r) => {
          return 0;
        },
        wasm_on_status: (t, a, r) => {
          Ea(Fc.ptr === t);
          let o = a - Vg + Xg.byteOffset;
          return Fc.onStatus(new Mde(Xg.buffer, o, r));
        },
        wasm_on_message_begin: t => {
          Ea(Fc.ptr === t);
          return Fc.onMessageBegin();
        },
        wasm_on_header_field: (t, a, r) => {
          Ea(Fc.ptr === t);
          let o = a - Vg + Xg.byteOffset;
          return Fc.onHeaderField(new Mde(Xg.buffer, o, r));
        },
        wasm_on_header_value: (t, a, r) => {
          Ea(Fc.ptr === t);
          let o = a - Vg + Xg.byteOffset;
          return Fc.onHeaderValue(new Mde(Xg.buffer, o, r));
        },
        wasm_on_headers_complete: (t, a, r, o) => {
          Ea(Fc.ptr === t);
          return Fc.onHeadersComplete(a, r === 1, o === 1);
        },
        wasm_on_body: (t, a, r) => {
          Ea(Fc.ptr === t);
          let o = a - Vg + Xg.byteOffset;
          return Fc.onBody(new Mde(Xg.buffer, o, r));
        },
        wasm_on_message_complete: t => {
          Ea(Fc.ptr === t);
          return Fc.onMessageComplete();
        }
      }
    });
  }
  var fIe = null;
  var wIe = Y7n();
  wIe.catch();
  var Fc = null;
  var Xg = null;
  var qde = 0;
  var Vg = null;
  var O7n = 0;
  var Cie = 1;
  var $5 = Cie | 2;
  var Ude = Cie | 4;
  var BIe = O7n | 8;
  class aZe {
    constructor(e, n, {
      exports: t
    }) {
      this.llhttp = t;
      this.ptr = this.llhttp.llhttp_alloc(Wg.TYPE.RESPONSE);
      this.client = e;
      this.socket = n;
      this.timeout = null;
      this.timeoutValue = null;
      this.timeoutType = null;
      this.statusCode = 0;
      this.statusText = "";
      this.upgrade = false;
      this.headers = [];
      this.headersSize = 0;
      this.headersMaxSize = e[G7n];
      this.shouldKeepAlive = false;
      this.paused = false;
      this.resume = this.resume.bind(this);
      this.bytesRead = 0;
      this.keepAlive = "";
      this.contentLength = "";
      this.connection = "";
      this.maxResponseSize = e[S7n];
    }
    setTimeout(e, n) {
      if (e !== this.timeoutValue || n & Cie ^ this.timeoutType & Cie) {
        if (this.timeout) {
          gIe.clearTimeout(this.timeout);
          this.timeout = null;
        }
        if (e) {
          if (n & Cie) {
            this.timeout = gIe.setFastTimeout(WOe, e, new WeakRef(this));
          } else {
            this.timeout = setTimeout(WOe, e, new WeakRef(this));
            this.timeout.unref();
          }
        }
        this.timeoutValue = e;
      } else if (this.timeout) {
        if (this.timeout.refresh) {
          this.timeout.refresh();
        }
      }
      this.timeoutType = n;
    }
    resume() {
      if (this.socket.destroyed || !this.paused) {
        return;
      }
      Ea(this.ptr != null);
      Ea(Fc === null);
      this.llhttp.llhttp_resume(this.ptr);
      Ea(this.timeoutType === Ude);
      if (this.timeout) {
        if (this.timeout.refresh) {
          this.timeout.refresh();
        }
      }
      this.paused = false;
      this.execute(this.socket.read() || R7n);
      this.readMore();
    }
    readMore() {
      while (!this.paused && this.ptr) {
        let e = this.socket.read();
        if (e === null) {
          break;
        }
        this.execute(e);
      }
    }
    execute(e) {
      Ea(Fc === null);
      Ea(this.ptr != null);
      Ea(!this.paused);
      let {
        socket: n,
        llhttp: t
      } = this;
      if (e.length > qde) {
        if (Vg) {
          t.free(Vg);
        }
        qde = Math.ceil(e.length / 4096) * 4096;
        Vg = t.malloc(qde);
      }
      new Uint8Array(t.memory.buffer, Vg, qde).set(e);
      try {
        let a;
        try {
          Xg = e;
          Fc = this;
          a = t.llhttp_execute(this.ptr, Vg, e.length);
        } catch (r) {
          throw r;
        } finally {
          Fc = null;
          Xg = null;
        }
        if (a !== Wg.ERROR.OK) {
          let r = e.subarray(t.llhttp_get_error_pos(this.ptr) - Vg);
          if (a === Wg.ERROR.PAUSED_UPGRADE) {
            this.onUpgrade(r);
          } else if (a === Wg.ERROR.PAUSED) {
            this.paused = true;
            n.unshift(r);
          } else {
            let o = t.llhttp_get_error_reason(this.ptr);
            let c = "";
            if (o) {
              let s = new Uint8Array(t.memory.buffer, o).indexOf(0);
              c = "Response does not match the HTTP/1.1 protocol (" + Buffer.from(t.memory.buffer, o, s).toString() + ")";
            }
            throw new x7n(c, Wg.ERROR[a], r);
          }
        }
      } catch (a) {
        va.destroy(n, a);
      }
    }
    destroy() {
      Ea(Fc === null);
      Ea(this.ptr != null);
      this.llhttp.llhttp_free(this.ptr);
      this.ptr = null;
      if (this.timeout) {
        gIe.clearTimeout(this.timeout);
      }
      this.timeout = null;
      this.timeoutValue = null;
      this.timeoutType = null;
      this.paused = false;
    }
    onStatus(e) {
      this.statusText = e.toString();
      return 0;
    }
    onMessageBegin() {
      let {
        socket: e,
        client: n
      } = this;
      if (e.destroyed) {
        return -1;
      }
      let t = n[Hu][n[dm]];
      if (!t) {
        return -1;
      }
      t.onResponseStarted();
      return 0;
    }
    onHeaderField(e) {
      let n = this.headers.length;
      if ((n & 1) === 0) {
        this.headers.push(e);
      } else {
        this.headers[n - 1] = Buffer.concat([this.headers[n - 1], e]);
      }
      this.trackHeader(e.length);
      return 0;
    }
    onHeaderValue(e) {
      let n = this.headers.length;
      if ((n & 1) === 1) {
        this.headers.push(e);
        n += 1;
      } else {
        this.headers[n - 1] = Buffer.concat([this.headers[n - 1], e]);
      }
      let t = this.headers[n - 2];
      if (t.length === 10) {
        let a = va.bufferToLowerCasedHeaderName(t);
        if (a === "keep-alive") {
          this.keepAlive += e.toString();
        } else if (a === "connection") {
          this.connection += e.toString();
        }
      } else if (t.length === 14 && va.bufferToLowerCasedHeaderName(t) === "content-length") {
        this.contentLength += e.toString();
      }
      this.trackHeader(e.length);
      return 0;
    }
    trackHeader(e) {
      this.headersSize += e;
      if (this.headersSize >= this.headersMaxSize) {
        va.destroy(this.socket, new Q7n());
      }
    }
    onUpgrade(e) {
      let {
        upgrade: n,
        client: t,
        socket: a,
        headers: r,
        statusCode: o
      } = this;
      Ea(n);
      Ea(t[F5] === a);
      Ea(!a.destroyed);
      Ea(!this.paused);
      Ea((r.length & 1) === 0);
      let c = t[Hu][t[dm]];
      Ea(c);
      Ea(c.upgrade || c.method === "CONNECT");
      this.statusCode = 0;
      this.statusText = "";
      this.shouldKeepAlive = false;
      this.headers = [];
      this.headersSize = 0;
      a.unshift(e);
      a[vo].destroy();
      a[vo] = null;
      a[_Ie] = null;
      a[gm] = null;
      H7n(a);
      t[F5] = null;
      t[tZe] = null;
      t[Hu][t[dm]++] = null;
      t.emit("disconnect", t[nZe], [t], new D5("upgrade"));
      try {
        c.onUpgrade(o, r, a);
      } catch (s) {
        va.destroy(a, s);
      }
      t[E_]();
    }
    onHeadersComplete(e, n, t) {
      let {
        client: a,
        socket: r,
        headers: o,
        statusText: c
      } = this;
      if (r.destroyed) {
        return -1;
      }
      let s = a[Hu][a[dm]];
      if (!s) {
        return -1;
      }
      Ea(!this.upgrade);
      Ea(this.statusCode < 200);
      if (e === 100) {
        va.destroy(r, new kie("bad response", va.getSocketInfo(r)));
        return -1;
      }
      if (n && !s.upgrade) {
        va.destroy(r, new kie("bad upgrade", va.getSocketInfo(r)));
        return -1;
      }
      Ea(this.timeoutType === $5);
      this.statusCode = e;
      this.shouldKeepAlive = t || s.method === "HEAD" && !r[pl] && this.connection.toLowerCase() === "keep-alive";
      if (this.statusCode >= 200) {
        let l = s.bodyTimeout ?? a[j7n];
        this.setTimeout(l, Ude);
      } else if (this.timeout) {
        if (this.timeout.refresh) {
          this.timeout.refresh();
        }
      }
      if (s.method === "CONNECT") {
        Ea(a[Ts] === 1);
        this.upgrade = true;
        return 2;
      }
      if (n) {
        Ea(a[Ts] === 1);
        this.upgrade = true;
        return 2;
      }
      Ea((this.headers.length & 1) === 0);
      this.headers = [];
      this.headersSize = 0;
      if (this.shouldKeepAlive && a[jde]) {
        let l = this.keepAlive ? va.parseKeepAliveTimeout(this.keepAlive) : null;
        if (l != null) {
          let p = Math.min(l - a[M7n], a[L7n]);
          if (p <= 0) {
            r[pl] = true;
          } else {
            a[Sde] = p;
          }
        } else {
          a[Sde] = a[F7n];
        }
      } else {
        r[pl] = true;
      }
      let A = s.onHeaders(e, o, this.resume, c) === false;
      if (s.aborted) {
        return -1;
      }
      if (s.method === "HEAD") {
        return 1;
      }
      if (e < 200) {
        return 1;
      }
      if (r[Eie]) {
        r[Eie] = false;
        a[E_]();
      }
      if (A) {
        return Wg.ERROR.PAUSED;
      } else {
        return 0;
      }
    }
    onBody(e) {
      let {
        client: n,
        socket: t,
        statusCode: a,
        maxResponseSize: r
      } = this;
      if (t.destroyed) {
        return -1;
      }
      let o = n[Hu][n[dm]];
      Ea(o);
      Ea(this.timeoutType === Ude);
      if (this.timeout) {
        if (this.timeout.refresh) {
          this.timeout.refresh();
        }
      }
      Ea(a >= 200);
      if (r > -1 && this.bytesRead + e.length > r) {
        va.destroy(t, new v7n());
        return -1;
      }
      this.bytesRead += e.length;
      if (o.onData(e) === false) {
        return Wg.ERROR.PAUSED;
      }
      return 0;
    }
    onMessageComplete() {
      let {
        client: e,
        socket: n,
        statusCode: t,
        upgrade: a,
        headers: r,
        contentLength: o,
        bytesRead: c,
        shouldKeepAlive: s
      } = this;
      if (n.destroyed && (!t || s)) {
        return -1;
      }
      if (a) {
        return 0;
      }
      Ea(t >= 100);
      Ea((this.headers.length & 1) === 0);
      let A = e[Hu][e[dm]];
      Ea(A);
      this.statusCode = 0;
      this.statusText = "";
      this.bytesRead = 0;
      this.contentLength = "";
      this.keepAlive = "";
      this.connection = "";
      this.headers = [];
      this.headersSize = 0;
      if (t < 200) {
        return 0;
      }
      if (A.method !== "HEAD" && o && c !== parseInt(o, 10)) {
        va.destroy(n, new k7n());
        return -1;
      }
      A.onComplete(r);
      e[Hu][e[dm]++] = null;
      if (n[Q_]) {
        Ea(e[Ts] === 0);
        va.destroy(n, new D5("reset"));
        return Wg.ERROR.PAUSED;
      } else if (!s) {
        va.destroy(n, new D5("reset"));
        return Wg.ERROR.PAUSED;
      } else if (n[pl] && e[Ts] === 0) {
        va.destroy(n, new D5("reset"));
        return Wg.ERROR.PAUSED;
      } else if (e[jde] == null || e[jde] === 1) {
        setImmediate(() => e[E_]());
      } else {
        e[E_]();
      }
      return 0;
    }
  }
  function WOe(e) {
    let {
      socket: n,
      timeoutType: t,
      client: a,
      paused: r
    } = e.deref();
    if (t === $5) {
      if (!n[Q_] || n.writableNeedDrain || a[Ts] > 1) {
        Ea(!r, "cannot be paused while waiting for headers");
        va.destroy(n, new E7n());
      }
    } else if (t === Ude) {
      if (!r) {
        va.destroy(n, new I7n());
      }
    } else if (t === BIe) {
      Ea(a[Ts] === 0 && a[Sde]);
      va.destroy(n, new D5("socket idle timeout"));
    }
  }
  async function Z7n(e, n) {
    e[F5] = n;
    if (!fIe) {
      let t = () => {};
      n.on("error", t);
      fIe = await wIe;
      wIe = null;
      n.off("error", t);
    }
    if (n.errored) {
      throw n.errored;
    }
    if (n.destroyed) {
      throw new kie("destroyed");
    }
    n[_ie] = false;
    n[Q_] = false;
    n[pl] = false;
    n[Eie] = false;
    n[vo] = new aZe(e, n, fIe);
    va.addListener(n, "error", J7n);
    va.addListener(n, "readable", K7n);
    va.addListener(n, "end", P7n);
    va.addListener(n, "close", T7n);
    n[yIe] = false;
    n.on("close", W7n);
    return {
      version: "h1",
      defaultPipelining: 1,
      write(t) {
        return eRn(e, t);
      },
      resume() {
        X7n(e);
      },
      destroy(t, a) {
        if (n[yIe]) {
          queueMicrotask(a);
        } else {
          n.on("close", a);
          n.destroy(t);
        }
      },
      get destroyed() {
        return n.destroyed;
      },
      busy(t) {
        if (n[Q_] || n[pl] || n[Eie]) {
          return true;
        }
        if (t) {
          if (e[Ts] > 0 && !t.idempotent) {
            return true;
          }
          if (e[Ts] > 0 && (t.upgrade || t.method === "CONNECT")) {
            return true;
          }
          if (e[Ts] > 0 && va.bodyLength(t.body) !== 0 && (va.isStream(t.body) || va.isAsyncIterable(t.body) || va.isFormDataLike(t.body))) {
            return true;
          }
        }
        return false;
      }
    };
  }
  function J7n(e) {
    Ea(e.code !== "ERR_TLS_CERT_ALTNAME_INVALID");
    let n = this[vo];
    if (e.code === "ECONNRESET" && n.statusCode && !n.shouldKeepAlive) {
      n.onMessageComplete();
      return;
    }
    this[gm] = e;
    this[_Ie][z7n](e);
  }
  function K7n() {
    this[vo]?.readMore();
  }
  function P7n() {
    let e = this[vo];
    if (e.statusCode && !e.shouldKeepAlive) {
      e.onMessageComplete();
      return;
    }
    va.destroy(this, new kie("other side closed", va.getSocketInfo(this)));
  }
  function T7n() {
    let e = this[vo];
    if (e) {
      if (!this[gm] && e.statusCode && !e.shouldKeepAlive) {
        e.onMessageComplete();
      }
      this[vo].destroy();
      this[vo] = null;
    }
    let n = this[gm] || new kie("closed", va.getSocketInfo(this));
    let t = this[_Ie];
    t[F5] = null;
    t[tZe] = null;
    if (t.destroyed) {
      Ea(t[D7n] === 0);
      let a = t[Hu].splice(t[dm]);
      for (let r = 0; r < a.length; r++) {
        let o = a[r];
        va.errorRequest(t, o, n);
      }
    } else if (t[Ts] > 0 && n.code !== "UND_ERR_INFO") {
      let a = t[Hu][t[dm]];
      t[Hu][t[dm]++] = null;
      va.errorRequest(t, a, n);
    }
    t[N7n] = t[dm];
    Ea(t[Ts] === 0);
    t.emit("disconnect", t[nZe], [t], n);
    t[E_]();
  }
  function W7n() {
    this[yIe] = true;
  }
  function X7n(e) {
    let n = e[F5];
    if (n && !n.destroyed) {
      if (e[POe] === 0) {
        if (!n[_ie] && n.unref) {
          n.unref();
          n[_ie] = true;
        }
      } else if (n[_ie] && n.ref) {
        n.ref();
        n[_ie] = false;
      }
      if (e[POe] === 0) {
        if (n[vo].timeoutType !== BIe) {
          n[vo].setTimeout(e[Sde], BIe);
        }
      } else if (e[Ts] > 0 && n[vo].statusCode < 200) {
        if (n[vo].timeoutType !== $5) {
          let t = e[Hu][e[dm]];
          let a = t.headersTimeout ?? e[q7n];
          n[vo].setTimeout(a, $5);
        }
      }
    }
  }
  function V7n(e) {
    return e !== "GET" && e !== "HEAD" && e !== "OPTIONS" && e !== "TRACE" && e !== "CONNECT";
  }
  function eRn(e, n) {
    let {
      method: t,
      path: a,
      host: r,
      upgrade: o,
      blocking: c,
      reset: s
    } = n;
    let {
      body: A,
      headers: l,
      contentLength: p
    } = n;
    let g = t === "PUT" || t === "POST" || t === "PATCH" || t === "QUERY" || t === "PROPFIND" || t === "PROPPATCH";
    if (va.isFormDataLike(A)) {
      if (!bIe) {
        bIe = v5().extractBody;
      }
      let [w, C] = bIe(A);
      if (n.contentType == null) {
        l.push("content-type", C);
      }
      A = w.stream;
      p = w.length;
    } else if (va.isBlobLike(A) && n.contentType == null && A.type) {
      l.push("content-type", A.type);
    }
    if (A && typeof A.read === "function") {
      A.read(0);
    }
    let b = va.bodyLength(A);
    p = b ?? p;
    if (p === null) {
      p = n.contentLength;
    }
    if (p === 0 && !g) {
      p = null;
    }
    if (V7n(t) && p > 0 && n.contentLength !== null && n.contentLength !== p) {
      if (e[hIe]) {
        va.errorRequest(e, n, new z2());
        return false;
      }
      process.emitWarning(new z2());
    }
    let f = e[F5];
    let h = w => {
      if (n.aborted || n.completed) {
        return;
      }
      va.errorRequest(e, n, w || new eZe());
      va.destroy(A);
      va.destroy(f, new D5("aborted"));
    };
    try {
      n.onConnect(h);
    } catch (w) {
      va.errorRequest(e, n, w);
    }
    if (n.aborted) {
      return false;
    }
    if (t === "HEAD") {
      f[pl] = true;
    }
    if (o || t === "CONNECT") {
      f[pl] = true;
    }
    if (s != null) {
      f[pl] = s;
    }
    if (e[TOe] && f[U7n]++ >= e[TOe]) {
      f[pl] = true;
    }
    if (c) {
      f[Eie] = true;
    }
    let y = `${t} ${a} HTTP/1.1\r
`;
    if (typeof r === "string") {
      y += `host: ${r}\r
`;
    } else {
      y += e[$7n];
    }
    if (o) {
      y += `connection: upgrade\r
upgrade: ${o}\r
`;
    } else if (e[jde] && !f[pl]) {
      y += `connection: keep-alive\r
`;
    } else {
      y += `connection: close\r
`;
    }
    if (Array.isArray(l)) {
      for (let w = 0; w < l.length; w += 2) {
        let C = l[w + 0];
        let Q = l[w + 1];
        if (Array.isArray(Q)) {
          for (let I = 0; I < Q.length; I++) {
            y += `${C}: ${Q[I]}\r
`;
          }
        } else {
          y += `${C}: ${Q}\r
`;
        }
      }
    }
    if (KOe.sendHeaders.hasSubscribers) {
      KOe.sendHeaders.publish({
        request: n,
        headers: y,
        socket: f
      });
    }
    if (!A || b === 0) {
      XOe(h, null, e, n, f, p, y, g);
    } else if (va.isBuffer(A)) {
      XOe(h, A, e, n, f, p, y, g);
    } else if (va.isBlobLike(A)) {
      if (typeof A.stream === "function") {
        VOe(h, A.stream(), e, n, f, p, y, g);
      } else {
        tRn(h, A, e, n, f, p, y, g);
      }
    } else if (va.isStream(A)) {
      nRn(h, A, e, n, f, p, y, g);
    } else if (va.isIterable(A)) {
      VOe(h, A, e, n, f, p, y, g);
    } else {
      Ea(false);
    }
    return true;
  }
  function nRn(e, n, t, a, r, o, c, s) {
    Ea(o !== 0 || t[Ts] === 0, "stream body cannot be pipelined");
    let A = false;
    let l = new CIe({
      abort: e,
      socket: r,
      request: a,
      contentLength: o,
      client: t,
      expectsPayload: s,
      header: c
    });
    let p = function (h) {
      if (A) {
        return;
      }
      try {
        if (!l.write(h) && this.pause) {
          this.pause();
        }
      } catch (y) {
        va.destroy(this, y);
      }
    };
    let g = function () {
      if (A) {
        return;
      }
      if (n.resume) {
        n.resume();
      }
    };
    let b = function () {
      queueMicrotask(() => {
        n.removeListener("error", f);
      });
      if (!A) {
        let h = new eZe();
        queueMicrotask(() => f(h));
      }
    };
    let f = function (h) {
      if (A) {
        return;
      }
      A = true;
      Ea(r.destroyed || r[Q_] && t[Ts] <= 1);
      r.off("drain", g).off("error", f);
      n.removeListener("data", p).removeListener("end", f).removeListener("close", b);
      if (!h) {
        try {
          l.end();
        } catch (y) {
          h = y;
        }
      }
      l.destroy(h);
      if (h && (h.code !== "UND_ERR_INFO" || h.message !== "reset")) {
        va.destroy(n, h);
      } else {
        va.destroy(n);
      }
    };
    n.on("data", p).on("end", f).on("error", f).on("close", b);
    if (n.resume) {
      n.resume();
    }
    r.on("drain", g).on("error", f);
    if (n.errorEmitted ?? n.errored) {
      setImmediate(() => f(n.errored));
    } else if (n.endEmitted ?? n.readableEnded) {
      setImmediate(() => f(null));
    }
    if (n.closeEmitted ?? n.closed) {
      setImmediate(b);
    }
  }
  function XOe(e, n, t, a, r, o, c, s) {
    try {
      if (!n) {
        if (o === 0) {
          r.write(`${c}content-length: 0\r
\r
`, "latin1");
        } else {
          Ea(o === null, "no body must not have content length");
          r.write(`${c}\r
`, "latin1");
        }
      } else if (va.isBuffer(n)) {
        Ea(o === n.byteLength, "buffer body must have content length");
        r.cork();
        r.write(`${c}content-length: ${o}\r
\r
`, "latin1");
        r.write(n);
        r.uncork();
        a.onBodySent(n);
        if (!s && a.reset !== false) {
          r[pl] = true;
        }
      }
      a.onRequestSent();
      t[E_]();
    } catch (A) {
      e(A);
    }
  }
  async function tRn(e, n, t, a, r, o, c, s) {
    Ea(o === n.size, "blob body must have content length");
    try {
      if (o != null && o !== n.size) {
        throw new z2();
      }
      let A = Buffer.from(await n.arrayBuffer());
      r.cork();
      r.write(`${c}content-length: ${o}\r
\r
`, "latin1");
      r.write(A);
      r.uncork();
      a.onBodySent(A);
      a.onRequestSent();
      if (!s && a.reset !== false) {
        r[pl] = true;
      }
      t[E_]();
    } catch (A) {
      e(A);
    }
  }
  async function VOe(e, n, t, a, r, o, c, s) {
    Ea(o !== 0 || t[Ts] === 0, "iterator body cannot be pipelined");
    let A = null;
    function l() {
      if (A) {
        let b = A;
        A = null;
        b();
      }
    }
    let p = () => new Promise((b, f) => {
      Ea(A === null);
      if (r[gm]) {
        f(r[gm]);
      } else {
        A = b;
      }
    });
    r.on("close", l).on("drain", l);
    let g = new CIe({
      abort: e,
      socket: r,
      request: a,
      contentLength: o,
      client: t,
      expectsPayload: s,
      header: c
    });
    try {
      for await (let b of n) {
        if (r[gm]) {
          throw r[gm];
        }
        if (!g.write(b)) {
          await p();
        }
      }
      g.end();
    } catch (b) {
      g.destroy(b);
    } finally {
      r.off("close", l).off("drain", l);
    }
  }
  class CIe {
    constructor({
      abort: e,
      socket: n,
      request: t,
      contentLength: a,
      client: r,
      expectsPayload: o,
      header: c
    }) {
      this.socket = n;
      this.request = t;
      this.contentLength = a;
      this.client = r;
      this.bytesWritten = 0;
      this.expectsPayload = o;
      this.header = c;
      this.abort = e;
      n[Q_] = true;
    }
    write(e) {
      let {
        socket: n,
        request: t,
        contentLength: a,
        client: r,
        bytesWritten: o,
        expectsPayload: c,
        header: s
      } = this;
      if (n[gm]) {
        throw n[gm];
      }
      if (n.destroyed) {
        return false;
      }
      let A = Buffer.byteLength(e);
      if (!A) {
        return true;
      }
      if (a !== null && o + A > a) {
        if (r[hIe]) {
          throw new z2();
        }
        process.emitWarning(new z2());
      }
      n.cork();
      if (o === 0) {
        if (!c && t.reset !== false) {
          n[pl] = true;
        }
        if (a === null) {
          n.write(`${s}transfer-encoding: chunked\r
`, "latin1");
        } else {
          n.write(`${s}content-length: ${a}\r
\r
`, "latin1");
        }
      }
      if (a === null) {
        n.write(`\r
${A.toString(16)}\r
`, "latin1");
      }
      this.bytesWritten += A;
      let l = n.write(e);
      n.uncork();
      t.onBodySent(e);
      if (!l) {
        if (n[vo].timeout && n[vo].timeoutType === $5) {
          if (n[vo].timeout.refresh) {
            n[vo].timeout.refresh();
          }
        }
      }
      return l;
    }
    end() {
      let {
        socket: e,
        contentLength: n,
        client: t,
        bytesWritten: a,
        expectsPayload: r,
        header: o,
        request: c
      } = this;
      c.onRequestSent();
      e[Q_] = false;
      if (e[gm]) {
        throw e[gm];
      }
      if (e.destroyed) {
        return;
      }
      if (a === 0) {
        if (r) {
          e.write(`${o}content-length: 0\r
\r
`, "latin1");
        } else {
          e.write(`${o}\r
`, "latin1");
        }
      } else if (n === null) {
        e.write(`\r
0\r
\r
`, "latin1");
      }
      if (n !== null && a !== n) {
        if (t[hIe]) {
          throw new z2();
        } else {
          process.emitWarning(new z2());
        }
      }
      if (e[vo].timeout && e[vo].timeoutType === $5) {
        if (e[vo].timeout.refresh) {
          e[vo].timeout.refresh();
        }
      }
      t[E_]();
    }
    destroy(e) {
      let {
        socket: n,
        client: t,
        abort: a
      } = this;
      n[Q_] = false;
      if (e) {
        Ea(t[Ts] <= 1, "pipeline should only contain this request");
        a(e);
      }
    }
  }
  iZe.exports = Z7n;
});
