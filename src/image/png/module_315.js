var Gpn = he((uia, Npn) => {
  var Zpt = wn("util");
  var Fpn = wn("stream");
  var Jpt = eW();
  var Kpt = Q8e();
  var $pn = Npn.exports = function (e) {
    Fpn.call(this);
    let n = e || {};
    this._packer = new Kpt(n);
    this._deflate = this._packer.createDeflate();
    this.readable = true;
  };
  Zpt.inherits($pn, Fpn);
  $pn.prototype.pack = function (e, n, t, a) {
    this.emit("data", Buffer.from(Jpt.PNG_SIGNATURE));
    this.emit("data", this._packer.packIHDR(n, t));
    if (a) {
      this.emit("data", this._packer.packGAMA(a));
    }
    let r = this._packer.filterData(e, n, t);
    this._deflate.on("error", this.emit.bind(this, "error"));
    this._deflate.on("data", function (o) {
      this.emit("data", this._packer.packIDAT(o));
    }.bind(this));
    this._deflate.on("end", function () {
      this.emit("data", this._packer.packIEND());
      this.emit("end");
    }.bind(this));
    this._deflate.end(r);
  };
});
