var Jmn = he((Gia, Zmn) => {
  var Kye = 30;
  var mdt = 12;
  Zmn.exports = function e(n, t) {
    var a;
    var r;
    var o;
    var c;
    var s;
    var A;
    var l;
    var p;
    var g;
    var b;
    var f;
    var h;
    var y;
    var w;
    var C;
    var Q;
    var I;
    var M;
    var v;
    var F;
    var E;
    var z;
    var U;
    var Z;
    var Y;
    a = n.state;
    r = n.next_in;
    Z = n.input;
    o = r + (n.avail_in - 5);
    c = n.next_out;
    Y = n.output;
    s = c - (t - n.avail_out);
    A = c + (n.avail_out - 257);
    l = a.dmax;
    p = a.wsize;
    g = a.whave;
    b = a.wnext;
    f = a.window;
    h = a.hold;
    y = a.bits;
    w = a.lencode;
    C = a.distcode;
    Q = (1 << a.lenbits) - 1;
    I = (1 << a.distbits) - 1;
    e: do {
      if (y < 15) {
        h += Z[r++] << y;
        y += 8;
        h += Z[r++] << y;
        y += 8;
      }
      M = w[h & Q];
      n: while (true) {
        v = M >>> 24;
        h >>>= v;
        y -= v;
        v = M >>> 16 & 255;
        if (v === 0) {
          Y[c++] = M & 65535;
        } else if (v & 16) {
          F = M & 65535;
          v &= 15;
          if (v) {
            if (y < v) {
              h += Z[r++] << y;
              y += 8;
            }
            F += h & (1 << v) - 1;
            h >>>= v;
            y -= v;
          }
          if (y < 15) {
            h += Z[r++] << y;
            y += 8;
            h += Z[r++] << y;
            y += 8;
          }
          M = C[h & I];
          t: while (true) {
            v = M >>> 24;
            h >>>= v;
            y -= v;
            v = M >>> 16 & 255;
            if (v & 16) {
              E = M & 65535;
              v &= 15;
              if (y < v) {
                h += Z[r++] << y;
                y += 8;
                if (y < v) {
                  h += Z[r++] << y;
                  y += 8;
                }
              }
              E += h & (1 << v) - 1;
              if (E > l) {
                n.msg = "invalid distance too far back";
                a.mode = Kye;
                break e;
              }
              h >>>= v;
              y -= v;
              v = c - s;
              if (E > v) {
                v = E - v;
                if (v > g) {
                  if (a.sane) {
                    n.msg = "invalid distance too far back";
                    a.mode = Kye;
                    break e;
                  }
                }
                z = 0;
                U = f;
                if (b === 0) {
                  z += p - v;
                  if (v < F) {
                    F -= v;
                    do {
                      Y[c++] = f[z++];
                    } while (--v);
                    z = c - E;
                    U = Y;
                  }
                } else if (b < v) {
                  z += p + b - v;
                  v -= b;
                  if (v < F) {
                    F -= v;
                    do {
                      Y[c++] = f[z++];
                    } while (--v);
                    z = 0;
                    if (b < F) {
                      v = b;
                      F -= v;
                      do {
                        Y[c++] = f[z++];
                      } while (--v);
                      z = c - E;
                      U = Y;
                    }
                  }
                } else {
                  z += b - v;
                  if (v < F) {
                    F -= v;
                    do {
                      Y[c++] = f[z++];
                    } while (--v);
                    z = c - E;
                    U = Y;
                  }
                }
                while (F > 2) {
                  Y[c++] = U[z++];
                  Y[c++] = U[z++];
                  Y[c++] = U[z++];
                  F -= 3;
                }
                if (F) {
                  Y[c++] = U[z++];
                  if (F > 1) {
                    Y[c++] = U[z++];
                  }
                }
              } else {
                z = c - E;
                do {
                  Y[c++] = Y[z++];
                  Y[c++] = Y[z++];
                  Y[c++] = Y[z++];
                  F -= 3;
                } while (F > 2);
                if (F) {
                  Y[c++] = Y[z++];
                  if (F > 1) {
                    Y[c++] = Y[z++];
                  }
                }
              }
            } else if ((v & 64) === 0) {
              M = C[(M & 65535) + (h & (1 << v) - 1)];
              continue t;
            } else {
              n.msg = "invalid distance code";
              a.mode = Kye;
              break e;
            }
            break;
          }
        } else if ((v & 64) === 0) {
          M = w[(M & 65535) + (h & (1 << v) - 1)];
          continue n;
        } else if (v & 32) {
          a.mode = mdt;
          break e;
        } else {
          n.msg = "invalid literal/length code";
          a.mode = Kye;
          break e;
        }
        break;
      }
    } while (r < o && c < A);
    F = y >> 3;
    r -= F;
    y -= F << 3;
    h &= (1 << y) - 1;
    n.next_in = r;
    n.next_out = c;
    n.avail_in = r < o ? 5 + (o - r) : 5 - (r - o);
    n.avail_out = c < A ? 257 + (A - c) : 257 - (c - A);
    a.hold = h;
    a.bits = y;
    return;
  };
});
