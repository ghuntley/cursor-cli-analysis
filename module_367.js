var lbn = he((Boa, Abn) => {
  var hft = sbn();
  function wAe(e, n) {
    var t = new hft(e, n);
    return function (a) {
      return t.convert(a);
    };
  }
  wAe.BIN = "01";
  wAe.OCT = "01234567";
  wAe.DEC = "0123456789";
  wAe.HEX = "0123456789abcdef";
  Abn.exports = wAe;
});
class pbn {
  size;
  smallerSize;
  constructor(e, n) {
    this.size = e || 32;
    this.smallerSize = n || 8;
    wft(this.size);
  }
  distance(e, n) {
    let t = 0;
    for (let a = 0; a < e.length; a++) {
      if (e[a] !== n[a]) {
        t++;
      }
    }
    return t / e.length;
  }
  getHash(e) {
    e = hd.resize(pp(e), {
      w: this.size,
      h: this.size
    });
    e = pW.greyscale(e);
    let n = [];
    for (let c = 0; c < e.bitmap.width; c++) {
      let s = [];
      for (let A = 0; A < e.bitmap.height; A++) {
        s[A] = yft(e.getPixelColor(c, A)).b;
      }
      n[c] = s;
    }
    let t = Bft(n, this.size);
    let a = 0;
    for (let c = 0; c < this.smallerSize; c++) {
      for (let s = 0; s < this.smallerSize; s++) {
        a += t[c][s];
      }
    }
    let r = a / (this.smallerSize * this.smallerSize);
    let o = "";
    for (let c = 0; c < this.smallerSize; c++) {
      for (let s = 0; s < this.smallerSize; s++) {
        o += t[c][s] > r ? "1" : "0";
      }
    }
    return o;
  }
}
function yft(e) {
  let n = e & 255;
  e >>>= 8;
  let t = e & 255;
  e >>>= 8;
  let a = e & 255;
  e >>>= 8;
  return {
    r: e & 255,
    g: a,
    b: t,
    a: n
  };
}
function wft(e) {
  for (let n = 1; n < e; n++) {
    bwe[n] = 1;
  }
  bwe[0] = 1 / Math.sqrt(2);
}
function Bft(e, n) {
  let t = n;
  let a = [];
  for (let r = 0; r < t; r++) {
    let o = [];
    for (let c = 0; c < t; c++) {
      let s = 0;
      for (let A = 0; A < t; A++) {
        for (let l = 0; l < t; l++) {
          s += Math.cos((A * 2 + 1) / (t * 2) * r * Math.PI) * Math.cos((l * 2 + 1) / (t * 2) * c * Math.PI) * e[A][l];
        }
      }
      s *= bwe[r] * bwe[c] / 4;
      o[c] = s;
      a[r] = o;
    }
  }
  return a;
}
var bwe;
var N9e;
var mbn = G(() => {
  awe();
  bW();
  hl();
  bwe = [];
  N9e = pbn;
});
var BAe;
var ubn = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_";
var dbn;
var gbn;
var bbn = G(() => {
  BAe = nt(lbn(), 1);
  mbn();
  dbn = [NaN, NaN];
  for (let e = 2; e < 65; e++) {
    let n = BAe.default(BAe.default.BIN, ubn.slice(0, e))(new Array(65).join("1"));
    dbn.push(n.length);
  }
  gbn = {
    pHash(e) {
      return new N9e().getHash(e);
    },
    hash(e, n = 64) {
      if (n < 2 || n > 64) {
        throw new Error("base must be a number between 2 and 64");
      }
      let t = ubn.slice(0, n);
      let a = this.pHash(e);
      let r = dbn[n];
      return BAe.default(BAe.default.BIN, t)(a).padStart(r, "0");
    },
    distanceFromHash(e, n) {
      let t = new N9e();
      let a = t.getHash(e);
      return t.distance(a, n);
    }
  };
});
var Cft;
var kft;
var fbn;
var hbn = G(() => {
  _6();
  Kr();
  Cft = $.object({
    src: RC,
    x: $.number().optional(),
    y: $.number().optional()
  });
  kft = $.union([RC, Cft]);
  fbn = {
    mask(e, n) {
      kft.parse(n);
      let t;
      let a;
      let r;
      if ("bitmap" in n) {
        t = n;
        a = 0;
        r = 0;
      } else {
        t = n.src;
        a = n.x ?? 0;
        r = n.y ?? 0;
      }
      a = Math.round(a);
      r = Math.round(r);
      let o = e.bitmap.width;
      let c = e.bitmap.height;
      t.scan(function (s, A, l) {
        let p = a + s;
        let g = r + A;
        if (p >= 0 && g >= 0 && p < o && g < c) {
          let b = e.getPixelIndex(p, g);
          let {
            data: f
          } = t.bitmap;
          let h = (f[l + 0] + f[l + 1] + f[l + 2]) / 3;
          e.bitmap.data[b + 3] *= h / 255;
        }
      });
      return e;
    }
  };
});
function hW(e, n) {
  let t = 0;
  for (let a = 0; a < n.length; a++) {
    let r = n[a];
    let o = e.chars[r];
    if (o) {
      let c = e.kernings[r];
      let s = n[a + 1];
      let A = c && s && c[s] ? c[s] || 0 : 0;
      t += (o.xadvance || 0) + A;
    }
  }
  return t;
}
function G9e(e, n, t) {
  let a = n.replace(/[\r\n]+/g, ` 
`).split(" ");
  let r = [];
  let o = [];
  let c = 0;
  a.forEach(s => {
    if (hW(e, s + (a.length > 1 ? " " : "")) > t) {
      let g = s[Symbol.iterator]();
      let b = "";
      for (let f of g) {
        let h = [...o, b + f].join(" ");
        let y = hW(e, h);
        if (y < t) {
          b += f;
        } else if (y > t) {
          r.push([...o, b]);
          o = [];
          b = f;
        } else {
          r.push([...o, b + f]);
          o = [];
          b = "";
        }
      }
      return;
    }
    let l = [...o, s].join(" ");
    let p = hW(e, l);
    if (p <= t && !s.includes(`
`)) {
      if (p > c) {
        c = p;
      }
      o.push(s);
    } else {
      r.push(o);
      o = [s.replace(`
`, "")];
    }
  });
  r.push(o);
  return {
    lines: r,
    longestLine: c
  };
}
function L9e(e, n, t) {
  let {
    lines: a
  } = G9e(e, n, t);
  return a.length * e.common.lineHeight;
}
var ybn = () => {};
function Ift(e, n, t, a) {
  if (a === Hm.LEFT) {
    return 0;
  }
  if (a === Hm.CENTER) {
    return (t - hW(e, n)) / 2;
  }
  return t - hW(e, n);
}
function xft(e, n, t, a, r) {
  if (r.width > 0 && r.height > 0) {
    let o = n.pages[r.page];
    if (o) {
      e = lW.blit(e, {
        src: o,
        x: t + r.xoffset,
        y: a + r.yoffset,
        srcX: r.x,
        srcY: r.y,
        srcW: r.width,
        srcH: r.height
      });
    }
  }
  return e;
}
function vft(e, n, t, a, r, o) {
  for (let c = 0; c < r.length; c++) {
    let s = r[c];
    let A;
    if (n.chars[s]) {
      A = s;
    } else if (/\s/.test(s)) {
      A = "";
    } else {
      A = "?";
    }
    let l = n.chars[A] || {
      xadvance: undefined
    };
    let p = n.kernings[A];
    if (l) {
      xft(e, n, t, a, l);
    }
    let g = r[c + 1];
    let b = p && g && p[g] ? p[g] || 0 : 0;
    t += b + (l.xadvance || o);
  }
}
var Qft;
var wbn;
var Bbn = G(() => {
  gW();
  nwe();
  Kr();
  ybn();
  Qft = $.object({
    x: $.number(),
    y: $.number(),
    text: $.union([$.union([$.string(), $.number()]), $.object({
      text: $.union([$.string(), $.number()]),
      alignmentX: $.nativeEnum(Hm).optional(),
      alignmentY: $.nativeEnum(Ym).optional()
    })]),
    maxWidth: $.number().optional(),
    maxHeight: $.number().optional(),
    cb: $.function($.tuple([$.object({
      x: $.number(),
      y: $.number()
    })])).optional()
  });
  wbn = {
    print(e, {
      font: n,
      ...t
    }) {
      let {
        x: a,
        y: r,
        text: o,
        maxWidth: c = Infinity,
        maxHeight: s = Infinity,
        cb: A = () => {}
      } = Qft.parse(t);
      let l;
      let p;
      if (typeof o === "object" && o.text !== null && o.text !== undefined) {
        l = o.alignmentX || Hm.LEFT;
        p = o.alignmentY || Ym.TOP;
        ({
          text: o
        } = o);
      } else {
        l = Hm.LEFT;
        p = Ym.TOP;
        o = o.toString();
      }
      if (typeof o === "number") {
        o = o.toString();
      }
      if (s !== Infinity && p === Ym.BOTTOM) {
        r += s - L9e(n, o, c);
      } else if (s !== Infinity && p === Ym.MIDDLE) {
        r += s / 2 - L9e(n, o, c) / 2;
      }
      let g = Object.entries(n.chars).find(h => h[1].xadvance)?.[1].xadvance;
      if (typeof g !== "number") {
        throw new Error("Could not find default character width");
      }
      let {
        lines: b,
        longestLine: f
      } = G9e(n, o, c);
      b.forEach(h => {
        let y = h.join(" ");
        let w = Ift(n, y, c, l);
        vft(e, n, a + w, r, y, g);
        r += n.common.lineHeight;
      });
      A.bind(e)({
        x: a + f,
        y: r
      });
      return e;
    }
  };
});
function _bn(e) {
  return function (n, t) {
    return t * e + n << 2;
  };
}
function $ft(e, n) {
  if (Math.abs(n) % 90 !== 0) {
    throw new Error("Unsupported matrix rotation degree");
  }
  let t = e.bitmap.width;
  let a = e.bitmap.height;
  let r;
  switch (n) {
    case 90:
    case -270:
      r = 90;
      break;
    case 180:
    case -180:
      r = 180;
      break;
    case 270:
    case -90:
      r = -90;
      break;
    default:
      throw new Error("Unsupported matrix rotation degree");
  }
  let o = r === 180 ? t : a;
  let c = r === 180 ? a : t;
  let s = Buffer.alloc(e.bitmap.data.length);
  let A = _bn(t);
  let l = _bn(o);
  for (let p = 0; p < t; p++) {
    for (let g = 0; g < a; g++) {
      let b = A(p, g);
      let f = e.bitmap.data.readUInt32BE(b);
      let h;
      switch (r) {
        case 90:
          h = l(g, t - p - 1);
          break;
        case -90:
          h = l(a - g - 1, p);
          break;
        case 180:
          h = l(t - p - 1, a - g - 1);
          break;
        default:
          throw new Error("Unsupported matrix rotation angle");
      }
      s.writeUInt32BE(f, h);
    }
  }
  e.bitmap.data = s;
  e.bitmap.width = o;
  e.bitmap.height = c;
}
function Cbn(e, n) {
  return function (t, a) {
    return {
      x: t + e,
      y: a + n
    };
  };
}
function Nft(e, n, t) {
  let a = n * Math.PI / 180;
  let r = Math.cos(a);
  let o = Math.sin(a);
  let c = e.bitmap.width;
  let s = e.bitmap.height;
  if (t === true || typeof t === "string") {
    c = Math.ceil(Math.abs(e.bitmap.width * r) + Math.abs(e.bitmap.height * o)) + 1;
    s = Math.ceil(Math.abs(e.bitmap.width * o) + Math.abs(e.bitmap.height * r)) + 1;
    if (c % 2 !== 0) {
      c++;
    }
    if (s % 2 !== 0) {
      s++;
    }
    let f = pp(e);
    e.scan((y, w, C) => {
      e.bitmap.data.writeUInt32BE(e.background, C);
    });
    let h = Math.max(c, s, e.bitmap.width, e.bitmap.height);
    e = hd.resize(e, {
      h,
      w: h,
      mode: t === true ? undefined : t
    });
    e = mW(e, f, e.bitmap.width / 2 - f.bitmap.width / 2, e.bitmap.height / 2 - f.bitmap.height / 2);
  }
  let A = e.bitmap.width;
  let l = e.bitmap.height;
  let p = Buffer.alloc(e.bitmap.data.length);
  let g = Cbn(-(A / 2), -(l / 2));
  let b = Cbn(A / 2 + 0.5, l / 2 + 0.5);
  for (let f = 1; f <= l; f++) {
    for (let h = 1; h <= A; h++) {
      let y = g(h, f);
      let w = b(r * y.x - o * y.y, r * y.y + o * y.x);
      let C = A * (f - 1) + h - 1 << 2;
      if (w.x >= 0 && w.x < A && w.y >= 0 && w.y < l) {
        let Q = (A * (w.y | 0) + w.x | 0) << 2;
        let I = e.bitmap.data.readUInt32BE(Q);
        p.writeUInt32BE(I, C);
      } else {
        p.writeUInt32BE(e.background, C);
      }
    }
  }
  e.bitmap.data = p;
  if (t === true || typeof t === "string") {
    let f = Math.max(A / 2 - c / 2, 0);
    let h = Math.max(l / 2 - s / 2, 0);
    e = fW.crop(e, {
      x: f,
      y: h,
      w: c,
      h: s
    });
  }
}
var Fft;
var kbn;
var Ebn = G(() => {
  bW();
  hl();
  gW();
  gwe();
  Kr();
  Fft = $.union([$.number(), $.object({
    deg: $.number(),
    mode: $.union([$.boolean(), $.nativeEnum(bp)]).optional()
  })]);
  kbn = {
    rotate(e, n) {
      let t = Fft.parse(n);
      let a = typeof t === "number" ? {
        deg: t
      } : t;
      let {
        mode: r = true
      } = a;
      let {
        deg: o
      } = a;
      o %= 360;
      if (o % 360 === 0) {
        return e;
      }
      if (o % 90 === 0 && (r || e.bitmap.width === e.bitmap.height || o % 180 === 0)) {
        $ft(e, o);
      } else {
        Nft(e, o, r);
      }
      return e;
    }
  };
});
var Lft;
var Qbn;
var Ibn = G(() => {
  hl();
  awe();
  Kr();
  Lft = $.object({
    max: $.number().min(0).max(255),
    replace: $.number().min(0).max(255).optional(),
    autoGreyscale: $.boolean().optional()
  });
  Qbn = {
    threshold(e, n) {
      let {
        max: t,
        replace: a = 255,
        autoGreyscale: r = true
      } = Lft.parse(n);
      t = io(t);
      a = io(a);
      if (r) {
        pW.greyscale(e);
      }
      e.scan((o, c, s) => {
        let A = e.bitmap.data[s] < t ? e.bitmap.data[s] : a;
        e.bitmap.data[s] = A;
        e.bitmap.data[s + 1] = A;
        e.bitmap.data[s + 2] = A;
      });
      return e;
    }
  };
});
function M9e(e) {
  if (e > 0.04045) {
    return ((e + 0.055) / 1.055) ** 2.4;
  } else {
    return e / 12.92;
  }
}
function Mbn(e, n, t) {
  e = M9e(e / 255);
  n = M9e(n / 255);
  t = M9e(t / 255);
  return {
    x: e * 0.4124 + n * 0.3576 + t * 0.1805,
    y: e * 0.2126 + n * 0.7152 + t * 0.0722,
    z: e * 0.0193 + n * 0.1192 + t * 0.9505
  };
}
function OC(e) {
  return e * (Math.PI / 180);
}
function jbn(e, n, t) {
  let a = e;
  if (a < n) {
    a = n;
  }
  if (a < t) {
    a = t;
  }
  return a;
}
function Ubn(e, n, t) {
  let a = e;
  if (a > n) {
    a = n;
  }
  if (a > t) {
    a = t;
  }
  return a;
}
function Sft(e, n, t) {
  if (e > t) {
    e = t;
  }
  if (e < n) {
    e = n;
  }
  return e | 0;
}
function Om(e) {
  e = Math.round(e);
  if (e > 255) {
    e = 255;
  } else if (e < 0) {
    e = 0;
  }
  return e;
}
function hp(e) {
  if (e > 255) {
    e = 255;
  } else if (e < 0) {
    e = 0;
  }
  return e;
}
function z9e(e, n) {
  let t = typeof e[0];
  let a;
  if (t === "number" || t === "string") {
    let r = Object.create(null);
    for (let o = 0, c = e.length; o < c; o++) {
      let s = e[o];
      if (r[s] || r[s] === 0) {
        continue;
      }
      r[s] = o;
    }
    a = e.sort((o, c) => n(o, c) || r[o] - r[c]);
  } else {
    let r = e.slice(0);
    a = e.sort((o, c) => n(o, c) || r.indexOf(o) - r.indexOf(c));
  }
  return a;
}
function fwe(e, n, t) {
  let a = Ubn(e, n, t);
  let r = jbn(e, n, t);
  let o = r - a;
  let c = (a + r) / 510;
  let s = 0;
  if (c > 0 && c < 1) {
    s = o / (c < 0.5 ? r + a : 510 - r - a);
  }
  let A = 0;
  if (o > 0) {
    if (r === e) {
      A = (n - t) / o;
    } else if (r === n) {
      A = 2 + (t - e) / o;
    } else {
      A = 4 + (e - n) / o;
    }
    A *= 60;
    if (A < 0) {
      A += 360;
    }
  }
  return {
    h: A,
    s,
    l: c
  };
}
function q9e(e) {
  if (e > 0.008856) {
    return e ** 0.3333333333333333;
  } else {
    return e * 7.787 + 0.13793103448275862;
  }
}
function Sbn(e, n, t) {
  e = q9e(e / zft);
  n = q9e(n / Rft);
  t = q9e(t / Hft);
  if (n * 116 - 16 < 0) {
    throw new Error("xxx");
  }
  return {
    L: Math.max(0, n * 116 - 16),
    a: (e - n) * 500,
    b: (n - t) * 200
  };
}
function CAe(e, n, t) {
  let a = Mbn(e, n, t);
  return Sbn(a.x, a.y, a.z);
}
function j9e(e) {
  if (e > 0.206893034) {
    return e ** 3;
  } else {
    return (e - 0.13793103448275862) / 7.787;
  }
}
function zbn(e, n, t) {
  let a = (e + 16) / 116;
  let r = n / 500 + a;
  let o = a - t / 200;
  return {
    x: Yft * j9e(r),
    y: Oft * j9e(a),
    z: Zft * j9e(o)
  };
}
function U9e(e) {
  if (e > 0.0031308) {
    return e ** 0.4166666666666667 * 1.055 - 0.055;
  } else {
    return e * 12.92;
  }
}
function Rbn(e, n, t) {
  let a = U9e(e * 3.2406 + n * -1.5372 + t * -0.4986);
  let r = U9e(e * -0.9689 + n * 1.8758 + t * 0.0415);
  let o = U9e(e * 0.0557 + n * -0.204 + t * 1.057);
  return {
    r: Om(a * 255),
    g: Om(r * 255),
    b: Om(o * 255)
  };
}
function Jft(e, n, t) {
  let a = zbn(e, n, t);
  return Rbn(a.x, a.y, a.z);
}
function S9e(e, n) {
  let a = 360 / n;
  let r = a / 2;
  for (let o = 1, c = a - r; o < n; o++, c += a) {
    if (e >= c && e < c + a) {
      return o;
    }
  }
  return 0;
}
function yW(e) {
  let n = [];
  for (let t = 0; t < e; t++) {
    n[t] = 0;
  }
  return n;
}
function wW(e, n, t, a) {
  let r = new Array(e);
  for (let o = 0; o < e; o++) {
    r[o] = new Array(n);
    for (let c = 0; c < n; c++) {
      r[o][c] = new Array(t);
      for (let s = 0; s < t; s++) {
        r[o][c][s] = new Array(a);
        for (let A = 0; A < a; A++) {
          r[o][c][s][A] = 0;
        }
      }
    }
  }
  return r;
}
function BW(e, n, t) {
  let a = new Array(e);
  for (let r = 0; r < e; r++) {
    a[r] = new Array(n);
    for (let o = 0; o < n; o++) {
      a[r][o] = new Array(t);
      for (let c = 0; c < t; c++) {
        a[r][o][c] = 0;
      }
    }
  }
  return a;
}
function _W(e, n, t, a, r) {
  for (let o = 0; o < n; o++) {
    e[o] = [];
    for (let c = 0; c < t; c++) {
      e[o][c] = [];
      for (let s = 0; s < a; s++) {
        e[o][c][s] = r;
      }
    }
  }
}
function CW(e, n, t) {
  for (let a = 0; a < n; a++) {
    e[a] = t;
  }
}
function* nht(e, n, t) {
  let a = Math.max(e, n);
  let r = Math.floor(Math.log(a) / Math.log(2) + 1);
  let o = new Uy(e * n, 99);
  let c = {
    width: e,
    height: n,
    level: r,
    callback: t,
    tracker: o,
    index: 0,
    x: 0,
    y: 0
  };
  yield* xs(c, 1);
  fp(c, 0);
}
function* xs(e, n) {
  if (e.level < 1) {
    return;
  }
  if (e.tracker.shouldNotify(e.index)) {
    yield {
      progress: e.tracker.progress
    };
  }
  e.level--;
  switch (n) {
    case 2:
      yield* xs(e, 1);
      fp(e, 3);
      yield* xs(e, 2);
      fp(e, 4);
      yield* xs(e, 2);
      fp(e, 2);
      yield* xs(e, 4);
      break;
    case 3:
      yield* xs(e, 4);
      fp(e, 2);
      yield* xs(e, 3);
      fp(e, 1);
      yield* xs(e, 3);
      fp(e, 3);
      yield* xs(e, 1);
      break;
    case 1:
      yield* xs(e, 2);
      fp(e, 4);
      yield* xs(e, 1);
      fp(e, 3);
      yield* xs(e, 1);
      fp(e, 1);
      yield* xs(e, 3);
      break;
    case 4:
      yield* xs(e, 3);
      fp(e, 1);
      yield* xs(e, 4);
      fp(e, 2);
      yield* xs(e, 4);
      fp(e, 4);
      yield* xs(e, 2);
      break;
    default:
      break;
  }
  e.level++;
}
function fp(e, n) {
  if (e.x >= 0 && e.x < e.width && e.y >= 0 && e.y < e.height) {
    e.callback(e.x, e.y);
    e.index++;
  }
  switch (n) {
    case 2:
      e.x--;
      break;
    case 3:
      e.x++;
      break;
    case 1:
      e.y--;
      break;
    case 4:
      e.y++;
      break;
  }
}
function rht(e, n) {
  if (e.getHeight() !== n.getHeight() || e.getWidth() !== n.getWidth()) {
    throw new Error("Images have different sizes!");
  }
  let a = 255;
  let r = (aht * a) ** 2;
  let o = (iht * a) ** 2;
  let c = 0;
  let s = 0;
  oht(e, n, (A, l, p, g) => {
    let b = 0;
    let f = 0;
    let h = 0;
    for (let I = 0; I < A.length; I++) {
      f += (A[I] - p) ** 2;
      h += (l[I] - g) ** 2;
      b += (A[I] - p) * (l[I] - g);
    }
    let y = A.length - 1;
    f /= y;
    h /= y;
    b /= y;
    let w = (p * 2 * g + r) * (b * 2 + o);
    let C = (p ** 2 + g ** 2 + r) * (f + h + o);
    let Q = w / C;
    s += Q;
    c++;
  });
  return s / c;
}
function oht(e, n, t) {
  let r = e.getWidth();
  let o = e.getHeight();
  for (let c = 0; c < o; c += 8) {
    for (let s = 0; s < r; s += 8) {
      let A = Math.min(8, r - s);
      let l = Math.min(8, o - c);
      let p = vbn(e, s, c, A, l);
      let g = vbn(n, s, c, A, l);
      let b = Dbn(p);
      let f = Dbn(g);
      t(p, g, b, f);
    }
  }
}
function vbn(e, n, t, a, r) {
  let o = e.getPointArray();
  let c = [];
  let s = 0;
  for (let A = t; A < t + r; A++) {
    let l = A * e.getWidth();
    for (let p = n; p < n + a; p++) {
      let g = o[l + p];
      c[s] = g.r * 0.2126 + g.g * 0.7152 + g.b * 0.0722;
      s++;
    }
  }
  return c;
}
function Dbn(e) {
  let n = 0;
  for (let t of e) {
    n += t;
  }
  return n / e.length;
}
function ofn(e, {
  colorDistanceFormula: n,
  paletteQuantization: t,
  colors: a
} = {}) {
  let r = sfn(n);
  let o = sht(r, t, a);
  e.forEach(c => o.sample(c));
  return o.quantizeSync();
}
function cfn(e, n, {
  colorDistanceFormula: t,
  imageQuantization: a
} = {}) {
  let r = sfn(t);
  return cht(r, a).quantizeSync(e, n);
}
function sfn(e = "euclidean-bt709") {
  switch (e) {
    case "cie94-graphic-arts":
      return new Obn();
    case "cie94-textiles":
      return new Ybn();
    case "ciede2000":
      return new yd();
    case "color-metric":
      return new Zbn();
    case "euclidean":
      return new Jbn();
    case "euclidean-bt709":
      return new Kbn();
    case "euclidean-bt709-noalpha":
      return new Pbn();
    case "manhattan":
      return new Tbn();
    case "manhattan-bt709":
      return new Xbn();
    case "manhattan-nommyde":
      return new Wbn();
    case "pngquant":
      return new Vbn();
    default:
      throw new Error(`Unknown colorDistanceFormula ${e}`);
  }
}
function cht(e, n = "floyd-steinberg") {
  switch (n) {
    case "nearest":
      return new ifn(e);
    case "riemersma":
      return new H9e(e);
    case "floyd-steinberg":
      return new Ub(e, 0);
    case "false-floyd-steinberg":
      return new Ub(e, 1);
    case "stucki":
      return new Ub(e, 2);
    case "atkinson":
      return new Ub(e, 3);
    case "jarvis":
      return new Ub(e, 4);
    case "burkes":
      return new Ub(e, 5);
    case "sierra":
      return new Ub(e, 6);
    case "two-sierra":
      return new Ub(e, 7);
    case "sierra-lite":
      return new Ub(e, 8);
    default:
      throw new Error(`Unknown imageQuantization ${n}`);
  }
}
function sht(e, n = "wuquant", t = 256) {
  switch (n) {
    case "neuquant":
      return new _o(e, t);
    case "rgbquant":
      return new tfn(e, t);
    case "wuquant":
      return new kW(e, t);
    case "neuquant-float":
      return new Co(e, t);
    default:
      throw new Error(`Unknown paletteQuantization ${n}`);
  }
}
var Fbn;
var qft = (e, n, t) => n in e ? Fbn(e, n, {
  enumerable: true,
  configurable: true,
  writable: true,
  value: t
}) : e[n] = t;
var jy = (e, n) => {
  for (var t in n) {
    Fbn(e, t, {
      get: n[t],
      enumerable: true
    });
  }
};
var vn = (e, n, t) => {
  qft(e, typeof n !== "symbol" ? n + "" : n, t);
  return t;
};
var jft;
var $bn;
var Nbn;
var Gbn;
var Lbn;
var Uft;
var qbn;
var zft = 0.95047;
var Rft = 1;
var Hft = 1.08883;
var Yft = 0.95047;
var Oft = 1;
var Zft = 1.08883;
var Kft;
var C6 = class {
  constructor() {
    vn(this, "_maxDistance");
    vn(this, "_whitePoint");
    this._setDefaults();
    this.setWhitePoint(255, 255, 255, 255);
  }
  setWhitePoint(e, n, t, a) {
    this._whitePoint = {
      r: e > 0 ? 255 / e : 0,
      g: n > 0 ? 255 / n : 0,
      b: t > 0 ? 255 / t : 0,
      a: a > 0 ? 255 / a : 0
    };
    this._maxDistance = this.calculateRaw(e, n, t, a, 0, 0, 0, 0);
  }
  calculateNormalized(e, n) {
    return this.calculateRaw(e.r, e.g, e.b, e.a, n.r, n.g, n.b, n.a) / this._maxDistance;
  }
};
var Hbn;
var Ybn;
var Obn;
var co;
var yd;
var Zbn;
var hwe;
var Jbn;
var Kbn;
var Pbn;
var ywe;
var Tbn;
var Wbn;
var Xbn;
var Vbn;
var Pft;
var kAe = class {
  quantizeSync() {
    for (let e of this.quantize()) {
      if (e.palette) {
        return e.palette;
      }
    }
    throw new Error("unreachable");
  }
};
var yp = class {
  constructor() {
    vn(this, "r");
    vn(this, "g");
    vn(this, "b");
    vn(this, "a");
    vn(this, "uint32");
    vn(this, "rgba");
    this.uint32 = 4294967295;
    this.r = this.g = this.b = this.a = 0;
    this.rgba = new Array(4);
    this.rgba[0] = 0;
    this.rgba[1] = 0;
    this.rgba[2] = 0;
    this.rgba[3] = 0;
  }
  static createByQuadruplet(e) {
    let n = new yp();
    n.r = e[0] | 0;
    n.g = e[1] | 0;
    n.b = e[2] | 0;
    n.a = e[3] | 0;
    n._loadUINT32();
    n._loadQuadruplet();
    return n;
  }
  static createByRGBA(e, n, t, a) {
    let r = new yp();
    r.r = e | 0;
    r.g = n | 0;
    r.b = t | 0;
    r.a = a | 0;
    r._loadUINT32();
    r._loadQuadruplet();
    return r;
  }
  static createByUint32(e) {
    let n = new yp();
    n.uint32 = e >>> 0;
    n._loadRGBA();
    n._loadQuadruplet();
    return n;
  }
  from(e) {
    this.r = e.r;
    this.g = e.g;
    this.b = e.b;
    this.a = e.a;
    this.uint32 = e.uint32;
    this.rgba[0] = e.r;
    this.rgba[1] = e.g;
    this.rgba[2] = e.b;
    this.rgba[3] = e.a;
  }
  getLuminosity(e) {
    let n = this.r;
    let t = this.g;
    let a = this.b;
    if (e) {
      n = Math.min(255, 255 - this.a + this.a * n / 255);
      t = Math.min(255, 255 - this.a + this.a * t / 255);
      a = Math.min(255, 255 - this.a + this.a * a / 255);
    }
    return n * 0.2126 + t * 0.7152 + a * 0.0722;
  }
  _loadUINT32() {
    this.uint32 = (this.a << 24 | this.b << 16 | this.g << 8 | this.r) >>> 0;
  }
  _loadRGBA() {
    this.r = this.uint32 & 255;
    this.g = this.uint32 >>> 8 & 255;
    this.b = this.uint32 >>> 16 & 255;
    this.a = this.uint32 >>> 24 & 255;
  }
  _loadQuadruplet() {
    this.rgba[0] = this.r;
    this.rgba[1] = this.g;
    this.rgba[2] = this.b;
    this.rgba[3] = this.a;
  }
};
var qy = class {
  constructor() {
    vn(this, "_pointArray");
    vn(this, "_width");
    vn(this, "_height");
    this._width = 0;
    this._height = 0;
    this._pointArray = [];
  }
  getWidth() {
    return this._width;
  }
  getHeight() {
    return this._height;
  }
  setWidth(e) {
    this._width = e;
  }
  setHeight(e) {
    this._height = e;
  }
  getPointArray() {
    return this._pointArray;
  }
  clone() {
    let e = new qy();
    e._width = this._width;
    e._height = this._height;
    for (let n = 0, t = this._pointArray.length; n < t; n++) {
      e._pointArray[n] = yp.createByUint32(this._pointArray[n].uint32 | 0);
    }
    return e;
  }
  toUint32Array() {
    let e = this._pointArray.length;
    let n = new Uint32Array(e);
    for (let t = 0; t < e; t++) {
      n[t] = this._pointArray[t].uint32;
    }
    return n;
  }
  toUint8Array() {
    return new Uint8Array(this.toUint32Array().buffer);
  }
  static fromHTMLImageElement(e) {
    let {
      naturalWidth: n,
      naturalHeight: t
    } = e;
    let a = document.createElement("canvas");
    a.width = n;
    a.height = t;
    a.getContext("2d").drawImage(e, 0, 0, n, t, 0, 0, n, t);
    return qy.fromHTMLCanvasElement(a);
  }
  static fromHTMLCanvasElement(e) {
    let {
      width: n,
      height: t
    } = e;
    let r = e.getContext("2d").getImageData(0, 0, n, t);
    return qy.fromImageData(r);
  }
  static fromImageData(e) {
    let {
      width: n,
      height: t
    } = e;
    return qy.fromUint8Array(e.data, n, t);
  }
  static fromUint8Array(e, n, t) {
    switch (Object.prototype.toString.call(e)) {
      case "[object Uint8ClampedArray]":
      case "[object Uint8Array]":
        break;
      default:
        e = new Uint8Array(e);
    }
    let a = new Uint32Array(e.buffer);
    return qy.fromUint32Array(a, n, t);
  }
  static fromUint32Array(e, n, t) {
    let a = new qy();
    a._width = n;
    a._height = t;
    for (let r = 0, o = e.length; r < o; r++) {
      a._pointArray[r] = yp.createByUint32(e[r] | 0);
    }
    return a;
  }
  static fromBuffer(e, n, t) {
    let a = new Uint32Array(e.buffer, e.byteOffset, e.byteLength / Uint32Array.BYTES_PER_ELEMENT);
    return qy.fromUint32Array(a, n, t);
  }
};
var xbn = 10;
var EAe = class {
  constructor() {
    vn(this, "_pointContainer");
    vn(this, "_pointArray", []);
    vn(this, "_i32idx", {});
    this._pointContainer = new qy();
    this._pointContainer.setHeight(1);
    this._pointArray = this._pointContainer.getPointArray();
  }
  add(e) {
    this._pointArray.push(e);
    this._pointContainer.setWidth(this._pointArray.length);
  }
  has(e) {
    for (let n = this._pointArray.length - 1; n >= 0; n--) {
      if (e.uint32 === this._pointArray[n].uint32) {
        return true;
      }
    }
    return false;
  }
  getNearestColor(e, n) {
    return this._pointArray[this._getNearestIndex(e, n) | 0];
  }
  getPointContainer() {
    return this._pointContainer;
  }
  _nearestPointFromCache(e) {
    if (typeof this._i32idx[e] === "number") {
      return this._i32idx[e];
    } else {
      return -1;
    }
  }
  _getNearestIndex(e, n) {
    let t = this._nearestPointFromCache("" + n.uint32);
    if (t >= 0) {
      return t;
    }
    let a = Number.MAX_VALUE;
    t = 0;
    for (let r = 0, o = this._pointArray.length; r < o; r++) {
      let c = this._pointArray[r];
      let s = e.calculateRaw(n.r, n.g, n.b, n.a, c.r, c.g, c.b, c.a);
      if (s < a) {
        a = s;
        t = r;
      }
    }
    this._i32idx[n.uint32] = t;
    return t;
  }
  sort() {
    this._i32idx = {};
    this._pointArray.sort((e, n) => {
      let t = fwe(e.r, e.g, e.b);
      let a = fwe(n.r, n.g, n.b);
      let r = e.r === e.g && e.g === e.b ? 0 : 1 + S9e(t.h, xbn);
      let c = (n.r === n.g && n.g === n.b ? 0 : 1 + S9e(a.h, xbn)) - r;
      if (c) {
        return -c;
      }
      let s = e.getLuminosity(true);
      let A = n.getLuminosity(true);
      if (A - s !== 0) {
        return A - s;
      }
      let l = (a.s * 100 | 0) - (t.s * 100 | 0);
      if (l) {
        return -l;
      }
      return 0;
    });
  }
};
var R9e;
var Tft = class {
  constructor() {
    vn(this, "num", 0);
    vn(this, "cols", []);
  }
};
var efn = class {
  constructor(e, n) {
    vn(this, "_numGroups");
    vn(this, "_minCols");
    vn(this, "_stats");
    vn(this, "_groupsFull");
    this._numGroups = e;
    this._minCols = n;
    this._stats = [];
    for (let t = 0; t <= e; t++) {
      this._stats[t] = new Tft();
    }
    this._groupsFull = 0;
  }
  check(e) {
    if (this._groupsFull === this._numGroups + 1) {
      this.check = () => {};
    }
    let n = e & 255;
    let t = e >>> 8 & 255;
    let a = e >>> 16 & 255;
    let r = n === t && t === a ? 0 : 1 + S9e(fwe(n, t, a).h, this._numGroups);
    let o = this._stats[r];
    let c = this._minCols;
    o.num++;
    if (o.num > c) {
      return;
    }
    if (o.num === c) {
      this._groupsFull++;
    }
    if (o.num <= c) {
      this._stats[r].cols.push(e);
    }
  }
  injectIntoDictionary(e) {
    for (let n = 0; n <= this._numGroups; n++) {
      if (this._stats[n].num <= this._minCols) {
        this._stats[n].cols.forEach(t => {
          if (!e[t]) {
            e[t] = 1;
          } else {
            e[t]++;
          }
        });
      }
    }
  }
  injectIntoArray(e) {
    for (let n = 0; n <= this._numGroups; n++) {
      if (this._stats[n].num <= this._minCols) {
        this._stats[n].cols.forEach(t => {
          if (e.indexOf(t) === -1) {
            e.push(t);
          }
        });
      }
    }
  }
};
var nfn = class {
  constructor(e, n) {
    vn(this, "progress");
    vn(this, "_step");
    vn(this, "_range");
    vn(this, "_last");
    vn(this, "_progressRange");
    this._range = e;
    this._progressRange = n;
    this._step = Math.max(1, this._range / (nfn.steps + 1) | 0);
    this._last = -this._step;
    this.progress = 0;
  }
  shouldNotify(e) {
    if (e - this._last >= this._step) {
      this._last = e;
      this.progress = Math.min(this._progressRange * this._last / this._range, this._progressRange);
      return true;
    }
    return false;
  }
};
var Uy;
var NA = 3;
var Wft = class {
  constructor(e) {
    vn(this, "r");
    vn(this, "g");
    vn(this, "b");
    vn(this, "a");
    this.r = this.g = this.b = this.a = e;
  }
  toPoint() {
    return yp.createByRGBA(this.r >> NA, this.g >> NA, this.b >> NA, this.a >> NA);
  }
  subtract(e, n, t, a) {
    this.r -= e | 0;
    this.g -= n | 0;
    this.b -= t | 0;
    this.a -= a | 0;
  }
};
var Ai;
var _o;
var GA = 3;
var Xft = class {
  constructor(e) {
    vn(this, "r");
    vn(this, "g");
    vn(this, "b");
    vn(this, "a");
    this.r = this.g = this.b = this.a = e;
  }
  toPoint() {
    return yp.createByRGBA(this.r >> GA, this.g >> GA, this.b >> GA, this.a >> GA);
  }
  subtract(e, n, t, a) {
    this.r -= e;
    this.g -= n;
    this.b -= t;
    this.a -= a;
  }
};
var li;
var Co;
var _Ae = class {
  constructor(e, n) {
    vn(this, "_method");
    vn(this, "_hueStats");
    vn(this, "_histogram");
    vn(this, "_initColors");
    vn(this, "_minHueCols");
    this._method = e;
    this._minHueCols = n << 2;
    this._initColors = n << 2;
    this._hueStats = new efn(_Ae._hueGroups, this._minHueCols);
    this._histogram = Object.create(null);
  }
  sample(e) {
    switch (this._method) {
      case 1:
        this._colorStats1D(e);
        break;
      case 2:
        this._colorStats2D(e);
        break;
    }
  }
  getImportanceSortedColorsIDXI32() {
    let e = z9e(Object.keys(this._histogram), (t, a) => this._histogram[a] - this._histogram[t]);
    if (e.length === 0) {
      return [];
    }
    let n;
    switch (this._method) {
      case 1:
        let t = Math.min(e.length, this._initColors);
        let a = e[t - 1];
        let r = this._histogram[a];
        n = e.slice(0, t);
        let o = t;
        let c = e.length;
        while (o < c && this._histogram[e[o]] === r) {
          n.push(e[o++]);
        }
        this._hueStats.injectIntoArray(n);
        break;
      case 2:
        n = e;
        break;
      default:
        throw new Error("Incorrect method");
    }
    return n.map(t => +t);
  }
  _colorStats1D(e) {
    let n = this._histogram;
    let t = e.getPointArray();
    let a = t.length;
    for (let r = 0; r < a; r++) {
      let o = t[r].uint32;
      this._hueStats.check(o);
      if (o in n) {
        n[o]++;
      } else {
        n[o] = 1;
      }
    }
  }
  _colorStats2D(e) {
    let n = e.getWidth();
    let t = e.getHeight();
    let a = e.getPointArray();
    let r = _Ae._boxSize[0];
    let o = _Ae._boxSize[1];
    let c = r * o;
    let s = this._makeBoxes(n, t, r, o);
    let A = this._histogram;
    s.forEach(l => {
      let p = Math.round(l.w * l.h / c) * _Ae._boxPixels;
      if (p < 2) {
        p = 2;
      }
      let g = {};
      this._iterateBox(l, n, b => {
        let f = a[b].uint32;
        this._hueStats.check(f);
        if (f in A) {
          A[f]++;
        } else if (f in g) {
          if (++g[f] >= p) {
            A[f] = g[f];
          }
        } else {
          g[f] = 1;
        }
      });
    });
    this._hueStats.injectIntoDictionary(A);
  }
  _iterateBox(e, n, t) {
    let a = e;
    let r = a.y * n + a.x;
    let o = (a.y + a.h - 1) * n + (a.x + a.w - 1);
    let c = n - a.w + 1;
    let s = 0;
    let A = r;
    do {
      t.call(this, A);
      A += ++s % a.w === 0 ? c : 1;
    } while (A <= o);
  }
  _makeBoxes(e, n, t, a) {
    let r = e % t;
    let o = n % a;
    let c = e - r;
    let s = n - o;
    let A = [];
    for (let l = 0; l < n; l += a) {
      for (let p = 0; p < e; p += t) {
        A.push({
          x: p,
          y: l,
          w: p === c ? r : t,
          h: l === s ? o : a
        });
      }
    }
    return A;
  }
};
var QAe;
var Vft = class {
  constructor(e, n, t) {
    vn(this, "index");
    vn(this, "color");
    vn(this, "distance");
    this.index = e;
    this.color = n;
    this.distance = t;
  }
};
var tfn;
var afn = class {
  constructor() {
    vn(this, "redMinimum");
    vn(this, "redMaximum");
    vn(this, "greenMinimum");
    vn(this, "greenMaximum");
    vn(this, "blueMinimum");
    vn(this, "blueMaximum");
    vn(this, "volume");
    vn(this, "alphaMinimum");
    vn(this, "alphaMaximum");
  }
};
var Fa;
var kW;
var eht;
var wwe = class {
  quantizeSync(e, n) {
    for (let t of this.quantize(e, n)) {
      if (t.pointContainer) {
        return t.pointContainer;
      }
    }
    throw new Error("unreachable");
  }
};
var ifn;
var rfn;
var Ub;
var H9e;
var tht;
var aht = 0.01;
var iht = 0.03;
var Hoa;
var Afn = G(() => {
  Fbn = Object.defineProperty;
  jft = {};
  jy(jft, {
    bt709: () => $bn
  });
  $bn = {};
  jy($bn, {
    Y: () => Nbn,
    x: () => Gbn,
    y: () => Lbn
  });
  Nbn = (e => {
    e[e.RED = 0.2126] = "RED";
    e[e.GREEN = 0.7152] = "GREEN";
    e[e.BLUE = 0.0722] = "BLUE";
    e[e.WHITE = 1] = "WHITE";
    return e;
  })(Nbn || {});
  Gbn = (e => {
    e[e.RED = 0.64] = "RED";
    e[e.GREEN = 0.3] = "GREEN";
    e[e.BLUE = 0.15] = "BLUE";
    e[e.WHITE = 0.3127] = "WHITE";
    return e;
  })(Gbn || {});
  Lbn = (e => {
    e[e.RED = 0.33] = "RED";
    e[e.GREEN = 0.6] = "GREEN";
    e[e.BLUE = 0.06] = "BLUE";
    e[e.WHITE = 0.329] = "WHITE";
    return e;
  })(Lbn || {});
  Uft = {};
  jy(Uft, {
    lab2rgb: () => Jft,
    lab2xyz: () => zbn,
    rgb2hsl: () => fwe,
    rgb2lab: () => CAe,
    rgb2xyz: () => Mbn,
    xyz2lab: () => Sbn,
    xyz2rgb: () => Rbn
  });
  qbn = {};
  jy(qbn, {
    degrees2radians: () => OC,
    inRange0to255: () => hp,
    inRange0to255Rounded: () => Om,
    intInRange: () => Sft,
    max3: () => jbn,
    min3: () => Ubn,
    stableSort: () => z9e
  });
  Kft = {};
  jy(Kft, {
    AbstractDistanceCalculator: () => C6,
    AbstractEuclidean: () => hwe,
    AbstractManhattan: () => ywe,
    CIE94GraphicArts: () => Obn,
    CIE94Textiles: () => Ybn,
    CIEDE2000: () => yd,
    CMetric: () => Zbn,
    Euclidean: () => Jbn,
    EuclideanBT709: () => Kbn,
    EuclideanBT709NoAlpha: () => Pbn,
    Manhattan: () => Tbn,
    ManhattanBT709: () => Xbn,
    ManhattanNommyde: () => Wbn,
    PNGQuant: () => Vbn
  });
  Hbn = class extends C6 {
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = CAe(hp(e * this._whitePoint.r), hp(n * this._whitePoint.g), hp(t * this._whitePoint.b));
      let l = CAe(hp(r * this._whitePoint.r), hp(o * this._whitePoint.g), hp(c * this._whitePoint.b));
      let p = A.L - l.L;
      let g = A.a - l.a;
      let b = A.b - l.b;
      let f = Math.sqrt(A.a * A.a + A.b * A.b);
      let h = Math.sqrt(l.a * l.a + l.b * l.b);
      let y = f - h;
      let w = g * g + b * b - y * y;
      w = w < 0 ? 0 : Math.sqrt(w);
      let C = (s - a) * this._whitePoint.a * this._kA;
      return Math.sqrt((p / this._Kl) ** 2 + (y / (1 + this._K1 * f)) ** 2 + (w / (1 + this._K2 * f)) ** 2 + C ** 2);
    }
  };
  Ybn = class extends Hbn {
    _setDefaults() {
      this._Kl = 2;
      this._K1 = 0.048;
      this._K2 = 0.014;
      this._kA = 0.049019607843137254;
    }
  };
  Obn = class extends Hbn {
    _setDefaults() {
      this._Kl = 1;
      this._K1 = 0.045;
      this._K2 = 0.015;
      this._kA = 0.09803921568627451;
    }
  };
  co = class extends C6 {
    _setDefaults() {}
    static _calculatehp(e, n) {
      let t = Math.atan2(e, n);
      if (t >= 0) {
        return t;
      }
      return t + co._deg360InRad;
    }
    static _calculateRT(e, n) {
      let t = n ** 7;
      let a = Math.sqrt(t / (t + co._pow25to7)) * 2;
      let r = co._deg30InRad * Math.exp(-(((e - co._deg275InRad) / co._deg25InRad) ** 2));
      return -Math.sin(r * 2) * a;
    }
    static _calculateT(e) {
      return 1 - Math.cos(e - co._deg30InRad) * 0.17 + Math.cos(e * 2) * 0.24 + Math.cos(e * 3 + co._deg6InRad) * 0.32 - Math.cos(e * 4 - co._deg63InRad) * 0.2;
    }
    static _calculate_ahp(e, n, t, a) {
      let r = t + a;
      if (e === 0) {
        return r;
      }
      if (n <= co._deg180InRad) {
        return r / 2;
      }
      if (r < co._deg360InRad) {
        return (r + co._deg360InRad) / 2;
      }
      return (r - co._deg360InRad) / 2;
    }
    static _calculate_dHp(e, n, t, a) {
      let r;
      if (e === 0) {
        r = 0;
      } else if (n <= co._deg180InRad) {
        r = t - a;
      } else if (t <= a) {
        r = t - a + co._deg360InRad;
      } else {
        r = t - a - co._deg360InRad;
      }
      return Math.sqrt(e) * 2 * Math.sin(r / 2);
    }
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = CAe(hp(e * this._whitePoint.r), hp(n * this._whitePoint.g), hp(t * this._whitePoint.b));
      let l = CAe(hp(r * this._whitePoint.r), hp(o * this._whitePoint.g), hp(c * this._whitePoint.b));
      let p = (s - a) * this._whitePoint.a * co._kA;
      let g = this.calculateRawInLab(A, l);
      return Math.sqrt(g + p * p);
    }
    calculateRawInLab(e, n) {
      let {
        L: t,
        a,
        b: r
      } = e;
      let o = n.L;
      let c = n.a;
      let s = n.b;
      let A = Math.sqrt(a * a + r * r);
      let l = Math.sqrt(c * c + s * s);
      let p = ((A + l) / 2) ** 7;
      let g = (1 - Math.sqrt(p / (p + co._pow25to7))) * 0.5;
      let b = (1 + g) * a;
      let f = (1 + g) * c;
      let h = Math.sqrt(b * b + r * r);
      let y = Math.sqrt(f * f + s * s);
      let w = h * y;
      let C = co._calculatehp(r, b);
      let Q = co._calculatehp(s, f);
      let I = Math.abs(C - Q);
      let M = o - t;
      let v = y - h;
      let F = co._calculate_dHp(w, I, Q, C);
      let E = co._calculate_ahp(w, I, C, Q);
      let z = co._calculateT(E);
      let U = (h + y) / 2;
      let Z = ((t + o) / 2 - 50) ** 2;
      let Y = 1 + Z * 0.015 / Math.sqrt(20 + Z);
      let O = 1 + U * 0.045;
      let H = 1 + z * 0.015 * U;
      let j = co._calculateRT(E, U);
      let R = M / Y;
      let V = v / O;
      let oe = F / H;
      return R ** 2 + V ** 2 + oe ** 2 + j * V * oe;
    }
  };
  yd = co;
  vn(yd, "_kA", 0.09803921568627451);
  vn(yd, "_pow25to7", 6103515625);
  vn(yd, "_deg360InRad", OC(360));
  vn(yd, "_deg180InRad", OC(180));
  vn(yd, "_deg30InRad", OC(30));
  vn(yd, "_deg6InRad", OC(6));
  vn(yd, "_deg63InRad", OC(63));
  vn(yd, "_deg275InRad", OC(275));
  vn(yd, "_deg25InRad", OC(25));
  Zbn = class extends C6 {
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = (e + r) / 2 * this._whitePoint.r;
      let l = (e - r) * this._whitePoint.r;
      let p = (n - o) * this._whitePoint.g;
      let g = (t - c) * this._whitePoint.b;
      let b = ((512 + A) * l * l >> 8) + p * 4 * p + ((767 - A) * g * g >> 8);
      let f = (s - a) * this._whitePoint.a;
      return Math.sqrt(b + f * f);
    }
    _setDefaults() {}
  };
  hwe = class extends C6 {
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = r - e;
      let l = o - n;
      let p = c - t;
      let g = s - a;
      return Math.sqrt(this._kR * A * A + this._kG * l * l + this._kB * p * p + this._kA * g * g);
    }
  };
  Jbn = class extends hwe {
    _setDefaults() {
      this._kR = 1;
      this._kG = 1;
      this._kB = 1;
      this._kA = 1;
    }
  };
  Kbn = class extends hwe {
    _setDefaults() {
      this._kR = 0.2126;
      this._kG = 0.7152;
      this._kB = 0.0722;
      this._kA = 1;
    }
  };
  Pbn = class extends hwe {
    _setDefaults() {
      this._kR = 0.2126;
      this._kG = 0.7152;
      this._kB = 0.0722;
      this._kA = 0;
    }
  };
  ywe = class extends C6 {
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = r - e;
      let l = o - n;
      let p = c - t;
      let g = s - a;
      if (A < 0) {
        A = 0 - A;
      }
      if (l < 0) {
        l = 0 - l;
      }
      if (p < 0) {
        p = 0 - p;
      }
      if (g < 0) {
        g = 0 - g;
      }
      return this._kR * A + this._kG * l + this._kB * p + this._kA * g;
    }
  };
  Tbn = class extends ywe {
    _setDefaults() {
      this._kR = 1;
      this._kG = 1;
      this._kB = 1;
      this._kA = 1;
    }
  };
  Wbn = class extends ywe {
    _setDefaults() {
      this._kR = 0.4984;
      this._kG = 0.8625;
      this._kB = 0.2979;
      this._kA = 1;
    }
  };
  Xbn = class extends ywe {
    _setDefaults() {
      this._kR = 0.2126;
      this._kG = 0.7152;
      this._kB = 0.0722;
      this._kA = 1;
    }
  };
  Vbn = class extends C6 {
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = (s - a) * this._whitePoint.a;
      return this._colordifferenceCh(e * this._whitePoint.r, r * this._whitePoint.r, A) + this._colordifferenceCh(n * this._whitePoint.g, o * this._whitePoint.g, A) + this._colordifferenceCh(t * this._whitePoint.b, c * this._whitePoint.b, A);
    }
    _colordifferenceCh(e, n, t) {
      let a = e - n;
      let r = a + t;
      return a * a + r * r;
    }
    _setDefaults() {}
  };
  Pft = {};
  jy(Pft, {
    AbstractPaletteQuantizer: () => kAe,
    ColorHistogram: () => QAe,
    NeuQuant: () => _o,
    NeuQuantFloat: () => Co,
    RGBQuant: () => tfn,
    WuColorCube: () => afn,
    WuQuant: () => kW
  });
  R9e = {};
  jy(R9e, {
    HueStatistics: () => efn,
    Palette: () => EAe,
    Point: () => yp,
    PointContainer: () => qy,
    ProgressTracker: () => Uy,
    arithmetic: () => qbn
  });
  Uy = nfn;
  vn(Uy, "steps", 100);
  Ai = class extends kAe {
    constructor(e, n = 256) {
      super();
      vn(this, "_pointArray");
      vn(this, "_networkSize");
      vn(this, "_network");
      vn(this, "_sampleFactor");
      vn(this, "_radPower");
      vn(this, "_freq");
      vn(this, "_bias");
      vn(this, "_distance");
      this._distance = e;
      this._pointArray = [];
      this._sampleFactor = 1;
      this._networkSize = n;
      this._distance.setWhitePoint(255 << NA, 255 << NA, 255 << NA, 255 << NA);
    }
    sample(e) {
      this._pointArray = this._pointArray.concat(e.getPointArray());
    }
    *quantize() {
      this._init();
      yield* this._learn();
      yield {
        palette: this._buildPalette(),
        progress: 100
      };
    }
    _init() {
      this._freq = [];
      this._bias = [];
      this._radPower = [];
      this._network = [];
      for (let e = 0; e < this._networkSize; e++) {
        this._network[e] = new Wft((e << NA + 8) / this._networkSize | 0);
        this._freq[e] = Ai._initialBias / this._networkSize | 0;
        this._bias[e] = 0;
      }
    }
    *_learn() {
      let e = this._sampleFactor;
      let n = this._pointArray.length;
      if (n < Ai._minpicturebytes) {
        e = 1;
      }
      let t = 30 + (e - 1) / 3 | 0;
      let a = n / e | 0;
      let r = a / Ai._nCycles | 0;
      let o = Ai._initAlpha;
      let c = (this._networkSize >> 3) * Ai._radiusBias;
      let s = c >> Ai._radiusBiasShift;
      if (s <= 1) {
        s = 0;
      }
      for (let p = 0; p < s; p++) {
        this._radPower[p] = o * ((s * s - p * p) * Ai._radBias / (s * s)) >>> 0;
      }
      let A;
      if (n < Ai._minpicturebytes) {
        A = 1;
      } else if (n % Ai._prime1 !== 0) {
        A = Ai._prime1;
      } else if (n % Ai._prime2 !== 0) {
        A = Ai._prime2;
      } else if (n % Ai._prime3 !== 0) {
        A = Ai._prime3;
      } else {
        A = Ai._prime4;
      }
      let l = new Uy(a, 99);
      for (let p = 0, g = 0; p < a;) {
        if (l.shouldNotify(p)) {
          yield {
            progress: l.progress
          };
        }
        let b = this._pointArray[g];
        let f = b.b << NA;
        let h = b.g << NA;
        let y = b.r << NA;
        let w = b.a << NA;
        let C = this._contest(f, h, y, w);
        this._alterSingle(o, C, f, h, y, w);
        if (s !== 0) {
          this._alterNeighbour(s, C, f, h, y, w);
        }
        g += A;
        if (g >= n) {
          g -= n;
        }
        p++;
        if (r === 0) {
          r = 1;
        }
        if (p % r === 0) {
          o -= o / t | 0;
          c -= c / Ai._radiusDecrease | 0;
          s = c >> Ai._radiusBiasShift;
          if (s <= 1) {
            s = 0;
          }
          for (let Q = 0; Q < s; Q++) {
            this._radPower[Q] = o * ((s * s - Q * Q) * Ai._radBias / (s * s)) >>> 0;
          }
        }
      }
    }
    _buildPalette() {
      let e = new EAe();
      this._network.forEach(n => {
        e.add(n.toPoint());
      });
      e.sort();
      return e;
    }
    _alterNeighbour(e, n, t, a, r, o) {
      let c = n - e;
      if (c < -1) {
        c = -1;
      }
      let s = n + e;
      if (s > this._networkSize) {
        s = this._networkSize;
      }
      let A = n + 1;
      let l = n - 1;
      let p = 1;
      while (A < s || l > c) {
        let g = this._radPower[p++] / Ai._alphaRadBias;
        if (A < s) {
          let b = this._network[A++];
          b.subtract(g * (b.r - r), g * (b.g - a), g * (b.b - t), g * (b.a - o));
        }
        if (l > c) {
          let b = this._network[l--];
          b.subtract(g * (b.r - r), g * (b.g - a), g * (b.b - t), g * (b.a - o));
        }
      }
    }
    _alterSingle(e, n, t, a, r, o) {
      e /= Ai._initAlpha;
      let c = this._network[n];
      c.subtract(e * (c.r - r), e * (c.g - a), e * (c.b - t), e * (c.a - o));
    }
    _contest(e, n, t, a) {
      let r = 1020 << NA;
      let o = 2147483647;
      let c = o;
      let s = -1;
      let A = s;
      for (let l = 0; l < this._networkSize; l++) {
        let p = this._network[l];
        let g = this._distance.calculateNormalized(p, {
          r: t,
          g: n,
          b: e,
          a
        }) * r | 0;
        if (g < o) {
          o = g;
          s = l;
        }
        let b = g - (this._bias[l] >> Ai._initialBiasShift - NA);
        if (b < c) {
          c = b;
          A = l;
        }
        let f = this._freq[l] >> Ai._betaShift;
        this._freq[l] -= f;
        this._bias[l] += f << Ai._gammaShift;
      }
      this._freq[s] += Ai._beta;
      this._bias[s] -= Ai._betaGamma;
      return A;
    }
  };
  _o = Ai;
  vn(_o, "_prime1", 499);
  vn(_o, "_prime2", 491);
  vn(_o, "_prime3", 487);
  vn(_o, "_prime4", 503);
  vn(_o, "_minpicturebytes", Ai._prime4);
  vn(_o, "_nCycles", 100);
  vn(_o, "_initialBiasShift", 16);
  vn(_o, "_initialBias", 1 << Ai._initialBiasShift);
  vn(_o, "_gammaShift", 10);
  vn(_o, "_betaShift", 10);
  vn(_o, "_beta", Ai._initialBias >> Ai._betaShift);
  vn(_o, "_betaGamma", Ai._initialBias << Ai._gammaShift - Ai._betaShift);
  vn(_o, "_radiusBiasShift", 6);
  vn(_o, "_radiusBias", 1 << Ai._radiusBiasShift);
  vn(_o, "_radiusDecrease", 30);
  vn(_o, "_alphaBiasShift", 10);
  vn(_o, "_initAlpha", 1 << Ai._alphaBiasShift);
  vn(_o, "_radBiasShift", 8);
  vn(_o, "_radBias", 1 << Ai._radBiasShift);
  vn(_o, "_alphaRadBiasShift", Ai._alphaBiasShift + Ai._radBiasShift);
  vn(_o, "_alphaRadBias", 1 << Ai._alphaRadBiasShift);
  li = class extends kAe {
    constructor(e, n = 256) {
      super();
      vn(this, "_pointArray");
      vn(this, "_networkSize");
      vn(this, "_network");
      vn(this, "_sampleFactor");
      vn(this, "_radPower");
      vn(this, "_freq");
      vn(this, "_bias");
      vn(this, "_distance");
      this._distance = e;
      this._pointArray = [];
      this._sampleFactor = 1;
      this._networkSize = n;
      this._distance.setWhitePoint(255 << GA, 255 << GA, 255 << GA, 255 << GA);
    }
    sample(e) {
      this._pointArray = this._pointArray.concat(e.getPointArray());
    }
    *quantize() {
      this._init();
      yield* this._learn();
      yield {
        palette: this._buildPalette(),
        progress: 100
      };
    }
    _init() {
      this._freq = [];
      this._bias = [];
      this._radPower = [];
      this._network = [];
      for (let e = 0; e < this._networkSize; e++) {
        this._network[e] = new Xft((e << GA + 8) / this._networkSize);
        this._freq[e] = li._initialBias / this._networkSize;
        this._bias[e] = 0;
      }
    }
    *_learn() {
      let e = this._sampleFactor;
      let n = this._pointArray.length;
      if (n < li._minpicturebytes) {
        e = 1;
      }
      let t = 30 + (e - 1) / 3;
      let a = n / e;
      let r = a / li._nCycles | 0;
      let o = li._initAlpha;
      let c = (this._networkSize >> 3) * li._radiusBias;
      let s = c >> li._radiusBiasShift;
      if (s <= 1) {
        s = 0;
      }
      for (let p = 0; p < s; p++) {
        this._radPower[p] = o * ((s * s - p * p) * li._radBias / (s * s));
      }
      let A;
      if (n < li._minpicturebytes) {
        A = 1;
      } else if (n % li._prime1 !== 0) {
        A = li._prime1;
      } else if (n % li._prime2 !== 0) {
        A = li._prime2;
      } else if (n % li._prime3 !== 0) {
        A = li._prime3;
      } else {
        A = li._prime4;
      }
      let l = new Uy(a, 99);
      for (let p = 0, g = 0; p < a;) {
        if (l.shouldNotify(p)) {
          yield {
            progress: l.progress
          };
        }
        let b = this._pointArray[g];
        let f = b.b << GA;
        let h = b.g << GA;
        let y = b.r << GA;
        let w = b.a << GA;
        let C = this._contest(f, h, y, w);
        this._alterSingle(o, C, f, h, y, w);
        if (s !== 0) {
          this._alterNeighbour(s, C, f, h, y, w);
        }
        g += A;
        if (g >= n) {
          g -= n;
        }
        p++;
        if (r === 0) {
          r = 1;
        }
        if (p % r === 0) {
          o -= o / t;
          c -= c / li._radiusDecrease;
          s = c >> li._radiusBiasShift;
          if (s <= 1) {
            s = 0;
          }
          for (let Q = 0; Q < s; Q++) {
            this._radPower[Q] = o * ((s * s - Q * Q) * li._radBias / (s * s));
          }
        }
      }
    }
    _buildPalette() {
      let e = new EAe();
      this._network.forEach(n => {
        e.add(n.toPoint());
      });
      e.sort();
      return e;
    }
    _alterNeighbour(e, n, t, a, r, o) {
      let c = n - e;
      if (c < -1) {
        c = -1;
      }
      let s = n + e;
      if (s > this._networkSize) {
        s = this._networkSize;
      }
      let A = n + 1;
      let l = n - 1;
      let p = 1;
      while (A < s || l > c) {
        let g = this._radPower[p++] / li._alphaRadBias;
        if (A < s) {
          let b = this._network[A++];
          b.subtract(g * (b.r - r), g * (b.g - a), g * (b.b - t), g * (b.a - o));
        }
        if (l > c) {
          let b = this._network[l--];
          b.subtract(g * (b.r - r), g * (b.g - a), g * (b.b - t), g * (b.a - o));
        }
      }
    }
    _alterSingle(e, n, t, a, r, o) {
      e /= li._initAlpha;
      let c = this._network[n];
      c.subtract(e * (c.r - r), e * (c.g - a), e * (c.b - t), e * (c.a - o));
    }
    _contest(e, n, t, a) {
      let r = 1020 << GA;
      let o = 2147483647;
      let c = o;
      let s = -1;
      let A = s;
      for (let l = 0; l < this._networkSize; l++) {
        let p = this._network[l];
        let g = this._distance.calculateNormalized(p, {
          r: t,
          g: n,
          b: e,
          a
        }) * r;
        if (g < o) {
          o = g;
          s = l;
        }
        let b = g - (this._bias[l] >> li._initialBiasShift - GA);
        if (b < c) {
          c = b;
          A = l;
        }
        let f = this._freq[l] >> li._betaShift;
        this._freq[l] -= f;
        this._bias[l] += f << li._gammaShift;
      }
      this._freq[s] += li._beta;
      this._bias[s] -= li._betaGamma;
      return A;
    }
  };
  Co = li;
  vn(Co, "_prime1", 499);
  vn(Co, "_prime2", 491);
  vn(Co, "_prime3", 487);
  vn(Co, "_prime4", 503);
  vn(Co, "_minpicturebytes", li._prime4);
  vn(Co, "_nCycles", 100);
  vn(Co, "_initialBiasShift", 16);
  vn(Co, "_initialBias", 1 << li._initialBiasShift);
  vn(Co, "_gammaShift", 10);
  vn(Co, "_betaShift", 10);
  vn(Co, "_beta", li._initialBias >> li._betaShift);
  vn(Co, "_betaGamma", li._initialBias << li._gammaShift - li._betaShift);
  vn(Co, "_radiusBiasShift", 6);
  vn(Co, "_radiusBias", 1 << li._radiusBiasShift);
  vn(Co, "_radiusDecrease", 30);
  vn(Co, "_alphaBiasShift", 10);
  vn(Co, "_initAlpha", 1 << li._alphaBiasShift);
  vn(Co, "_radBiasShift", 8);
  vn(Co, "_radBias", 1 << li._radBiasShift);
  vn(Co, "_alphaRadBiasShift", li._alphaBiasShift + li._radBiasShift);
  vn(Co, "_alphaRadBias", 1 << li._alphaRadBiasShift);
  QAe = _Ae;
  vn(QAe, "_boxSize", [64, 64]);
  vn(QAe, "_boxPixels", 2);
  vn(QAe, "_hueGroups", 10);
  tfn = class extends kAe {
    constructor(e, n = 256, t = 2) {
      super();
      vn(this, "_colors");
      vn(this, "_initialDistance");
      vn(this, "_distanceIncrement");
      vn(this, "_histogram");
      vn(this, "_distance");
      this._distance = e;
      this._colors = n;
      this._histogram = new QAe(t, n);
      this._initialDistance = 0.01;
      this._distanceIncrement = 0.005;
    }
    sample(e) {
      this._histogram.sample(e);
    }
    *quantize() {
      let e = this._histogram.getImportanceSortedColorsIDXI32();
      if (e.length === 0) {
        throw new Error("No colors in image");
      }
      yield* this._buildPalette(e);
    }
    *_buildPalette(e) {
      let n = new EAe();
      let t = n.getPointContainer().getPointArray();
      let a = new Array(e.length);
      for (let p = 0; p < e.length; p++) {
        t.push(yp.createByUint32(e[p]));
        a[p] = 1;
      }
      let r = t.length;
      let o = [];
      let c = r;
      let s = this._initialDistance;
      let A = new Uy(c - this._colors, 99);
      while (c > this._colors) {
        o.length = 0;
        for (let p = 0; p < r; p++) {
          if (A.shouldNotify(r - c)) {
            yield {
              progress: A.progress
            };
          }
          if (a[p] === 0) {
            continue;
          }
          let g = t[p];
          for (let b = p + 1; b < r; b++) {
            if (a[b] === 0) {
              continue;
            }
            let f = t[b];
            let h = this._distance.calculateNormalized(g, f);
            if (h < s) {
              o.push(new Vft(b, f, h));
              a[b] = 0;
              c--;
            }
          }
        }
        s += c > this._colors * 3 ? this._initialDistance : this._distanceIncrement;
      }
      if (c < this._colors) {
        z9e(o, (g, b) => b.distance - g.distance);
        let p = 0;
        while (c < this._colors && p < o.length) {
          let g = o[p];
          a[g.index] = 1;
          c++;
          p++;
        }
      }
      let l = t.length;
      for (let p = l - 1; p >= 0; p--) {
        if (a[p] === 0) {
          if (p !== l - 1) {
            t[p] = t[l - 1];
          }
          --l;
        }
      }
      t.length = l;
      n.sort();
      yield {
        palette: n,
        progress: 100
      };
    }
  };
  Fa = class extends kAe {
    constructor(e, n = 256, t = 5) {
      super();
      vn(this, "_reds");
      vn(this, "_greens");
      vn(this, "_blues");
      vn(this, "_alphas");
      vn(this, "_sums");
      vn(this, "_weights");
      vn(this, "_momentsRed");
      vn(this, "_momentsGreen");
      vn(this, "_momentsBlue");
      vn(this, "_momentsAlpha");
      vn(this, "_moments");
      vn(this, "_table");
      vn(this, "_pixels");
      vn(this, "_cubes");
      vn(this, "_colors");
      vn(this, "_significantBitsPerChannel");
      vn(this, "_maxSideIndex");
      vn(this, "_alphaMaxSideIndex");
      vn(this, "_sideSize");
      vn(this, "_alphaSideSize");
      vn(this, "_distance");
      this._distance = e;
      this._setQuality(t);
      this._initialize(n);
    }
    sample(e) {
      let n = e.getPointArray();
      for (let t = 0, a = n.length; t < a; t++) {
        this._addColor(n[t]);
      }
      this._pixels = this._pixels.concat(n);
    }
    *quantize() {
      yield* this._preparePalette();
      let e = new EAe();
      for (let n = 0; n < this._colors; n++) {
        if (this._sums[n] > 0) {
          let t = this._sums[n];
          let a = this._reds[n] / t;
          let r = this._greens[n] / t;
          let o = this._blues[n] / t;
          let c = this._alphas[n] / t;
          let s = yp.createByRGBA(a | 0, r | 0, o | 0, c | 0);
          e.add(s);
        }
      }
      e.sort();
      yield {
        palette: e,
        progress: 100
      };
    }
    *_preparePalette() {
      yield* this._calculateMoments();
      let e = 0;
      let n = yW(this._colors);
      for (let c = 1; c < this._colors; ++c) {
        if (this._cut(this._cubes[e], this._cubes[c])) {
          n[e] = this._cubes[e].volume > 1 ? this._calculateVariance(this._cubes[e]) : 0;
          n[c] = this._cubes[c].volume > 1 ? this._calculateVariance(this._cubes[c]) : 0;
        } else {
          n[e] = 0;
          c--;
        }
        e = 0;
        let s = n[0];
        for (let A = 1; A <= c; ++A) {
          if (n[A] > s) {
            s = n[A];
            e = A;
          }
        }
        if (s <= 0) {
          this._colors = c + 1;
          break;
        }
      }
      let t = [];
      let a = [];
      let r = [];
      let o = [];
      for (let c = 0; c < this._colors; ++c) {
        let s = Fa._volume(this._cubes[c], this._weights);
        if (s > 0) {
          t[c] = Fa._volume(this._cubes[c], this._momentsRed) / s | 0;
          a[c] = Fa._volume(this._cubes[c], this._momentsGreen) / s | 0;
          r[c] = Fa._volume(this._cubes[c], this._momentsBlue) / s | 0;
          o[c] = Fa._volume(this._cubes[c], this._momentsAlpha) / s | 0;
        } else {
          t[c] = 0;
          a[c] = 0;
          r[c] = 0;
          o[c] = 0;
        }
      }
      this._reds = yW(this._colors + 1);
      this._greens = yW(this._colors + 1);
      this._blues = yW(this._colors + 1);
      this._alphas = yW(this._colors + 1);
      this._sums = yW(this._colors + 1);
      for (let c = 0, s = this._pixels.length; c < s; c++) {
        let A = this._pixels[c];
        let l = -1;
        let p = -1;
        let g = Number.MAX_VALUE;
        for (let b = 0; b < this._colors; b++) {
          let f = t[b];
          let h = a[b];
          let y = r[b];
          let w = o[b];
          let C = this._distance.calculateRaw(f, h, y, w, A.r, A.g, A.b, A.a);
          if (C < g) {
            g = C;
            p = b;
          }
        }
        this._reds[p] += A.r;
        this._greens[p] += A.g;
        this._blues[p] += A.b;
        this._alphas[p] += A.a;
        this._sums[p]++;
      }
    }
    _addColor(e) {
      let n = 8 - this._significantBitsPerChannel;
      let t = (e.r >> n) + 1;
      let a = (e.g >> n) + 1;
      let r = (e.b >> n) + 1;
      let o = (e.a >> n) + 1;
      this._weights[o][t][a][r]++;
      this._momentsRed[o][t][a][r] += e.r;
      this._momentsGreen[o][t][a][r] += e.g;
      this._momentsBlue[o][t][a][r] += e.b;
      this._momentsAlpha[o][t][a][r] += e.a;
      this._moments[o][t][a][r] += this._table[e.r] + this._table[e.g] + this._table[e.b] + this._table[e.a];
    }
    *_calculateMoments() {
      let e = [];
      let n = [];
      let t = [];
      let a = [];
      let r = [];
      let o = [];
      let c = BW(this._sideSize, this._sideSize, this._sideSize);
      let s = BW(this._sideSize, this._sideSize, this._sideSize);
      let A = BW(this._sideSize, this._sideSize, this._sideSize);
      let l = BW(this._sideSize, this._sideSize, this._sideSize);
      let p = BW(this._sideSize, this._sideSize, this._sideSize);
      let g = BW(this._sideSize, this._sideSize, this._sideSize);
      let b = 0;
      let f = new Uy(this._alphaMaxSideIndex * this._maxSideIndex, 99);
      for (let h = 1; h <= this._alphaMaxSideIndex; ++h) {
        _W(c, this._sideSize, this._sideSize, this._sideSize, 0);
        _W(s, this._sideSize, this._sideSize, this._sideSize, 0);
        _W(A, this._sideSize, this._sideSize, this._sideSize, 0);
        _W(l, this._sideSize, this._sideSize, this._sideSize, 0);
        _W(p, this._sideSize, this._sideSize, this._sideSize, 0);
        _W(g, this._sideSize, this._sideSize, this._sideSize, 0);
        for (let y = 1; y <= this._maxSideIndex; ++y, ++b) {
          if (f.shouldNotify(b)) {
            yield {
              progress: f.progress
            };
          }
          CW(e, this._sideSize, 0);
          CW(n, this._sideSize, 0);
          CW(t, this._sideSize, 0);
          CW(a, this._sideSize, 0);
          CW(r, this._sideSize, 0);
          CW(o, this._sideSize, 0);
          for (let w = 1; w <= this._maxSideIndex; ++w) {
            let C = 0;
            let Q = 0;
            let I = 0;
            let M = 0;
            let v = 0;
            let F = 0;
            for (let E = 1; E <= this._maxSideIndex; ++E) {
              C += this._weights[h][y][w][E];
              Q += this._momentsRed[h][y][w][E];
              I += this._momentsGreen[h][y][w][E];
              M += this._momentsBlue[h][y][w][E];
              v += this._momentsAlpha[h][y][w][E];
              F += this._moments[h][y][w][E];
              e[E] += C;
              n[E] += Q;
              t[E] += I;
              a[E] += M;
              r[E] += v;
              o[E] += F;
              c[y][w][E] = c[y - 1][w][E] + e[E];
              s[y][w][E] = s[y - 1][w][E] + n[E];
              A[y][w][E] = A[y - 1][w][E] + t[E];
              l[y][w][E] = l[y - 1][w][E] + a[E];
              p[y][w][E] = p[y - 1][w][E] + r[E];
              g[y][w][E] = g[y - 1][w][E] + o[E];
              this._weights[h][y][w][E] = this._weights[h - 1][y][w][E] + c[y][w][E];
              this._momentsRed[h][y][w][E] = this._momentsRed[h - 1][y][w][E] + s[y][w][E];
              this._momentsGreen[h][y][w][E] = this._momentsGreen[h - 1][y][w][E] + A[y][w][E];
              this._momentsBlue[h][y][w][E] = this._momentsBlue[h - 1][y][w][E] + l[y][w][E];
              this._momentsAlpha[h][y][w][E] = this._momentsAlpha[h - 1][y][w][E] + p[y][w][E];
              this._moments[h][y][w][E] = this._moments[h - 1][y][w][E] + g[y][w][E];
            }
          }
        }
      }
    }
    static _volumeFloat(e, n) {
      return n[e.alphaMaximum][e.redMaximum][e.greenMaximum][e.blueMaximum] - n[e.alphaMaximum][e.redMaximum][e.greenMinimum][e.blueMaximum] - n[e.alphaMaximum][e.redMinimum][e.greenMaximum][e.blueMaximum] + n[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMaximum] - n[e.alphaMinimum][e.redMaximum][e.greenMaximum][e.blueMaximum] + n[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMaximum] + n[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMaximum] - n[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMaximum] - (n[e.alphaMaximum][e.redMaximum][e.greenMaximum][e.blueMinimum] - n[e.alphaMinimum][e.redMaximum][e.greenMaximum][e.blueMinimum] - n[e.alphaMaximum][e.redMaximum][e.greenMinimum][e.blueMinimum] + n[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMinimum] - n[e.alphaMaximum][e.redMinimum][e.greenMaximum][e.blueMinimum] + n[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMinimum] + n[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMinimum] - n[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
    }
    static _volume(e, n) {
      return Fa._volumeFloat(e, n) | 0;
    }
    static _top(e, n, t, a) {
      let r;
      switch (n) {
        case Fa._alpha:
          r = a[t][e.redMaximum][e.greenMaximum][e.blueMaximum] - a[t][e.redMaximum][e.greenMinimum][e.blueMaximum] - a[t][e.redMinimum][e.greenMaximum][e.blueMaximum] + a[t][e.redMinimum][e.greenMinimum][e.blueMaximum] - (a[t][e.redMaximum][e.greenMaximum][e.blueMinimum] - a[t][e.redMaximum][e.greenMinimum][e.blueMinimum] - a[t][e.redMinimum][e.greenMaximum][e.blueMinimum] + a[t][e.redMinimum][e.greenMinimum][e.blueMinimum]);
          break;
        case Fa._red:
          r = a[e.alphaMaximum][t][e.greenMaximum][e.blueMaximum] - a[e.alphaMaximum][t][e.greenMinimum][e.blueMaximum] - a[e.alphaMinimum][t][e.greenMaximum][e.blueMaximum] + a[e.alphaMinimum][t][e.greenMinimum][e.blueMaximum] - (a[e.alphaMaximum][t][e.greenMaximum][e.blueMinimum] - a[e.alphaMaximum][t][e.greenMinimum][e.blueMinimum] - a[e.alphaMinimum][t][e.greenMaximum][e.blueMinimum] + a[e.alphaMinimum][t][e.greenMinimum][e.blueMinimum]);
          break;
        case Fa._green:
          r = a[e.alphaMaximum][e.redMaximum][t][e.blueMaximum] - a[e.alphaMaximum][e.redMinimum][t][e.blueMaximum] - a[e.alphaMinimum][e.redMaximum][t][e.blueMaximum] + a[e.alphaMinimum][e.redMinimum][t][e.blueMaximum] - (a[e.alphaMaximum][e.redMaximum][t][e.blueMinimum] - a[e.alphaMaximum][e.redMinimum][t][e.blueMinimum] - a[e.alphaMinimum][e.redMaximum][t][e.blueMinimum] + a[e.alphaMinimum][e.redMinimum][t][e.blueMinimum]);
          break;
        case Fa._blue:
          r = a[e.alphaMaximum][e.redMaximum][e.greenMaximum][t] - a[e.alphaMaximum][e.redMaximum][e.greenMinimum][t] - a[e.alphaMaximum][e.redMinimum][e.greenMaximum][t] + a[e.alphaMaximum][e.redMinimum][e.greenMinimum][t] - (a[e.alphaMinimum][e.redMaximum][e.greenMaximum][t] - a[e.alphaMinimum][e.redMaximum][e.greenMinimum][t] - a[e.alphaMinimum][e.redMinimum][e.greenMaximum][t] + a[e.alphaMinimum][e.redMinimum][e.greenMinimum][t]);
          break;
        default:
          throw new Error("impossible");
      }
      return r | 0;
    }
    static _bottom(e, n, t) {
      switch (n) {
        case Fa._alpha:
          return -t[e.alphaMinimum][e.redMaximum][e.greenMaximum][e.blueMaximum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMaximum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMaximum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMaximum] - (-t[e.alphaMinimum][e.redMaximum][e.greenMaximum][e.blueMinimum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMinimum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMinimum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
        case Fa._red:
          return -t[e.alphaMaximum][e.redMinimum][e.greenMaximum][e.blueMaximum] + t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMaximum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMaximum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMaximum] - (-t[e.alphaMaximum][e.redMinimum][e.greenMaximum][e.blueMinimum] + t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMinimum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMinimum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
        case Fa._green:
          return -t[e.alphaMaximum][e.redMaximum][e.greenMinimum][e.blueMaximum] + t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMaximum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMaximum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMaximum] - (-t[e.alphaMaximum][e.redMaximum][e.greenMinimum][e.blueMinimum] + t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMinimum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMinimum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
        case Fa._blue:
          return -t[e.alphaMaximum][e.redMaximum][e.greenMaximum][e.blueMinimum] + t[e.alphaMaximum][e.redMaximum][e.greenMinimum][e.blueMinimum] + t[e.alphaMaximum][e.redMinimum][e.greenMaximum][e.blueMinimum] - t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMinimum] - (-t[e.alphaMinimum][e.redMaximum][e.greenMaximum][e.blueMinimum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMinimum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMinimum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
        default:
          return 0;
      }
    }
    _calculateVariance(e) {
      let n = Fa._volume(e, this._momentsRed);
      let t = Fa._volume(e, this._momentsGreen);
      let a = Fa._volume(e, this._momentsBlue);
      let r = Fa._volume(e, this._momentsAlpha);
      let o = Fa._volumeFloat(e, this._moments);
      let c = Fa._volume(e, this._weights);
      let s = n * n + t * t + a * a + r * r;
      return o - s / c;
    }
    _maximize(e, n, t, a, r, o, c, s, A) {
      let l = Fa._bottom(e, n, this._momentsRed) | 0;
      let p = Fa._bottom(e, n, this._momentsGreen) | 0;
      let g = Fa._bottom(e, n, this._momentsBlue) | 0;
      let b = Fa._bottom(e, n, this._momentsAlpha) | 0;
      let f = Fa._bottom(e, n, this._weights) | 0;
      let h = 0;
      let y = -1;
      for (let w = t; w < a; ++w) {
        let C = l + Fa._top(e, n, w, this._momentsRed);
        let Q = p + Fa._top(e, n, w, this._momentsGreen);
        let I = g + Fa._top(e, n, w, this._momentsBlue);
        let M = b + Fa._top(e, n, w, this._momentsAlpha);
        let v = f + Fa._top(e, n, w, this._weights);
        if (v !== 0) {
          let F = C * C + Q * Q + I * I + M * M;
          let E = F / v;
          C = r - C;
          Q = o - Q;
          I = c - I;
          M = s - M;
          v = A - v;
          if (v !== 0) {
            F = C * C + Q * Q + I * I + M * M;
            E += F / v;
            if (E > h) {
              h = E;
              y = w;
            }
          }
        }
      }
      return {
        max: h,
        position: y
      };
    }
    _cut(e, n) {
      let t;
      let a = Fa._volume(e, this._momentsRed);
      let r = Fa._volume(e, this._momentsGreen);
      let o = Fa._volume(e, this._momentsBlue);
      let c = Fa._volume(e, this._momentsAlpha);
      let s = Fa._volume(e, this._weights);
      let A = this._maximize(e, Fa._red, e.redMinimum + 1, e.redMaximum, a, r, o, c, s);
      let l = this._maximize(e, Fa._green, e.greenMinimum + 1, e.greenMaximum, a, r, o, c, s);
      let p = this._maximize(e, Fa._blue, e.blueMinimum + 1, e.blueMaximum, a, r, o, c, s);
      let g = this._maximize(e, Fa._alpha, e.alphaMinimum + 1, e.alphaMaximum, a, r, o, c, s);
      if (g.max >= A.max && g.max >= l.max && g.max >= p.max) {
        t = Fa._alpha;
        if (g.position < 0) {
          return false;
        }
      } else if (A.max >= g.max && A.max >= l.max && A.max >= p.max) {
        t = Fa._red;
      } else if (l.max >= g.max && l.max >= A.max && l.max >= p.max) {
        t = Fa._green;
      } else {
        t = Fa._blue;
      }
      n.redMaximum = e.redMaximum;
      n.greenMaximum = e.greenMaximum;
      n.blueMaximum = e.blueMaximum;
      n.alphaMaximum = e.alphaMaximum;
      switch (t) {
        case Fa._red:
          n.redMinimum = e.redMaximum = A.position;
          n.greenMinimum = e.greenMinimum;
          n.blueMinimum = e.blueMinimum;
          n.alphaMinimum = e.alphaMinimum;
          break;
        case Fa._green:
          n.greenMinimum = e.greenMaximum = l.position;
          n.redMinimum = e.redMinimum;
          n.blueMinimum = e.blueMinimum;
          n.alphaMinimum = e.alphaMinimum;
          break;
        case Fa._blue:
          n.blueMinimum = e.blueMaximum = p.position;
          n.redMinimum = e.redMinimum;
          n.greenMinimum = e.greenMinimum;
          n.alphaMinimum = e.alphaMinimum;
          break;
        case Fa._alpha:
          n.alphaMinimum = e.alphaMaximum = g.position;
          n.blueMinimum = e.blueMinimum;
          n.redMinimum = e.redMinimum;
          n.greenMinimum = e.greenMinimum;
          break;
      }
      e.volume = (e.redMaximum - e.redMinimum) * (e.greenMaximum - e.greenMinimum) * (e.blueMaximum - e.blueMinimum) * (e.alphaMaximum - e.alphaMinimum);
      n.volume = (n.redMaximum - n.redMinimum) * (n.greenMaximum - n.greenMinimum) * (n.blueMaximum - n.blueMinimum) * (n.alphaMaximum - n.alphaMinimum);
      return true;
    }
    _initialize(e) {
      this._colors = e;
      this._cubes = [];
      for (let n = 0; n < e; n++) {
        this._cubes[n] = new afn();
      }
      this._cubes[0].redMinimum = 0;
      this._cubes[0].greenMinimum = 0;
      this._cubes[0].blueMinimum = 0;
      this._cubes[0].alphaMinimum = 0;
      this._cubes[0].redMaximum = this._maxSideIndex;
      this._cubes[0].greenMaximum = this._maxSideIndex;
      this._cubes[0].blueMaximum = this._maxSideIndex;
      this._cubes[0].alphaMaximum = this._alphaMaxSideIndex;
      this._weights = wW(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._momentsRed = wW(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._momentsGreen = wW(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._momentsBlue = wW(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._momentsAlpha = wW(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._moments = wW(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._table = [];
      for (let n = 0; n < 256; ++n) {
        this._table[n] = n * n;
      }
      this._pixels = [];
    }
    _setQuality(e = 5) {
      this._significantBitsPerChannel = e;
      this._maxSideIndex = 1 << this._significantBitsPerChannel;
      this._alphaMaxSideIndex = this._maxSideIndex;
      this._sideSize = this._maxSideIndex + 1;
      this._alphaSideSize = this._alphaMaxSideIndex + 1;
    }
  };
  kW = Fa;
  vn(kW, "_alpha", 3);
  vn(kW, "_red", 2);
  vn(kW, "_green", 1);
  vn(kW, "_blue", 0);
  eht = {};
  jy(eht, {
    AbstractImageQuantizer: () => wwe,
    ErrorDiffusionArray: () => Ub,
    ErrorDiffusionArrayKernel: () => rfn,
    ErrorDiffusionRiemersma: () => H9e,
    NearestColor: () => ifn
  });
  ifn = class extends wwe {
    constructor(e) {
      super();
      vn(this, "_distance");
      this._distance = e;
    }
    *quantize(e, n) {
      let t = e.getPointArray();
      let a = e.getWidth();
      let r = e.getHeight();
      let o = new Uy(r, 99);
      for (let c = 0; c < r; c++) {
        if (o.shouldNotify(c)) {
          yield {
            progress: o.progress
          };
        }
        for (let s = 0, A = c * a; s < a; s++, A++) {
          let l = t[A];
          l.from(n.getNearestColor(this._distance, l));
        }
      }
      yield {
        pointContainer: e,
        progress: 100
      };
    }
  };
  rfn = (e => {
    e[e.FloydSteinberg = 0] = "FloydSteinberg";
    e[e.FalseFloydSteinberg = 1] = "FalseFloydSteinberg";
    e[e.Stucki = 2] = "Stucki";
    e[e.Atkinson = 3] = "Atkinson";
    e[e.Jarvis = 4] = "Jarvis";
    e[e.Burkes = 5] = "Burkes";
    e[e.Sierra = 6] = "Sierra";
    e[e.TwoSierra = 7] = "TwoSierra";
    e[e.SierraLite = 8] = "SierraLite";
    return e;
  })(rfn || {});
  Ub = class extends wwe {
    constructor(e, n, t = true, a = 0, r = false) {
      super();
      vn(this, "_minColorDistance");
      vn(this, "_serpentine");
      vn(this, "_kernel");
      vn(this, "_calculateErrorLikeGIMP");
      vn(this, "_distance");
      this._setKernel(n);
      this._distance = e;
      this._minColorDistance = a;
      this._serpentine = t;
      this._calculateErrorLikeGIMP = r;
    }
    *quantize(e, n) {
      let t = e.getPointArray();
      let a = new yp();
      let r = e.getWidth();
      let o = e.getHeight();
      let c = [];
      let s = 1;
      let A = 1;
      for (let p of this._kernel) {
        let g = p[2] + 1;
        if (A < g) {
          A = g;
        }
      }
      for (let p = 0; p < A; p++) {
        this._fillErrorLine(c[p] = [], r);
      }
      let l = new Uy(o, 99);
      for (let p = 0; p < o; p++) {
        if (l.shouldNotify(p)) {
          yield {
            progress: l.progress
          };
        }
        if (this._serpentine) {
          s *= -1;
        }
        let g = p * r;
        let b = s === 1 ? 0 : r - 1;
        let f = s === 1 ? r : -1;
        this._fillErrorLine(c[0], r);
        c.push(c.shift());
        let h = c[0];
        for (let y = b, w = g + b; y !== f; y += s, w += s) {
          let C = t[w];
          let Q = h[y];
          a.from(C);
          let I = yp.createByRGBA(Om(C.r + Q[0]), Om(C.g + Q[1]), Om(C.b + Q[2]), Om(C.a + Q[3]));
          let M = n.getNearestColor(this._distance, I);
          C.from(M);
          if (this._minColorDistance) {
            if (this._distance.calculateNormalized(a, M) < this._minColorDistance) {
              continue;
            }
          }
          let v;
          let F;
          let E;
          let z;
          if (this._calculateErrorLikeGIMP) {
            v = I.r - M.r;
            F = I.g - M.g;
            E = I.b - M.b;
            z = I.a - M.a;
          } else {
            v = a.r - M.r;
            F = a.g - M.g;
            E = a.b - M.b;
            z = a.a - M.a;
          }
          let U = s === 1 ? 0 : this._kernel.length - 1;
          let Z = s === 1 ? this._kernel.length : -1;
          for (let Y = U; Y !== Z; Y += s) {
            let O = this._kernel[Y][1] * s;
            let H = this._kernel[Y][2];
            if (O + y >= 0 && O + y < r && H + p >= 0 && H + p < o) {
              let j = this._kernel[Y][0];
              let R = c[H][O + y];
              R[0] += v * j;
              R[1] += F * j;
              R[2] += E * j;
              R[3] += z * j;
            }
          }
        }
      }
      yield {
        pointContainer: e,
        progress: 100
      };
    }
    _fillErrorLine(e, n) {
      if (e.length > n) {
        e.length = n;
      }
      let t = e.length;
      for (let a = 0; a < t; a++) {
        let r = e[a];
        r[0] = r[1] = r[2] = r[3] = 0;
      }
      for (let a = t; a < n; a++) {
        e[a] = [0, 0, 0, 0];
      }
    }
    _setKernel(e) {
      switch (e) {
        case 0:
          this._kernel = [[0.4375, 1, 0], [0.1875, -1, 1], [0.3125, 0, 1], [0.0625, 1, 1]];
          break;
        case 1:
          this._kernel = [[0.375, 1, 0], [0.375, 0, 1], [0.25, 1, 1]];
          break;
        case 2:
          this._kernel = [[0.19047619047619047, 1, 0], [0.09523809523809523, 2, 0], [0.047619047619047616, -2, 1], [0.09523809523809523, -1, 1], [0.19047619047619047, 0, 1], [0.09523809523809523, 1, 1], [0.047619047619047616, 2, 1], [0.023809523809523808, -2, 2], [0.047619047619047616, -1, 2], [0.09523809523809523, 0, 2], [0.047619047619047616, 1, 2], [0.023809523809523808, 2, 2]];
          break;
        case 3:
          this._kernel = [[0.125, 1, 0], [0.125, 2, 0], [0.125, -1, 1], [0.125, 0, 1], [0.125, 1, 1], [0.125, 0, 2]];
          break;
        case 4:
          this._kernel = [[0.14583333333333334, 1, 0], [0.10416666666666667, 2, 0], [0.0625, -2, 1], [0.10416666666666667, -1, 1], [0.14583333333333334, 0, 1], [0.10416666666666667, 1, 1], [0.0625, 2, 1], [0.020833333333333332, -2, 2], [0.0625, -1, 2], [0.10416666666666667, 0, 2], [0.0625, 1, 2], [0.020833333333333332, 2, 2]];
          break;
        case 5:
          this._kernel = [[0.25, 1, 0], [0.125, 2, 0], [0.0625, -2, 1], [0.125, -1, 1], [0.25, 0, 1], [0.125, 1, 1], [0.0625, 2, 1]];
          break;
        case 6:
          this._kernel = [[0.15625, 1, 0], [0.09375, 2, 0], [0.0625, -2, 1], [0.125, -1, 1], [0.15625, 0, 1], [0.125, 1, 1], [0.0625, 2, 1], [0.0625, -1, 2], [0.09375, 0, 2], [0.0625, 1, 2]];
          break;
        case 7:
          this._kernel = [[0.25, 1, 0], [0.1875, 2, 0], [0.0625, -2, 1], [0.125, -1, 1], [0.1875, 0, 1], [0.125, 1, 1], [0.0625, 2, 1]];
          break;
        case 8:
          this._kernel = [[0.5, 1, 0], [0.25, -1, 1], [0.25, 0, 1]];
          break;
        default:
          throw new Error(`ErrorDiffusionArray: unknown kernel = ${e}`);
      }
    }
  };
  H9e = class extends wwe {
    constructor(e, n = 16, t = 1) {
      super();
      vn(this, "_distance");
      vn(this, "_weights");
      vn(this, "_errorQueueSize");
      this._distance = e;
      this._errorQueueSize = n;
      this._weights = H9e._createWeights(t, n);
    }
    *quantize(e, n) {
      let t = e.getPointArray();
      let a = e.getWidth();
      let r = e.getHeight();
      let o = [];
      let c = 0;
      for (let s = 0; s < this._errorQueueSize; s++) {
        o[s] = {
          r: 0,
          g: 0,
          b: 0,
          a: 0
        };
      }
      yield* nht(a, r, (s, A) => {
        let l = t[s + A * a];
        let {
          r: p,
          g,
          b,
          a: f
        } = l;
        for (let C = 0; C < this._errorQueueSize; C++) {
          let Q = this._weights[C];
          let I = o[(C + c) % this._errorQueueSize];
          p += I.r * Q;
          g += I.g * Q;
          b += I.b * Q;
          f += I.a * Q;
        }
        let h = yp.createByRGBA(Om(p), Om(g), Om(b), Om(f));
        let y = n.getNearestColor(this._distance, h);
        c = (c + 1) % this._errorQueueSize;
        let w = (c + this._errorQueueSize - 1) % this._errorQueueSize;
        o[w].r = l.r - y.r;
        o[w].g = l.g - y.g;
        o[w].b = l.b - y.b;
        o[w].a = l.a - y.a;
        l.from(y);
      });
      yield {
        pointContainer: e,
        progress: 100
      };
    }
    static _createWeights(e, n) {
      let t = [];
      let a = Math.exp(Math.log(n) / (n - 1));
      for (let r = 0, o = 1; r < n; r++) {
        t[r] = (o + 0.5 | 0) / n * e;
        o *= a;
      }
      return t;
    }
  };
  tht = {};
  jy(tht, {
    ssim: () => rht
  });
  Hoa = typeof setImmediate === "function" ? setImmediate : typeof process !== "undefined" && typeof (process == null ? undefined : process.nextTick) === "function" ? e => process.nextTick(e) : e => setTimeout(e, 0);
});
var Aht;
var lfn;
var pfn = G(() => {
  Afn();
  Kr();
  Aht = $.object({
    colors: $.number().optional(),
    colorDistanceFormula: $.union([$.literal("cie94-textiles"), $.literal("cie94-graphic-arts"), $.literal("ciede2000"), $.literal("color-metric"), $.literal("euclidean"), $.literal("euclidean-bt709-noalpha"), $.literal("euclidean-bt709"), $.literal("manhattan"), $.literal("manhattan-bt709"), $.literal("manhattan-nommyde"), $.literal("pngquant")]).optional(),
    paletteQuantization: $.union([$.literal("neuquant"), $.literal("neuquant-float"), $.literal("rgbquant"), $.literal("wuquant")]).optional(),
    imageQuantization: $.union([$.literal("nearest"), $.literal("riemersma"), $.literal("floyd-steinberg"), $.literal("false-floyd-steinberg"), $.literal("stucki"), $.literal("atkinson"), $.literal("jarvis"), $.literal("burkes"), $.literal("sierra"), $.literal("two-sierra"), $.literal("sierra-lite")]).optional()
  });
  lfn = {
    quantize(e, n) {
      let {
        colors: t,
        colorDistanceFormula: a,
        paletteQuantization: r,
        imageQuantization: o
      } = Aht.parse(n);
      let c = R9e.PointContainer.fromUint8Array(e.bitmap.data, e.bitmap.width, e.bitmap.height);
      let s = ofn([c], {
        colors: t,
        colorDistanceFormula: a,
        paletteQuantization: r
      });
      let A = cfn(c, s, {
        colorDistanceFormula: a,
        imageQuantization: o
      });
      e.bitmap.data = Buffer.from(A.toUint8Array());
      return e;
    }
  };
});
var pht;
var mht;
var Gca;
var mfn;
var ufn = G(() => {
  PAn();
  epn();
  spn();
  nmn();
  Zun();
  nwe();
  Wun();
  Vun();
  awe();
  Tgn();
  Xgn();
  gwe();
  ebn();
  tbn();
  ibn();
  obn();
  bbn();
  hbn();
  Bbn();
  bW();
  Ebn();
  Ibn();
  pfn();
  gW();
  pht = [lW, Tun, Xun, pW, Pgn, Wgn, fW, Vgn, nbn, abn, rbn, gbn, fbn, wbn, hd, kbn, Qbn, lfn];
  mht = [Bye, KAn, $ye, Gye, qye, ewe];
  Gca = {
    bmp: Bye().mime,
    gif: $ye().mime,
    jpeg: Gye().mime,
    png: qye().mime,
    tiff: ewe().mime
  };
  mfn = Ogn({
    formats: mht,
    plugins: pht
  });
});
import { promises as uht } from "fs";
import dfn from "node:os";
import { execFile as dht } from "node:child_process";
import { promisify as ght } from "node:util";
async function hht(e, n, t) {
  let a = await mfn.read(Buffer.from(e));
  let r = a.width ?? n;
  let o = a.height ?? n;
  if (r > n || o > n) {
    a.scaleToFit({
      w: n,
      h: n
    });
  }
  let c = await a.getBuffer("image/jpeg", {
    quality: 80
  });
  let s = 80;
  let A = 0.9;
  while (c.length > t && (s >= 10 || A > 0.1)) {
    if (s >= 10) {
      c = await a.getBuffer("image/jpeg", {
        quality: s
      });
      s -= 10;
      continue;
    }
    r = Math.floor((a.width ?? n) * A);
    o = Math.floor((a.height ?? n) * A);
    a.scaleToFit({
      w: r,
      h: o
    });
    c = await a.getBuffer("image/jpeg", {
      quality: 90
    });
    A *= 0.8;
  }
  return {
    bytes: new Uint8Array(c),
    width: a.width ?? r,
    height: a.height ?? o
  };
}
async function yht() {
  let e = process.cwd();
  let n = `${dfn.platform()} ${dfn.release()}`;
  let t = process.env.SHELL || "";
  let a = "";
  try {
    let {
      stdout: o
    } = await gfn("git", ["rev-parse", "--show-toplevel"], {
      cwd: e
    });
    a = o.toString().trim();
  } catch {
    a = "";
  }
  let r = undefined;
  if (a) {
    try {
      let {
        stdout: o
      } = await gfn("git", ["status"], {
        cwd: a
      });
      r = o.toString();
    } catch {
      r = undefined;
    }
  }
  return {
    env: {
      osVersion: n,
      workspacePaths: [e],
      shell: t,
      gitRepoPath: a
    },
    gitStatus: r
  };
}
class Bwe {
  cursorRulesService;
  constructor(e) {
    this.cursorRulesService = e;
  }
  async execute(e) {
    try {
      let n = this.cursorRulesService.getAllCursorRules();
      let t = e.selectedImages ?? [];
      let a = [];
      for (let c of t) {
        try {
          let s = c.path;
          let A = await uht.readFile(s);
          let l = await hht(new Uint8Array(A), fht, bht);
          let p = new mc({
            ...c,
            data: new Uint8Array(l.bytes),
            dimension: {
              width: l.width,
              height: l.height
            }
          });
          a.push(p);
        } catch (s) {}
      }
      let {
        env: r,
        gitStatus: o
      } = await yht();
      return new Fg({
        result: {
          case: "success",
          value: new QB({
            requestContext: {
              workspacePath: process.cwd(),
              rules: n,
              images: a,
              env: r,
              gitStatus: o
            }
          })
        }
      });
    } catch (n) {
      return new Fg({
        result: {
          case: "error",
          value: new IB({
            error: n instanceof Error ? n.message : String(n)
          })
        }
      });
    }
  }
}
var gfn;
var bht = 5242880;
var fht = 2048;
var Y9e = G(() => {
  cE();
  Yo();
  O2e();
  ufn();
  gfn = ght(dht);
});
import { spawn as wht } from "child_process";
class _we {
  permissionsService;
  constructor(e) {
    this.permissionsService = e;
  }
  async execute(e, n) {
    let t = e.command;
    let a = e.workingDirectory || process.cwd();
    let r = e.timeout || 30000;
    let o = wc(a);
    let c = {
      simpleCommands: e.simpleCommands,
      hasInputRedirect: e.hasInputRedirect,
      hasOutputRedirect: e.hasOutputRedirect
    };
    let s = await this.permissionsService.shouldBlockShellCommand(t, {
      workingDirectory: o,
      timeout: r,
      analysis: c
    });
    if (s) {
      return new Pr({
        result: {
          case: "rejected",
          value: new Wf({
            command: t,
            workingDirectory: o,
            reason: s.type === "userRejected" ? s.reason : "Command is not allowed"
          })
        }
      });
    }
    return new Promise(A => {
      let l = Date.now();
      let p = wht("bash", ["-c", t], {
        cwd: o,
        stdio: ["pipe", "pipe", "pipe"],
        env: {
          ...process.env
        }
      });
      let g = "";
      let b = "";
      let f = false;
      let h = false;
      let y = setTimeout(() => {
        f = true;
        p.kill("SIGTERM");
        setTimeout(() => {
          if (!p.killed) {
            p.kill("SIGKILL");
          }
        }, 5000);
      }, r);
      let w = () => {
        if (h || f) {
          return;
        }
        h = true;
        p.kill("SIGTERM");
        setTimeout(() => {
          if (!p.killed) {
            p.kill("SIGKILL");
          }
        }, 1000);
      };
      if (n) {
        if (n.aborted) {
          w();
        } else {
          n.addEventListener("abort", w, {
            once: true
          });
        }
      }
      p.stdout?.on("data", C => {
        g += C.toString();
      });
      p.stderr?.on("data", C => {
        b += C.toString();
      });
      p.on("close", (C, Q) => {
        clearTimeout(y);
        if (n) {
          n.removeEventListener("abort", w);
        }
        let I = Date.now() - l;
        if (f) {
          A(new Pr({
            result: {
              case: "timeout",
              value: new eB({
                command: t,
                workingDirectory: o,
                timeoutMs: r
              })
            }
          }));
          return;
        }
        if (h) {
          A(new Pr({
            result: {
              case: "rejected",
              value: new Wf({
                command: t,
                workingDirectory: o,
                reason: "Command aborted"
              })
            }
          }));
          return;
        }
        let M = {
          command: t,
          workingDirectory: o,
          exitCode: C ?? -1,
          signal: Q || "",
          stdout: g,
          stderr: b,
          executionTime: I
        };
        if (C === 0) {
          A(new Pr({
            result: {
              case: "success",
              value: new Xp(M)
            }
          }));
        } else {
          A(new Pr({
            result: {
              case: "failure",
              value: new Hl(M)
            }
          }));
        }
      });
      p.on("error", C => {
        clearTimeout(y);
        if (n) {
          n.removeEventListener("abort", w);
        }
        A(new Pr({
          result: {
            case: "spawnError",
            value: new nB({
              command: t,
              workingDirectory: o,
              error: C.message
            })
          }
        }));
      });
    });
  }
}
var O9e = G(() => {
  _ee();
  Ey();
});
import { mkdir as Bht, writeFile as _ht, readFile as Cht } from "fs/promises";
import { dirname as kht } from "path";
class Cwe {
  fileChangeTracker;
  permissionsService;
  constructor(e, n) {
    this.fileChangeTracker = e;
    this.permissionsService = n;
  }
  async execute(e) {
    let {
      path: n,
      fileText: t
    } = e;
    let a = wc(n);
    let r = await this.permissionsService.shouldBlockWrite(a, t);
    if (r) {
      if (r.type === "userRejected") {
        return new Ro({
          result: {
            case: "rejected",
            value: new aB({
              path: a,
              reason: r.reason
            })
          }
        });
      } else {
        let l = "Write blocked by permissions service";
        switch (r.type) {
          case "cursorIgnore":
            l = "Write blocked by cursor ignore";
            break;
        }
        return new Ro({
          result: {
            case: "error",
            value: new ug({
              path: a,
              error: l
            })
          }
        });
      }
    }
    let o = undefined;
    try {
      o = await Cht(a, "utf-8");
    } catch {}
    let c = kht(a);
    try {
      await Bht(c, {
        recursive: true
      });
    } catch (l) {
      if (l.code === "EACCES") {
        return new Ro({
          result: {
            case: "permissionDenied",
            value: new Gu({
              path: a,
              directory: c,
              operation: "create_directory"
            })
          }
        });
      }
      return new Ro({
        result: {
          case: "error",
          value: new ug({
            path: a,
            error: l.message
          })
        }
      });
    }
    try {
      await _ht(a, t, "utf-8");
    } catch (l) {
      if (l.code === "EACCES") {
        return new Ro({
          result: {
            case: "permissionDenied",
            value: new Gu({
              path: a,
              directory: "",
              operation: "create_file"
            })
          }
        });
      }
      if (l.code === "ENOSPC") {
        return new Ro({
          result: {
            case: "noSpace",
            value: new tB({
              path: a
            })
          }
        });
      }
      return new Ro({
        result: {
          case: "error",
          value: new ug({
            path: a,
            error: l.message
          })
        }
      });
    }
    if (this.fileChangeTracker) {
      this.fileChangeTracker.trackChange(a, o, t);
    }
    let s = t.split(`
`).length;
    let A = Buffer.byteLength(t, "utf-8");
    return new Ro({
      result: {
        case: "success",
        value: new mg({
          path: a,
          linesCreated: s,
          fileSize: A
        })
      }
    });
  }
}
var Z9e = G(() => {
  Cee();
  Ey();
});
import { writeFile as bfn, unlink as Eht } from "fs/promises";
class ZC {
  changes = new Map();
  listeners = new Set();
  subscribe(e) {
    this.listeners.add(e);
    return () => {
      this.listeners.delete(e);
    };
  }
  notify() {
    this.listeners.forEach(e => e());
  }
  trackChange(e, n, t) {
    let a = this.changes.get(e);
    if (a) {
      let r = a.before;
      if (r === t || r === undefined && t === undefined) {
        this.changes.delete(e);
        this.notify();
      } else {
        this.changes.set(e, {
          path: e,
          before: r,
          after: t
        });
        this.notify();
      }
    } else {
      this.changes.set(e, {
        path: e,
        before: n,
        after: t
      });
      this.notify();
    }
  }
  getChanges() {
    return Array.from(this.changes.values());
  }
  getChange(e) {
    return this.changes.get(e);
  }
  hasChange(e) {
    return this.changes.has(e);
  }
  accept(e) {
    this.changes.delete(e);
    this.notify();
  }
  acceptAll() {
    this.changes.clear();
    this.notify();
  }
  async reject(e) {
    let n = this.changes.get(e);
    if (!n) {
      return;
    }
    try {
      if (n.before === undefined && n.after !== undefined) {
        await Eht(e);
      } else if (n.before !== undefined && n.after === undefined) {
        await bfn(e, n.before, "utf-8");
      } else if (n.before !== undefined && n.after !== undefined) {
        await bfn(e, n.before, "utf-8");
      }
    } catch {} finally {
      this.changes.delete(e);
      this.notify();
    }
  }
  async rejectAll() {
    let e = Array.from(this.changes.keys());
    await Promise.all(e.map(n => this.reject(n)));
  }
  clear() {
    this.changes.clear();
    this.notify();
  }
  get size() {
    return this.changes.size;
  }
}
var ffn = () => {};
import Qht from "path";
import { promises as Iht } from "fs";
class J9e {
  workspacePath;
  diagnosticsProvider;
  constructor(e, n) {
    this.workspacePath = e;
    this.diagnosticsProvider = n;
  }
  async execute(e) {
    let n = new AbortController();
    let t = setTimeout(() => {
      n.abort();
    }, 10000);
    try {
      let a = Qht.resolve(this.workspacePath, e.path);
      try {
        let c = await Iht.stat(a);
        if (!c.isFile() && !c.isDirectory()) {
          return new el({
            result: {
              case: "fileNotFound",
              value: new sh({
                path: e.path
              })
            }
          });
        }
      } catch (c) {
        if (c.code === "ENOENT") {
          return new el({
            result: {
              case: "fileNotFound",
              value: new sh({
                path: e.path
              })
            }
          });
        }
        if (c.code === "EACCES") {
          return new el({
            result: {
              case: "permissionDenied",
              value: new kB({
                path: e.path
              })
            }
          });
        }
        throw c;
      }
      await this.diagnosticsProvider.open(a, n.signal);
      let o = (await this.diagnosticsProvider.getDiagnostics(a, n.signal)).map(c => this.convertDiagnostic(c));
      return new el({
        result: {
          case: "success",
          value: new BB({
            path: e.path,
            diagnostics: o,
            totalDiagnostics: o.length
          })
        }
      });
    } catch (a) {
      if (n.signal.aborted) {
        return new el({
          result: {
            case: "error",
            value: new ch({
              path: e.path,
              error: "Request timed out after 10 seconds"
            })
          }
        });
      }
      return new el({
        result: {
          case: "error",
          value: new ch({
            path: e.path,
            error: a instanceof Error ? a.message : String(a)
          })
        }
      });
    } finally {
      clearTimeout(t);
    }
  }
  convertDiagnostic(e) {
    return new _B({
      severity: this.convertSeverity(e.severity),
      range: e.range ? new CB({
        start: new Zl({
          line: e.range.start.line,
          character: e.range.start.character
        }),
        end: new Zl({
          line: e.range.end.line,
          character: e.range.end.character
        })
      }) : undefined,
      message: e.message,
      source: e.source,
      code: e.code ? String(e.code) : undefined
    });
  }
  convertSeverity(e) {
    switch (e) {
      case 1:
        return nl.ERROR;
      case 2:
        return nl.WARNING;
      case 3:
        return nl.INFORMATION;
      case 4:
        return nl.HINT;
      default:
        return nl.UNSPECIFIED;
    }
  }
}
var xht;
var hfn = G(() => {
  zue();
  xht = nt(ZV(), 1);
});
var kwe;
var yfn = G(() => {
  Abe();
  T1e();
  hfn();
  X1e();
  V1e();
  sFe();
  b2e();
  f2e();
  Y9e();
  O9e();
  Z9e();
  kwe = class kwe extends sbe {
    pendingDecisionStore;
    fileChangeTracker;
    ignoreService;
    rgPath;
    permissionsService;
    workspacePath;
    diagnosticsProvider;
    mcpToolSetLease;
    cursorRulesService;
    constructor(e, n, t, a, r, o, c, s, A) {
      super();
      this.pendingDecisionStore = e;
      this.fileChangeTracker = n;
      this.ignoreService = t;
      this.rgPath = a;
      this.permissionsService = r;
      this.workspacePath = o;
      this.diagnosticsProvider = c;
      this.mcpToolSetLease = s;
      this.cursorRulesService = A;
      this.register(wve, new _we(this.permissionsService));
      this.register(Bve, new Cwe(this.fileChangeTracker, this.permissionsService));
      this.register(_ve, new Vfe(this.pendingDecisionStore, this.fileChangeTracker, this.ignoreService));
      this.register(Cve, new bl(this.ignoreService, this.rgPath));
      this.register(kve, new ehe(this.pendingDecisionStore));
      this.register(Eve, new The(this.permissionsService));
      this.register(Qve, new ahe(this.permissionsService, this.ignoreService, this.rgPath));
      this.register(Ive, new J9e(this.workspacePath, this.diagnosticsProvider));
      this.register(xve, new Phe(this.mcpToolSetLease));
      this.register(dre, new Bwe(this.cursorRulesService));
    }
  };
});
