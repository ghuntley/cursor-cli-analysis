var tdn = he(Lgt => {
  /*! ieee754. BSD-3-Clause License. Feross Aboukhadijeh <https://feross.org/opensource> */Lgt.read = function (e, n, t, a, r) {
    var o;
    var c;
    var s = r * 8 - a - 1;
    var A = (1 << s) - 1;
    var l = A >> 1;
    var p = -7;
    var g = t ? r - 1 : 0;
    var b = t ? -1 : 1;
    var f = e[n + g];
    g += b;
    o = f & (1 << -p) - 1;
    f >>= -p;
    p += s;
    for (; p > 0; p -= 8) {
      o = o * 256 + e[n + g];
      g += b;
    }
    c = o & (1 << -p) - 1;
    o >>= -p;
    p += a;
    for (; p > 0; p -= 8) {
      c = c * 256 + e[n + g];
      g += b;
    }
    if (o === 0) {
      o = 1 - l;
    } else if (o === A) {
      if (c) {
        return NaN;
      } else {
        return (f ? -1 : 1) * Infinity;
      }
    } else {
      c = c + Math.pow(2, a);
      o = o - l;
    }
    return (f ? -1 : 1) * c * Math.pow(2, o - a);
  };
  Lgt.write = function (e, n, t, a, r, o) {
    var c;
    var s;
    var A;
    var l = o * 8 - r - 1;
    var p = (1 << l) - 1;
    var g = p >> 1;
    var b = r === 23 ? Math.pow(2, -24) - Math.pow(2, -77) : 0;
    var f = a ? 0 : o - 1;
    var h = a ? 1 : -1;
    var y = n < 0 || n === 0 && 1 / n < 0 ? 1 : 0;
    n = Math.abs(n);
    if (isNaN(n) || n === Infinity) {
      s = isNaN(n) ? 1 : 0;
      c = p;
    } else {
      c = Math.floor(Math.log(n) / Math.LN2);
      if (n * (A = Math.pow(2, -c)) < 1) {
        c--;
        A *= 2;
      }
      if (c + g >= 1) {
        n += b / A;
      } else {
        n += b * Math.pow(2, 1 - g);
      }
      if (n * A >= 2) {
        c++;
        A /= 2;
      }
      if (c + g >= p) {
        s = 0;
        c = p;
      } else if (c + g >= 1) {
        s = (n * A - 1) * Math.pow(2, r);
        c = c + g;
      } else {
        s = n * Math.pow(2, g - 1) * Math.pow(2, r);
        c = 0;
      }
    }
    for (; r >= 8; r -= 8) {
      e[t + f] = s & 255;
      f += h;
      s /= 256;
    }
    c = c << r | s;
    l += r;
    for (; l > 0; l -= 8) {
      e[t + f] = c & 255;
      f += h;
      c /= 256;
    }
    e[t + f - h] |= y * 128;
  };
});
