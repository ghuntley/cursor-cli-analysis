var _8e = he((oia, ypn) => {
  var Lc = eW();
  var dpt = B8e();
  var as = ypn.exports = function (e, n) {
    this._options = e;
    e.checkCRC = e.checkCRC !== false;
    this._hasIHDR = false;
    this._hasIEND = false;
    this._emittedHeadersFinished = false;
    this._palette = [];
    this._colorType = 0;
    this._chunks = {};
    this._chunks[Lc.TYPE_IHDR] = this._handleIHDR.bind(this);
    this._chunks[Lc.TYPE_IEND] = this._handleIEND.bind(this);
    this._chunks[Lc.TYPE_IDAT] = this._handleIDAT.bind(this);
    this._chunks[Lc.TYPE_PLTE] = this._handlePLTE.bind(this);
    this._chunks[Lc.TYPE_tRNS] = this._handleTRNS.bind(this);
    this._chunks[Lc.TYPE_gAMA] = this._handleGAMA.bind(this);
    this.read = n.read;
    this.error = n.error;
    this.metadata = n.metadata;
    this.gamma = n.gamma;
    this.transColor = n.transColor;
    this.palette = n.palette;
    this.parsed = n.parsed;
    this.inflateData = n.inflateData;
    this.finished = n.finished;
    this.simpleTransparency = n.simpleTransparency;
    this.headersFinished = n.headersFinished || function () {};
  };
  as.prototype.start = function () {
    this.read(Lc.PNG_SIGNATURE.length, this._parseSignature.bind(this));
  };
  as.prototype._parseSignature = function (e) {
    let n = Lc.PNG_SIGNATURE;
    for (let t = 0; t < n.length; t++) {
      if (e[t] !== n[t]) {
        this.error(new Error("Invalid file signature"));
        return;
      }
    }
    this.read(8, this._parseChunkBegin.bind(this));
  };
  as.prototype._parseChunkBegin = function (e) {
    let n = e.readUInt32BE(0);
    let t = e.readUInt32BE(4);
    let a = "";
    for (let o = 4; o < 8; o++) {
      a += String.fromCharCode(e[o]);
    }
    let r = Boolean(e[4] & 32);
    if (!this._hasIHDR && t !== Lc.TYPE_IHDR) {
      this.error(new Error("Expected IHDR on beggining"));
      return;
    }
    this._crc = new dpt();
    this._crc.write(Buffer.from(a));
    if (this._chunks[t]) {
      return this._chunks[t](n);
    }
    if (!r) {
      this.error(new Error("Unsupported critical chunk type " + a));
      return;
    }
    this.read(n + 4, this._skipChunk.bind(this));
  };
  as.prototype._skipChunk = function () {
    this.read(8, this._parseChunkBegin.bind(this));
  };
  as.prototype._handleChunkEnd = function () {
    this.read(4, this._parseChunkEnd.bind(this));
  };
  as.prototype._parseChunkEnd = function (e) {
    let n = e.readInt32BE(0);
    let t = this._crc.crc32();
    if (this._options.checkCRC && t !== n) {
      this.error(new Error("Crc error - " + n + " - " + t));
      return;
    }
    if (!this._hasIEND) {
      this.read(8, this._parseChunkBegin.bind(this));
    }
  };
  as.prototype._handleIHDR = function (e) {
    this.read(e, this._parseIHDR.bind(this));
  };
  as.prototype._parseIHDR = function (e) {
    this._crc.write(e);
    let n = e.readUInt32BE(0);
    let t = e.readUInt32BE(4);
    let a = e[8];
    let r = e[9];
    let o = e[10];
    let c = e[11];
    let s = e[12];
    if (a !== 8 && a !== 4 && a !== 2 && a !== 1 && a !== 16) {
      this.error(new Error("Unsupported bit depth " + a));
      return;
    }
    if (!(r in Lc.COLORTYPE_TO_BPP_MAP)) {
      this.error(new Error("Unsupported color type"));
      return;
    }
    if (o !== 0) {
      this.error(new Error("Unsupported compression method"));
      return;
    }
    if (c !== 0) {
      this.error(new Error("Unsupported filter method"));
      return;
    }
    if (s !== 0 && s !== 1) {
      this.error(new Error("Unsupported interlace method"));
      return;
    }
    this._colorType = r;
    let A = Lc.COLORTYPE_TO_BPP_MAP[this._colorType];
    this._hasIHDR = true;
    this.metadata({
      width: n,
      height: t,
      depth: a,
      interlace: Boolean(s),
      palette: Boolean(r & Lc.COLORTYPE_PALETTE),
      color: Boolean(r & Lc.COLORTYPE_COLOR),
      alpha: Boolean(r & Lc.COLORTYPE_ALPHA),
      bpp: A,
      colorType: r
    });
    this._handleChunkEnd();
  };
  as.prototype._handlePLTE = function (e) {
    this.read(e, this._parsePLTE.bind(this));
  };
  as.prototype._parsePLTE = function (e) {
    this._crc.write(e);
    let n = Math.floor(e.length / 3);
    for (let t = 0; t < n; t++) {
      this._palette.push([e[t * 3], e[t * 3 + 1], e[t * 3 + 2], 255]);
    }
    this.palette(this._palette);
    this._handleChunkEnd();
  };
  as.prototype._handleTRNS = function (e) {
    this.simpleTransparency();
    this.read(e, this._parseTRNS.bind(this));
  };
  as.prototype._parseTRNS = function (e) {
    this._crc.write(e);
    if (this._colorType === Lc.COLORTYPE_PALETTE_COLOR) {
      if (this._palette.length === 0) {
        this.error(new Error("Transparency chunk must be after palette"));
        return;
      }
      if (e.length > this._palette.length) {
        this.error(new Error("More transparent colors than palette size"));
        return;
      }
      for (let n = 0; n < e.length; n++) {
        this._palette[n][3] = e[n];
      }
      this.palette(this._palette);
    }
    if (this._colorType === Lc.COLORTYPE_GRAYSCALE) {
      this.transColor([e.readUInt16BE(0)]);
    }
    if (this._colorType === Lc.COLORTYPE_COLOR) {
      this.transColor([e.readUInt16BE(0), e.readUInt16BE(2), e.readUInt16BE(4)]);
    }
    this._handleChunkEnd();
  };
  as.prototype._handleGAMA = function (e) {
    this.read(e, this._parseGAMA.bind(this));
  };
  as.prototype._parseGAMA = function (e) {
    this._crc.write(e);
    this.gamma(e.readUInt32BE(0) / Lc.GAMMA_DIVISION);
    this._handleChunkEnd();
  };
  as.prototype._handleIDAT = function (e) {
    if (!this._emittedHeadersFinished) {
      this._emittedHeadersFinished = true;
      this.headersFinished();
    }
    this.read(-e, this._parseIDAT.bind(this, e));
  };
  as.prototype._parseIDAT = function (e, n) {
    this._crc.write(n);
    if (this._colorType === Lc.COLORTYPE_PALETTE_COLOR && this._palette.length === 0) {
      throw new Error("Expected palette not found");
    }
    this.inflateData(n);
    let t = e - n.length;
    if (t > 0) {
      this._handleIDAT(t);
    } else {
      this._handleChunkEnd();
    }
  };
  as.prototype._handleIEND = function (e) {
    this.read(e, this._parseIEND.bind(this));
  };
  as.prototype._parseIEND = function (e) {
    this._crc.write(e);
    this._hasIEND = true;
    this._handleChunkEnd();
    if (this.finished) {
      this.finished();
    }
  };
});
