var e8e = he(HAt => {
  function SAt(e, n, t, o) {
    var r = 0;
    var o = o === undefined ? {} : o;
    var c = o.loop === undefined ? null : o.loop;
    var s = o.palette === undefined ? null : o.palette;
    if (n <= 0 || t <= 0 || n > 65535 || t > 65535) {
      throw new Error("Width/Height invalid.");
    }
    function A(w) {
      var C = w.length;
      if (C < 2 || C > 256 || C & C - 1) {
        throw new Error("Invalid code/color length, must be power of 2 and 2 .. 256.");
      }
      return C;
    }
    e[r++] = 71;
    e[r++] = 73;
    e[r++] = 70;
    e[r++] = 56;
    e[r++] = 57;
    e[r++] = 97;
    var l = 0;
    var p = 0;
    if (s !== null) {
      var g = A(s);
      while (g >>= 1) {
        ++l;
      }
      g = 1 << l;
      --l;
      if (o.background !== undefined) {
        p = o.background;
        if (p >= g) {
          throw new Error("Background index out of range.");
        }
        if (p === 0) {
          throw new Error("Background index explicitly passed as 0.");
        }
      }
    }
    e[r++] = n & 255;
    e[r++] = n >> 8 & 255;
    e[r++] = t & 255;
    e[r++] = t >> 8 & 255;
    e[r++] = (s !== null ? 128 : 0) | l;
    e[r++] = p;
    e[r++] = 0;
    if (s !== null) {
      for (var b = 0, f = s.length; b < f; ++b) {
        var h = s[b];
        e[r++] = h >> 16 & 255;
        e[r++] = h >> 8 & 255;
        e[r++] = h & 255;
      }
    }
    if (c !== null) {
      if (c < 0 || c > 65535) {
        throw new Error("Loop count invalid.");
      }
      e[r++] = 33;
      e[r++] = 255;
      e[r++] = 11;
      e[r++] = 78;
      e[r++] = 69;
      e[r++] = 84;
      e[r++] = 83;
      e[r++] = 67;
      e[r++] = 65;
      e[r++] = 80;
      e[r++] = 69;
      e[r++] = 50;
      e[r++] = 46;
      e[r++] = 48;
      e[r++] = 3;
      e[r++] = 1;
      e[r++] = c & 255;
      e[r++] = c >> 8 & 255;
      e[r++] = 0;
    }
    var y = false;
    this.addFrame = function (w, C, Q, I, M, v) {
      if (y === true) {
        --r;
        y = false;
      }
      v = v === undefined ? {} : v;
      if (w < 0 || C < 0 || w > 65535 || C > 65535) {
        throw new Error("x/y invalid.");
      }
      if (Q <= 0 || I <= 0 || Q > 65535 || I > 65535) {
        throw new Error("Width/Height invalid.");
      }
      if (M.length < Q * I) {
        throw new Error("Not enough pixels for the frame size.");
      }
      var F = true;
      var E = v.palette;
      if (E === undefined || E === null) {
        F = false;
        E = s;
      }
      if (E === undefined || E === null) {
        throw new Error("Must supply either a local or global palette.");
      }
      var z = A(E);
      var U = 0;
      while (z >>= 1) {
        ++U;
      }
      z = 1 << U;
      var Z = v.delay === undefined ? 0 : v.delay;
      var Y = v.disposal === undefined ? 0 : v.disposal;
      if (Y < 0 || Y > 3) {
        throw new Error("Disposal out of range.");
      }
      var O = false;
      var H = 0;
      if (v.transparent !== undefined && v.transparent !== null) {
        O = true;
        H = v.transparent;
        if (H < 0 || H >= z) {
          throw new Error("Transparent color index.");
        }
      }
      if (Y !== 0 || O || Z !== 0) {
        e[r++] = 33;
        e[r++] = 249;
        e[r++] = 4;
        e[r++] = Y << 2 | (O === true ? 1 : 0);
        e[r++] = Z & 255;
        e[r++] = Z >> 8 & 255;
        e[r++] = H;
        e[r++] = 0;
      }
      e[r++] = 44;
      e[r++] = w & 255;
      e[r++] = w >> 8 & 255;
      e[r++] = C & 255;
      e[r++] = C >> 8 & 255;
      e[r++] = Q & 255;
      e[r++] = Q >> 8 & 255;
      e[r++] = I & 255;
      e[r++] = I >> 8 & 255;
      e[r++] = F === true ? U - 1 | 128 : 0;
      if (F === true) {
        for (var j = 0, R = E.length; j < R; ++j) {
          var V = E[j];
          e[r++] = V >> 16 & 255;
          e[r++] = V >> 8 & 255;
          e[r++] = V & 255;
        }
      }
      r = zAt(e, r, U < 2 ? 2 : U, M);
      return r;
    };
    this.end = function () {
      if (y === false) {
        e[r++] = 59;
        y = true;
      }
      return r;
    };
    this.getOutputBuffer = function () {
      return e;
    };
    this.setOutputBuffer = function (w) {
      e = w;
    };
    this.getOutputBufferPosition = function () {
      return r;
    };
    this.setOutputBufferPosition = function (w) {
      r = w;
    };
  }
  function zAt(e, n, t, a) {
    e[n++] = t;
    var r = n++;
    var o = 1 << t;
    var c = o - 1;
    var s = o + 1;
    var A = s + 1;
    var l = t + 1;
    var p = 0;
    var g = 0;
    function b(v) {
      while (p >= v) {
        e[n++] = g & 255;
        g >>= 8;
        p -= 8;
        if (n === r + 256) {
          e[r] = 255;
          r = n++;
        }
      }
    }
    function f(v) {
      g |= v << p;
      p += l;
      b(8);
    }
    var h = a[0] & c;
    var y = {};
    f(o);
    for (var w = 1, C = a.length; w < C; ++w) {
      var Q = a[w] & c;
      var I = h << 8 | Q;
      var M = y[I];
      if (M === undefined) {
        g |= h << p;
        p += l;
        while (p >= 8) {
          e[n++] = g & 255;
          g >>= 8;
          p -= 8;
          if (n === r + 256) {
            e[r] = 255;
            r = n++;
          }
        }
        if (A === 4096) {
          f(o);
          A = s + 1;
          l = t + 1;
          y = {};
        } else {
          if (A >= 1 << l) {
            ++l;
          }
          y[I] = A++;
        }
        h = Q;
      } else {
        h = M;
      }
    }
    f(h);
    f(s);
    b(1);
    if (r + 1 === n) {
      e[r] = 0;
    } else {
      e[r] = n - r - 1;
      e[n++] = 0;
    }
    return n;
  }
  function RAt(e) {
    var n = 0;
    if (e[n++] !== 71 || e[n++] !== 73 || e[n++] !== 70 || e[n++] !== 56 || (e[n++] + 1 & 253) !== 56 || e[n++] !== 97) {
      throw new Error("Invalid GIF 87a/89a header.");
    }
    var t = e[n++] | e[n++] << 8;
    var a = e[n++] | e[n++] << 8;
    var r = e[n++];
    var o = r >> 7;
    var c = r & 7;
    var s = 1 << c + 1;
    var A = e[n++];
    e[n++];
    var l = null;
    var p = null;
    if (o) {
      l = n;
      p = s;
      n += s * 3;
    }
    var g = true;
    var b = [];
    var f = 0;
    var h = null;
    var y = 0;
    var w = null;
    this.width = t;
    this.height = a;
    while (g && n < e.length) {
      switch (e[n++]) {
        case 33:
          switch (e[n++]) {
            case 255:
              if (e[n] !== 11 || e[n + 1] == 78 && e[n + 2] == 69 && e[n + 3] == 84 && e[n + 4] == 83 && e[n + 5] == 67 && e[n + 6] == 65 && e[n + 7] == 80 && e[n + 8] == 69 && e[n + 9] == 50 && e[n + 10] == 46 && e[n + 11] == 48 && e[n + 12] == 3 && e[n + 13] == 1 && e[n + 16] == 0) {
                n += 14;
                w = e[n++] | e[n++] << 8;
                n++;
              } else {
                n += 12;
                while (true) {
                  var C = e[n++];
                  if (!(C >= 0)) {
                    throw Error("Invalid block size");
                  }
                  if (C === 0) {
                    break;
                  }
                  n += C;
                }
              }
              break;
            case 249:
              if (e[n++] !== 4 || e[n + 4] !== 0) {
                throw new Error("Invalid graphics extension block.");
              }
              var Q = e[n++];
              f = e[n++] | e[n++] << 8;
              h = e[n++];
              if ((Q & 1) === 0) {
                h = null;
              }
              y = Q >> 2 & 7;
              n++;
              break;
            case 254:
              while (true) {
                var C = e[n++];
                if (!(C >= 0)) {
                  throw Error("Invalid block size");
                }
                if (C === 0) {
                  break;
                }
                n += C;
              }
              break;
            default:
              throw new Error("Unknown graphic control label: 0x" + e[n - 1].toString(16));
          }
          break;
        case 44:
          var I = e[n++] | e[n++] << 8;
          var M = e[n++] | e[n++] << 8;
          var v = e[n++] | e[n++] << 8;
          var F = e[n++] | e[n++] << 8;
          var E = e[n++];
          var z = E >> 7;
          var U = E >> 6 & 1;
          var Z = E & 7;
          var Y = 1 << Z + 1;
          var O = l;
          var H = p;
          var j = false;
          if (z) {
            var j = true;
            O = n;
            H = Y;
            n += Y * 3;
          }
          var R = n;
          n++;
          while (true) {
            var C = e[n++];
            if (!(C >= 0)) {
              throw Error("Invalid block size");
            }
            if (C === 0) {
              break;
            }
            n += C;
          }
          b.push({
            x: I,
            y: M,
            width: v,
            height: F,
            has_local_palette: j,
            palette_offset: O,
            palette_size: H,
            data_offset: R,
            data_length: n - R,
            transparent_index: h,
            interlaced: !!U,
            delay: f,
            disposal: y
          });
          break;
        case 59:
          g = false;
          break;
        default:
          throw new Error("Unknown gif block: 0x" + e[n - 1].toString(16));
      }
    }
    this.numFrames = function () {
      return b.length;
    };
    this.loopCount = function () {
      return w;
    };
    this.frameInfo = function (V) {
      if (V < 0 || V >= b.length) {
        throw new Error("Frame index out of range.");
      }
      return b[V];
    };
    this.decodeAndBlitFrameBGRA = function (V, oe) {
      var te = this.frameInfo(V);
      var de = te.width * te.height;
      var Ne = new Uint8Array(de);
      TAn(e, te.data_offset, Ne, de);
      var {
        palette_offset: me,
        transparent_index: be
      } = te;
      if (be === null) {
        be = 256;
      }
      var ne = te.width;
      var T = t - ne;
      var ee = ne;
      var Ge = (te.y * t + te.x) * 4;
      var Le = ((te.y + te.height) * t + te.x) * 4;
      var qe = Ge;
      var _e = T * 4;
      if (te.interlaced === true) {
        _e += t * 4 * 7;
      }
      var we = 8;
      for (var ge = 0, le = Ne.length; ge < le; ++ge) {
        var ve = Ne[ge];
        if (ee === 0) {
          qe += _e;
          ee = ne;
          if (qe >= Le) {
            _e = T * 4 + t * 4 * (we - 1);
            qe = Ge + (ne + T) * (we << 1);
            we >>= 1;
          }
        }
        if (ve === be) {
          qe += 4;
        } else {
          var Be = e[me + ve * 3];
          var K = e[me + ve * 3 + 1];
          var Ee = e[me + ve * 3 + 2];
          oe[qe++] = Ee;
          oe[qe++] = K;
          oe[qe++] = Be;
          oe[qe++] = 255;
        }
        --ee;
      }
    };
    this.decodeAndBlitFrameRGBA = function (V, oe) {
      var te = this.frameInfo(V);
      var de = te.width * te.height;
      var Ne = new Uint8Array(de);
      TAn(e, te.data_offset, Ne, de);
      var {
        palette_offset: me,
        transparent_index: be
      } = te;
      if (be === null) {
        be = 256;
      }
      var ne = te.width;
      var T = t - ne;
      var ee = ne;
      var Ge = (te.y * t + te.x) * 4;
      var Le = ((te.y + te.height) * t + te.x) * 4;
      var qe = Ge;
      var _e = T * 4;
      if (te.interlaced === true) {
        _e += t * 4 * 7;
      }
      var we = 8;
      for (var ge = 0, le = Ne.length; ge < le; ++ge) {
        var ve = Ne[ge];
        if (ee === 0) {
          qe += _e;
          ee = ne;
          if (qe >= Le) {
            _e = T * 4 + t * 4 * (we - 1);
            qe = Ge + (ne + T) * (we << 1);
            we >>= 1;
          }
        }
        if (ve === be) {
          qe += 4;
        } else {
          var Be = e[me + ve * 3];
          var K = e[me + ve * 3 + 1];
          var Ee = e[me + ve * 3 + 2];
          oe[qe++] = Be;
          oe[qe++] = K;
          oe[qe++] = Ee;
          oe[qe++] = 255;
        }
        --ee;
      }
    };
  }
  function TAn(e, n, t, a) {
    var r = e[n++];
    var o = 1 << r;
    var c = o + 1;
    var s = c + 1;
    var A = r + 1;
    var l = (1 << A) - 1;
    var p = 0;
    var g = 0;
    var b = 0;
    var f = e[n++];
    var h = new Int32Array(4096);
    var y = null;
    while (true) {
      while (p < 16) {
        if (f === 0) {
          break;
        }
        g |= e[n++] << p;
        p += 8;
        if (f === 1) {
          f = e[n++];
        } else {
          --f;
        }
      }
      if (p < A) {
        break;
      }
      var w = g & l;
      g >>= A;
      p -= A;
      if (w === o) {
        s = c + 1;
        A = r + 1;
        l = (1 << A) - 1;
        y = null;
        continue;
      } else if (w === c) {
        break;
      }
      var C = w < s ? w : y;
      var Q = 0;
      var I = C;
      while (I > o) {
        I = h[I] >> 8;
        ++Q;
      }
      var M = I;
      var v = b + Q + (C !== w ? 1 : 0);
      if (v > a) {
        console.log("Warning, gif stream longer than expected.");
        return;
      }
      t[b++] = M;
      b += Q;
      var F = b;
      if (C !== w) {
        t[b++] = M;
      }
      I = C;
      while (Q--) {
        I = h[I];
        t[--F] = I & 255;
        I >>= 8;
      }
      if (y !== null && s < 4096) {
        h[s++] = y << 8 | M;
        if (s >= l + 1 && A < 12) {
          ++A;
          l = l << 1 | 1;
        }
      }
      y = w;
    }
    if (b !== a) {
      console.log("Warning, gif stream shorter than expected.");
    }
    return t;
  }
  try {
    HAt.GifWriter = SAt;
    HAt.GifReader = RAt;
  } catch (e) {}
});
