var I8e = he((dia, Rpn) => {
  var zpn = Rpn.exports = function (e) {
    this._buffer = e;
    this._reads = [];
  };
  zpn.prototype.read = function (e, n) {
    this._reads.push({
      length: Math.abs(e),
      allowLess: e < 0,
      func: n
    });
  };
  zpn.prototype.process = function () {
    while (this._reads.length > 0 && this._buffer.length) {
      let e = this._reads[0];
      if (this._buffer.length && (this._buffer.length >= e.length || e.allowLess)) {
        this._reads.shift();
        let n = this._buffer;
        this._buffer = n.slice(e.length);
        e.func.call(this, n.slice(0, e.length));
      } else {
        break;
      }
    }
    if (this._reads.length > 0) {
      throw new Error("There are some read requests waitng on finished stream");
    }
    if (this._buffer.length > 0) {
      throw new Error("unrecognised content at end of stream");
    }
  };
});
