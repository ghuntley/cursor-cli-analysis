var z8e = he((Iia, Qmn) => {
  function nut(e, n, t, a) {
    var r = e & 65535 | 0;
    var o = e >>> 16 & 65535 | 0;
    var c = 0;
    while (t !== 0) {
      c = t > 2000 ? 2000 : t;
      t -= c;
      do {
        r = r + n[a++] | 0;
        o = o + r | 0;
      } while (--c);
      r %= 65521;
      o %= 65521;
    }
    return r | o << 16 | 0;
  }
  Qmn.exports = nut;
});
