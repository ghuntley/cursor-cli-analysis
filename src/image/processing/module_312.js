var Qpn = he((lia, Epn) => {
  var Um = eW();
  Epn.exports = function (e, n, t, a) {
    let r = [Um.COLORTYPE_COLOR_ALPHA, Um.COLORTYPE_ALPHA].indexOf(a.colorType) !== -1;
    if (a.colorType === a.inputColorType) {
      let h = function () {
        let y = new ArrayBuffer(2);
        new DataView(y).setInt16(0, 256, true);
        return new Int16Array(y)[0] !== 256;
      }();
      if (a.bitDepth === 8 || a.bitDepth === 16 && h) {
        return e;
      }
    }
    let o = a.bitDepth !== 16 ? e : new Uint16Array(e.buffer);
    let c = 255;
    let s = Um.COLORTYPE_TO_BPP_MAP[a.inputColorType];
    if (s === 4 && !a.inputHasAlpha) {
      s = 3;
    }
    let A = Um.COLORTYPE_TO_BPP_MAP[a.colorType];
    if (a.bitDepth === 16) {
      c = 65535;
      A *= 2;
    }
    let l = Buffer.alloc(n * t * A);
    let p = 0;
    let g = 0;
    let b = a.bgColor || {};
    if (b.red === undefined) {
      b.red = c;
    }
    if (b.green === undefined) {
      b.green = c;
    }
    if (b.blue === undefined) {
      b.blue = c;
    }
    function f() {
      let h;
      let y;
      let w;
      let C = c;
      switch (a.inputColorType) {
        case Um.COLORTYPE_COLOR_ALPHA:
          C = o[p + 3];
          h = o[p];
          y = o[p + 1];
          w = o[p + 2];
          break;
        case Um.COLORTYPE_COLOR:
          h = o[p];
          y = o[p + 1];
          w = o[p + 2];
          break;
        case Um.COLORTYPE_ALPHA:
          C = o[p + 1];
          h = o[p];
          y = h;
          w = h;
          break;
        case Um.COLORTYPE_GRAYSCALE:
          h = o[p];
          y = h;
          w = h;
          break;
        default:
          throw new Error("input color type:" + a.inputColorType + " is not supported at present");
      }
      if (a.inputHasAlpha) {
        if (!r) {
          C /= c;
          h = Math.min(Math.max(Math.round((1 - C) * b.red + C * h), 0), c);
          y = Math.min(Math.max(Math.round((1 - C) * b.green + C * y), 0), c);
          w = Math.min(Math.max(Math.round((1 - C) * b.blue + C * w), 0), c);
        }
      }
      return {
        red: h,
        green: y,
        blue: w,
        alpha: C
      };
    }
    for (let h = 0; h < t; h++) {
      for (let y = 0; y < n; y++) {
        let w = f(o, p);
        switch (a.colorType) {
          case Um.COLORTYPE_COLOR_ALPHA:
          case Um.COLORTYPE_COLOR:
            if (a.bitDepth === 8) {
              l[g] = w.red;
              l[g + 1] = w.green;
              l[g + 2] = w.blue;
              if (r) {
                l[g + 3] = w.alpha;
              }
            } else {
              l.writeUInt16BE(w.red, g);
              l.writeUInt16BE(w.green, g + 2);
              l.writeUInt16BE(w.blue, g + 4);
              if (r) {
                l.writeUInt16BE(w.alpha, g + 6);
              }
            }
            break;
          case Um.COLORTYPE_ALPHA:
          case Um.COLORTYPE_GRAYSCALE:
            {
              let C = (w.red + w.green + w.blue) / 3;
              if (a.bitDepth === 8) {
                l[g] = C;
                if (r) {
                  l[g + 1] = w.alpha;
                }
              } else {
                l.writeUInt16BE(C, g);
                if (r) {
                  l.writeUInt16BE(w.alpha, g + 2);
                }
              }
              break;
            }
          default:
            throw new Error("unrecognised color Type " + a.colorType);
        }
        p += s;
        g += A;
      }
    }
    return l;
  };
});
