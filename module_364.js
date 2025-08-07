var Lgn = he((jra, Ggn) => {
  function dwe(e, n, t, a) {
    this.buffer = e;
    this.offset = n || 0;
    t = typeof t === "number" ? t : e.length;
    this.endPosition = this.offset + t;
    this.setBigEndian(a);
  }
  dwe.prototype = {
    setBigEndian: function (e) {
      this.bigEndian = !!e;
    },
    nextUInt8: function () {
      var e = this.buffer.readUInt8(this.offset);
      this.offset += 1;
      return e;
    },
    nextInt8: function () {
      var e = this.buffer.readInt8(this.offset);
      this.offset += 1;
      return e;
    },
    nextUInt16: function () {
      var e = this.bigEndian ? this.buffer.readUInt16BE(this.offset) : this.buffer.readUInt16LE(this.offset);
      this.offset += 2;
      return e;
    },
    nextUInt32: function () {
      var e = this.bigEndian ? this.buffer.readUInt32BE(this.offset) : this.buffer.readUInt32LE(this.offset);
      this.offset += 4;
      return e;
    },
    nextInt16: function () {
      var e = this.bigEndian ? this.buffer.readInt16BE(this.offset) : this.buffer.readInt16LE(this.offset);
      this.offset += 2;
      return e;
    },
    nextInt32: function () {
      var e = this.bigEndian ? this.buffer.readInt32BE(this.offset) : this.buffer.readInt32LE(this.offset);
      this.offset += 4;
      return e;
    },
    nextFloat: function () {
      var e = this.bigEndian ? this.buffer.readFloatBE(this.offset) : this.buffer.readFloatLE(this.offset);
      this.offset += 4;
      return e;
    },
    nextDouble: function () {
      var e = this.bigEndian ? this.buffer.readDoubleBE(this.offset) : this.buffer.readDoubleLE(this.offset);
      this.offset += 8;
      return e;
    },
    nextBuffer: function (e) {
      var n = this.buffer.slice(this.offset, this.offset + e);
      this.offset += e;
      return n;
    },
    remainingLength: function () {
      return this.endPosition - this.offset;
    },
    nextString: function (e) {
      var n = this.buffer.toString("utf8", this.offset, this.offset + e);
      this.offset += e;
      return n;
    },
    mark: function () {
      var e = this;
      return {
        openWithOffset: function (n) {
          n = (n || 0) + this.offset;
          return new dwe(e.buffer, n, e.endPosition - n, e.bigEndian);
        },
        offset: this.offset
      };
    },
    offsetFrom: function (e) {
      return this.offset - e.offset;
    },
    skip: function (e) {
      this.offset += e;
    },
    branch: function (e, n) {
      n = typeof n === "number" ? n : this.endPosition - (this.offset + e);
      return new dwe(this.buffer, this.offset + e, n, this.bigEndian);
    }
  };
  Ggn.exports = dwe;
});
