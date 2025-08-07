var i1e = he((QKt, knn) => {
  var {
    Writable: ret
  } = wn("stream");
  var wnn = ose();
  var {
    BINARY_TYPES: oet,
    EMPTY_BUFFER: Bnn,
    kStatusCode: cet,
    kWebSocket: set
  } = hy();
  var {
    concat: a1e,
    toArrayBuffer: Aet,
    unmask: pet
  } = ise();
  var {
    isValidStatusCode: met,
    isValidUTF8: _nn
  } = mT();
  var mfe = Buffer[Symbol.species];
  class Cnn extends ret {
    constructor(e = {}) {
      super();
      this._allowSynchronousEvents = e.allowSynchronousEvents !== undefined ? e.allowSynchronousEvents : true;
      this._binaryType = e.binaryType || oet[0];
      this._extensions = e.extensions || {};
      this._isServer = !!e.isServer;
      this._maxPayload = e.maxPayload | 0;
      this._skipUTF8Validation = !!e.skipUTF8Validation;
      this[set] = undefined;
      this._bufferedBytes = 0;
      this._buffers = [];
      this._compressed = false;
      this._payloadLength = 0;
      this._mask = undefined;
      this._fragmented = 0;
      this._masked = false;
      this._fin = false;
      this._opcode = 0;
      this._totalPayloadLength = 0;
      this._messageLength = 0;
      this._fragments = [];
      this._errored = false;
      this._loop = false;
      this._state = 0;
    }
    _write(e, n, t) {
      if (this._opcode === 8 && this._state == 0) {
        return t();
      }
      this._bufferedBytes += e.length;
      this._buffers.push(e);
      this.startLoop(t);
    }
    consume(e) {
      this._bufferedBytes -= e;
      if (e === this._buffers[0].length) {
        return this._buffers.shift();
      }
      if (e < this._buffers[0].length) {
        let t = this._buffers[0];
        this._buffers[0] = new mfe(t.buffer, t.byteOffset + e, t.length - e);
        return new mfe(t.buffer, t.byteOffset, e);
      }
      let n = Buffer.allocUnsafe(e);
      do {
        let t = this._buffers[0];
        let a = n.length - e;
        if (e >= t.length) {
          n.set(this._buffers.shift(), a);
        } else {
          n.set(new Uint8Array(t.buffer, t.byteOffset, e), a);
          this._buffers[0] = new mfe(t.buffer, t.byteOffset + e, t.length - e);
        }
        e -= t.length;
      } while (e > 0);
      return n;
    }
    startLoop(e) {
      this._loop = true;
      do {
        switch (this._state) {
          case 0:
            this.getInfo(e);
            break;
          case 1:
            this.getPayloadLength16(e);
            break;
          case 2:
            this.getPayloadLength64(e);
            break;
          case 3:
            this.getMask();
            break;
          case 4:
            this.getData(e);
            break;
          case 5:
          case 6:
            this._loop = false;
            return;
        }
      } while (this._loop);
      if (!this._errored) {
        e();
      }
    }
    getInfo(e) {
      if (this._bufferedBytes < 2) {
        this._loop = false;
        return;
      }
      let n = this.consume(2);
      if ((n[0] & 48) !== 0) {
        let a = this.createError(RangeError, "RSV2 and RSV3 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_2_3");
        e(a);
        return;
      }
      let t = (n[0] & 64) === 64;
      if (t && !this._extensions[wnn.extensionName]) {
        let a = this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1");
        e(a);
        return;
      }
      this._fin = (n[0] & 128) === 128;
      this._opcode = n[0] & 15;
      this._payloadLength = n[1] & 127;
      if (this._opcode === 0) {
        if (t) {
          let a = this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1");
          e(a);
          return;
        }
        if (!this._fragmented) {
          let a = this.createError(RangeError, "invalid opcode 0", true, 1002, "WS_ERR_INVALID_OPCODE");
          e(a);
          return;
        }
        this._opcode = this._fragmented;
      } else if (this._opcode === 1 || this._opcode === 2) {
        if (this._fragmented) {
          let a = this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE");
          e(a);
          return;
        }
        this._compressed = t;
      } else if (this._opcode > 7 && this._opcode < 11) {
        if (!this._fin) {
          let a = this.createError(RangeError, "FIN must be set", true, 1002, "WS_ERR_EXPECTED_FIN");
          e(a);
          return;
        }
        if (t) {
          let a = this.createError(RangeError, "RSV1 must be clear", true, 1002, "WS_ERR_UNEXPECTED_RSV_1");
          e(a);
          return;
        }
        if (this._payloadLength > 125 || this._opcode === 8 && this._payloadLength === 1) {
          let a = this.createError(RangeError, `invalid payload length ${this._payloadLength}`, true, 1002, "WS_ERR_INVALID_CONTROL_PAYLOAD_LENGTH");
          e(a);
          return;
        }
      } else {
        let a = this.createError(RangeError, `invalid opcode ${this._opcode}`, true, 1002, "WS_ERR_INVALID_OPCODE");
        e(a);
        return;
      }
      if (!this._fin && !this._fragmented) {
        this._fragmented = this._opcode;
      }
      this._masked = (n[1] & 128) === 128;
      if (this._isServer) {
        if (!this._masked) {
          let a = this.createError(RangeError, "MASK must be set", true, 1002, "WS_ERR_EXPECTED_MASK");
          e(a);
          return;
        }
      } else if (this._masked) {
        let a = this.createError(RangeError, "MASK must be clear", true, 1002, "WS_ERR_UNEXPECTED_MASK");
        e(a);
        return;
      }
      if (this._payloadLength === 126) {
        this._state = 1;
      } else if (this._payloadLength === 127) {
        this._state = 2;
      } else {
        this.haveLength(e);
      }
    }
    getPayloadLength16(e) {
      if (this._bufferedBytes < 2) {
        this._loop = false;
        return;
      }
      this._payloadLength = this.consume(2).readUInt16BE(0);
      this.haveLength(e);
    }
    getPayloadLength64(e) {
      if (this._bufferedBytes < 8) {
        this._loop = false;
        return;
      }
      let n = this.consume(8);
      let t = n.readUInt32BE(0);
      if (t > Math.pow(2, 21) - 1) {
        let a = this.createError(RangeError, "Unsupported WebSocket frame: payload length > 2^53 - 1", false, 1009, "WS_ERR_UNSUPPORTED_DATA_PAYLOAD_LENGTH");
        e(a);
        return;
      }
      this._payloadLength = t * Math.pow(2, 32) + n.readUInt32BE(4);
      this.haveLength(e);
    }
    haveLength(e) {
      if (this._payloadLength && this._opcode < 8) {
        this._totalPayloadLength += this._payloadLength;
        if (this._totalPayloadLength > this._maxPayload && this._maxPayload > 0) {
          let n = this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
          e(n);
          return;
        }
      }
      if (this._masked) {
        this._state = 3;
      } else {
        this._state = 4;
      }
    }
    getMask() {
      if (this._bufferedBytes < 4) {
        this._loop = false;
        return;
      }
      this._mask = this.consume(4);
      this._state = 4;
    }
    getData(e) {
      let n = Bnn;
      if (this._payloadLength) {
        if (this._bufferedBytes < this._payloadLength) {
          this._loop = false;
          return;
        }
        n = this.consume(this._payloadLength);
        if (this._masked && (this._mask[0] | this._mask[1] | this._mask[2] | this._mask[3]) !== 0) {
          pet(n, this._mask);
        }
      }
      if (this._opcode > 7) {
        this.controlMessage(n, e);
        return;
      }
      if (this._compressed) {
        this._state = 5;
        this.decompress(n, e);
        return;
      }
      if (n.length) {
        this._messageLength = this._totalPayloadLength;
        this._fragments.push(n);
      }
      this.dataMessage(e);
    }
    decompress(e, n) {
      this._extensions[wnn.extensionName].decompress(e, this._fin, (a, r) => {
        if (a) {
          return n(a);
        }
        if (r.length) {
          this._messageLength += r.length;
          if (this._messageLength > this._maxPayload && this._maxPayload > 0) {
            let o = this.createError(RangeError, "Max payload size exceeded", false, 1009, "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH");
            n(o);
            return;
          }
          this._fragments.push(r);
        }
        this.dataMessage(n);
        if (this._state === 0) {
          this.startLoop(n);
        }
      });
    }
    dataMessage(e) {
      if (!this._fin) {
        this._state = 0;
        return;
      }
      let n = this._messageLength;
      let t = this._fragments;
      this._totalPayloadLength = 0;
      this._messageLength = 0;
      this._fragmented = 0;
      this._fragments = [];
      if (this._opcode === 2) {
        let a;
        if (this._binaryType === "nodebuffer") {
          a = a1e(t, n);
        } else if (this._binaryType === "arraybuffer") {
          a = Aet(a1e(t, n));
        } else if (this._binaryType === "blob") {
          a = new Blob(t);
        } else {
          a = t;
        }
        if (this._allowSynchronousEvents) {
          this.emit("message", a, true);
          this._state = 0;
        } else {
          this._state = 6;
          setImmediate(() => {
            this.emit("message", a, true);
            this._state = 0;
            this.startLoop(e);
          });
        }
      } else {
        let a = a1e(t, n);
        if (!this._skipUTF8Validation && !_nn(a)) {
          let r = this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8");
          e(r);
          return;
        }
        if (this._state === 5 || this._allowSynchronousEvents) {
          this.emit("message", a, false);
          this._state = 0;
        } else {
          this._state = 6;
          setImmediate(() => {
            this.emit("message", a, false);
            this._state = 0;
            this.startLoop(e);
          });
        }
      }
    }
    controlMessage(e, n) {
      if (this._opcode === 8) {
        if (e.length === 0) {
          this._loop = false;
          this.emit("conclude", 1005, Bnn);
          this.end();
        } else {
          let t = e.readUInt16BE(0);
          if (!met(t)) {
            let r = this.createError(RangeError, `invalid status code ${t}`, true, 1002, "WS_ERR_INVALID_CLOSE_CODE");
            n(r);
            return;
          }
          let a = new mfe(e.buffer, e.byteOffset + 2, e.length - 2);
          if (!this._skipUTF8Validation && !_nn(a)) {
            let r = this.createError(Error, "invalid UTF-8 sequence", true, 1007, "WS_ERR_INVALID_UTF8");
            n(r);
            return;
          }
          this._loop = false;
          this.emit("conclude", t, a);
          this.end();
        }
        this._state = 0;
        return;
      }
      if (this._allowSynchronousEvents) {
        this.emit(this._opcode === 9 ? "ping" : "pong", e);
        this._state = 0;
      } else {
        this._state = 6;
        setImmediate(() => {
          this.emit(this._opcode === 9 ? "ping" : "pong", e);
          this._state = 0;
          this.startLoop(n);
        });
      }
    }
    createError(e, n, t, a, r) {
      this._loop = false;
      this._errored = true;
      let o = new e(t ? `Invalid WebSocket frame: ${n}` : n);
      Error.captureStackTrace(o, this.createError);
      o.code = r;
      o[cet] = a;
      return o;
    }
  }
  knn.exports = Cnn;
});
