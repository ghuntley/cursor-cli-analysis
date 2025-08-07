var otn = he((jKt, rtn) => {
  var int = wn("events");
  var yfe = wn("http");
  var {
    Duplex: qKt
  } = wn("stream");
  var {
    createHash: rnt
  } = wn("crypto");
  var ttn = s1e();
  var T3 = ose();
  var ont = ntn();
  var cnt = hfe();
  var {
    GUID: snt,
    kWebSocket: Ant
  } = hy();
  var lnt = /^[+/0-9A-Za-z]{22}==$/;
  class itn extends int {
    constructor(e, n) {
      super();
      e = {
        allowSynchronousEvents: true,
        autoPong: true,
        maxPayload: 104857600,
        skipUTF8Validation: false,
        perMessageDeflate: false,
        handleProtocols: null,
        clientTracking: true,
        verifyClient: null,
        noServer: false,
        backlog: null,
        server: null,
        host: null,
        path: null,
        port: null,
        WebSocket: cnt,
        ...e
      };
      if (e.port == null && !e.server && !e.noServer || e.port != null && (e.server || e.noServer) || e.server && e.noServer) {
        throw new TypeError("One and only one of the \"port\", \"server\", or \"noServer\" options must be specified");
      }
      if (e.port != null) {
        this._server = yfe.createServer((t, a) => {
          let r = yfe.STATUS_CODES[426];
          a.writeHead(426, {
            "Content-Length": r.length,
            "Content-Type": "text/plain"
          });
          a.end(r);
        });
        this._server.listen(e.port, e.host, e.backlog, n);
      } else if (e.server) {
        this._server = e.server;
      }
      if (this._server) {
        let t = this.emit.bind(this, "connection");
        this._removeListeners = pnt(this._server, {
          listening: this.emit.bind(this, "listening"),
          error: this.emit.bind(this, "error"),
          upgrade: (a, r, o) => {
            this.handleUpgrade(a, r, o, t);
          }
        });
      }
      if (e.perMessageDeflate === true) {
        e.perMessageDeflate = {};
      }
      if (e.clientTracking) {
        this.clients = new Set();
        this._shouldEmitClose = false;
      }
      this.options = e;
      this._state = 0;
    }
    address() {
      if (this.options.noServer) {
        throw new Error("The server is operating in \"noServer\" mode");
      }
      if (!this._server) {
        return null;
      }
      return this._server.address();
    }
    close(e) {
      if (this._state === 2) {
        if (e) {
          this.once("close", () => {
            e(new Error("The server is not running"));
          });
        }
        process.nextTick(lse, this);
        return;
      }
      if (e) {
        this.once("close", e);
      }
      if (this._state === 1) {
        return;
      }
      this._state = 1;
      if (this.options.noServer || this.options.server) {
        if (this._server) {
          this._removeListeners();
          this._removeListeners = this._server = null;
        }
        if (this.clients) {
          if (!this.clients.size) {
            process.nextTick(lse, this);
          } else {
            this._shouldEmitClose = true;
          }
        } else {
          process.nextTick(lse, this);
        }
      } else {
        let n = this._server;
        this._removeListeners();
        this._removeListeners = this._server = null;
        n.close(() => {
          lse(this);
        });
      }
    }
    shouldHandle(e) {
      if (this.options.path) {
        let n = e.url.indexOf("?");
        if ((n !== -1 ? e.url.slice(0, n) : e.url) !== this.options.path) {
          return false;
        }
      }
      return true;
    }
    handleUpgrade(e, n, t, a) {
      n.on("error", atn);
      let r = e.headers["sec-websocket-key"];
      let o = e.headers.upgrade;
      let c = +e.headers["sec-websocket-version"];
      if (e.method !== "GET") {
        W3(this, e, n, 405, "Invalid HTTP method");
        return;
      }
      if (o === undefined || o.toLowerCase() !== "websocket") {
        W3(this, e, n, 400, "Invalid Upgrade header");
        return;
      }
      if (r === undefined || !lnt.test(r)) {
        W3(this, e, n, 400, "Missing or invalid Sec-WebSocket-Key header");
        return;
      }
      if (c !== 8 && c !== 13) {
        W3(this, e, n, 400, "Missing or invalid Sec-WebSocket-Version header");
        return;
      }
      if (!this.shouldHandle(e)) {
        pse(n, 400);
        return;
      }
      let s = e.headers["sec-websocket-protocol"];
      let A = new Set();
      if (s !== undefined) {
        try {
          A = ont.parse(s);
        } catch (g) {
          W3(this, e, n, 400, "Invalid Sec-WebSocket-Protocol header");
          return;
        }
      }
      let l = e.headers["sec-websocket-extensions"];
      let p = {};
      if (this.options.perMessageDeflate && l !== undefined) {
        let g = new T3(this.options.perMessageDeflate, true, this.options.maxPayload);
        try {
          let b = ttn.parse(l);
          if (b[T3.extensionName]) {
            g.accept(b[T3.extensionName]);
            p[T3.extensionName] = g;
          }
        } catch (b) {
          W3(this, e, n, 400, "Invalid or unacceptable Sec-WebSocket-Extensions header");
          return;
        }
      }
      if (this.options.verifyClient) {
        let g = {
          origin: e.headers[`${c === 8 ? "sec-websocket-origin" : "origin"}`],
          secure: !!e.socket.authorized || !!e.socket.encrypted,
          req: e
        };
        if (this.options.verifyClient.length === 2) {
          this.options.verifyClient(g, (b, f, h, y) => {
            if (!b) {
              return pse(n, f || 401, h, y);
            }
            this.completeUpgrade(p, r, A, e, n, t, a);
          });
          return;
        }
        if (!this.options.verifyClient(g)) {
          return pse(n, 401);
        }
      }
      this.completeUpgrade(p, r, A, e, n, t, a);
    }
    completeUpgrade(e, n, t, a, r, o, c) {
      if (!r.readable || !r.writable) {
        return r.destroy();
      }
      if (r[Ant]) {
        throw new Error("server.handleUpgrade() was called more than once with the same socket, possibly due to a misconfiguration");
      }
      if (this._state > 0) {
        return pse(r, 503);
      }
      let A = ["HTTP/1.1 101 Switching Protocols", "Upgrade: websocket", "Connection: Upgrade", `Sec-WebSocket-Accept: ${rnt("sha1").update(n + snt).digest("base64")}`];
      let l = new this.options.WebSocket(null, undefined, this.options);
      if (t.size) {
        let p = this.options.handleProtocols ? this.options.handleProtocols(t, a) : t.values().next().value;
        if (p) {
          A.push(`Sec-WebSocket-Protocol: ${p}`);
          l._protocol = p;
        }
      }
      if (e[T3.extensionName]) {
        let p = e[T3.extensionName].params;
        let g = ttn.format({
          [T3.extensionName]: [p]
        });
        A.push(`Sec-WebSocket-Extensions: ${g}`);
        l._extensions = e;
      }
      this.emit("headers", A, a);
      r.write(A.concat(`\r
`).join(`\r
`));
      r.removeListener("error", atn);
      l.setSocket(r, o, {
        allowSynchronousEvents: this.options.allowSynchronousEvents,
        maxPayload: this.options.maxPayload,
        skipUTF8Validation: this.options.skipUTF8Validation
      });
      if (this.clients) {
        this.clients.add(l);
        l.on("close", () => {
          this.clients.delete(l);
          if (this._shouldEmitClose && !this.clients.size) {
            process.nextTick(lse, this);
          }
        });
      }
      c(l, a);
    }
  }
  rtn.exports = itn;
  function pnt(e, n) {
    for (let t of Object.keys(n)) {
      e.on(t, n[t]);
    }
    return function t() {
      for (let a of Object.keys(n)) {
        e.removeListener(a, n[a]);
      }
    };
  }
  function lse(e) {
    e._state = 2;
    e.emit("close");
  }
  function atn() {
    this.destroy();
  }
  function pse(e, n, t, a) {
    t = t || yfe.STATUS_CODES[n];
    a = {
      Connection: "close",
      "Content-Type": "text/html",
      "Content-Length": Buffer.byteLength(t),
      ...a
    };
    e.once("finish", e.destroy);
    e.end(`HTTP/1.1 ${n} ${yfe.STATUS_CODES[n]}\r
${Object.keys(a).map(r => `${r}: ${a[r]}`).join(`\r
`)}\r
\r
${t}`);
  }
  function W3(e, n, t, a, r) {
    if (e.listenerCount("wsClientError")) {
      let o = new Error(r);
      Error.captureStackTrace(o, W3);
      e.emit("wsClientError", o, t, n);
    } else {
      pse(t, a, r);
    }
  }
});
var mnt;
var unt;
var dnt;
var ctn;
var gnt;
var stn;
var Atn = G(() => {
  mnt = nt(Vnn(), 1);
  unt = nt(i1e(), 1);
  dnt = nt(o1e(), 1);
  ctn = nt(hfe(), 1);
  gnt = nt(otn(), 1);
  stn = ctn.default;
});
var wfe;
var ltn = G(() => {
  Atn();
  wfe = global;
  wfe.WebSocket ||= stn;
  wfe.window ||= global;
  wfe.self ||= global;
  wfe.window.__REACT_DEVTOOLS_COMPONENT_FILTERS__ = [{
    type: 1,
    value: 7,
    isEnabled: true
  }, {
    type: 2,
    value: "InternalApp",
    isEnabled: true,
    isValid: true
  }, {
    type: 2,
    value: "InternalAppContext",
    isEnabled: true,
    isValid: true
  }, {
    type: 2,
    value: "InternalStdoutContext",
    isEnabled: true,
    isValid: true
  }, {
    type: 2,
    value: "InternalStderrContext",
    isEnabled: true,
    isValid: true
  }, {
    type: 2,
    value: "InternalStdinContext",
    isEnabled: true,
    isValid: true
  }, {
    type: 2,
    value: "InternalFocusContext",
    isEnabled: true,
    isValid: true
  }];
});
