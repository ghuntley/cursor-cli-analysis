var Sun = he(Tdt => {
  var AW = Lun();
  var bAe = Ny();
  var Vye = J8e();
  var ec = s9e();
  var A9e = Sye();
  var Jdt = K8e();
  var Kdt = jun();
  var Uun = Object.prototype.toString;
  function B6(e) {
    if (!(this instanceof B6)) {
      return new B6(e);
    }
    this.options = bAe.assign({
      chunkSize: 16384,
      windowBits: 0,
      to: ""
    }, e || {});
    var n = this.options;
    if (n.raw && n.windowBits >= 0 && n.windowBits < 16) {
      n.windowBits = -n.windowBits;
      if (n.windowBits === 0) {
        n.windowBits = -15;
      }
    }
    if (n.windowBits >= 0 && n.windowBits < 16 && (!e || !e.windowBits)) {
      n.windowBits += 32;
    }
    if (n.windowBits > 15 && n.windowBits < 48) {
      if ((n.windowBits & 15) === 0) {
        n.windowBits |= 15;
      }
    }
    this.err = 0;
    this.msg = "";
    this.ended = false;
    this.chunks = [];
    this.strm = new Jdt();
    this.strm.avail_out = 0;
    var t = AW.inflateInit2(this.strm, n.windowBits);
    if (t !== ec.Z_OK) {
      throw new Error(A9e[t]);
    }
    this.header = new Kdt();
    AW.inflateGetHeader(this.strm, this.header);
    if (n.dictionary) {
      if (typeof n.dictionary === "string") {
        n.dictionary = Vye.string2buf(n.dictionary);
      } else if (Uun.call(n.dictionary) === "[object ArrayBuffer]") {
        n.dictionary = new Uint8Array(n.dictionary);
      }
      if (n.raw) {
        t = AW.inflateSetDictionary(this.strm, n.dictionary);
        if (t !== ec.Z_OK) {
          throw new Error(A9e[t]);
        }
      }
    }
  }
  B6.prototype.push = function (e, n) {
    var t = this.strm;
    var a = this.options.chunkSize;
    var r = this.options.dictionary;
    var o;
    var c;
    var s;
    var A;
    var l;
    var p = false;
    if (this.ended) {
      return false;
    }
    c = n === ~~n ? n : n === true ? ec.Z_FINISH : ec.Z_NO_FLUSH;
    if (typeof e === "string") {
      t.input = Vye.binstring2buf(e);
    } else if (Uun.call(e) === "[object ArrayBuffer]") {
      t.input = new Uint8Array(e);
    } else {
      t.input = e;
    }
    t.next_in = 0;
    t.avail_in = t.input.length;
    do {
      if (t.avail_out === 0) {
        t.output = new bAe.Buf8(a);
        t.next_out = 0;
        t.avail_out = a;
      }
      o = AW.inflate(t, ec.Z_NO_FLUSH);
      if (o === ec.Z_NEED_DICT && r) {
        o = AW.inflateSetDictionary(this.strm, r);
      }
      if (o === ec.Z_BUF_ERROR && p === true) {
        o = ec.Z_OK;
        p = false;
      }
      if (o !== ec.Z_STREAM_END && o !== ec.Z_OK) {
        this.onEnd(o);
        this.ended = true;
        return false;
      }
      if (t.next_out) {
        if (t.avail_out === 0 || o === ec.Z_STREAM_END || t.avail_in === 0 && (c === ec.Z_FINISH || c === ec.Z_SYNC_FLUSH)) {
          if (this.options.to === "string") {
            s = Vye.utf8border(t.output, t.next_out);
            A = t.next_out - s;
            l = Vye.buf2string(t.output, s);
            t.next_out = A;
            t.avail_out = a - A;
            if (A) {
              bAe.arraySet(t.output, t.output, s, A, 0);
            }
            this.onData(l);
          } else {
            this.onData(bAe.shrinkBuf(t.output, t.next_out));
          }
        }
      }
      if (t.avail_in === 0 && t.avail_out === 0) {
        p = true;
      }
    } while ((t.avail_in > 0 || t.avail_out === 0) && o !== ec.Z_STREAM_END);
    if (o === ec.Z_STREAM_END) {
      c = ec.Z_FINISH;
    }
    if (c === ec.Z_FINISH) {
      o = AW.inflateEnd(this.strm);
      this.onEnd(o);
      this.ended = true;
      return o === ec.Z_OK;
    }
    if (c === ec.Z_SYNC_FLUSH) {
      this.onEnd(ec.Z_OK);
      t.avail_out = 0;
      return true;
    }
    return true;
  };
  B6.prototype.onData = function (e) {
    this.chunks.push(e);
  };
  B6.prototype.onEnd = function (e) {
    if (e === ec.Z_OK) {
      if (this.options.to === "string") {
        this.result = this.chunks.join("");
      } else {
        this.result = bAe.flattenChunks(this.chunks);
      }
    }
    this.chunks = [];
    this.err = e;
    this.msg = this.strm.msg;
  };
  function l9e(e, n) {
    var t = new B6(n);
    t.push(e, true);
    if (t.err) {
      throw t.msg || A9e[t.err];
    }
    return t.result;
  }
  function Pdt(e, n) {
    n = n || {};
    n.raw = true;
    return l9e(e, n);
  }
  Tdt.Inflate = B6;
  Tdt.inflate = l9e;
  Tdt.inflateRaw = Pdt;
  Tdt.ungzip = l9e;
});
