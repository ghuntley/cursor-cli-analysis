var nXe = he((u7t, eXe) => {
  var {
    webidl: Ba
  } = ys();
  var {
    URLSerializer: YPn
  } = np();
  var {
    environmentSettingsObject: PWe
  } = CA();
  var {
    staticPropertyDescriptors: U_,
    states: Ab,
    sentCloseFrameState: ive,
    sendHints: Yge,
    opcodes: TWe
  } = j_();
  var {
    isConnecting: OPn,
    isEstablished: ZPn,
    isClosing: JPn,
    isValidSubprotocol: KPn,
    fireEvent: cre,
    utf8Decode: PPn,
    toArrayBuffer: TPn,
    getURLRecord: WPn
  } = r8();
  var {
    establishWebSocketConnection: XPn,
    closeWebSocketConnection: VPn,
    failWebsocketConnection: WWe
  } = Sge();
  var {
    ByteParser: eTn
  } = tve();
  var {
    kEnumerableProperty: wm
  } = za();
  var {
    getGlobalDispatcher: nTn
  } = uge();
  var {
    types: VWe
  } = wn("node:util");
  var {
    ErrorEvent: tTn,
    CloseEvent: XWe,
    createFastMessageEvent: aTn
  } = qge();
  var {
    SendQueue: iTn
  } = KWe();
  var {
    channels: Oge
  } = Hh();
  class ir extends EventTarget {
    #e = {
      open: null,
      error: null,
      close: null,
      message: null
    };
    #n = 0;
    #t = "";
    #a = "";
    #r;
    #i = {
      onConnectionEstablished: (e, n) => this.#p(e, n),
      onFail: (e, n) => this.#m(e, n),
      onMessage: (e, n) => this.#s(e, n),
      onParserError: e => WWe(this.#i, null, e.message),
      onParserDrain: () => this.#u(),
      onSocketData: e => {
        if (!this.#c.write(e)) {
          this.#i.socket.pause();
        }
      },
      onSocketError: e => {
        this.#i.readyState = Ab.CLOSING;
        if (Oge.socketError.hasSubscribers) {
          Oge.socketError.publish(e);
        }
        this.#i.socket.destroy();
      },
      onSocketClose: () => this.#g(),
      readyState: Ab.CONNECTING,
      socket: null,
      closeState: new Set(),
      controller: null,
      wasEverConnected: false
    };
    #A;
    #o;
    #c;
    constructor(e, n = []) {
      super();
      Ba.util.markAsUncloneable(this);
      let t = "WebSocket constructor";
      Ba.argumentLengthCheck(arguments, 1, t);
      let a = Ba.converters["DOMString or sequence<DOMString> or WebSocketInit"](n, t, "options");
      e = Ba.converters.USVString(e);
      n = a.protocols;
      let r = PWe.settingsObject.baseUrl;
      let o = WPn(e, r);
      if (typeof n === "string") {
        n = [n];
      }
      if (n.length !== new Set(n.map(s => s.toLowerCase())).size) {
        throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
      }
      if (n.length > 0 && !n.every(s => KPn(s))) {
        throw new DOMException("Invalid Sec-WebSocket-Protocol value", "SyntaxError");
      }
      this.#A = new URL(o.href);
      let c = PWe.settingsObject;
      this.#i.controller = XPn(o, n, c, this.#i, a);
      this.#i.readyState = ir.CONNECTING;
      this.#o = "blob";
    }
    close(e = undefined, n = undefined) {
      Ba.brandCheck(this, ir);
      let t = "WebSocket.close";
      if (e !== undefined) {
        e = Ba.converters["unsigned short"](e, t, "code", {
          clamp: true
        });
      }
      if (n !== undefined) {
        n = Ba.converters.USVString(n);
      }
      e ??= null;
      n ??= "";
      VPn(this.#i, e, n, true);
    }
    send(e) {
      Ba.brandCheck(this, ir);
      let n = "WebSocket.send";
      Ba.argumentLengthCheck(arguments, 1, n);
      e = Ba.converters.WebSocketSendData(e, n, "data");
      if (OPn(this.#i.readyState)) {
        throw new DOMException("Sent before connected.", "InvalidStateError");
      }
      if (!ZPn(this.#i.readyState) || JPn(this.#i.readyState)) {
        return;
      }
      if (typeof e === "string") {
        let t = Buffer.from(e);
        this.#n += t.byteLength;
        this.#r.add(t, () => {
          this.#n -= t.byteLength;
        }, Yge.text);
      } else if (VWe.isArrayBuffer(e)) {
        this.#n += e.byteLength;
        this.#r.add(e, () => {
          this.#n -= e.byteLength;
        }, Yge.arrayBuffer);
      } else if (ArrayBuffer.isView(e)) {
        this.#n += e.byteLength;
        this.#r.add(e, () => {
          this.#n -= e.byteLength;
        }, Yge.typedArray);
      } else if (Ba.is.Blob(e)) {
        this.#n += e.size;
        this.#r.add(e, () => {
          this.#n -= e.size;
        }, Yge.blob);
      }
    }
    get readyState() {
      Ba.brandCheck(this, ir);
      return this.#i.readyState;
    }
    get bufferedAmount() {
      Ba.brandCheck(this, ir);
      return this.#n;
    }
    get url() {
      Ba.brandCheck(this, ir);
      return YPn(this.#A);
    }
    get extensions() {
      Ba.brandCheck(this, ir);
      return this.#a;
    }
    get protocol() {
      Ba.brandCheck(this, ir);
      return this.#t;
    }
    get onopen() {
      Ba.brandCheck(this, ir);
      return this.#e.open;
    }
    set onopen(e) {
      Ba.brandCheck(this, ir);
      if (this.#e.open) {
        this.removeEventListener("open", this.#e.open);
      }
      if (typeof e === "function") {
        this.#e.open = e;
        this.addEventListener("open", e);
      } else {
        this.#e.open = null;
      }
    }
    get onerror() {
      Ba.brandCheck(this, ir);
      return this.#e.error;
    }
    set onerror(e) {
      Ba.brandCheck(this, ir);
      if (this.#e.error) {
        this.removeEventListener("error", this.#e.error);
      }
      if (typeof e === "function") {
        this.#e.error = e;
        this.addEventListener("error", e);
      } else {
        this.#e.error = null;
      }
    }
    get onclose() {
      Ba.brandCheck(this, ir);
      return this.#e.close;
    }
    set onclose(e) {
      Ba.brandCheck(this, ir);
      if (this.#e.close) {
        this.removeEventListener("close", this.#e.close);
      }
      if (typeof e === "function") {
        this.#e.close = e;
        this.addEventListener("close", e);
      } else {
        this.#e.close = null;
      }
    }
    get onmessage() {
      Ba.brandCheck(this, ir);
      return this.#e.message;
    }
    set onmessage(e) {
      Ba.brandCheck(this, ir);
      if (this.#e.message) {
        this.removeEventListener("message", this.#e.message);
      }
      if (typeof e === "function") {
        this.#e.message = e;
        this.addEventListener("message", e);
      } else {
        this.#e.message = null;
      }
    }
    get binaryType() {
      Ba.brandCheck(this, ir);
      return this.#o;
    }
    set binaryType(e) {
      Ba.brandCheck(this, ir);
      if (e !== "blob" && e !== "arraybuffer") {
        this.#o = "blob";
      } else {
        this.#o = e;
      }
    }
    #p(e, n) {
      this.#i.socket = e.socket;
      let t = new eTn(this.#i, n);
      t.on("drain", () => this.#i.onParserDrain());
      t.on("error", o => this.#i.onParserError(o));
      this.#c = t;
      this.#r = new iTn(e.socket);
      this.#i.readyState = Ab.OPEN;
      let a = e.headersList.get("sec-websocket-extensions");
      if (a !== null) {
        this.#a = a;
      }
      let r = e.headersList.get("sec-websocket-protocol");
      if (r !== null) {
        this.#t = r;
      }
      cre("open", this);
    }
    #m(e, n) {
      if (n) {
        cre("error", this, (t, a) => new tTn(t, a), {
          error: new Error(n),
          message: n
        });
      }
      if (!this.#i.wasEverConnected) {
        this.#i.readyState = Ab.CLOSED;
        cre("close", this, (t, a) => new XWe(t, a), {
          wasClean: false,
          code: e,
          reason: n
        });
      }
    }
    #s(e, n) {
      if (this.#i.readyState !== Ab.OPEN) {
        return;
      }
      let t;
      if (e === TWe.TEXT) {
        try {
          t = PPn(n);
        } catch {
          WWe(this.#i, 1007, "Received invalid UTF-8 in text frame.");
          return;
        }
      } else if (e === TWe.BINARY) {
        if (this.#o === "blob") {
          t = new Blob([n]);
        } else {
          t = TPn(n);
        }
      }
      cre("message", this, aTn, {
        origin: this.#A.origin,
        data: t
      });
    }
    #u() {
      this.#i.socket.resume();
    }
    #g() {
      let e = this.#i.closeState.has(ive.SENT) && this.#i.closeState.has(ive.RECEIVED);
      let n = 1005;
      let t = "";
      let a = this.#c.closingInfo;
      if (a && !a.error) {
        n = a.code ?? 1005;
        t = a.reason;
      } else if (!this.#i.closeState.has(ive.RECEIVED)) {
        n = 1006;
      }
      this.#i.readyState = Ab.CLOSED;
      cre("close", this, (r, o) => new XWe(r, o), {
        wasClean: e,
        code: n,
        reason: t
      });
      if (Oge.close.hasSubscribers) {
        Oge.close.publish({
          websocket: this,
          code: n,
          reason: t
        });
      }
    }
  }
  ir.CONNECTING = ir.prototype.CONNECTING = Ab.CONNECTING;
  ir.OPEN = ir.prototype.OPEN = Ab.OPEN;
  ir.CLOSING = ir.prototype.CLOSING = Ab.CLOSING;
  ir.CLOSED = ir.prototype.CLOSED = Ab.CLOSED;
  Object.defineProperties(ir.prototype, {
    CONNECTING: U_,
    OPEN: U_,
    CLOSING: U_,
    CLOSED: U_,
    url: wm,
    readyState: wm,
    bufferedAmount: wm,
    onopen: wm,
    onerror: wm,
    onclose: wm,
    close: wm,
    onmessage: wm,
    binaryType: wm,
    send: wm,
    extensions: wm,
    protocol: wm,
    [Symbol.toStringTag]: {
      value: "WebSocket",
      writable: false,
      enumerable: false,
      configurable: true
    }
  });
  Object.defineProperties(ir, {
    CONNECTING: U_,
    OPEN: U_,
    CLOSING: U_,
    CLOSED: U_
  });
  Ba.converters["sequence<DOMString>"] = Ba.sequenceConverter(Ba.converters.DOMString);
  Ba.converters["DOMString or sequence<DOMString>"] = function (e, n, t) {
    if (Ba.util.Type(e) === Ba.util.Types.OBJECT && Symbol.iterator in e) {
      return Ba.converters["sequence<DOMString>"](e);
    }
    return Ba.converters.DOMString(e, n, t);
  };
  Ba.converters.WebSocketInit = Ba.dictionaryConverter([{
    key: "protocols",
    converter: Ba.converters["DOMString or sequence<DOMString>"],
    defaultValue: () => new Array(0)
  }, {
    key: "dispatcher",
    converter: Ba.converters.any,
    defaultValue: () => nTn()
  }, {
    key: "headers",
    converter: Ba.nullableConverter(Ba.converters.HeadersInit)
  }]);
  Ba.converters["DOMString or sequence<DOMString> or WebSocketInit"] = function (e) {
    if (Ba.util.Type(e) === Ba.util.Types.OBJECT && !(Symbol.iterator in e)) {
      return Ba.converters.WebSocketInit(e);
    }
    return {
      protocols: Ba.converters["DOMString or sequence<DOMString>"](e)
    };
  };
  Ba.converters.WebSocketSendData = function (e) {
    if (Ba.util.Type(e) === Ba.util.Types.OBJECT) {
      if (Ba.is.Blob(e)) {
        return e;
      }
      if (ArrayBuffer.isView(e) || VWe.isArrayBuffer(e)) {
        return e;
      }
    }
    return Ba.converters.USVString(e);
  };
  eXe.exports = {
    WebSocket: ir
  };
});
