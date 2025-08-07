var Sge = he((A7t, GWe) => {
  var {
    uid: bPn,
    states: Uge,
    sentCloseFrameState: Vxe,
    emptyBuffer: DWe,
    opcodes: fPn
  } = j_();
  var {
    parseExtensions: hPn,
    isClosed: yPn,
    isClosing: wPn,
    isEstablished: $We,
    validateCloseCodeAndReason: BPn
  } = r8();
  var {
    channels: FWe
  } = Hh();
  var {
    makeRequest: _Pn
  } = P5();
  var {
    fetching: CPn
  } = ere();
  var {
    Headers: kPn,
    getHeadersList: EPn
  } = e8();
  var {
    getDecodeSplit: QPn
  } = CA();
  var {
    WebsocketFrameSend: IPn
  } = rre();
  var xPn = wn("node:assert");
  var eve;
  try {
    eve = wn("node:crypto");
  } catch {}
  function vPn(e, n, t, a, r) {
    let o = e;
    o.protocol = e.protocol === "ws:" ? "http:" : "https:";
    let c = _Pn({
      urlList: [o],
      client: t,
      serviceWorkers: "none",
      referrer: "no-referrer",
      mode: "websocket",
      credentials: "include",
      cache: "no-store",
      redirect: "error"
    });
    if (r.headers) {
      let p = EPn(new kPn(r.headers));
      c.headersList = p;
    }
    let s = eve.randomBytes(16).toString("base64");
    c.headersList.append("sec-websocket-key", s, true);
    c.headersList.append("sec-websocket-version", "13", true);
    for (let p of n) {
      c.headersList.append("sec-websocket-protocol", p, true);
    }
    let A = "permessage-deflate; client_max_window_bits";
    c.headersList.append("sec-websocket-extensions", A, true);
    return CPn({
      request: c,
      useParallelQueue: true,
      dispatcher: r.dispatcher,
      processResponse(p) {
        if (p.type === "error") {
          a.readyState = Uge.CLOSED;
        }
        if (p.type === "error" || p.status !== 101) {
          Vh(a, 1002, "Received network error or non-101 status code.");
          return;
        }
        if (n.length !== 0 && !p.headersList.get("Sec-WebSocket-Protocol")) {
          Vh(a, 1002, "Server did not respond with sent protocols.");
          return;
        }
        if (p.headersList.get("Upgrade")?.toLowerCase() !== "websocket") {
          Vh(a, 1002, "Server did not set Upgrade header to \"websocket\".");
          return;
        }
        if (p.headersList.get("Connection")?.toLowerCase() !== "upgrade") {
          Vh(a, 1002, "Server did not set Connection header to \"upgrade\".");
          return;
        }
        let g = p.headersList.get("Sec-WebSocket-Accept");
        let b = eve.createHash("sha1").update(s + bPn).digest("base64");
        if (g !== b) {
          Vh(a, 1002, "Incorrect hash received in Sec-WebSocket-Accept header.");
          return;
        }
        let f = p.headersList.get("Sec-WebSocket-Extensions");
        let h;
        if (f !== null) {
          h = hPn(f);
          if (!h.has("permessage-deflate")) {
            Vh(a, 1002, "Sec-WebSocket-Extensions header does not match.");
            return;
          }
        }
        let y = p.headersList.get("Sec-WebSocket-Protocol");
        if (y !== null) {
          if (!QPn("sec-websocket-protocol", c.headersList).includes(y)) {
            Vh(a, 1002, "Protocol was not set in the opening handshake.");
            return;
          }
        }
        p.socket.on("data", a.onSocketData);
        p.socket.on("close", a.onSocketClose);
        p.socket.on("error", a.onSocketError);
        if (FWe.open.hasSubscribers) {
          FWe.open.publish({
            address: p.socket.address(),
            protocol: y,
            extensions: f
          });
        }
        a.wasEverConnected = true;
        a.onConnectionEstablished(p, h);
      }
    });
  }
  function NWe(e, n, t, a = false) {
    n ??= null;
    t ??= "";
    if (a) {
      BPn(n, t);
    }
    if (yPn(e.readyState) || wPn(e.readyState)) ;else if (!$We(e.readyState)) {
      Vh(e);
      e.readyState = Uge.CLOSING;
    } else if (!e.closeState.has(Vxe.SENT) && !e.closeState.has(Vxe.RECEIVED)) {
      let r = new IPn();
      if (t.length !== 0 && n === null) {
        n = 1000;
      }
      xPn(n === null || Number.isInteger(n));
      if (n === null && t.length === 0) {
        r.frameData = DWe;
      } else if (n !== null && t === null) {
        r.frameData = Buffer.allocUnsafe(2);
        r.frameData.writeUInt16BE(n, 0);
      } else if (n !== null && t !== null) {
        r.frameData = Buffer.allocUnsafe(2 + Buffer.byteLength(t));
        r.frameData.writeUInt16BE(n, 0);
        r.frameData.write(t, 2, "utf-8");
      } else {
        r.frameData = DWe;
      }
      e.socket.write(r.createFrame(fPn.CLOSE));
      e.closeState.add(Vxe.SENT);
      e.readyState = Uge.CLOSING;
    } else {
      e.readyState = Uge.CLOSING;
    }
  }
  function Vh(e, n, t) {
    if ($We(e.readyState)) {
      NWe(e, n, t, false);
    }
    e.controller.abort();
    if (e.socket?.destroyed === false) {
      e.socket.destroy();
    }
    e.onFail(n, t);
  }
  GWe.exports = {
    establishWebSocketConnection: vPn,
    failWebsocketConnection: Vh,
    closeWebSocketConnection: NWe
  };
});
