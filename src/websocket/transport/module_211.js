var o1e = he((xKt, Inn) => {
  var {
    Duplex: IKt
  } = wn("stream");
  var {
    randomFillSync: uet
  } = wn("crypto");
  var Enn = ose();
  var {
    EMPTY_BUFFER: det,
    kWebSocket: get,
    NOOP: bet
  } = hy();
  var {
    isBlob: uT,
    isValidStatusCode: fet
  } = mT();
  var {
    mask: Qnn,
    toBuffer: K3
  } = ise();
  var Qm = Symbol("kByteLength");
  var het = Buffer.alloc(4);
  var P3;
  var dT = 8192;
  var ad = 0;
  var yet = 1;
  var wet = 2;
  class wC {
    constructor(e, n, t) {
      this._extensions = n || {};
      if (t) {
        this._generateMask = t;
        this._maskBuffer = Buffer.alloc(4);
      }
      this._socket = e;
      this._firstFragment = true;
      this._compress = false;
      this._bufferedBytes = 0;
      this._queue = [];
      this._state = ad;
      this.onerror = bet;
      this[get] = undefined;
    }
    static frame(e, n) {
      let t;
      let a = false;
      let r = 2;
      let o = false;
      if (n.mask) {
        t = n.maskBuffer || het;
        if (n.generateMask) {
          n.generateMask(t);
        } else {
          if (dT === 8192) {
            if (P3 === undefined) {
              P3 = Buffer.alloc(8192);
            }
            uet(P3, 0, 8192);
            dT = 0;
          }
          t[0] = P3[dT++];
          t[1] = P3[dT++];
          t[2] = P3[dT++];
          t[3] = P3[dT++];
        }
        o = (t[0] | t[1] | t[2] | t[3]) === 0;
        r = 6;
      }
      let c;
      if (typeof e === "string") {
        if ((!n.mask || o) && n[Qm] !== undefined) {
          c = n[Qm];
        } else {
          e = Buffer.from(e);
          c = e.length;
        }
      } else {
        c = e.length;
        a = n.mask && n.readOnly && !o;
      }
      let s = c;
      if (c >= 65536) {
        r += 8;
        s = 127;
      } else if (c > 125) {
        r += 2;
        s = 126;
      }
      let A = Buffer.allocUnsafe(a ? c + r : r);
      A[0] = n.fin ? n.opcode | 128 : n.opcode;
      if (n.rsv1) {
        A[0] |= 64;
      }
      A[1] = s;
      if (s === 126) {
        A.writeUInt16BE(c, 2);
      } else if (s === 127) {
        A[2] = A[3] = 0;
        A.writeUIntBE(c, 4, 6);
      }
      if (!n.mask) {
        return [A, e];
      }
      A[1] |= 128;
      A[r - 4] = t[0];
      A[r - 3] = t[1];
      A[r - 2] = t[2];
      A[r - 1] = t[3];
      if (o) {
        return [A, e];
      }
      if (a) {
        Qnn(e, t, A, r, c);
        return [A];
      }
      Qnn(e, t, e, 0, c);
      return [A, e];
    }
    close(e, n, t, a) {
      let r;
      if (e === undefined) {
        r = det;
      } else if (typeof e !== "number" || !fet(e)) {
        throw new TypeError("First argument must be a valid error code number");
      } else if (n === undefined || !n.length) {
        r = Buffer.allocUnsafe(2);
        r.writeUInt16BE(e, 0);
      } else {
        let c = Buffer.byteLength(n);
        if (c > 123) {
          throw new RangeError("The message must not be greater than 123 bytes");
        }
        r = Buffer.allocUnsafe(2 + c);
        r.writeUInt16BE(e, 0);
        if (typeof n === "string") {
          r.write(n, 2);
        } else {
          r.set(n, 2);
        }
      }
      let o = {
        [Qm]: r.length,
        fin: true,
        generateMask: this._generateMask,
        mask: t,
        maskBuffer: this._maskBuffer,
        opcode: 8,
        readOnly: false,
        rsv1: false
      };
      if (this._state !== ad) {
        this.enqueue([this.dispatch, r, false, o, a]);
      } else {
        this.sendFrame(wC.frame(r, o), a);
      }
    }
    ping(e, n, t) {
      let a;
      let r;
      if (typeof e === "string") {
        a = Buffer.byteLength(e);
        r = false;
      } else if (uT(e)) {
        a = e.size;
        r = false;
      } else {
        e = K3(e);
        a = e.length;
        r = K3.readOnly;
      }
      if (a > 125) {
        throw new RangeError("The data size must not be greater than 125 bytes");
      }
      let o = {
        [Qm]: a,
        fin: true,
        generateMask: this._generateMask,
        mask: n,
        maskBuffer: this._maskBuffer,
        opcode: 9,
        readOnly: r,
        rsv1: false
      };
      if (uT(e)) {
        if (this._state !== ad) {
          this.enqueue([this.getBlobData, e, false, o, t]);
        } else {
          this.getBlobData(e, false, o, t);
        }
      } else if (this._state !== ad) {
        this.enqueue([this.dispatch, e, false, o, t]);
      } else {
        this.sendFrame(wC.frame(e, o), t);
      }
    }
    pong(e, n, t) {
      let a;
      let r;
      if (typeof e === "string") {
        a = Buffer.byteLength(e);
        r = false;
      } else if (uT(e)) {
        a = e.size;
        r = false;
      } else {
        e = K3(e);
        a = e.length;
        r = K3.readOnly;
      }
      if (a > 125) {
        throw new RangeError("The data size must not be greater than 125 bytes");
      }
      let o = {
        [Qm]: a,
        fin: true,
        generateMask: this._generateMask,
        mask: n,
        maskBuffer: this._maskBuffer,
        opcode: 10,
        readOnly: r,
        rsv1: false
      };
      if (uT(e)) {
        if (this._state !== ad) {
          this.enqueue([this.getBlobData, e, false, o, t]);
        } else {
          this.getBlobData(e, false, o, t);
        }
      } else if (this._state !== ad) {
        this.enqueue([this.dispatch, e, false, o, t]);
      } else {
        this.sendFrame(wC.frame(e, o), t);
      }
    }
    send(e, n, t) {
      let a = this._extensions[Enn.extensionName];
      let r = n.binary ? 2 : 1;
      let o = n.compress;
      let c;
      let s;
      if (typeof e === "string") {
        c = Buffer.byteLength(e);
        s = false;
      } else if (uT(e)) {
        c = e.size;
        s = false;
      } else {
        e = K3(e);
        c = e.length;
        s = K3.readOnly;
      }
      if (this._firstFragment) {
        this._firstFragment = false;
        if (o && a && a.params[a._isServer ? "server_no_context_takeover" : "client_no_context_takeover"]) {
          o = c >= a._threshold;
        }
        this._compress = o;
      } else {
        o = false;
        r = 0;
      }
      if (n.fin) {
        this._firstFragment = true;
      }
      let A = {
        [Qm]: c,
        fin: n.fin,
        generateMask: this._generateMask,
        mask: n.mask,
        maskBuffer: this._maskBuffer,
        opcode: r,
        readOnly: s,
        rsv1: o
      };
      if (uT(e)) {
        if (this._state !== ad) {
          this.enqueue([this.getBlobData, e, this._compress, A, t]);
        } else {
          this.getBlobData(e, this._compress, A, t);
        }
      } else if (this._state !== ad) {
        this.enqueue([this.dispatch, e, this._compress, A, t]);
      } else {
        this.dispatch(e, this._compress, A, t);
      }
    }
    getBlobData(e, n, t, a) {
      this._bufferedBytes += t[Qm];
      this._state = wet;
      e.arrayBuffer().then(r => {
        if (this._socket.destroyed) {
          let c = new Error("The socket was closed while the blob was being read");
          process.nextTick(r1e, this, c, a);
          return;
        }
        this._bufferedBytes -= t[Qm];
        let o = K3(r);
        if (!n) {
          this._state = ad;
          this.sendFrame(wC.frame(o, t), a);
          this.dequeue();
        } else {
          this.dispatch(o, n, t, a);
        }
      }).catch(r => {
        process.nextTick(Bet, this, r, a);
      });
    }
    dispatch(e, n, t, a) {
      if (!n) {
        this.sendFrame(wC.frame(e, t), a);
        return;
      }
      let r = this._extensions[Enn.extensionName];
      this._bufferedBytes += t[Qm];
      this._state = yet;
      r.compress(e, t.fin, (o, c) => {
        if (this._socket.destroyed) {
          let s = new Error("The socket was closed while data was being compressed");
          r1e(this, s, a);
          return;
        }
        this._bufferedBytes -= t[Qm];
        this._state = ad;
        t.readOnly = false;
        this.sendFrame(wC.frame(c, t), a);
        this.dequeue();
      });
    }
    dequeue() {
      while (this._state === ad && this._queue.length) {
        let e = this._queue.shift();
        this._bufferedBytes -= e[3][Qm];
        Reflect.apply(e[0], this, e.slice(1));
      }
    }
    enqueue(e) {
      this._bufferedBytes += e[3][Qm];
      this._queue.push(e);
    }
    sendFrame(e, n) {
      if (e.length === 2) {
        this._socket.cork();
        this._socket.write(e[0]);
        this._socket.write(e[1], n);
        this._socket.uncork();
      } else {
        this._socket.write(e[0], n);
      }
    }
  }
  Inn.exports = wC;
  function r1e(e, n, t) {
    if (typeof t === "function") {
      t(n);
    }
    for (let a = 0; a < e._queue.length; a++) {
      let r = e._queue[a];
      let o = r[r.length - 1];
      if (typeof o === "function") {
        o(n);
      }
    }
  }
  function Bet(e, n, t) {
    r1e(e, n, t);
    e.onerror(n);
  }
});
