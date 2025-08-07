var kpn = he((Aia, Cpn) => {
  var Ept = wn("util");
  var E8e = wn("zlib");
  var _pn = g8e();
  var Qpt = bpn();
  var Ipt = _8e();
  var xpt = C8e();
  var vpt = k8e();
  var $b = Cpn.exports = function (e) {
    _pn.call(this);
    this._parser = new Ipt(e, {
      read: this.read.bind(this),
      error: this._handleError.bind(this),
      metadata: this._handleMetaData.bind(this),
      gamma: this.emit.bind(this, "gamma"),
      palette: this._handlePalette.bind(this),
      transColor: this._handleTransColor.bind(this),
      finished: this._finished.bind(this),
      inflateData: this._inflateData.bind(this),
      simpleTransparency: this._simpleTransparency.bind(this),
      headersFinished: this._headersFinished.bind(this)
    });
    this._options = e;
    this.writable = true;
    this._parser.start();
  };
  Ept.inherits($b, _pn);
  $b.prototype._handleError = function (e) {
    this.emit("error", e);
    this.writable = false;
    this.destroy();
    if (this._inflate && this._inflate.destroy) {
      this._inflate.destroy();
    }
    if (this._filter) {
      this._filter.destroy();
      this._filter.on("error", function () {});
    }
    this.errord = true;
  };
  $b.prototype._inflateData = function (e) {
    if (!this._inflate) {
      if (this._bitmapInfo.interlace) {
        this._inflate = E8e.createInflate();
        this._inflate.on("error", this.emit.bind(this, "error"));
        this._filter.on("complete", this._complete.bind(this));
        this._inflate.pipe(this._filter);
      } else {
        let t = ((this._bitmapInfo.width * this._bitmapInfo.bpp * this._bitmapInfo.depth + 7 >> 3) + 1) * this._bitmapInfo.height;
        let a = Math.max(t, E8e.Z_MIN_CHUNK);
        this._inflate = E8e.createInflate({
          chunkSize: a
        });
        let r = t;
        let o = this.emit.bind(this, "error");
        this._inflate.on("error", function (s) {
          if (!r) {
            return;
          }
          o(s);
        });
        this._filter.on("complete", this._complete.bind(this));
        let c = this._filter.write.bind(this._filter);
        this._inflate.on("data", function (s) {
          if (!r) {
            return;
          }
          if (s.length > r) {
            s = s.slice(0, r);
          }
          r -= s.length;
          c(s);
        });
        this._inflate.on("end", this._filter.end.bind(this._filter));
      }
    }
    this._inflate.write(e);
  };
  $b.prototype._handleMetaData = function (e) {
    this._metaData = e;
    this._bitmapInfo = Object.create(e);
    this._filter = new Qpt(this._bitmapInfo);
  };
  $b.prototype._handleTransColor = function (e) {
    this._bitmapInfo.transColor = e;
  };
  $b.prototype._handlePalette = function (e) {
    this._bitmapInfo.palette = e;
  };
  $b.prototype._simpleTransparency = function () {
    this._metaData.alpha = true;
  };
  $b.prototype._headersFinished = function () {
    this.emit("metadata", this._metaData);
  };
  $b.prototype._finished = function () {
    if (this.errord) {
      return;
    }
    if (!this._inflate) {
      this.emit("error", "No Inflate block");
    } else {
      this._inflate.end();
    }
  };
  $b.prototype._complete = function (e) {
    if (this.errord) {
      return;
    }
    let n;
    try {
      let t = xpt.dataToBitMap(e, this._bitmapInfo);
      n = vpt(t, this._bitmapInfo, this._options.skipRescale);
      t = null;
    } catch (t) {
      this._handleError(t);
      return;
    }
    this.emit("parsed", n);
  };
});
