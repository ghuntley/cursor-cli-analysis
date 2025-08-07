var emn = he(ymt => {
  var gmt = wn("util");
  var Vpn = wn("stream");
  var bmt = kpn();
  var fmt = Gpn();
  var hmt = Xpn();
  var FA = ymt.PNG = function (e) {
    Vpn.call(this);
    e = e || {};
    this.width = e.width | 0;
    this.height = e.height | 0;
    this.data = this.width > 0 && this.height > 0 ? Buffer.alloc(this.width * 4 * this.height) : null;
    if (e.fill && this.data) {
      this.data.fill(0);
    }
    this.gamma = 0;
    this.readable = this.writable = true;
    this._parser = new bmt(e);
    this._parser.on("error", this.emit.bind(this, "error"));
    this._parser.on("close", this._handleClose.bind(this));
    this._parser.on("metadata", this._metadata.bind(this));
    this._parser.on("gamma", this._gamma.bind(this));
    this._parser.on("parsed", function (n) {
      this.data = n;
      this.emit("parsed", n);
    }.bind(this));
    this._packer = new fmt(e);
    this._packer.on("data", this.emit.bind(this, "data"));
    this._packer.on("end", this.emit.bind(this, "end"));
    this._parser.on("close", this._handleClose.bind(this));
    this._packer.on("error", this.emit.bind(this, "error"));
  };
  gmt.inherits(FA, Vpn);
  FA.sync = hmt;
  FA.prototype.pack = function () {
    if (!this.data || !this.data.length) {
      this.emit("error", "No data provided");
      return this;
    }
    process.nextTick(function () {
      this._packer.pack(this.data, this.width, this.height, this.gamma);
    }.bind(this));
    return this;
  };
  FA.prototype.parse = function (e, n) {
    if (n) {
      let t;
      let a;
      t = function (r) {
        this.removeListener("error", a);
        this.data = r;
        n(null, this);
      }.bind(this);
      a = function (r) {
        this.removeListener("parsed", t);
        n(r, null);
      }.bind(this);
      this.once("parsed", t);
      this.once("error", a);
    }
    this.end(e);
    return this;
  };
  FA.prototype.write = function (e) {
    this._parser.write(e);
    return true;
  };
  FA.prototype.end = function (e) {
    this._parser.end(e);
  };
  FA.prototype._metadata = function (e) {
    this.width = e.width;
    this.height = e.height;
    this.emit("metadata", e);
  };
  FA.prototype._gamma = function (e) {
    this.gamma = e;
  };
  FA.prototype._handleClose = function () {
    if (!this._parser.writable && !this._packer.readable) {
      this.emit("close");
    }
  };
  FA.bitblt = function (e, n, t, a, r, o, c, s) {
    t |= 0;
    a |= 0;
    r |= 0;
    o |= 0;
    c |= 0;
    s |= 0;
    if (t > e.width || a > e.height || t + r > e.width || a + o > e.height) {
      throw new Error("bitblt reading outside image");
    }
    if (c > n.width || s > n.height || c + r > n.width || s + o > n.height) {
      throw new Error("bitblt writing outside image");
    }
    for (let A = 0; A < o; A++) {
      e.data.copy(n.data, (s + A) * n.width + c << 2, (a + A) * e.width + t << 2, (a + A) * e.width + t + r << 2);
    }
  };
  FA.prototype.bitblt = function (e, n, t, a, r, o, c) {
    FA.bitblt(this, e, n, t, a, r, o, c);
    return this;
  };
  FA.adjustGamma = function (e) {
    if (e.gamma) {
      for (let n = 0; n < e.height; n++) {
        for (let t = 0; t < e.width; t++) {
          let a = e.width * n + t << 2;
          for (let r = 0; r < 3; r++) {
            let o = e.data[a + r] / 255;
            o = Math.pow(o, 0.45454545454545453 / e.gamma);
            e.data[a + r] = Math.round(o * 255);
          }
        }
      }
      e.gamma = 0;
    }
  };
  FA.prototype.adjustGamma = function () {
    FA.adjustGamma(this);
  };
});
var Lye;
var tAe;
var x8e = G(() => {
  (function (e) {
    e[e.AUTO = -1] = "AUTO";
    e[e.NONE = 0] = "NONE";
    e[e.SUB = 1] = "SUB";
    e[e.UP = 2] = "UP";
    e[e.AVERAGE = 3] = "AVERAGE";
    e[e.PATH = 4] = "PATH";
  })(Lye ||= {});
  (function (e) {
    e[e.GRAYSCALE = 0] = "GRAYSCALE";
    e[e.COLOR = 2] = "COLOR";
    e[e.GRAYSCALE_ALPHA = 4] = "GRAYSCALE_ALPHA";
    e[e.COLOR_ALPHA = 6] = "COLOR_ALPHA";
  })(tAe ||= {});
});
function qye() {
  return {
    mime: "image/png",
    hasAlpha: true,
    encode: (e, {
      deflateLevel: n = 9,
      deflateStrategy: t = 3,
      filterType: a = Lye.AUTO,
      colorType: r,
      inputHasAlpha: o = true,
      ...c
    } = {}) => {
      let s = new Mye.PNG({
        width: e.width,
        height: e.height
      });
      s.data = e.data;
      return Mye.PNG.sync.write(s, {
        ...c,
        deflateLevel: n,
        deflateStrategy: t,
        filterType: a,
        colorType: typeof r !== "undefined" ? r : o ? tAe.COLOR_ALPHA : tAe.COLOR,
        inputHasAlpha: o
      });
    },
    decode: (e, n) => {
      let t = Mye.PNG.sync.read(e, n);
      return {
        data: t.data,
        width: t.width,
        height: t.height
      };
    }
  };
}
var Mye;
var nmn = G(() => {
  Mye = nt(emn(), 1);
  x8e();
  x8e();
});
