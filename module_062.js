var Oqe = he(Hqe => {
  Object.defineProperty(Hqe, "__esModule", {
    value: true
  });
  Hqe.AbstractMessageBuffer = undefined;
  var X4n = 13;
  var V4n = 10;
  var e3n = `\r
`;
  class Rqe {
    constructor(e = "utf-8") {
      this._encoding = e;
      this._chunks = [];
      this._totalLength = 0;
    }
    get encoding() {
      return this._encoding;
    }
    append(e) {
      let n = typeof e === "string" ? this.fromString(e, this._encoding) : e;
      this._chunks.push(n);
      this._totalLength += n.byteLength;
    }
    tryReadHeaders(e = false) {
      if (this._chunks.length === 0) {
        return;
      }
      let n = 0;
      let t = 0;
      let a = 0;
      let r = 0;
      e: while (t < this._chunks.length) {
        let A = this._chunks[t];
        a = 0;
        n: while (a < A.length) {
          switch (A[a]) {
            case X4n:
              switch (n) {
                case 0:
                  n = 1;
                  break;
                case 2:
                  n = 3;
                  break;
                default:
                  n = 0;
              }
              break;
            case V4n:
              switch (n) {
                case 1:
                  n = 2;
                  break;
                case 3:
                  n = 4;
                  a++;
                  break e;
                default:
                  n = 0;
              }
              break;
            default:
              n = 0;
          }
          a++;
        }
        r += A.byteLength;
        t++;
      }
      if (n !== 4) {
        return;
      }
      let o = this._read(r + a);
      let c = new Map();
      let s = this.toString(o, "ascii").split(e3n);
      if (s.length < 2) {
        return c;
      }
      for (let A = 0; A < s.length - 2; A++) {
        let l = s[A];
        let p = l.indexOf(":");
        if (p === -1) {
          throw new Error(`Message header must separate key and value using ':'
${l}`);
        }
        let g = l.substr(0, p);
        let b = l.substr(p + 1).trim();
        c.set(e ? g.toLowerCase() : g, b);
      }
      return c;
    }
    tryReadBody(e) {
      if (this._totalLength < e) {
        return;
      }
      return this._read(e);
    }
    get numberOfBytes() {
      return this._totalLength;
    }
    _read(e) {
      if (e === 0) {
        return this.emptyBuffer();
      }
      if (e > this._totalLength) {
        throw new Error("Cannot read so many bytes!");
      }
      if (this._chunks[0].byteLength === e) {
        let r = this._chunks[0];
        this._chunks.shift();
        this._totalLength -= e;
        return this.asNative(r);
      }
      if (this._chunks[0].byteLength > e) {
        let r = this._chunks[0];
        let o = this.asNative(r, e);
        this._chunks[0] = r.slice(e);
        this._totalLength -= e;
        return o;
      }
      let n = this.allocNative(e);
      let t = 0;
      let a = 0;
      while (e > 0) {
        let r = this._chunks[a];
        if (r.byteLength > e) {
          let o = r.slice(0, e);
          n.set(o, t);
          t += e;
          this._chunks[a] = r.slice(e);
          this._totalLength -= e;
          e -= e;
        } else {
          n.set(r, t);
          t += r.byteLength;
          this._chunks.shift();
          this._totalLength -= r.byteLength;
          e -= r.byteLength;
        }
      }
      return n;
    }
  }
  Hqe.AbstractMessageBuffer = Rqe;
});
