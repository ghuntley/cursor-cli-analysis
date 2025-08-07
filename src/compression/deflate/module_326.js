var R8e = he((xia, Imn) => {
  function tut() {
    var e;
    var n = [];
    for (var t = 0; t < 256; t++) {
      e = t;
      for (var a = 0; a < 8; a++) {
        e = e & 1 ? e >>> 1 ^ 3988292384 : e >>> 1;
      }
      n[t] = e;
    }
    return n;
  }
  var aut = tut();
  function iut(e, n, t, a) {
    var r = aut;
    var o = a + t;
    e ^= -1;
    for (var c = a; c < o; c++) {
      e = e >>> 8 ^ r[(e ^ n[c]) & 255];
    }
    return e ^ -1;
  }
  Imn.exports = iut;
});
