var tve = he((p7t, HWe) => {
  var {
    Writable: GPn
  } = wn("node:stream");
  var LPn = wn("node:assert");
  var {
    parserStates: dl,
    opcodes: nY,
    states: MPn,
    emptyBuffer: jWe,
    sentCloseFrameState: ore
  } = j_();
  var {
    channels: Hge
  } = Hh();
  var {
    isValidStatusCode: qPn,
    isValidOpcode: jPn,
    websocketMessageReceived: UWe,
    utf8Decode: UPn,
    isControlFrame: SWe,
    isTextBinaryFrame: nve,
    isContinuationFrame: SPn
  } = r8();
  var {
    failWebsocketConnection: op
  } = Sge();
  var {
    WebsocketFrameSend: zWe
  } = rre();
  var {
    PerMessageDeflate: zPn
  } = qWe();
  class RWe extends GPn {
    #e = [];
    #n = 0;
    #t = 0;
    #a = false;
    #r = dl.INFO;
    #i = {};
    #A = [];
    #o;
    #c;
    constructor(e, n) {
      super();
      this.#c = e;
      this.#o = n == null ? new Map() : n;
      if (this.#o.has("permessage-deflate")) {
        this.#o.set("permessage-deflate", new zPn(n));
      }
    }
    _write(e, n, t) {
      this.#e.push(e);
      this.#t += e.length;
      this.#a = true;
      this.run(t);
    }
    run(e) {
      while (this.#a) {
        if (this.#r === dl.INFO) {
          if (this.#t < 2) {
            return e();
          }
          let n = this.consume(2);
          let t = (n[0] & 128) !== 0;
          let a = n[0] & 15;
          let r = (n[1] & 128) === 128;
          let o = !t && a !== nY.CONTINUATION;
          let c = n[1] & 127;
          let s = n[0] & 64;
          let A = n[0] & 32;
          let l = n[0] & 16;
          if (!jPn(a)) {
            op(this.#c, 1002, "Invalid opcode received");
            return e();
          }
          if (r) {
            op(this.#c, 1002, "Frame cannot be masked");
            return e();
          }
          if (s !== 0 && !this.#o.has("permessage-deflate")) {
            op(this.#c, 1002, "Expected RSV1 to be clear.");
            return;
          }
          if (A !== 0 || l !== 0) {
            op(this.#c, 1002, "RSV1, RSV2, RSV3 must be clear");
            return;
          }
          if (o && !nve(a)) {
            op(this.#c, 1002, "Invalid frame type was fragmented.");
            return;
          }
          if (nve(a) && this.#A.length > 0) {
            op(this.#c, 1002, "Expected continuation frame");
            return;
          }
          if (this.#i.fragmented && o) {
            op(this.#c, 1002, "Fragmented frame exceeded 125 bytes.");
            return;
          }
          if ((c > 125 || o) && SWe(a)) {
            op(this.#c, 1002, "Control frame either too large or fragmented");
            return;
          }
          if (SPn(a) && this.#A.length === 0 && !this.#i.compressed) {
            op(this.#c, 1002, "Unexpected continuation frame");
            return;
          }
          if (c <= 125) {
            this.#i.payloadLength = c;
            this.#r = dl.READ_DATA;
          } else if (c === 126) {
            this.#r = dl.PAYLOADLENGTH_16;
          } else if (c === 127) {
            this.#r = dl.PAYLOADLENGTH_64;
          }
          if (nve(a)) {
            this.#i.binaryType = a;
            this.#i.compressed = s !== 0;
          }
          this.#i.opcode = a;
          this.#i.masked = r;
          this.#i.fin = t;
          this.#i.fragmented = o;
        } else if (this.#r === dl.PAYLOADLENGTH_16) {
          if (this.#t < 2) {
            return e();
          }
          let n = this.consume(2);
          this.#i.payloadLength = n.readUInt16BE(0);
          this.#r = dl.READ_DATA;
        } else if (this.#r === dl.PAYLOADLENGTH_64) {
          if (this.#t < 8) {
            return e();
          }
          let n = this.consume(8);
          let t = n.readUInt32BE(0);
          if (t > 2147483647) {
            op(this.#c, 1009, "Received payload length > 2^31 bytes.");
            return;
          }
          let a = n.readUInt32BE(4);
          this.#i.payloadLength = (t << 8) + a;
          this.#r = dl.READ_DATA;
        } else if (this.#r === dl.READ_DATA) {
          if (this.#t < this.#i.payloadLength) {
            return e();
          }
          let n = this.consume(this.#i.payloadLength);
          if (SWe(this.#i.opcode)) {
            this.#a = this.parseControlFrame(n);
            this.#r = dl.INFO;
          } else if (!this.#i.compressed) {
            this.writeFragments(n);
            if (!this.#i.fragmented && this.#i.fin) {
              UWe(this.#c, this.#i.binaryType, this.consumeFragments());
            }
            this.#r = dl.INFO;
          } else {
            this.#o.get("permessage-deflate").decompress(n, this.#i.fin, (t, a) => {
              if (t) {
                op(this.#c, 1007, t.message);
                return;
              }
              this.writeFragments(a);
              if (!this.#i.fin) {
                this.#r = dl.INFO;
                this.#a = true;
                this.run(e);
                return;
              }
              UWe(this.#c, this.#i.binaryType, this.consumeFragments());
              this.#a = true;
              this.#r = dl.INFO;
              this.run(e);
            });
            this.#a = false;
            break;
          }
        }
      }
    }
    consume(e) {
      if (e > this.#t) {
        throw new Error("Called consume() before buffers satiated.");
      } else if (e === 0) {
        return jWe;
      }
      this.#t -= e;
      let n = this.#e[0];
      if (n.length > e) {
        this.#e[0] = n.subarray(e, n.length);
        return n.subarray(0, e);
      } else if (n.length === e) {
        return this.#e.shift();
      } else {
        let t = 0;
        let a = Buffer.allocUnsafeSlow(e);
        while (t !== e) {
          let r = this.#e[0];
          let o = r.length;
          if (o + t === e) {
            a.set(this.#e.shift(), t);
            break;
          } else if (o + t > e) {
            a.set(r.subarray(0, e - t), t);
            this.#e[0] = r.subarray(e - t);
            break;
          } else {
            a.set(this.#e.shift(), t);
            t += o;
          }
        }
        return a;
      }
    }
    writeFragments(e) {
      this.#n += e.length;
      this.#A.push(e);
    }
    consumeFragments() {
      let e = this.#A;
      if (e.length === 1) {
        this.#n = 0;
        return e.shift();
      }
      let n = 0;
      let t = Buffer.allocUnsafeSlow(this.#n);
      for (let a = 0; a < e.length; ++a) {
        let r = e[a];
        t.set(r, n);
        n += r.length;
      }
      this.#A = [];
      this.#n = 0;
      return t;
    }
    parseCloseBody(e) {
      LPn(e.length !== 1);
      let n;
      if (e.length >= 2) {
        n = e.readUInt16BE(0);
      }
      if (n !== undefined && !qPn(n)) {
        return {
          code: 1002,
          reason: "Invalid status code",
          error: true
        };
      }
      let t = e.subarray(2);
      if (t[0] === 239 && t[1] === 187 && t[2] === 191) {
        t = t.subarray(3);
      }
      try {
        t = UPn(t);
      } catch {
        return {
          code: 1007,
          reason: "Invalid UTF-8",
          error: true
        };
      }
      return {
        code: n,
        reason: t,
        error: false
      };
    }
    parseControlFrame(e) {
      let {
        opcode: n,
        payloadLength: t
      } = this.#i;
      if (n === nY.CLOSE) {
        if (t === 1) {
          op(this.#c, 1002, "Received close frame with a 1-byte body.");
          return false;
        }
        this.#i.closeInfo = this.parseCloseBody(e);
        if (this.#i.closeInfo.error) {
          let {
            code: a,
            reason: r
          } = this.#i.closeInfo;
          op(this.#c, a, r);
          return false;
        }
        if (!this.#c.closeState.has(ore.SENT) && !this.#c.closeState.has(ore.RECEIVED)) {
          let a = jWe;
          if (this.#i.closeInfo.code) {
            a = Buffer.allocUnsafe(2);
            a.writeUInt16BE(this.#i.closeInfo.code, 0);
          }
          let r = new zWe(a);
          this.#c.socket.write(r.createFrame(nY.CLOSE));
          this.#c.closeState.add(ore.SENT);
        }
        this.#c.readyState = MPn.CLOSING;
        this.#c.closeState.add(ore.RECEIVED);
        return false;
      } else if (n === nY.PING) {
        if (!this.#c.closeState.has(ore.RECEIVED)) {
          let a = new zWe(e);
          this.#c.socket.write(a.createFrame(nY.PONG));
          if (Hge.ping.hasSubscribers) {
            Hge.ping.publish({
              payload: e
            });
          }
        }
      } else if (n === nY.PONG) {
        if (Hge.pong.hasSubscribers) {
          Hge.pong.publish({
            payload: e
          });
        }
      }
      return true;
    }
    get closingInfo() {
      return this.#i.closeInfo;
    }
  }
  HWe.exports = {
    ByteParser: RWe
  };
});
