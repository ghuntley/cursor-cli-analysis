var Q8e = he((mia, Dpn) => {
  var iA = eW();
  var Rpt = B8e();
  var Hpt = Qpn();
  var Ypt = vpn();
  var Opt = wn("zlib");
  var LC = Dpn.exports = function (e) {
    this._options = e;
    e.deflateChunkSize = e.deflateChunkSize || 32768;
    e.deflateLevel = e.deflateLevel ?? 9;
    e.deflateStrategy = e.deflateStrategy ?? 3;
    e.inputHasAlpha = e.inputHasAlpha ?? true;
    e.deflateFactory = e.deflateFactory || Opt.createDeflate;
    e.bitDepth = e.bitDepth || 8;
    e.colorType = typeof e.colorType === "number" ? e.colorType : iA.COLORTYPE_COLOR_ALPHA;
    e.inputColorType = typeof e.inputColorType === "number" ? e.inputColorType : iA.COLORTYPE_COLOR_ALPHA;
    if ([iA.COLORTYPE_GRAYSCALE, iA.COLORTYPE_COLOR, iA.COLORTYPE_COLOR_ALPHA, iA.COLORTYPE_ALPHA].indexOf(e.colorType) === -1) {
      throw new Error("option color type:" + e.colorType + " is not supported at present");
    }
    if ([iA.COLORTYPE_GRAYSCALE, iA.COLORTYPE_COLOR, iA.COLORTYPE_COLOR_ALPHA, iA.COLORTYPE_ALPHA].indexOf(e.inputColorType) === -1) {
      throw new Error("option input color type:" + e.inputColorType + " is not supported at present");
    }
    if (e.bitDepth !== 8 && e.bitDepth !== 16) {
      throw new Error("option bit depth:" + e.bitDepth + " is not supported at present");
    }
  };
  LC.prototype.getDeflateOptions = function () {
    return {
      chunkSize: this._options.deflateChunkSize,
      level: this._options.deflateLevel,
      strategy: this._options.deflateStrategy
    };
  };
  LC.prototype.createDeflate = function () {
    return this._options.deflateFactory(this.getDeflateOptions());
  };
  LC.prototype.filterData = function (e, n, t) {
    let a = Hpt(e, n, t, this._options);
    let r = iA.COLORTYPE_TO_BPP_MAP[this._options.colorType];
    return Ypt(a, n, t, this._options, r);
  };
  LC.prototype._packChunk = function (e, n) {
    let t = n ? n.length : 0;
    let a = Buffer.alloc(t + 12);
    a.writeUInt32BE(t, 0);
    a.writeUInt32BE(e, 4);
    if (n) {
      n.copy(a, 8);
    }
    a.writeInt32BE(Rpt.crc32(a.slice(4, a.length - 4)), a.length - 4);
    return a;
  };
  LC.prototype.packGAMA = function (e) {
    let n = Buffer.alloc(4);
    n.writeUInt32BE(Math.floor(e * iA.GAMMA_DIVISION), 0);
    return this._packChunk(iA.TYPE_gAMA, n);
  };
  LC.prototype.packIHDR = function (e, n) {
    let t = Buffer.alloc(13);
    t.writeUInt32BE(e, 0);
    t.writeUInt32BE(n, 4);
    t[8] = this._options.bitDepth;
    t[9] = this._options.colorType;
    t[10] = 0;
    t[11] = 0;
    t[12] = 0;
    return this._packChunk(iA.TYPE_IHDR, t);
  };
  LC.prototype.packIDAT = function (e) {
    return this._packChunk(iA.TYPE_IDAT, e);
  };
  LC.prototype.packIEND = function () {
    return this._packChunk(iA.TYPE_IEND, null);
  };
});
