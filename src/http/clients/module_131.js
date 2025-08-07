var O2 = he((czt, BZe) => {
  var Kh = wn("node:assert");
  var bZe = wn("node:net");
  var xie = wn("node:http");
  var H2 = za();
  var {
    ClientStats: $Rn
  } = Y0e();
  var {
    channels: N5
  } = Hh();
  var NRn = EYe();
  var GRn = L2();
  var {
    InvalidArgumentError: Zo,
    InformationalError: LRn,
    ClientDestroyedError: MRn
  } = hi();
  var qRn = hie();
  var {
    kUrl: nb,
    kServerName: x_,
    kClient: jRn,
    kBusy: xIe,
    kConnect: URn,
    kResuming: Y2,
    kRunning: Nie,
    kPending: Gie,
    kSize: $ie,
    kQueue: Zu,
    kConnected: SRn,
    kConnecting: G5,
    kNeedDrain: D_,
    kKeepAliveDefaultTimeout: uZe,
    kHostHeader: zRn,
    kPendingIdx: Ju,
    kRunningIdx: Ph,
    kError: RRn,
    kPipelining: Zde,
    kKeepAliveTimeoutValue: HRn,
    kMaxHeadersSize: YRn,
    kKeepAliveMaxTimeout: ORn,
    kKeepAliveTimeoutThreshold: ZRn,
    kHeadersTimeout: JRn,
    kBodyTimeout: KRn,
    kStrictContentLength: PRn,
    kConnector: vie,
    kMaxRequests: vIe,
    kCounter: TRn,
    kClose: WRn,
    kDestroy: XRn,
    kDispatch: VRn,
    kLocalAddress: Die,
    kMaxResponseSize: eHn,
    kOnError: nHn,
    kHTTPContext: Jo,
    kMaxConcurrentStreams: tHn,
    kResume: Fie
  } = yr();
  var aHn = rZe();
  var iHn = mZe();
  var v_ = Symbol("kClosedResolve");
  var rHn = xie && xie.maxHeaderSize && Number.isInteger(xie.maxHeaderSize) && xie.maxHeaderSize > 0 ? () => xie.maxHeaderSize : () => {
    throw new Zo("http module not available or http.maxHeaderSize invalid");
  };
  var dZe = () => {};
  function fZe(e) {
    return e[Zde] ?? e[Jo]?.defaultPipelining ?? 1;
  }
  class hZe extends GRn {
    constructor(e, {
      maxHeaderSize: n,
      headersTimeout: t,
      socketTimeout: a,
      requestTimeout: r,
      connectTimeout: o,
      bodyTimeout: c,
      idleTimeout: s,
      keepAlive: A,
      keepAliveTimeout: l,
      maxKeepAliveTimeout: p,
      keepAliveMaxTimeout: g,
      keepAliveTimeoutThreshold: b,
      socketPath: f,
      pipelining: h,
      tls: y,
      strictContentLength: w,
      maxCachedSessions: C,
      connect: Q,
      maxRequestsPerClient: I,
      localAddress: M,
      maxResponseSize: v,
      autoSelectFamily: F,
      autoSelectFamilyAttemptTimeout: E,
      maxConcurrentStreams: z,
      allowH2: U
    } = {}) {
      if (A !== undefined) {
        throw new Zo("unsupported keepAlive, use pipelining=0 instead");
      }
      if (a !== undefined) {
        throw new Zo("unsupported socketTimeout, use headersTimeout & bodyTimeout instead");
      }
      if (r !== undefined) {
        throw new Zo("unsupported requestTimeout, use headersTimeout & bodyTimeout instead");
      }
      if (s !== undefined) {
        throw new Zo("unsupported idleTimeout, use keepAliveTimeout instead");
      }
      if (p !== undefined) {
        throw new Zo("unsupported maxKeepAliveTimeout, use keepAliveMaxTimeout instead");
      }
      if (n != null) {
        if (!Number.isInteger(n) || n < 1) {
          throw new Zo("invalid maxHeaderSize");
        }
      } else {
        n = rHn();
      }
      if (f != null && typeof f !== "string") {
        throw new Zo("invalid socketPath");
      }
      if (o != null && (!Number.isFinite(o) || o < 0)) {
        throw new Zo("invalid connectTimeout");
      }
      if (l != null && (!Number.isFinite(l) || l <= 0)) {
        throw new Zo("invalid keepAliveTimeout");
      }
      if (g != null && (!Number.isFinite(g) || g <= 0)) {
        throw new Zo("invalid keepAliveMaxTimeout");
      }
      if (b != null && !Number.isFinite(b)) {
        throw new Zo("invalid keepAliveTimeoutThreshold");
      }
      if (t != null && (!Number.isInteger(t) || t < 0)) {
        throw new Zo("headersTimeout must be a positive integer or zero");
      }
      if (c != null && (!Number.isInteger(c) || c < 0)) {
        throw new Zo("bodyTimeout must be a positive integer or zero");
      }
      if (Q != null && typeof Q !== "function" && typeof Q !== "object") {
        throw new Zo("connect must be a function or an object");
      }
      if (I != null && (!Number.isInteger(I) || I < 0)) {
        throw new Zo("maxRequestsPerClient must be a positive number");
      }
      if (M != null && (typeof M !== "string" || bZe.isIP(M) === 0)) {
        throw new Zo("localAddress must be valid string IP address");
      }
      if (v != null && (!Number.isInteger(v) || v < -1)) {
        throw new Zo("maxResponseSize must be a positive number");
      }
      if (E != null && (!Number.isInteger(E) || E < -1)) {
        throw new Zo("autoSelectFamilyAttemptTimeout must be a positive number");
      }
      if (U != null && typeof U !== "boolean") {
        throw new Zo("allowH2 must be a valid boolean value");
      }
      if (z != null && (typeof z !== "number" || z < 1)) {
        throw new Zo("maxConcurrentStreams must be a positive integer, greater than 0");
      }
      super();
      if (typeof Q !== "function") {
        Q = qRn({
          ...y,
          maxCachedSessions: C,
          allowH2: U,
          socketPath: f,
          timeout: o,
          ...(typeof F === "boolean" ? {
            autoSelectFamily: F,
            autoSelectFamilyAttemptTimeout: E
          } : undefined),
          ...Q
        });
      }
      this[nb] = H2.parseOrigin(e);
      this[vie] = Q;
      this[Zde] = h ?? 1;
      this[YRn] = n;
      this[uZe] = l == null ? 4000 : l;
      this[ORn] = g == null ? 600000 : g;
      this[ZRn] = b == null ? 2000 : b;
      this[HRn] = this[uZe];
      this[x_] = null;
      this[Die] = M ?? null;
      this[Y2] = 0;
      this[D_] = 0;
      this[zRn] = `host: ${this[nb].hostname}${this[nb].port ? `:${this[nb].port}` : ""}\r
`;
      this[KRn] = c ?? 300000;
      this[JRn] = t ?? 300000;
      this[PRn] = w == null ? true : w;
      this[vIe] = I;
      this[v_] = null;
      this[eHn] = v > -1 ? v : -1;
      this[tHn] = z ?? 100;
      this[Jo] = null;
      this[Zu] = [];
      this[Ph] = 0;
      this[Ju] = 0;
      this[Fie] = Z => DIe(this, Z);
      this[nHn] = Z => yZe(this, Z);
    }
    get pipelining() {
      return this[Zde];
    }
    set pipelining(e) {
      this[Zde] = e;
      this[Fie](true);
    }
    get stats() {
      return new $Rn(this);
    }
    get [Gie]() {
      return this[Zu].length - this[Ju];
    }
    get [Nie]() {
      return this[Ju] - this[Ph];
    }
    get [$ie]() {
      return this[Zu].length - this[Ph];
    }
    get [SRn]() {
      return !!this[Jo] && !this[G5] && !this[Jo].destroyed;
    }
    get [xIe]() {
      return Boolean(this[Jo]?.busy(null) || this[$ie] >= (fZe(this) || 1) || this[Gie] > 0);
    }
    [URn](e) {
      wZe(this);
      this.once("connect", e);
    }
    [VRn](e, n) {
      let t = e.origin || this[nb].origin;
      let a = new NRn(t, e, n);
      this[Zu].push(a);
      if (this[Y2]) ;else if (H2.bodyLength(a.body) == null && H2.isIterable(a.body)) {
        this[Y2] = 1;
        queueMicrotask(() => DIe(this));
      } else {
        this[Fie](true);
      }
      if (this[Y2] && this[D_] !== 2 && this[xIe]) {
        this[D_] = 2;
      }
      return this[D_] < 2;
    }
    async [WRn]() {
      return new Promise(e => {
        if (this[$ie]) {
          this[v_] = e;
        } else {
          e(null);
        }
      });
    }
    async [XRn](e) {
      return new Promise(n => {
        let t = this[Zu].splice(this[Ju]);
        for (let r = 0; r < t.length; r++) {
          let o = t[r];
          H2.errorRequest(this, o, e);
        }
        let a = () => {
          if (this[v_]) {
            this[v_]();
            this[v_] = null;
          }
          n(null);
        };
        if (this[Jo]) {
          this[Jo].destroy(e, a);
          this[Jo] = null;
        } else {
          queueMicrotask(a);
        }
        this[Fie]();
      });
    }
  }
  function yZe(e, n) {
    if (e[Nie] === 0 && n.code !== "UND_ERR_INFO" && n.code !== "UND_ERR_SOCKET") {
      Kh(e[Ju] === e[Ph]);
      let t = e[Zu].splice(e[Ph]);
      for (let a = 0; a < t.length; a++) {
        let r = t[a];
        H2.errorRequest(e, r, n);
      }
      Kh(e[$ie] === 0);
    }
  }
  async function wZe(e) {
    Kh(!e[G5]);
    Kh(!e[Jo]);
    let {
      host: n,
      hostname: t,
      protocol: a,
      port: r
    } = e[nb];
    if (t[0] === "[") {
      let o = t.indexOf("]");
      Kh(o !== -1);
      let c = t.substring(1, o);
      Kh(bZe.isIPv6(c));
      t = c;
    }
    e[G5] = true;
    if (N5.beforeConnect.hasSubscribers) {
      N5.beforeConnect.publish({
        connectParams: {
          host: n,
          hostname: t,
          protocol: a,
          port: r,
          version: e[Jo]?.version,
          servername: e[x_],
          localAddress: e[Die]
        },
        connector: e[vie]
      });
    }
    try {
      let o = await new Promise((c, s) => {
        e[vie]({
          host: n,
          hostname: t,
          protocol: a,
          port: r,
          servername: e[x_],
          localAddress: e[Die]
        }, (A, l) => {
          if (A) {
            s(A);
          } else {
            c(l);
          }
        });
      });
      if (e.destroyed) {
        H2.destroy(o.on("error", dZe), new MRn());
        return;
      }
      Kh(o);
      try {
        e[Jo] = o.alpnProtocol === "h2" ? await iHn(e, o) : await aHn(e, o);
      } catch (c) {
        o.destroy().on("error", dZe);
        throw c;
      }
      e[G5] = false;
      o[TRn] = 0;
      o[vIe] = e[vIe];
      o[jRn] = e;
      o[RRn] = null;
      if (N5.connected.hasSubscribers) {
        N5.connected.publish({
          connectParams: {
            host: n,
            hostname: t,
            protocol: a,
            port: r,
            version: e[Jo]?.version,
            servername: e[x_],
            localAddress: e[Die]
          },
          connector: e[vie],
          socket: o
        });
      }
      e.emit("connect", e[nb], [e]);
    } catch (o) {
      if (e.destroyed) {
        return;
      }
      e[G5] = false;
      if (N5.connectError.hasSubscribers) {
        N5.connectError.publish({
          connectParams: {
            host: n,
            hostname: t,
            protocol: a,
            port: r,
            version: e[Jo]?.version,
            servername: e[x_],
            localAddress: e[Die]
          },
          connector: e[vie],
          error: o
        });
      }
      if (o.code === "ERR_TLS_CERT_ALTNAME_INVALID") {
        Kh(e[Nie] === 0);
        while (e[Gie] > 0 && e[Zu][e[Ju]].servername === e[x_]) {
          let c = e[Zu][e[Ju]++];
          H2.errorRequest(e, c, o);
        }
      } else {
        yZe(e, o);
      }
      e.emit("connectionError", e[nb], [e], o);
    }
    e[Fie]();
  }
  function gZe(e) {
    e[D_] = 0;
    e.emit("drain", e[nb], [e]);
  }
  function DIe(e, n) {
    if (e[Y2] === 2) {
      return;
    }
    e[Y2] = 2;
    oHn(e, n);
    e[Y2] = 0;
    if (e[Ph] > 256) {
      e[Zu].splice(0, e[Ph]);
      e[Ju] -= e[Ph];
      e[Ph] = 0;
    }
  }
  function oHn(e, n) {
    while (true) {
      if (e.destroyed) {
        Kh(e[Gie] === 0);
        return;
      }
      if (e[v_] && !e[$ie]) {
        e[v_]();
        e[v_] = null;
        return;
      }
      if (e[Jo]) {
        e[Jo].resume();
      }
      if (e[xIe]) {
        e[D_] = 2;
      } else if (e[D_] === 2) {
        if (n) {
          e[D_] = 1;
          queueMicrotask(() => gZe(e));
        } else {
          gZe(e);
        }
        continue;
      }
      if (e[Gie] === 0) {
        return;
      }
      if (e[Nie] >= (fZe(e) || 1)) {
        return;
      }
      let t = e[Zu][e[Ju]];
      if (e[nb].protocol === "https:" && e[x_] !== t.servername) {
        if (e[Nie] > 0) {
          return;
        }
        e[x_] = t.servername;
        e[Jo]?.destroy(new LRn("servername changed"), () => {
          e[Jo] = null;
          DIe(e);
        });
      }
      if (e[G5]) {
        return;
      }
      if (!e[Jo]) {
        wZe(e);
        return;
      }
      if (e[Jo].destroyed) {
        return;
      }
      if (e[Jo].busy(t)) {
        return;
      }
      if (!t.aborted && e[Jo].write(t)) {
        e[Ju]++;
      } else {
        e[Zu].splice(e[Ju], 1);
      }
    }
  }
  BZe.exports = hZe;
});
