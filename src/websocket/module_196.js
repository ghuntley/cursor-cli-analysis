var AXe = he((g7t, sXe) => {
  var {
    createDeferredPromise: ove,
    environmentSettingsObject: rXe
  } = CA();
  var {
    states: tY,
    opcodes: Jge,
    sentCloseFrameState: aY
  } = j_();
  var {
    webidl: eA
  } = ys();
  var {
    getURLRecord: cTn,
    isValidSubprotocol: sTn,
    isEstablished: ATn,
    utf8Decode: lTn
  } = r8();
  var {
    establishWebSocketConnection: pTn,
    failWebsocketConnection: cve,
    closeWebSocketConnection: sve
  } = Sge();
  var {
    types: mTn
  } = wn("node:util");
  var {
    channels: oXe
  } = Hh();
  var {
    WebsocketFrameSend: uTn
  } = rre();
  var {
    ByteParser: dTn
  } = tve();
  var {
    WebSocketError: gTn,
    createUnvalidatedWebSocketError: bTn
  } = rve();
  var {
    utf8DecodeBytes: fTn
  } = CA();
  var {
    kEnumerableProperty: Kge
  } = za();
  var cXe = false;
  class Ave {
    #e;
    #n;
    #t;
    #a;
    #r;
    #i;
    #A = false;
    #o = {
      onConnectionEstablished: (e, n) => this.#m(e, n),
      onFail: (e, n) => {},
      onMessage: (e, n) => this.#s(e, n),
      onParserError: e => cve(this.#o, null, e.message),
      onParserDrain: () => this.#o.socket.resume(),
      onSocketData: e => {
        if (!this.#c.write(e)) {
          this.#o.socket.pause();
        }
      },
      onSocketError: e => {
        this.#o.readyState = tY.CLOSING;
        if (oXe.socketError.hasSubscribers) {
          oXe.socketError.publish(e);
        }
        this.#o.socket.destroy();
      },
      onSocketClose: () => this.#u(),
      readyState: tY.CONNECTING,
      socket: null,
      closeState: new Set(),
      controller: null,
      wasEverConnected: false
    };
    #c;
    constructor(e, n = undefined) {
      if (!cXe) {
        process.emitWarning("WebSocketStream is experimental! Expect it to change at any time.", {
          code: "UNDICI-WSS"
        });
        cXe = true;
      }
      eA.argumentLengthCheck(arguments, 1, "WebSocket");
      e = eA.converters.USVString(e);
      if (n !== null) {
        n = eA.converters.WebSocketStreamOptions(n);
      }
      let t = rXe.settingsObject.baseUrl;
      let a = cTn(e, t);
      let r = n.protocols;
      if (r.length !== new Set(r.map(c => c.toLowerCase())).size) {
        throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
      }
      if (r.length > 0 && !r.every(c => sTn(c))) {
        throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
      }
      this.#e = a.toString();
      this.#n = ove();
      this.#t = ove();
      if (n.signal != null) {
        let c = n.signal;
        if (c.aborted) {
          this.#n.reject(c.reason);
          this.#t.reject(c.reason);
          return;
        }
        c.addEventListener("abort", () => {
          if (!ATn(this.#o.readyState)) {
            cve(this.#o);
            this.#o.readyState = tY.CLOSING;
            this.#n.reject(c.reason);
            this.#t.reject(c.reason);
            this.#A = true;
          }
        }, {
          once: true
        });
      }
      let o = rXe.settingsObject;
      this.#o.controller = pTn(a, r, o, this.#o, n);
    }
    get url() {
      return this.#e.toString();
    }
    get opened() {
      return this.#n.promise;
    }
    get closed() {
      return this.#t.promise;
    }
    close(e = undefined) {
      if (e !== null) {
        e = eA.converters.WebSocketCloseInfo(e);
      }
      let n = e.closeCode ?? null;
      let t = e.reason;
      sve(this.#o, n, t, true);
    }
    #p(e) {
      let n = ove();
      let t = null;
      let a = null;
      if (ArrayBuffer.isView(e) || mTn.isArrayBuffer(e)) {
        t = new Uint8Array(ArrayBuffer.isView(e) ? new Uint8Array(e.buffer, e.byteOffset, e.byteLength) : e);
        a = Jge.BINARY;
      } else {
        let r;
        try {
          r = eA.converters.DOMString(e);
        } catch (o) {
          n.reject(o);
          return;
        }
        t = new TextEncoder().encode(r);
        a = Jge.TEXT;
      }
      if (!this.#o.closeState.has(aY.SENT) && !this.#o.closeState.has(aY.RECEIVED)) {
        let r = new uTn(t);
        this.#o.socket.write(r.createFrame(a), () => {
          n.resolve(undefined);
        });
      }
      return n;
    }
    #m(e, n) {
      this.#o.socket = e.socket;
      let t = new dTn(this.#o, n);
      t.on("drain", () => this.#o.onParserDrain());
      t.on("error", s => this.#o.onParserError(s));
      this.#c = t;
      this.#o.readyState = tY.OPEN;
      let a = n ?? "";
      let r = e.headersList.get("sec-websocket-protocol") ?? "";
      let o = new ReadableStream({
        start: s => {
          this.#r = s;
        },
        pull(s) {
          let A;
          while (s.desiredSize > 0 && (A = e.socket.read()) !== null) {
            s.enqueue(A);
          }
        },
        cancel: s => this.#b(s)
      });
      let c = new WritableStream({
        write: s => this.#p(s),
        close: () => sve(this.#o, null, null),
        abort: s => this.#g(s)
      });
      this.#a = o;
      this.#i = c;
      this.#n.resolve({
        extensions: a,
        protocol: r,
        readable: o,
        writable: c
      });
    }
    #s(e, n) {
      if (this.#o.readyState !== tY.OPEN) {
        return;
      }
      let t;
      if (e === Jge.TEXT) {
        try {
          t = lTn(n);
        } catch {
          cve(this.#o, "Received invalid UTF-8 in text frame.");
          return;
        }
      } else if (e === Jge.BINARY) {
        t = new Uint8Array(n.buffer, n.byteOffset, n.byteLength);
      }
      this.#r.enqueue(t);
    }
    #u() {
      let e = this.#o.closeState.has(aY.SENT) && this.#o.closeState.has(aY.RECEIVED);
      this.#o.readyState = tY.CLOSED;
      if (this.#A) {
        return;
      }
      if (!this.#o.wasEverConnected) {
        this.#n.reject(new gTn("Socket never opened"));
      }
      let n = this.#c.closingInfo;
      let t = n?.code ?? 1005;
      if (!this.#o.closeState.has(aY.SENT) && !this.#o.closeState.has(aY.RECEIVED)) {
        t = 1006;
      }
      let a = n?.reason == null ? "" : fTn(Buffer.from(n.reason));
      if (e) {
        this.#a.cancel().catch(() => {});
        if (!this.#i.locked) {
          this.#i.abort(new DOMException("A closed WebSocketStream cannot be written to", "InvalidStateError"));
        }
        this.#t.resolve({
          closeCode: t,
          reason: a
        });
      } else {
        let r = bTn("unclean close", t, a);
        this.#r.error(r);
        this.#i.abort(r);
        this.#t.reject(r);
      }
    }
    #g(e) {
      let n = null;
      let t = "";
      if (eA.is.WebSocketError(e)) {
        n = e.closeCode;
        t = e.reason;
      }
      sve(this.#o, n, t);
    }
    #b(e) {
      this.#g(e);
    }
  }
  Object.defineProperties(Ave.prototype, {
    url: Kge,
    opened: Kge,
    closed: Kge,
    close: Kge,
    [Symbol.toStringTag]: {
      value: "WebSocketStream",
      writable: false,
      enumerable: false,
      configurable: true
    }
  });
  eA.converters.WebSocketStreamOptions = eA.dictionaryConverter([{
    key: "protocols",
    converter: eA.sequenceConverter(eA.converters.USVString),
    defaultValue: () => []
  }, {
    key: "signal",
    converter: eA.nullableConverter(eA.converters.AbortSignal),
    defaultValue: () => null
  }]);
  eA.converters.WebSocketCloseInfo = eA.dictionaryConverter([{
    key: "closeCode",
    converter: e => eA.converters["unsigned short"](e, {
      enforceRange: true
    })
  }, {
    key: "reason",
    converter: eA.converters.USVString,
    defaultValue: () => ""
  }]);
  sXe.exports = {
    WebSocketStream: Ave
  };
});
