var r8 = he((c7t, EWe) => {
  var {
    states: jge,
    opcodes: V5
  } = j_();
  var {
    isUtf8: XKn
  } = wn("node:buffer");
  var {
    collectASequenceOfCodePointsFast: VKn,
    removeHTTPWhitespace: BWe
  } = np();
  function ePn(e) {
    return e === jge.CONNECTING;
  }
  function nPn(e) {
    return e === jge.OPEN;
  }
  function tPn(e) {
    return e === jge.CLOSING;
  }
  function aPn(e) {
    return e === jge.CLOSED;
  }
  function iPn(e, n, t = (r, o) => new Event(r, o), a = {}) {
    let r = t(e, a);
    n.dispatchEvent(r);
  }
  function rPn(e, n, t) {
    e.onMessage(n, t);
  }
  function oPn(e) {
    if (e.byteLength === e.buffer.byteLength) {
      return e.buffer;
    }
    return new Uint8Array(e).buffer;
  }
  function cPn(e) {
    if (e.length === 0) {
      return false;
    }
    for (let n = 0; n < e.length; ++n) {
      let t = e.charCodeAt(n);
      if (t < 33 || t > 126 || t === 34 || t === 40 || t === 41 || t === 44 || t === 47 || t === 58 || t === 59 || t === 60 || t === 61 || t === 62 || t === 63 || t === 64 || t === 91 || t === 92 || t === 93 || t === 123 || t === 125) {
        return false;
      }
    }
    return true;
  }
  function sPn(e) {
    if (e >= 1000 && e < 1015) {
      return e !== 1004 && e !== 1005 && e !== 1006;
    }
    return e >= 3000 && e <= 4999;
  }
  function _We(e) {
    return e === V5.CLOSE || e === V5.PING || e === V5.PONG;
  }
  function CWe(e) {
    return e === V5.CONTINUATION;
  }
  function kWe(e) {
    return e === V5.TEXT || e === V5.BINARY;
  }
  function APn(e) {
    return kWe(e) || CWe(e) || _We(e);
  }
  function lPn(e) {
    let n = {
      position: 0
    };
    let t = new Map();
    while (n.position < e.length) {
      let a = VKn(";", e, n);
      let [r, o = ""] = a.split("=", 2);
      t.set(BWe(r, true, false), BWe(o, false, true));
      n.position++;
    }
    return t;
  }
  function pPn(e) {
    for (let n = 0; n < e.length; n++) {
      let t = e.charCodeAt(n);
      if (t < 48 || t > 57) {
        return false;
      }
    }
    return true;
  }
  function mPn(e, n) {
    let t;
    try {
      t = new URL(e, n);
    } catch (a) {
      throw new DOMException(a, "SyntaxError");
    }
    if (t.protocol === "http:") {
      t.protocol = "ws:";
    } else if (t.protocol === "https:") {
      t.protocol = "wss:";
    }
    if (t.protocol !== "ws:" && t.protocol !== "wss:") {
      throw new DOMException("expected a ws: or wss: url", "SyntaxError");
    }
    if (t.hash.length || t.href.endsWith("#")) {
      throw new DOMException("hash", "SyntaxError");
    }
    return t;
  }
  function uPn(e, n) {
    if (e !== null) {
      if (e !== 1000 && (e < 3000 || e > 4999)) {
        throw new DOMException("invalid code", "InvalidAccessError");
      }
    }
    if (n !== null) {
      let t = Buffer.byteLength(n);
      if (t > 123) {
        throw new DOMException(`Reason must be less than 123 bytes; received ${t}`, "SyntaxError");
      }
    }
  }
  var dPn = (() => {
    if (typeof process.versions.icu === "string") {
      let e = new TextDecoder("utf-8", {
        fatal: true
      });
      return e.decode.bind(e);
    }
    return function (e) {
      if (XKn(e)) {
        return e.toString("utf-8");
      }
      throw new TypeError("Invalid utf-8 received.");
    };
  })();
  EWe.exports = {
    isConnecting: ePn,
    isEstablished: nPn,
    isClosing: tPn,
    isClosed: aPn,
    fireEvent: iPn,
    isValidSubprotocol: cPn,
    isValidStatusCode: sPn,
    websocketMessageReceived: rPn,
    utf8Decode: dPn,
    isControlFrame: _We,
    isContinuationFrame: CWe,
    isTextBinaryFrame: kWe,
    isValidOpcode: APn,
    parseExtensions: lPn,
    isValidClientWindowBits: pPn,
    toArrayBuffer: oPn,
    getURLRecord: mPn,
    validateCloseCodeAndReason: uPn
  };
});
