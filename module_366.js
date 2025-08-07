var sbn = he((woa, cbn) => {
  function $9e(e, n) {
    if (!e || !n || !e.length || !n.length) {
      throw new Error("Bad alphabet");
    }
    this.srcAlphabet = e;
    this.dstAlphabet = n;
  }
  $9e.prototype.convert = function (e) {
    var n;
    var t;
    var a;
    var r = {};
    var o = this.srcAlphabet.length;
    var c = this.dstAlphabet.length;
    var s = e.length;
    var A = typeof e === "string" ? "" : [];
    if (!this.isValid(e)) {
      throw new Error("Number \"" + e + "\" contains of non-alphabetic digits (" + this.srcAlphabet + ")");
    }
    if (this.srcAlphabet === this.dstAlphabet) {
      return e;
    }
    for (n = 0; n < s; n++) {
      r[n] = this.srcAlphabet.indexOf(e[n]);
    }
    do {
      t = 0;
      a = 0;
      for (n = 0; n < s; n++) {
        t = t * o + r[n];
        if (t >= c) {
          r[a++] = parseInt(t / c, 10);
          t = t % c;
        } else if (a > 0) {
          r[a++] = 0;
        }
      }
      s = a;
      A = this.dstAlphabet.slice(t, t + 1).concat(A);
    } while (a !== 0);
    return A;
  };
  $9e.prototype.isValid = function (e) {
    var n = 0;
    for (; n < e.length; ++n) {
      if (this.srcAlphabet.indexOf(e[n]) === -1) {
        return false;
      }
    }
    return true;
  };
  cbn.exports = $9e;
});
