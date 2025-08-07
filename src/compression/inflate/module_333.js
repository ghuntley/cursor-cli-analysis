var eun = he((Lia, Vmn) => {
  var Kmn = Ny();
  var sW = 15;
  var Pmn = 852;
  var Tmn = 592;
  var Wmn = 0;
  var V8e = 1;
  var Xmn = 2;
  var udt = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258, 0, 0];
  var ddt = [16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78];
  var gdt = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0];
  var bdt = [16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24, 24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64];
  Vmn.exports = function e(n, t, a, r, o, c, s, A) {
    var l = A.bits;
    var p = 0;
    var g = 0;
    var b = 0;
    var f = 0;
    var h = 0;
    var y = 0;
    var w = 0;
    var C = 0;
    var Q = 0;
    var I = 0;
    var M;
    var v;
    var F;
    var E;
    var z;
    var U = null;
    var Z = 0;
    var Y;
    var O = new Kmn.Buf16(sW + 1);
    var H = new Kmn.Buf16(sW + 1);
    var j = null;
    var R = 0;
    var V;
    var oe;
    var te;
    for (p = 0; p <= sW; p++) {
      O[p] = 0;
    }
    for (g = 0; g < r; g++) {
      O[t[a + g]]++;
    }
    h = l;
    for (f = sW; f >= 1; f--) {
      if (O[f] !== 0) {
        break;
      }
    }
    if (h > f) {
      h = f;
    }
    if (f === 0) {
      o[c++] = 20971520;
      o[c++] = 20971520;
      A.bits = 1;
      return 0;
    }
    for (b = 1; b < f; b++) {
      if (O[b] !== 0) {
        break;
      }
    }
    if (h < b) {
      h = b;
    }
    C = 1;
    for (p = 1; p <= sW; p++) {
      C <<= 1;
      C -= O[p];
      if (C < 0) {
        return -1;
      }
    }
    if (C > 0 && (n === Wmn || f !== 1)) {
      return -1;
    }
    H[1] = 0;
    for (p = 1; p < sW; p++) {
      H[p + 1] = H[p] + O[p];
    }
    for (g = 0; g < r; g++) {
      if (t[a + g] !== 0) {
        s[H[t[a + g]]++] = g;
      }
    }
    if (n === Wmn) {
      U = j = s;
      Y = 19;
    } else if (n === V8e) {
      U = udt;
      Z -= 257;
      j = ddt;
      R -= 257;
      Y = 256;
    } else {
      U = gdt;
      j = bdt;
      Y = -1;
    }
    I = 0;
    g = 0;
    p = b;
    z = c;
    y = h;
    w = 0;
    F = -1;
    Q = 1 << h;
    E = Q - 1;
    if (n === V8e && Q > Pmn || n === Xmn && Q > Tmn) {
      return 1;
    }
    while (true) {
      V = p - w;
      if (s[g] < Y) {
        oe = 0;
        te = s[g];
      } else if (s[g] > Y) {
        oe = j[R + s[g]];
        te = U[Z + s[g]];
      } else {
        oe = 96;
        te = 0;
      }
      M = 1 << p - w;
      v = 1 << y;
      b = v;
      do {
        v -= M;
        o[z + (I >> w) + v] = V << 24 | oe << 16 | te | 0;
      } while (v !== 0);
      M = 1 << p - 1;
      while (I & M) {
        M >>= 1;
      }
      if (M !== 0) {
        I &= M - 1;
        I += M;
      } else {
        I = 0;
      }
      g++;
      if (--O[p] === 0) {
        if (p === f) {
          break;
        }
        p = t[a + s[g]];
      }
      if (p > h && (I & E) !== F) {
        if (w === 0) {
          w = h;
        }
        z += b;
        y = p - w;
        C = 1 << y;
        while (y + w < f) {
          C -= O[y + w];
          if (C <= 0) {
            break;
          }
          y++;
          C <<= 1;
        }
        Q += 1 << y;
        if (n === V8e && Q > Pmn || n === Xmn && Q > Tmn) {
          return 1;
        }
        F = I & E;
        o[F] = h << 24 | y << 16 | z - c | 0;
      }
    }
    if (I !== 0) {
      o[z + I] = p - w << 24 | 4194304 | 0;
    }
    A.bits = h;
    return 0;
  };
});
