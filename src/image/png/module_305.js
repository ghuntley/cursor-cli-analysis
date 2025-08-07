var bpn = he((aia, gpn) => {
  var ppt = wn("util");
  var dpn = g8e();
  var mpt = h8e();
  var upt = gpn.exports = function (e) {
    dpn.call(this);
    let n = [];
    let t = this;
    this._filter = new mpt(e, {
      read: this.read.bind(this),
      write: function (a) {
        n.push(a);
      },
      complete: function () {
        t.emit("complete", Buffer.concat(n));
      }
    });
    this._filter.start();
  };
  ppt.inherits(upt, dpn);
});
