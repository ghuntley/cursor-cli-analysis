var Spn = he((nAe, Upn) => {
  var Lpn = wn("assert").ok;
  var nW = wn("zlib");
  var Ppt = wn("util");
  var Mpn = wn("buffer").kMaxLength;
  function u6(e) {
    if (!(this instanceof u6)) {
      return new u6(e);
    }
    if (e && e.chunkSize < nW.Z_MIN_CHUNK) {
      e.chunkSize = nW.Z_MIN_CHUNK;
    }
    nW.Inflate.call(this, e);
    this._offset = this._offset === undefined ? this._outOffset : this._offset;
    this._buffer = this._buffer || this._outBuffer;
    if (e && e.maxLength != null) {
      this._maxLength = e.maxLength;
    }
  }
  function Tpt(e) {
    return new u6(e);
  }
  function qpn(e, n) {
    if (n) {
      process.nextTick(n);
    }
    if (!e._handle) {
      return;
    }
    e._handle.close();
    e._handle = null;
  }
  u6.prototype._processChunk = function (e, n, t) {
    if (typeof t === "function") {
      return nW.Inflate._processChunk.call(this, e, n, t);
    }
    let a = this;
    let r = e && e.length;
    let o = this._chunkSize - this._offset;
    let c = this._maxLength;
    let s = 0;
    let A = [];
    let l = 0;
    let p;
    this.on("error", function (h) {
      p = h;
    });
    function g(h, y) {
      if (a._hadError) {
        return;
      }
      let w = o - y;
      Lpn(w >= 0, "have should not go down");
      if (w > 0) {
        let C = a._buffer.slice(a._offset, a._offset + w);
        a._offset += w;
        if (C.length > c) {
          C = C.slice(0, c);
        }
        A.push(C);
        l += C.length;
        c -= C.length;
        if (c === 0) {
          return false;
        }
      }
      if (y === 0 || a._offset >= a._chunkSize) {
        o = a._chunkSize;
        a._offset = 0;
        a._buffer = Buffer.allocUnsafe(a._chunkSize);
      }
      if (y === 0) {
        s += r - h;
        r = h;
        return true;
      }
      return false;
    }
    Lpn(this._handle, "zlib binding closed");
    let b;
    do {
      b = this._handle.writeSync(n, e, s, r, this._buffer, this._offset, o);
      b = b || this._writeState;
    } while (!this._hadError && g(b[0], b[1]));
    if (this._hadError) {
      throw p;
    }
    if (l >= Mpn) {
      qpn(this);
      throw new RangeError("Cannot create final Buffer. It would be larger than 0x" + Mpn.toString(16) + " bytes");
    }
    let f = Buffer.concat(A, l);
    qpn(this);
    return f;
  };
  Ppt.inherits(u6, nW.Inflate);
  function Wpt(e, n) {
    if (typeof n === "string") {
      n = Buffer.from(n);
    }
    if (!(n instanceof Buffer)) {
      throw new TypeError("Not a string or buffer");
    }
    let t = e._finishFlushFlag;
    if (t == null) {
      t = nW.Z_FINISH;
    }
    return e._processChunk(n, t);
  }
  function jpn(e, n) {
    return Wpt(new u6(n), e);
  }
  Upn.exports = nAe = jpn;
  nAe.Inflate = u6;
  nAe.createInflate = Tpt;
  nAe.inflateSync = jpn;
});
