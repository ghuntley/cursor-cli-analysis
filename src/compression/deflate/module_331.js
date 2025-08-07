var Omn = he(cdt => {
  var uAe = qmn();
  var dAe = Ny();
  var T8e = J8e();
  var W8e = Sye();
  var edt = K8e();
  var Ymn = Object.prototype.toString;
  var ndt = 0;
  var P8e = 4;
  var cW = 0;
  var Rmn = 1;
  var Hmn = 2;
  var tdt = -1;
  var adt = 0;
  var idt = 8;
  function y6(e) {
    if (!(this instanceof y6)) {
      return new y6(e);
    }
    this.options = dAe.assign({
      level: tdt,
      method: idt,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: adt,
      to: ""
    }, e || {});
    var n = this.options;
    if (n.raw && n.windowBits > 0) {
      n.windowBits = -n.windowBits;
    } else if (n.gzip && n.windowBits > 0 && n.windowBits < 16) {
      n.windowBits += 16;
    }
    this.err = 0;
    this.msg = "";
    this.ended = false;
    this.chunks = [];
    this.strm = new edt();
    this.strm.avail_out = 0;
    var t = uAe.deflateInit2(this.strm, n.level, n.method, n.windowBits, n.memLevel, n.strategy);
    if (t !== cW) {
      throw new Error(W8e[t]);
    }
    if (n.header) {
      uAe.deflateSetHeader(this.strm, n.header);
    }
    if (n.dictionary) {
      var a;
      if (typeof n.dictionary === "string") {
        a = T8e.string2buf(n.dictionary);
      } else if (Ymn.call(n.dictionary) === "[object ArrayBuffer]") {
        a = new Uint8Array(n.dictionary);
      } else {
        a = n.dictionary;
      }
      t = uAe.deflateSetDictionary(this.strm, a);
      if (t !== cW) {
        throw new Error(W8e[t]);
      }
      this._dict_set = true;
    }
  }
  y6.prototype.push = function (e, n) {
    var t = this.strm;
    var a = this.options.chunkSize;
    var r;
    var o;
    if (this.ended) {
      return false;
    }
    o = n === ~~n ? n : n === true ? P8e : ndt;
    if (typeof e === "string") {
      t.input = T8e.string2buf(e);
    } else if (Ymn.call(e) === "[object ArrayBuffer]") {
      t.input = new Uint8Array(e);
    } else {
      t.input = e;
    }
    t.next_in = 0;
    t.avail_in = t.input.length;
    do {
      if (t.avail_out === 0) {
        t.output = new dAe.Buf8(a);
        t.next_out = 0;
        t.avail_out = a;
      }
      r = uAe.deflate(t, o);
      if (r !== Rmn && r !== cW) {
        this.onEnd(r);
        this.ended = true;
        return false;
      }
      if (t.avail_out === 0 || t.avail_in === 0 && (o === P8e || o === Hmn)) {
        if (this.options.to === "string") {
          this.onData(T8e.buf2binstring(dAe.shrinkBuf(t.output, t.next_out)));
        } else {
          this.onData(dAe.shrinkBuf(t.output, t.next_out));
        }
      }
    } while ((t.avail_in > 0 || t.avail_out === 0) && r !== Rmn);
    if (o === P8e) {
      r = uAe.deflateEnd(this.strm);
      this.onEnd(r);
      this.ended = true;
      return r === cW;
    }
    if (o === Hmn) {
      this.onEnd(cW);
      t.avail_out = 0;
      return true;
    }
    return true;
  };
  y6.prototype.onData = function (e) {
    this.chunks.push(e);
  };
  y6.prototype.onEnd = function (e) {
    if (e === cW) {
      if (this.options.to === "string") {
        this.result = this.chunks.join("");
      } else {
        this.result = dAe.flattenChunks(this.chunks);
      }
    }
    this.chunks = [];
    this.err = e;
    this.msg = this.strm.msg;
  };
  function X8e(e, n) {
    var t = new y6(n);
    t.push(e, true);
    if (t.err) {
      throw t.msg || W8e[t.err];
    }
    return t.result;
  }
  function rdt(e, n) {
    n = n || {};
    n.raw = true;
    return X8e(e, n);
  }
  function odt(e, n) {
    n = n || {};
    n.gzip = true;
    return X8e(e, n);
  }
  cdt.Deflate = y6;
  cdt.deflate = X8e;
  cdt.deflateRaw = rdt;
  cdt.gzip = odt;
});
