var f8e = he((nia, ppn) => {
  ppn.exports = function e(n, t, a) {
    let r = n + t - a;
    let o = Math.abs(r - n);
    let c = Math.abs(r - t);
    let s = Math.abs(r - a);
    if (o <= c && o <= s) {
      return n;
    }
    if (c <= s) {
      return t;
    }
    return a;
  };
});
