var hfe = he((NKt, Pnn) => {
  var Eet = wn("events");
  var Qet = wn("https");
  var Iet = wn("http");
  var Snn = wn("net");
  var xet = wn("tls");
  var {
    randomBytes: vet,
    createHash: Det
  } = wn("crypto");
  var {
    Duplex: FKt,
    Readable: $Kt
  } = wn("stream");
  var {
    URL: A1e
  } = wn("url");
  var _C = ose();
  var Fet = i1e();
  var $et = o1e();
  var {
    isBlob: Net
  } = mT();
  var {
    BINARY_TYPES: jnn,
    EMPTY_BUFFER: gfe,
    GUID: Get,
    kForOnEventAttribute: l1e,
    kListener: Let,
    kStatusCode: Met,
    kWebSocket: Vc,
    NOOP: znn
  } = hy();
  var {
    EventTarget: {
      addEventListener: qet,
      removeEventListener: jet
    }
  } = Mnn();
  var {
    format: Uet,
    parse: zet
  } = s1e();
  var {
    toBuffer: Ret
  } = ise();
  var Rnn = Symbol("kAborted");
  var p1e = [8, 13];
  var wy = ["CONNECTING", "OPEN", "CLOSING", "CLOSED"];
  var Het = /^[!#$%&'*+\-.0-9A-Z^_`|a-z~]+$/;
  class Sa extends Eet {
    constructor(e, n, t) {
      super();
      this._binaryType = jnn[0];
      this._closeCode = 1006;
      this._closeFrameReceived = false;
      this._closeFrameSent = false;
      this._closeMessage = gfe;
      this._closeTimer = null;
      this._errorEmitted = false;
      this._extensions = {};
      this._paused = false;
      this._protocol = "";
      this._readyState = Sa.CONNECTING;
      this._receiver = null;
      this._sender = null;
      this._socket = null;
      if (e !== null) {
        this._bufferedAmount = 0;
        this._isServer = false;
        this._redirects = 0;
        if (n === undefined) {
          n = [];
        } else if (!Array.isArray(n)) {
          if (typeof n === "object" && n !== null) {
            t = n;
            n = [];
          } else {
            n = [n];
          }
        }
        Hnn(this, e, n, t);
      } else {
        this._autoPong = t.autoPong;
        this._isServer = true;
      }
    }
    get binaryType() {
      return this._binaryType;
    }
    set binaryType(e) {
      if (!jnn.includes(e)) {
        return;
      }
      this._binaryType = e;
      if (this._receiver) {
        this._receiver._binaryType = e;
      }
    }
    get bufferedAmount() {
      if (!this._socket) {
        return this._bufferedAmount;
      }
      return this._socket._writableState.length + this._sender._bufferedBytes;
    }
    get extensions() {
      return Object.keys(this._extensions).join();
    }
    get isPaused() {
      return this._paused;
    }
    get onclose() {
      return null;
    }
    get onerror() {
      return null;
    }
    get onopen() {
      return null;
    }
    get onmessage() {
      return null;
    }
    get protocol() {
      return this._protocol;
    }
    get readyState() {
      return this._readyState;
    }
    get url() {
      return this._url;
    }
    setSocket(e, n, t) {
      let a = new Fet({
        allowSynchronousEvents: t.allowSynchronousEvents,
        binaryType: this.binaryType,
        extensions: this._extensions,
        isServer: this._isServer,
        maxPayload: t.maxPayload,
        skipUTF8Validation: t.skipUTF8Validation
      });
      let r = new $et(e, this._extensions, t.generateMask);
      this._receiver = a;
      this._sender = r;
      this._socket = e;
      a[Vc] = this;
      r[Vc] = this;
      e[Vc] = this;
      a.on("conclude", Zet);
      a.on("drain", Jet);
      a.on("error", Ket);
      a.on("message", Pet);
      a.on("ping", Tet);
      a.on("pong", Wet);
      r.onerror = Xet;
      if (e.setTimeout) {
        e.setTimeout(0);
      }
      if (e.setNoDelay) {
        e.setNoDelay();
      }
      if (n.length > 0) {
        e.unshift(n);
      }
      e.on("close", Znn);
      e.on("data", ffe);
      e.on("end", Jnn);
      e.on("error", Knn);
      this._readyState = Sa.OPEN;
      this.emit("open");
    }
    emitClose() {
      if (!this._socket) {
        this._readyState = Sa.CLOSED;
        this.emit("close", this._closeCode, this._closeMessage);
        return;
      }
      if (this._extensions[_C.extensionName]) {
        this._extensions[_C.extensionName].cleanup();
      }
      this._receiver.removeAllListeners();
      this._readyState = Sa.CLOSED;
      this.emit("close", this._closeCode, this._closeMessage);
    }
    close(e, n) {
      if (this.readyState === Sa.CLOSED) {
        return;
      }
      if (this.readyState === Sa.CONNECTING) {
        cp(this, this._req, "WebSocket was closed before the connection was established");
        return;
      }
      if (this.readyState === Sa.CLOSING) {
        if (this._closeFrameSent && (this._closeFrameReceived || this._receiver._writableState.errorEmitted)) {
          this._socket.end();
        }
        return;
      }
      this._readyState = Sa.CLOSING;
      this._sender.close(e, n, !this._isServer, t => {
        if (t) {
          return;
        }
        this._closeFrameSent = true;
        if (this._closeFrameReceived || this._receiver._writableState.errorEmitted) {
          this._socket.end();
        }
      });
      Onn(this);
    }
    pause() {
      if (this.readyState === Sa.CONNECTING || this.readyState === Sa.CLOSED) {
        return;
      }
      this._paused = true;
      this._socket.pause();
    }
    ping(e, n, t) {
      if (this.readyState === Sa.CONNECTING) {
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      }
      if (typeof e === "function") {
        t = e;
        e = n = undefined;
      } else if (typeof n === "function") {
        t = n;
        n = undefined;
      }
      if (typeof e === "number") {
        e = e.toString();
      }
      if (this.readyState !== Sa.OPEN) {
        m1e(this, e, t);
        return;
      }
      if (n === undefined) {
        n = !this._isServer;
      }
      this._sender.ping(e || gfe, n, t);
    }
    pong(e, n, t) {
      if (this.readyState === Sa.CONNECTING) {
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      }
      if (typeof e === "function") {
        t = e;
        e = n = undefined;
      } else if (typeof n === "function") {
        t = n;
        n = undefined;
      }
      if (typeof e === "number") {
        e = e.toString();
      }
      if (this.readyState !== Sa.OPEN) {
        m1e(this, e, t);
        return;
      }
      if (n === undefined) {
        n = !this._isServer;
      }
      this._sender.pong(e || gfe, n, t);
    }
    resume() {
      if (this.readyState === Sa.CONNECTING || this.readyState === Sa.CLOSED) {
        return;
      }
      this._paused = false;
      if (!this._receiver._writableState.needDrain) {
        this._socket.resume();
      }
    }
    send(e, n, t) {
      if (this.readyState === Sa.CONNECTING) {
        throw new Error("WebSocket is not open: readyState 0 (CONNECTING)");
      }
      if (typeof n === "function") {
        t = n;
        n = {};
      }
      if (typeof e === "number") {
        e = e.toString();
      }
      if (this.readyState !== Sa.OPEN) {
        m1e(this, e, t);
        return;
      }
      let a = {
        binary: typeof e !== "string",
        mask: !this._isServer,
        compress: true,
        fin: true,
        ...n
      };
      if (!this._extensions[_C.extensionName]) {
        a.compress = false;
      }
      this._sender.send(e || gfe, a, t);
    }
    terminate() {
      if (this.readyState === Sa.CLOSED) {
        return;
      }
      if (this.readyState === Sa.CONNECTING) {
        cp(this, this._req, "WebSocket was closed before the connection was established");
        return;
      }
      if (this._socket) {
        this._readyState = Sa.CLOSING;
        this._socket.destroy();
      }
    }
  }
  Object.defineProperty(Sa, "CONNECTING", {
    enumerable: true,
    value: wy.indexOf("CONNECTING")
  });
  Object.defineProperty(Sa.prototype, "CONNECTING", {
    enumerable: true,
    value: wy.indexOf("CONNECTING")
  });
  Object.defineProperty(Sa, "OPEN", {
    enumerable: true,
    value: wy.indexOf("OPEN")
  });
  Object.defineProperty(Sa.prototype, "OPEN", {
    enumerable: true,
    value: wy.indexOf("OPEN")
  });
  Object.defineProperty(Sa, "CLOSING", {
    enumerable: true,
    value: wy.indexOf("CLOSING")
  });
  Object.defineProperty(Sa.prototype, "CLOSING", {
    enumerable: true,
    value: wy.indexOf("CLOSING")
  });
  Object.defineProperty(Sa, "CLOSED", {
    enumerable: true,
    value: wy.indexOf("CLOSED")
  });
  Object.defineProperty(Sa.prototype, "CLOSED", {
    enumerable: true,
    value: wy.indexOf("CLOSED")
  });
  ["binaryType", "bufferedAmount", "extensions", "isPaused", "protocol", "readyState", "url"].forEach(e => {
    Object.defineProperty(Sa.prototype, e, {
      enumerable: true
    });
  });
  ["open", "error", "close", "message"].forEach(e => {
    Object.defineProperty(Sa.prototype, `on${e}`, {
      enumerable: true,
      get() {
        for (let n of this.listeners(e)) {
          if (n[l1e]) {
            return n[Let];
          }
        }
        return null;
      },
      set(n) {
        for (let t of this.listeners(e)) {
          if (t[l1e]) {
            this.removeListener(e, t);
            break;
          }
        }
        if (typeof n !== "function") {
          return;
        }
        this.addEventListener(e, n, {
          [l1e]: true
        });
      }
    });
  });
  Sa.prototype.addEventListener = qet;
  Sa.prototype.removeEventListener = jet;
  Pnn.exports = Sa;
  function Hnn(e, n, t, a) {
    let r = {
      allowSynchronousEvents: true,
      autoPong: true,
      protocolVersion: p1e[1],
      maxPayload: 104857600,
      skipUTF8Validation: false,
      perMessageDeflate: true,
      followRedirects: false,
      maxRedirects: 10,
      ...a,
      socketPath: undefined,
      hostname: undefined,
      protocol: undefined,
      timeout: undefined,
      method: "GET",
      host: undefined,
      path: undefined,
      port: undefined
    };
    e._autoPong = r.autoPong;
    if (!p1e.includes(r.protocolVersion)) {
      throw new RangeError(`Unsupported protocol version: ${r.protocolVersion} (supported versions: ${p1e.join(", ")})`);
    }
    let o;
    if (n instanceof A1e) {
      o = n;
    } else {
      try {
        o = new A1e(n);
      } catch (y) {
        throw new SyntaxError(`Invalid URL: ${n}`);
      }
    }
    if (o.protocol === "http:") {
      o.protocol = "ws:";
    } else if (o.protocol === "https:") {
      o.protocol = "wss:";
    }
    e._url = o.href;
    let c = o.protocol === "wss:";
    let s = o.protocol === "ws+unix:";
    let A;
    if (o.protocol !== "ws:" && !c && !s) {
      A = `The URL's protocol must be one of "ws:", "wss:", "http:", "https:", or "ws+unix:"`;
    } else if (s && !o.pathname) {
      A = "The URL's pathname is empty";
    } else if (o.hash) {
      A = "The URL contains a fragment identifier";
    }
    if (A) {
      let y = new SyntaxError(A);
      if (e._redirects === 0) {
        throw y;
      } else {
        bfe(e, y);
        return;
      }
    }
    let l = c ? 443 : 80;
    let p = vet(16).toString("base64");
    let g = c ? Qet.request : Iet.request;
    let b = new Set();
    let f;
    r.createConnection = r.createConnection || (c ? Oet : Yet);
    r.defaultPort = r.defaultPort || l;
    r.port = o.port || l;
    r.host = o.hostname.startsWith("[") ? o.hostname.slice(1, -1) : o.hostname;
    r.headers = {
      ...r.headers,
      "Sec-WebSocket-Version": r.protocolVersion,
      "Sec-WebSocket-Key": p,
      Connection: "Upgrade",
      Upgrade: "websocket"
    };
    r.path = o.pathname + o.search;
    r.timeout = r.handshakeTimeout;
    if (r.perMessageDeflate) {
      f = new _C(r.perMessageDeflate !== true ? r.perMessageDeflate : {}, false, r.maxPayload);
      r.headers["Sec-WebSocket-Extensions"] = Uet({
        [_C.extensionName]: f.offer()
      });
    }
    if (t.length) {
      for (let y of t) {
        if (typeof y !== "string" || !Het.test(y) || b.has(y)) {
          throw new SyntaxError("An invalid or duplicated subprotocol was specified");
        }
        b.add(y);
      }
      r.headers["Sec-WebSocket-Protocol"] = t.join(",");
    }
    if (r.origin) {
      if (r.protocolVersion < 13) {
        r.headers["Sec-WebSocket-Origin"] = r.origin;
      } else {
        r.headers.Origin = r.origin;
      }
    }
    if (o.username || o.password) {
      r.auth = `${o.username}:${o.password}`;
    }
    if (s) {
      let y = r.path.split(":");
      r.socketPath = y[0];
      r.path = y[1];
    }
    let h;
    if (r.followRedirects) {
      if (e._redirects === 0) {
        e._originalIpc = s;
        e._originalSecure = c;
        e._originalHostOrSocketPath = s ? r.socketPath : o.host;
        let y = a && a.headers;
        a = {
          ...a,
          headers: {}
        };
        if (y) {
          for (let [w, C] of Object.entries(y)) {
            a.headers[w.toLowerCase()] = C;
          }
        }
      } else if (e.listenerCount("redirect") === 0) {
        let y = s ? e._originalIpc ? r.socketPath === e._originalHostOrSocketPath : false : e._originalIpc ? false : o.host === e._originalHostOrSocketPath;
        if (!y || e._originalSecure && !c) {
          delete r.headers.authorization;
          delete r.headers.cookie;
          if (!y) {
            delete r.headers.host;
          }
          r.auth = undefined;
        }
      }
      if (r.auth && !a.headers.authorization) {
        a.headers.authorization = "Basic " + Buffer.from(r.auth).toString("base64");
      }
      h = e._req = g(r);
      if (e._redirects) {
        e.emit("redirect", e.url, h);
      }
    } else {
      h = e._req = g(r);
    }
    if (r.timeout) {
      h.on("timeout", () => {
        cp(e, h, "Opening handshake has timed out");
      });
    }
    h.on("error", y => {
      if (h === null || h[Rnn]) {
        return;
      }
      h = e._req = null;
      bfe(e, y);
    });
    h.on("response", y => {
      let w = y.headers.location;
      let C = y.statusCode;
      if (w && r.followRedirects && C >= 300 && C < 400) {
        if (++e._redirects > r.maxRedirects) {
          cp(e, h, "Maximum redirects exceeded");
          return;
        }
        h.abort();
        let Q;
        try {
          Q = new A1e(w, n);
        } catch (I) {
          let M = new SyntaxError(`Invalid URL: ${w}`);
          bfe(e, M);
          return;
        }
        Hnn(e, Q, t, a);
      } else if (!e.emit("unexpected-response", h, y)) {
        cp(e, h, `Unexpected server response: ${y.statusCode}`);
      }
    });
    h.on("upgrade", (y, w, C) => {
      e.emit("upgrade", y);
      if (e.readyState !== Sa.CONNECTING) {
        return;
      }
      h = e._req = null;
      let Q = y.headers.upgrade;
      if (Q === undefined || Q.toLowerCase() !== "websocket") {
        cp(e, w, "Invalid Upgrade header");
        return;
      }
      let I = Det("sha1").update(p + Get).digest("base64");
      if (y.headers["sec-websocket-accept"] !== I) {
        cp(e, w, "Invalid Sec-WebSocket-Accept header");
        return;
      }
      let M = y.headers["sec-websocket-protocol"];
      let v;
      if (M !== undefined) {
        if (!b.size) {
          v = "Server sent a subprotocol but none was requested";
        } else if (!b.has(M)) {
          v = "Server sent an invalid subprotocol";
        }
      } else if (b.size) {
        v = "Server sent no subprotocol";
      }
      if (v) {
        cp(e, w, v);
        return;
      }
      if (M) {
        e._protocol = M;
      }
      let F = y.headers["sec-websocket-extensions"];
      if (F !== undefined) {
        if (!f) {
          cp(e, w, "Server sent a Sec-WebSocket-Extensions header but no extension was requested");
          return;
        }
        let E;
        try {
          E = zet(F);
        } catch (U) {
          cp(e, w, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        let z = Object.keys(E);
        if (z.length !== 1 || z[0] !== _C.extensionName) {
          cp(e, w, "Server indicated an extension that was not requested");
          return;
        }
        try {
          f.accept(E[_C.extensionName]);
        } catch (U) {
          cp(e, w, "Invalid Sec-WebSocket-Extensions header");
          return;
        }
        e._extensions[_C.extensionName] = f;
      }
      e.setSocket(w, C, {
        allowSynchronousEvents: r.allowSynchronousEvents,
        generateMask: r.generateMask,
        maxPayload: r.maxPayload,
        skipUTF8Validation: r.skipUTF8Validation
      });
    });
    if (r.finishRequest) {
      r.finishRequest(h, e);
    } else {
      h.end();
    }
  }
  function bfe(e, n) {
    e._readyState = Sa.CLOSING;
    e._errorEmitted = true;
    e.emit("error", n);
    e.emitClose();
  }
  function Yet(e) {
    e.path = e.socketPath;
    return Snn.connect(e);
  }
  function Oet(e) {
    e.path = undefined;
    if (!e.servername && e.servername !== "") {
      e.servername = Snn.isIP(e.host) ? "" : e.host;
    }
    return xet.connect(e);
  }
  function cp(e, n, t) {
    e._readyState = Sa.CLOSING;
    let a = new Error(t);
    Error.captureStackTrace(a, cp);
    if (n.setHeader) {
      n[Rnn] = true;
      n.abort();
      if (n.socket && !n.socket.destroyed) {
        n.socket.destroy();
      }
      process.nextTick(bfe, e, a);
    } else {
      n.destroy(a);
      n.once("error", e.emit.bind(e, "error"));
      n.once("close", e.emitClose.bind(e));
    }
  }
  function m1e(e, n, t) {
    if (n) {
      let a = Net(n) ? n.size : Ret(n).length;
      if (e._socket) {
        e._sender._bufferedBytes += a;
      } else {
        e._bufferedAmount += a;
      }
    }
    if (t) {
      let a = new Error(`WebSocket is not open: readyState ${e.readyState} (${wy[e.readyState]})`);
      process.nextTick(t, a);
    }
  }
  function Zet(e, n) {
    let t = this[Vc];
    t._closeFrameReceived = true;
    t._closeMessage = n;
    t._closeCode = e;
    if (t._socket[Vc] === undefined) {
      return;
    }
    t._socket.removeListener("data", ffe);
    process.nextTick(Ynn, t._socket);
    if (e === 1005) {
      t.close();
    } else {
      t.close(e, n);
    }
  }
  function Jet() {
    let e = this[Vc];
    if (!e.isPaused) {
      e._socket.resume();
    }
  }
  function Ket(e) {
    let n = this[Vc];
    if (n._socket[Vc] !== undefined) {
      n._socket.removeListener("data", ffe);
      process.nextTick(Ynn, n._socket);
      n.close(e[Met]);
    }
    if (!n._errorEmitted) {
      n._errorEmitted = true;
      n.emit("error", e);
    }
  }
  function Unn() {
    this[Vc].emitClose();
  }
  function Pet(e, n) {
    this[Vc].emit("message", e, n);
  }
  function Tet(e) {
    let n = this[Vc];
    if (n._autoPong) {
      n.pong(e, !this._isServer, znn);
    }
    n.emit("ping", e);
  }
  function Wet(e) {
    this[Vc].emit("pong", e);
  }
  function Ynn(e) {
    e.resume();
  }
  function Xet(e) {
    let n = this[Vc];
    if (n.readyState === Sa.CLOSED) {
      return;
    }
    if (n.readyState === Sa.OPEN) {
      n._readyState = Sa.CLOSING;
      Onn(n);
    }
    this._socket.end();
    if (!n._errorEmitted) {
      n._errorEmitted = true;
      n.emit("error", e);
    }
  }
  function Onn(e) {
    e._closeTimer = setTimeout(e._socket.destroy.bind(e._socket), 30000);
  }
  function Znn() {
    let e = this[Vc];
    this.removeListener("close", Znn);
    this.removeListener("data", ffe);
    this.removeListener("end", Jnn);
    e._readyState = Sa.CLOSING;
    let n;
    if (!this._readableState.endEmitted && !e._closeFrameReceived && !e._receiver._writableState.errorEmitted && (n = e._socket.read()) !== null) {
      e._receiver.write(n);
    }
    e._receiver.end();
    this[Vc] = undefined;
    clearTimeout(e._closeTimer);
    if (e._receiver._writableState.finished || e._receiver._writableState.errorEmitted) {
      e.emitClose();
    } else {
      e._receiver.on("error", Unn);
      e._receiver.on("finish", Unn);
    }
  }
  function ffe(e) {
    if (!this[Vc]._receiver.write(e)) {
      this.pause();
    }
  }
  function Jnn() {
    let e = this[Vc];
    e._readyState = Sa.CLOSING;
    e._receiver.end();
    this.end();
  }
  function Knn() {
    let e = this[Vc];
    this.removeListener("error", Knn);
    this.on("error", znn);
    if (e) {
      e._readyState = Sa.CLOSING;
      this.destroy();
    }
  }
});
