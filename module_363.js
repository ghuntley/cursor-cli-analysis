var Ngn = he((qra, $gn) => {
  function uwe(e, n, t, a, r, o) {
    this.global = r;
    n = n || 0;
    t = t || e.byteLength - n;
    this.arrayBuffer = e.slice(n, n + t);
    this.view = new r.DataView(this.arrayBuffer, 0, this.arrayBuffer.byteLength);
    this.setBigEndian(a);
    this.offset = 0;
    this.parentOffset = (o || 0) + n;
  }
  uwe.prototype = {
    setBigEndian: function (e) {
      this.littleEndian = !e;
    },
    nextUInt8: function () {
      var e = this.view.getUint8(this.offset);
      this.offset += 1;
      return e;
    },
    nextInt8: function () {
      var e = this.view.getInt8(this.offset);
      this.offset += 1;
      return e;
    },
    nextUInt16: function () {
      var e = this.view.getUint16(this.offset, this.littleEndian);
      this.offset += 2;
      return e;
    },
    nextUInt32: function () {
      var e = this.view.getUint32(this.offset, this.littleEndian);
      this.offset += 4;
      return e;
    },
    nextInt16: function () {
      var e = this.view.getInt16(this.offset, this.littleEndian);
      this.offset += 2;
      return e;
    },
    nextInt32: function () {
      var e = this.view.getInt32(this.offset, this.littleEndian);
      this.offset += 4;
      return e;
    },
    nextFloat: function () {
      var e = this.view.getFloat32(this.offset, this.littleEndian);
      this.offset += 4;
      return e;
    },
    nextDouble: function () {
      var e = this.view.getFloat64(this.offset, this.littleEndian);
      this.offset += 8;
      return e;
    },
    nextBuffer: function (e) {
      var n = this.arrayBuffer.slice(this.offset, this.offset + e);
      this.offset += e;
      return n;
    },
    remainingLength: function () {
      return this.arrayBuffer.byteLength - this.offset;
    },
    nextString: function (e) {
      var n = this.arrayBuffer.slice(this.offset, this.offset + e);
      n = String.fromCharCode.apply(null, new this.global.Uint8Array(n));
      this.offset += e;
      return n;
    },
    mark: function () {
      var e = this;
      return {
        openWithOffset: function (n) {
          n = (n || 0) + this.offset;
          return new uwe(e.arrayBuffer, n, e.arrayBuffer.byteLength - n, !e.littleEndian, e.global, e.parentOffset);
        },
        offset: this.offset,
        getParentOffset: function () {
          return e.parentOffset;
        }
      };
    },
    offsetFrom: function (e) {
      return this.parentOffset + this.offset - (e.offset + e.getParentOffset());
    },
    skip: function (e) {
      this.offset += e;
    },
    branch: function (e, n) {
      n = typeof n === "number" ? n : this.arrayBuffer.byteLength - (this.offset + e);
      return new uwe(this.arrayBuffer, this.offset + e, n, !this.littleEndian, this.global, this.parentOffset);
    }
  };
  $gn.exports = uwe;
});
