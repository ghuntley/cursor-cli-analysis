var B8e = he((ria, hpn) => {
  var y8e = [];
  (function () {
    for (let e = 0; e < 256; e++) {
      let n = e;
      for (let t = 0; t < 8; t++) {
        if (n & 1) {
          n = n >>> 1 ^ 3988292384;
        } else {
          n = n >>> 1;
        }
      }
      y8e[e] = n;
    }
  })();
  var w8e = hpn.exports = function () {
    this._crc = -1;
  };
  w8e.prototype.write = function (e) {
    for (let n = 0; n < e.length; n++) {
      this._crc = y8e[(this._crc ^ e[n]) & 255] ^ this._crc >>> 8;
    }
    return true;
  };
  w8e.prototype.crc32 = function () {
    return this._crc ^ -1;
  };
  w8e.crc32 = function (e) {
    let n = -1;
    for (let t = 0; t < e.length; t++) {
      n = y8e[(n ^ e[t]) & 255] ^ n >>> 8;
    }
    return n ^ -1;
  };
});
