var zln = he((caa, Sln) => {
  var {
    defineProperty: Eye,
    getOwnPropertyDescriptor: JAt,
    getOwnPropertyNames: KAt
  } = Object;
  var PAt = Object.prototype.hasOwnProperty;
  var TAt = (e, n, t) => n in e ? Eye(e, n, {
    enumerable: true,
    configurable: true,
    writable: true,
    value: t
  }) : e[n] = t;
  var WAt = e => Eye(e, "__esModule", {
    value: true
  });
  var Fb = (e, n) => {
    for (var t in n) {
      Eye(e, t, {
        get: n[t],
        enumerable: true
      });
    }
  };
  var XAt = (e, n, t, a) => {
    if (n && typeof n === "object" || typeof n === "function") {
      for (let r of KAt(n)) {
        if (!PAt.call(e, r) && (t || r !== "default")) {
          Eye(e, r, {
            get: () => n[r],
            enumerable: !(a = JAt(n, r)) || a.enumerable
          });
        }
      }
    }
    return e;
  };
  var VAt = (e => {
    return (n, t) => {
      return e && e.get(n) || (t = XAt(WAt({}), n, 1), e && e.set(n, t), t);
    };
  })(typeof WeakMap !== "undefined" ? new WeakMap() : 0);
  var xn = (e, n, t) => {
    TAt(e, typeof n !== "symbol" ? n + "" : n, t);
    return t;
  };
  var tln = {};
  Fb(tln, {
    applyPalette: () => wlt,
    applyPaletteSync: () => ylt,
    buildPalette: () => hlt,
    buildPaletteSync: () => flt,
    constants: () => aln,
    conversion: () => sln,
    distance: () => bln,
    image: () => Gln,
    palette: () => xln,
    quality: () => qln,
    utils: () => vln
  });
  var aln = {};
  Fb(aln, {
    bt709: () => iln
  });
  var iln = {};
  Fb(iln, {
    Y: () => rln,
    x: () => oln,
    y: () => cln
  });
  var rln = (e => {
    e[e.RED = 0.2126] = "RED";
    e[e.GREEN = 0.7152] = "GREEN";
    e[e.BLUE = 0.0722] = "BLUE";
    e[e.WHITE = 1] = "WHITE";
    return e;
  })(rln || {});
  var oln = (e => {
    e[e.RED = 0.64] = "RED";
    e[e.GREEN = 0.3] = "GREEN";
    e[e.BLUE = 0.15] = "BLUE";
    e[e.WHITE = 0.3127] = "WHITE";
    return e;
  })(oln || {});
  var cln = (e => {
    e[e.RED = 0.33] = "RED";
    e[e.GREEN = 0.6] = "GREEN";
    e[e.BLUE = 0.06] = "BLUE";
    e[e.WHITE = 0.329] = "WHITE";
    return e;
  })(cln || {});
  var sln = {};
  Fb(sln, {
    lab2rgb: () => clt,
    lab2xyz: () => dln,
    rgb2hsl: () => Cye,
    rgb2lab: () => Wse,
    rgb2xyz: () => Aln,
    xyz2lab: () => uln,
    xyz2rgb: () => gln
  });
  function n8e(e) {
    if (e > 0.04045) {
      return ((e + 0.055) / 1.055) ** 2.4;
    } else {
      return e / 12.92;
    }
  }
  function Aln(e, n, t) {
    e = n8e(e / 255);
    n = n8e(n / 255);
    t = n8e(t / 255);
    return {
      x: e * 0.4124 + n * 0.3576 + t * 0.1805,
      y: e * 0.2126 + n * 0.7152 + t * 0.0722,
      z: e * 0.0193 + n * 0.1192 + t * 0.9505
    };
  }
  var lln = {};
  Fb(lln, {
    degrees2radians: () => DC,
    inRange0to255: () => up,
    inRange0to255Rounded: () => jm,
    intInRange: () => elt,
    max3: () => pln,
    min3: () => mln,
    stableSort: () => o8e
  });
  function DC(e) {
    return e * (Math.PI / 180);
  }
  function pln(e, n, t) {
    let a = e;
    if (a < n) {
      a = n;
    }
    if (a < t) {
      a = t;
    }
    return a;
  }
  function mln(e, n, t) {
    let a = e;
    if (a > n) {
      a = n;
    }
    if (a > t) {
      a = t;
    }
    return a;
  }
  function elt(e, n, t) {
    if (e > t) {
      e = t;
    }
    if (e < n) {
      e = n;
    }
    return e | 0;
  }
  function jm(e) {
    e = Math.round(e);
    if (e > 255) {
      e = 255;
    } else if (e < 0) {
      e = 0;
    }
    return e;
  }
  function up(e) {
    if (e > 255) {
      e = 255;
    } else if (e < 0) {
      e = 0;
    }
    return e;
  }
  function o8e(e, n) {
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
  function Cye(e, n, t) {
    let a = mln(e, n, t);
    let r = pln(e, n, t);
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
  var nlt = 0.95047;
  var tlt = 1;
  var alt = 1.08883;
  function t8e(e) {
    if (e > 0.008856) {
      return e ** 0.3333333333333333;
    } else {
      return e * 7.787 + 0.13793103448275862;
    }
  }
  function uln(e, n, t) {
    e = t8e(e / nlt);
    n = t8e(n / tlt);
    t = t8e(t / alt);
    if (n * 116 - 16 < 0) {
      throw new Error("xxx");
    }
    return {
      L: Math.max(0, n * 116 - 16),
      a: (e - n) * 500,
      b: (n - t) * 200
    };
  }
  function Wse(e, n, t) {
    let a = Aln(e, n, t);
    return uln(a.x, a.y, a.z);
  }
  var ilt = 0.95047;
  var rlt = 1;
  var olt = 1.08883;
  function a8e(e) {
    if (e > 0.206893034) {
      return e ** 3;
    } else {
      return (e - 0.13793103448275862) / 7.787;
    }
  }
  function dln(e, n, t) {
    let a = (e + 16) / 116;
    let r = n / 500 + a;
    let o = a - t / 200;
    return {
      x: ilt * a8e(r),
      y: rlt * a8e(a),
      z: olt * a8e(o)
    };
  }
  function i8e(e) {
    if (e > 0.0031308) {
      return e ** 0.4166666666666667 * 1.055 - 0.055;
    } else {
      return e * 12.92;
    }
  }
  function gln(e, n, t) {
    let a = i8e(e * 3.2406 + n * -1.5372 + t * -0.4986);
    let r = i8e(e * -0.9689 + n * 1.8758 + t * 0.0415);
    let o = i8e(e * 0.0557 + n * -0.204 + t * 1.057);
    return {
      r: jm(a * 255),
      g: jm(r * 255),
      b: jm(o * 255)
    };
  }
  function clt(e, n, t) {
    let a = dln(e, n, t);
    return gln(a.x, a.y, a.z);
  }
  var bln = {};
  Fb(bln, {
    AbstractDistanceCalculator: () => m6,
    AbstractEuclidean: () => Qye,
    AbstractManhattan: () => Iye,
    CIE94GraphicArts: () => yln,
    CIE94Textiles: () => hln,
    CIEDE2000: () => dd,
    CMetric: () => wln,
    Euclidean: () => Bln,
    EuclideanBT709: () => _ln,
    EuclideanBT709NoAlpha: () => Cln,
    Manhattan: () => kln,
    ManhattanBT709: () => Qln,
    ManhattanNommyde: () => Eln,
    PNGQuant: () => Iln
  });
  var m6 = class {
    constructor() {
      xn(this, "_maxDistance");
      xn(this, "_whitePoint");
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
  var fln = class extends m6 {
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = Wse(up(e * this._whitePoint.r), up(n * this._whitePoint.g), up(t * this._whitePoint.b));
      let l = Wse(up(r * this._whitePoint.r), up(o * this._whitePoint.g), up(c * this._whitePoint.b));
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
  var hln = class extends fln {
    _setDefaults() {
      this._Kl = 2;
      this._K1 = 0.048;
      this._K2 = 0.014;
      this._kA = 0.049019607843137254;
    }
  };
  var yln = class extends fln {
    _setDefaults() {
      this._Kl = 1;
      this._K1 = 0.045;
      this._K2 = 0.015;
      this._kA = 0.09803921568627451;
    }
  };
  var ro = class extends m6 {
    _setDefaults() {}
    static _calculatehp(e, n) {
      let t = Math.atan2(e, n);
      if (t >= 0) {
        return t;
      }
      return t + ro._deg360InRad;
    }
    static _calculateRT(e, n) {
      let t = n ** 7;
      let a = Math.sqrt(t / (t + ro._pow25to7)) * 2;
      let r = ro._deg30InRad * Math.exp(-(((e - ro._deg275InRad) / ro._deg25InRad) ** 2));
      return -Math.sin(r * 2) * a;
    }
    static _calculateT(e) {
      return 1 - Math.cos(e - ro._deg30InRad) * 0.17 + Math.cos(e * 2) * 0.24 + Math.cos(e * 3 + ro._deg6InRad) * 0.32 - Math.cos(e * 4 - ro._deg63InRad) * 0.2;
    }
    static _calculate_ahp(e, n, t, a) {
      let r = t + a;
      if (e === 0) {
        return r;
      }
      if (n <= ro._deg180InRad) {
        return r / 2;
      }
      if (r < ro._deg360InRad) {
        return (r + ro._deg360InRad) / 2;
      }
      return (r - ro._deg360InRad) / 2;
    }
    static _calculate_dHp(e, n, t, a) {
      let r;
      if (e === 0) {
        r = 0;
      } else if (n <= ro._deg180InRad) {
        r = t - a;
      } else if (t <= a) {
        r = t - a + ro._deg360InRad;
      } else {
        r = t - a - ro._deg360InRad;
      }
      return Math.sqrt(e) * 2 * Math.sin(r / 2);
    }
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = Wse(up(e * this._whitePoint.r), up(n * this._whitePoint.g), up(t * this._whitePoint.b));
      let l = Wse(up(r * this._whitePoint.r), up(o * this._whitePoint.g), up(c * this._whitePoint.b));
      let p = (s - a) * this._whitePoint.a * ro._kA;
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
      let g = (1 - Math.sqrt(p / (p + ro._pow25to7))) * 0.5;
      let b = (1 + g) * a;
      let f = (1 + g) * c;
      let h = Math.sqrt(b * b + r * r);
      let y = Math.sqrt(f * f + s * s);
      let w = h * y;
      let C = ro._calculatehp(r, b);
      let Q = ro._calculatehp(s, f);
      let I = Math.abs(C - Q);
      let M = o - t;
      let v = y - h;
      let F = ro._calculate_dHp(w, I, Q, C);
      let E = ro._calculate_ahp(w, I, C, Q);
      let z = ro._calculateT(E);
      let U = (h + y) / 2;
      let Z = ((t + o) / 2 - 50) ** 2;
      let Y = 1 + Z * 0.015 / Math.sqrt(20 + Z);
      let O = 1 + U * 0.045;
      let H = 1 + z * 0.015 * U;
      let j = ro._calculateRT(E, U);
      let R = M / Y;
      let V = v / O;
      let oe = F / H;
      return R ** 2 + V ** 2 + oe ** 2 + j * V * oe;
    }
  };
  var dd = ro;
  xn(dd, "_kA", 0.09803921568627451);
  xn(dd, "_pow25to7", 6103515625);
  xn(dd, "_deg360InRad", DC(360));
  xn(dd, "_deg180InRad", DC(180));
  xn(dd, "_deg30InRad", DC(30));
  xn(dd, "_deg6InRad", DC(6));
  xn(dd, "_deg63InRad", DC(63));
  xn(dd, "_deg275InRad", DC(275));
  xn(dd, "_deg25InRad", DC(25));
  var wln = class extends m6 {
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
  var Qye = class extends m6 {
    calculateRaw(e, n, t, a, r, o, c, s) {
      let A = r - e;
      let l = o - n;
      let p = c - t;
      let g = s - a;
      return Math.sqrt(this._kR * A * A + this._kG * l * l + this._kB * p * p + this._kA * g * g);
    }
  };
  var Bln = class extends Qye {
    _setDefaults() {
      this._kR = 1;
      this._kG = 1;
      this._kB = 1;
      this._kA = 1;
    }
  };
  var _ln = class extends Qye {
    _setDefaults() {
      this._kR = 0.2126;
      this._kG = 0.7152;
      this._kB = 0.0722;
      this._kA = 1;
    }
  };
  var Cln = class extends Qye {
    _setDefaults() {
      this._kR = 0.2126;
      this._kG = 0.7152;
      this._kB = 0.0722;
      this._kA = 0;
    }
  };
  var Iye = class extends m6 {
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
  var kln = class extends Iye {
    _setDefaults() {
      this._kR = 1;
      this._kG = 1;
      this._kB = 1;
      this._kA = 1;
    }
  };
  var Eln = class extends Iye {
    _setDefaults() {
      this._kR = 0.4984;
      this._kG = 0.8625;
      this._kB = 0.2979;
      this._kA = 1;
    }
  };
  var Qln = class extends Iye {
    _setDefaults() {
      this._kR = 0.2126;
      this._kG = 0.7152;
      this._kB = 0.0722;
      this._kA = 1;
    }
  };
  var Iln = class extends m6 {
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
  var xln = {};
  Fb(xln, {
    AbstractPaletteQuantizer: () => Xse,
    ColorHistogram: () => eAe,
    NeuQuant: () => wo,
    NeuQuantFloat: () => Bo,
    RGBQuant: () => $ln,
    WuColorCube: () => Nln,
    WuQuant: () => WT
  });
  var Xse = class {
    quantizeSync() {
      for (let e of this.quantize()) {
        if (e.palette) {
          return e.palette;
        }
      }
      throw new Error("unreachable");
    }
  };
  var dp = class {
    constructor() {
      xn(this, "r");
      xn(this, "g");
      xn(this, "b");
      xn(this, "a");
      xn(this, "uint32");
      xn(this, "rgba");
      this.uint32 = 4294967295;
      this.r = this.g = this.b = this.a = 0;
      this.rgba = new Array(4);
      this.rgba[0] = 0;
      this.rgba[1] = 0;
      this.rgba[2] = 0;
      this.rgba[3] = 0;
    }
    static createByQuadruplet(e) {
      let n = new dp();
      n.r = e[0] | 0;
      n.g = e[1] | 0;
      n.b = e[2] | 0;
      n.a = e[3] | 0;
      n._loadUINT32();
      n._loadQuadruplet();
      return n;
    }
    static createByRGBA(e, n, t, a) {
      let r = new dp();
      r.r = e | 0;
      r.g = n | 0;
      r.b = t | 0;
      r.a = a | 0;
      r._loadUINT32();
      r._loadQuadruplet();
      return r;
    }
    static createByUint32(e) {
      let n = new dp();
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
  var Dy = class {
    constructor() {
      xn(this, "_pointArray");
      xn(this, "_width");
      xn(this, "_height");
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
      let e = new Dy();
      e._width = this._width;
      e._height = this._height;
      for (let n = 0, t = this._pointArray.length; n < t; n++) {
        e._pointArray[n] = dp.createByUint32(this._pointArray[n].uint32 | 0);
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
      return Dy.fromHTMLCanvasElement(a);
    }
    static fromHTMLCanvasElement(e) {
      let {
        width: n,
        height: t
      } = e;
      let r = e.getContext("2d").getImageData(0, 0, n, t);
      return Dy.fromImageData(r);
    }
    static fromImageData(e) {
      let {
        width: n,
        height: t
      } = e;
      return Dy.fromUint8Array(e.data, n, t);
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
      return Dy.fromUint32Array(a, n, t);
    }
    static fromUint32Array(e, n, t) {
      let a = new Dy();
      a._width = n;
      a._height = t;
      for (let r = 0, o = e.length; r < o; r++) {
        a._pointArray[r] = dp.createByUint32(e[r] | 0);
      }
      return a;
    }
    static fromBuffer(e, n, t) {
      let a = new Uint32Array(e.buffer, e.byteOffset, e.byteLength / Uint32Array.BYTES_PER_ELEMENT);
      return Dy.fromUint32Array(a, n, t);
    }
  };
  var VAn = 10;
  function r8e(e, n) {
    let a = 360 / n;
    let r = a / 2;
    for (let o = 1, c = a - r; o < n; o++, c += a) {
      if (e >= c && e < c + a) {
        return o;
      }
    }
    return 0;
  }
  var Vse = class {
    constructor() {
      xn(this, "_pointContainer");
      xn(this, "_pointArray", []);
      xn(this, "_i32idx", {});
      this._pointContainer = new Dy();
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
        let t = Cye(e.r, e.g, e.b);
        let a = Cye(n.r, n.g, n.b);
        let r = e.r === e.g && e.g === e.b ? 0 : 1 + r8e(t.h, VAn);
        let c = (n.r === n.g && n.g === n.b ? 0 : 1 + r8e(a.h, VAn)) - r;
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
  var vln = {};
  Fb(vln, {
    HueStatistics: () => Dln,
    Palette: () => Vse,
    Point: () => dp,
    PointContainer: () => Dy,
    ProgressTracker: () => Fy,
    arithmetic: () => lln
  });
  var slt = class {
    constructor() {
      xn(this, "num", 0);
      xn(this, "cols", []);
    }
  };
  var Dln = class {
    constructor(e, n) {
      xn(this, "_numGroups");
      xn(this, "_minCols");
      xn(this, "_stats");
      xn(this, "_groupsFull");
      this._numGroups = e;
      this._minCols = n;
      this._stats = [];
      for (let t = 0; t <= e; t++) {
        this._stats[t] = new slt();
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
      let r = n === t && t === a ? 0 : 1 + r8e(Cye(n, t, a).h, this._numGroups);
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
  var Fln = class {
    constructor(e, n) {
      xn(this, "progress");
      xn(this, "_step");
      xn(this, "_range");
      xn(this, "_last");
      xn(this, "_progressRange");
      this._range = e;
      this._progressRange = n;
      this._step = Math.max(1, this._range / (Fln.steps + 1) | 0);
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
  var Fy = Fln;
  xn(Fy, "steps", 100);
  var vA = 3;
  var Alt = class {
    constructor(e) {
      xn(this, "r");
      xn(this, "g");
      xn(this, "b");
      xn(this, "a");
      this.r = this.g = this.b = this.a = e;
    }
    toPoint() {
      return dp.createByRGBA(this.r >> vA, this.g >> vA, this.b >> vA, this.a >> vA);
    }
    subtract(e, n, t, a) {
      this.r -= e | 0;
      this.g -= n | 0;
      this.b -= t | 0;
      this.a -= a | 0;
    }
  };
  var ci = class extends Xse {
    constructor(e, n = 256) {
      super();
      xn(this, "_pointArray");
      xn(this, "_networkSize");
      xn(this, "_network");
      xn(this, "_sampleFactor");
      xn(this, "_radPower");
      xn(this, "_freq");
      xn(this, "_bias");
      xn(this, "_distance");
      this._distance = e;
      this._pointArray = [];
      this._sampleFactor = 1;
      this._networkSize = n;
      this._distance.setWhitePoint(255 << vA, 255 << vA, 255 << vA, 255 << vA);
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
        this._network[e] = new Alt((e << vA + 8) / this._networkSize | 0);
        this._freq[e] = ci._initialBias / this._networkSize | 0;
        this._bias[e] = 0;
      }
    }
    *_learn() {
      let e = this._sampleFactor;
      let n = this._pointArray.length;
      if (n < ci._minpicturebytes) {
        e = 1;
      }
      let t = 30 + (e - 1) / 3 | 0;
      let a = n / e | 0;
      let r = a / ci._nCycles | 0;
      let o = ci._initAlpha;
      let c = (this._networkSize >> 3) * ci._radiusBias;
      let s = c >> ci._radiusBiasShift;
      if (s <= 1) {
        s = 0;
      }
      for (let p = 0; p < s; p++) {
        this._radPower[p] = o * ((s * s - p * p) * ci._radBias / (s * s)) >>> 0;
      }
      let A;
      if (n < ci._minpicturebytes) {
        A = 1;
      } else if (n % ci._prime1 !== 0) {
        A = ci._prime1;
      } else if (n % ci._prime2 !== 0) {
        A = ci._prime2;
      } else if (n % ci._prime3 !== 0) {
        A = ci._prime3;
      } else {
        A = ci._prime4;
      }
      let l = new Fy(a, 99);
      for (let p = 0, g = 0; p < a;) {
        if (l.shouldNotify(p)) {
          yield {
            progress: l.progress
          };
        }
        let b = this._pointArray[g];
        let f = b.b << vA;
        let h = b.g << vA;
        let y = b.r << vA;
        let w = b.a << vA;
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
          c -= c / ci._radiusDecrease | 0;
          s = c >> ci._radiusBiasShift;
          if (s <= 1) {
            s = 0;
          }
          for (let Q = 0; Q < s; Q++) {
            this._radPower[Q] = o * ((s * s - Q * Q) * ci._radBias / (s * s)) >>> 0;
          }
        }
      }
    }
    _buildPalette() {
      let e = new Vse();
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
        let g = this._radPower[p++] / ci._alphaRadBias;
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
      e /= ci._initAlpha;
      let c = this._network[n];
      c.subtract(e * (c.r - r), e * (c.g - a), e * (c.b - t), e * (c.a - o));
    }
    _contest(e, n, t, a) {
      let r = 1020 << vA;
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
        let b = g - (this._bias[l] >> ci._initialBiasShift - vA);
        if (b < c) {
          c = b;
          A = l;
        }
        let f = this._freq[l] >> ci._betaShift;
        this._freq[l] -= f;
        this._bias[l] += f << ci._gammaShift;
      }
      this._freq[s] += ci._beta;
      this._bias[s] -= ci._betaGamma;
      return A;
    }
  };
  var wo = ci;
  xn(wo, "_prime1", 499);
  xn(wo, "_prime2", 491);
  xn(wo, "_prime3", 487);
  xn(wo, "_prime4", 503);
  xn(wo, "_minpicturebytes", ci._prime4);
  xn(wo, "_nCycles", 100);
  xn(wo, "_initialBiasShift", 16);
  xn(wo, "_initialBias", 1 << ci._initialBiasShift);
  xn(wo, "_gammaShift", 10);
  xn(wo, "_betaShift", 10);
  xn(wo, "_beta", ci._initialBias >> ci._betaShift);
  xn(wo, "_betaGamma", ci._initialBias << ci._gammaShift - ci._betaShift);
  xn(wo, "_radiusBiasShift", 6);
  xn(wo, "_radiusBias", 1 << ci._radiusBiasShift);
  xn(wo, "_radiusDecrease", 30);
  xn(wo, "_alphaBiasShift", 10);
  xn(wo, "_initAlpha", 1 << ci._alphaBiasShift);
  xn(wo, "_radBiasShift", 8);
  xn(wo, "_radBias", 1 << ci._radBiasShift);
  xn(wo, "_alphaRadBiasShift", ci._alphaBiasShift + ci._radBiasShift);
  xn(wo, "_alphaRadBias", 1 << ci._alphaRadBiasShift);
  var DA = 3;
  var llt = class {
    constructor(e) {
      xn(this, "r");
      xn(this, "g");
      xn(this, "b");
      xn(this, "a");
      this.r = this.g = this.b = this.a = e;
    }
    toPoint() {
      return dp.createByRGBA(this.r >> DA, this.g >> DA, this.b >> DA, this.a >> DA);
    }
    subtract(e, n, t, a) {
      this.r -= e;
      this.g -= n;
      this.b -= t;
      this.a -= a;
    }
  };
  var si = class extends Xse {
    constructor(e, n = 256) {
      super();
      xn(this, "_pointArray");
      xn(this, "_networkSize");
      xn(this, "_network");
      xn(this, "_sampleFactor");
      xn(this, "_radPower");
      xn(this, "_freq");
      xn(this, "_bias");
      xn(this, "_distance");
      this._distance = e;
      this._pointArray = [];
      this._sampleFactor = 1;
      this._networkSize = n;
      this._distance.setWhitePoint(255 << DA, 255 << DA, 255 << DA, 255 << DA);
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
        this._network[e] = new llt((e << DA + 8) / this._networkSize);
        this._freq[e] = si._initialBias / this._networkSize;
        this._bias[e] = 0;
      }
    }
    *_learn() {
      let e = this._sampleFactor;
      let n = this._pointArray.length;
      if (n < si._minpicturebytes) {
        e = 1;
      }
      let t = 30 + (e - 1) / 3;
      let a = n / e;
      let r = a / si._nCycles | 0;
      let o = si._initAlpha;
      let c = (this._networkSize >> 3) * si._radiusBias;
      let s = c >> si._radiusBiasShift;
      if (s <= 1) {
        s = 0;
      }
      for (let p = 0; p < s; p++) {
        this._radPower[p] = o * ((s * s - p * p) * si._radBias / (s * s));
      }
      let A;
      if (n < si._minpicturebytes) {
        A = 1;
      } else if (n % si._prime1 !== 0) {
        A = si._prime1;
      } else if (n % si._prime2 !== 0) {
        A = si._prime2;
      } else if (n % si._prime3 !== 0) {
        A = si._prime3;
      } else {
        A = si._prime4;
      }
      let l = new Fy(a, 99);
      for (let p = 0, g = 0; p < a;) {
        if (l.shouldNotify(p)) {
          yield {
            progress: l.progress
          };
        }
        let b = this._pointArray[g];
        let f = b.b << DA;
        let h = b.g << DA;
        let y = b.r << DA;
        let w = b.a << DA;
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
          c -= c / si._radiusDecrease;
          s = c >> si._radiusBiasShift;
          if (s <= 1) {
            s = 0;
          }
          for (let Q = 0; Q < s; Q++) {
            this._radPower[Q] = o * ((s * s - Q * Q) * si._radBias / (s * s));
          }
        }
      }
    }
    _buildPalette() {
      let e = new Vse();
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
        let g = this._radPower[p++] / si._alphaRadBias;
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
      e /= si._initAlpha;
      let c = this._network[n];
      c.subtract(e * (c.r - r), e * (c.g - a), e * (c.b - t), e * (c.a - o));
    }
    _contest(e, n, t, a) {
      let r = 1020 << DA;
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
        let b = g - (this._bias[l] >> si._initialBiasShift - DA);
        if (b < c) {
          c = b;
          A = l;
        }
        let f = this._freq[l] >> si._betaShift;
        this._freq[l] -= f;
        this._bias[l] += f << si._gammaShift;
      }
      this._freq[s] += si._beta;
      this._bias[s] -= si._betaGamma;
      return A;
    }
  };
  var Bo = si;
  xn(Bo, "_prime1", 499);
  xn(Bo, "_prime2", 491);
  xn(Bo, "_prime3", 487);
  xn(Bo, "_prime4", 503);
  xn(Bo, "_minpicturebytes", si._prime4);
  xn(Bo, "_nCycles", 100);
  xn(Bo, "_initialBiasShift", 16);
  xn(Bo, "_initialBias", 1 << si._initialBiasShift);
  xn(Bo, "_gammaShift", 10);
  xn(Bo, "_betaShift", 10);
  xn(Bo, "_beta", si._initialBias >> si._betaShift);
  xn(Bo, "_betaGamma", si._initialBias << si._gammaShift - si._betaShift);
  xn(Bo, "_radiusBiasShift", 6);
  xn(Bo, "_radiusBias", 1 << si._radiusBiasShift);
  xn(Bo, "_radiusDecrease", 30);
  xn(Bo, "_alphaBiasShift", 10);
  xn(Bo, "_initAlpha", 1 << si._alphaBiasShift);
  xn(Bo, "_radBiasShift", 8);
  xn(Bo, "_radBias", 1 << si._radBiasShift);
  xn(Bo, "_alphaRadBiasShift", si._alphaBiasShift + si._radBiasShift);
  xn(Bo, "_alphaRadBias", 1 << si._alphaRadBiasShift);
  var Tse = class {
    constructor(e, n) {
      xn(this, "_method");
      xn(this, "_hueStats");
      xn(this, "_histogram");
      xn(this, "_initColors");
      xn(this, "_minHueCols");
      this._method = e;
      this._minHueCols = n << 2;
      this._initColors = n << 2;
      this._hueStats = new Dln(Tse._hueGroups, this._minHueCols);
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
      let e = o8e(Object.keys(this._histogram), (t, a) => this._histogram[a] - this._histogram[t]);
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
      let r = Tse._boxSize[0];
      let o = Tse._boxSize[1];
      let c = r * o;
      let s = this._makeBoxes(n, t, r, o);
      let A = this._histogram;
      s.forEach(l => {
        let p = Math.round(l.w * l.h / c) * Tse._boxPixels;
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
  var eAe = Tse;
  xn(eAe, "_boxSize", [64, 64]);
  xn(eAe, "_boxPixels", 2);
  xn(eAe, "_hueGroups", 10);
  var plt = class {
    constructor(e, n, t) {
      xn(this, "index");
      xn(this, "color");
      xn(this, "distance");
      this.index = e;
      this.color = n;
      this.distance = t;
    }
  };
  var $ln = class extends Xse {
    constructor(e, n = 256, t = 2) {
      super();
      xn(this, "_colors");
      xn(this, "_initialDistance");
      xn(this, "_distanceIncrement");
      xn(this, "_histogram");
      xn(this, "_distance");
      this._distance = e;
      this._colors = n;
      this._histogram = new eAe(t, n);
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
      let n = new Vse();
      let t = n.getPointContainer().getPointArray();
      let a = new Array(e.length);
      for (let p = 0; p < e.length; p++) {
        t.push(dp.createByUint32(e[p]));
        a[p] = 1;
      }
      let r = t.length;
      let o = [];
      let c = r;
      let s = this._initialDistance;
      let A = new Fy(c - this._colors, 99);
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
              o.push(new plt(b, f, h));
              a[b] = 0;
              c--;
            }
          }
        }
        s += c > this._colors * 3 ? this._initialDistance : this._distanceIncrement;
      }
      if (c < this._colors) {
        o8e(o, (g, b) => b.distance - g.distance);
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
  function ZT(e) {
    let n = [];
    for (let t = 0; t < e; t++) {
      n[t] = 0;
    }
    return n;
  }
  function JT(e, n, t, a) {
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
  function KT(e, n, t) {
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
  function PT(e, n, t, a, r) {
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
  function TT(e, n, t) {
    for (let a = 0; a < n; a++) {
      e[a] = t;
    }
  }
  var Nln = class {
    constructor() {
      xn(this, "redMinimum");
      xn(this, "redMaximum");
      xn(this, "greenMinimum");
      xn(this, "greenMaximum");
      xn(this, "blueMinimum");
      xn(this, "blueMaximum");
      xn(this, "volume");
      xn(this, "alphaMinimum");
      xn(this, "alphaMaximum");
    }
  };
  var Da = class extends Xse {
    constructor(e, n = 256, t = 5) {
      super();
      xn(this, "_reds");
      xn(this, "_greens");
      xn(this, "_blues");
      xn(this, "_alphas");
      xn(this, "_sums");
      xn(this, "_weights");
      xn(this, "_momentsRed");
      xn(this, "_momentsGreen");
      xn(this, "_momentsBlue");
      xn(this, "_momentsAlpha");
      xn(this, "_moments");
      xn(this, "_table");
      xn(this, "_pixels");
      xn(this, "_cubes");
      xn(this, "_colors");
      xn(this, "_significantBitsPerChannel");
      xn(this, "_maxSideIndex");
      xn(this, "_alphaMaxSideIndex");
      xn(this, "_sideSize");
      xn(this, "_alphaSideSize");
      xn(this, "_distance");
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
      let e = new Vse();
      for (let n = 0; n < this._colors; n++) {
        if (this._sums[n] > 0) {
          let t = this._sums[n];
          let a = this._reds[n] / t;
          let r = this._greens[n] / t;
          let o = this._blues[n] / t;
          let c = this._alphas[n] / t;
          let s = dp.createByRGBA(a | 0, r | 0, o | 0, c | 0);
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
      let n = ZT(this._colors);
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
        let s = Da._volume(this._cubes[c], this._weights);
        if (s > 0) {
          t[c] = Da._volume(this._cubes[c], this._momentsRed) / s | 0;
          a[c] = Da._volume(this._cubes[c], this._momentsGreen) / s | 0;
          r[c] = Da._volume(this._cubes[c], this._momentsBlue) / s | 0;
          o[c] = Da._volume(this._cubes[c], this._momentsAlpha) / s | 0;
        } else {
          t[c] = 0;
          a[c] = 0;
          r[c] = 0;
          o[c] = 0;
        }
      }
      this._reds = ZT(this._colors + 1);
      this._greens = ZT(this._colors + 1);
      this._blues = ZT(this._colors + 1);
      this._alphas = ZT(this._colors + 1);
      this._sums = ZT(this._colors + 1);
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
      let c = KT(this._sideSize, this._sideSize, this._sideSize);
      let s = KT(this._sideSize, this._sideSize, this._sideSize);
      let A = KT(this._sideSize, this._sideSize, this._sideSize);
      let l = KT(this._sideSize, this._sideSize, this._sideSize);
      let p = KT(this._sideSize, this._sideSize, this._sideSize);
      let g = KT(this._sideSize, this._sideSize, this._sideSize);
      let b = 0;
      let f = new Fy(this._alphaMaxSideIndex * this._maxSideIndex, 99);
      for (let h = 1; h <= this._alphaMaxSideIndex; ++h) {
        PT(c, this._sideSize, this._sideSize, this._sideSize, 0);
        PT(s, this._sideSize, this._sideSize, this._sideSize, 0);
        PT(A, this._sideSize, this._sideSize, this._sideSize, 0);
        PT(l, this._sideSize, this._sideSize, this._sideSize, 0);
        PT(p, this._sideSize, this._sideSize, this._sideSize, 0);
        PT(g, this._sideSize, this._sideSize, this._sideSize, 0);
        for (let y = 1; y <= this._maxSideIndex; ++y, ++b) {
          if (f.shouldNotify(b)) {
            yield {
              progress: f.progress
            };
          }
          TT(e, this._sideSize, 0);
          TT(n, this._sideSize, 0);
          TT(t, this._sideSize, 0);
          TT(a, this._sideSize, 0);
          TT(r, this._sideSize, 0);
          TT(o, this._sideSize, 0);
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
      return Da._volumeFloat(e, n) | 0;
    }
    static _top(e, n, t, a) {
      let r;
      switch (n) {
        case Da._alpha:
          r = a[t][e.redMaximum][e.greenMaximum][e.blueMaximum] - a[t][e.redMaximum][e.greenMinimum][e.blueMaximum] - a[t][e.redMinimum][e.greenMaximum][e.blueMaximum] + a[t][e.redMinimum][e.greenMinimum][e.blueMaximum] - (a[t][e.redMaximum][e.greenMaximum][e.blueMinimum] - a[t][e.redMaximum][e.greenMinimum][e.blueMinimum] - a[t][e.redMinimum][e.greenMaximum][e.blueMinimum] + a[t][e.redMinimum][e.greenMinimum][e.blueMinimum]);
          break;
        case Da._red:
          r = a[e.alphaMaximum][t][e.greenMaximum][e.blueMaximum] - a[e.alphaMaximum][t][e.greenMinimum][e.blueMaximum] - a[e.alphaMinimum][t][e.greenMaximum][e.blueMaximum] + a[e.alphaMinimum][t][e.greenMinimum][e.blueMaximum] - (a[e.alphaMaximum][t][e.greenMaximum][e.blueMinimum] - a[e.alphaMaximum][t][e.greenMinimum][e.blueMinimum] - a[e.alphaMinimum][t][e.greenMaximum][e.blueMinimum] + a[e.alphaMinimum][t][e.greenMinimum][e.blueMinimum]);
          break;
        case Da._green:
          r = a[e.alphaMaximum][e.redMaximum][t][e.blueMaximum] - a[e.alphaMaximum][e.redMinimum][t][e.blueMaximum] - a[e.alphaMinimum][e.redMaximum][t][e.blueMaximum] + a[e.alphaMinimum][e.redMinimum][t][e.blueMaximum] - (a[e.alphaMaximum][e.redMaximum][t][e.blueMinimum] - a[e.alphaMaximum][e.redMinimum][t][e.blueMinimum] - a[e.alphaMinimum][e.redMaximum][t][e.blueMinimum] + a[e.alphaMinimum][e.redMinimum][t][e.blueMinimum]);
          break;
        case Da._blue:
          r = a[e.alphaMaximum][e.redMaximum][e.greenMaximum][t] - a[e.alphaMaximum][e.redMaximum][e.greenMinimum][t] - a[e.alphaMaximum][e.redMinimum][e.greenMaximum][t] + a[e.alphaMaximum][e.redMinimum][e.greenMinimum][t] - (a[e.alphaMinimum][e.redMaximum][e.greenMaximum][t] - a[e.alphaMinimum][e.redMaximum][e.greenMinimum][t] - a[e.alphaMinimum][e.redMinimum][e.greenMaximum][t] + a[e.alphaMinimum][e.redMinimum][e.greenMinimum][t]);
          break;
        default:
          throw new Error("impossible");
      }
      return r | 0;
    }
    static _bottom(e, n, t) {
      switch (n) {
        case Da._alpha:
          return -t[e.alphaMinimum][e.redMaximum][e.greenMaximum][e.blueMaximum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMaximum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMaximum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMaximum] - (-t[e.alphaMinimum][e.redMaximum][e.greenMaximum][e.blueMinimum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMinimum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMinimum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
        case Da._red:
          return -t[e.alphaMaximum][e.redMinimum][e.greenMaximum][e.blueMaximum] + t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMaximum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMaximum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMaximum] - (-t[e.alphaMaximum][e.redMinimum][e.greenMaximum][e.blueMinimum] + t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMinimum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMinimum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
        case Da._green:
          return -t[e.alphaMaximum][e.redMaximum][e.greenMinimum][e.blueMaximum] + t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMaximum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMaximum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMaximum] - (-t[e.alphaMaximum][e.redMaximum][e.greenMinimum][e.blueMinimum] + t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMinimum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMinimum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
        case Da._blue:
          return -t[e.alphaMaximum][e.redMaximum][e.greenMaximum][e.blueMinimum] + t[e.alphaMaximum][e.redMaximum][e.greenMinimum][e.blueMinimum] + t[e.alphaMaximum][e.redMinimum][e.greenMaximum][e.blueMinimum] - t[e.alphaMaximum][e.redMinimum][e.greenMinimum][e.blueMinimum] - (-t[e.alphaMinimum][e.redMaximum][e.greenMaximum][e.blueMinimum] + t[e.alphaMinimum][e.redMaximum][e.greenMinimum][e.blueMinimum] + t[e.alphaMinimum][e.redMinimum][e.greenMaximum][e.blueMinimum] - t[e.alphaMinimum][e.redMinimum][e.greenMinimum][e.blueMinimum]);
        default:
          return 0;
      }
    }
    _calculateVariance(e) {
      let n = Da._volume(e, this._momentsRed);
      let t = Da._volume(e, this._momentsGreen);
      let a = Da._volume(e, this._momentsBlue);
      let r = Da._volume(e, this._momentsAlpha);
      let o = Da._volumeFloat(e, this._moments);
      let c = Da._volume(e, this._weights);
      let s = n * n + t * t + a * a + r * r;
      return o - s / c;
    }
    _maximize(e, n, t, a, r, o, c, s, A) {
      let l = Da._bottom(e, n, this._momentsRed) | 0;
      let p = Da._bottom(e, n, this._momentsGreen) | 0;
      let g = Da._bottom(e, n, this._momentsBlue) | 0;
      let b = Da._bottom(e, n, this._momentsAlpha) | 0;
      let f = Da._bottom(e, n, this._weights) | 0;
      let h = 0;
      let y = -1;
      for (let w = t; w < a; ++w) {
        let C = l + Da._top(e, n, w, this._momentsRed);
        let Q = p + Da._top(e, n, w, this._momentsGreen);
        let I = g + Da._top(e, n, w, this._momentsBlue);
        let M = b + Da._top(e, n, w, this._momentsAlpha);
        let v = f + Da._top(e, n, w, this._weights);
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
      let a = Da._volume(e, this._momentsRed);
      let r = Da._volume(e, this._momentsGreen);
      let o = Da._volume(e, this._momentsBlue);
      let c = Da._volume(e, this._momentsAlpha);
      let s = Da._volume(e, this._weights);
      let A = this._maximize(e, Da._red, e.redMinimum + 1, e.redMaximum, a, r, o, c, s);
      let l = this._maximize(e, Da._green, e.greenMinimum + 1, e.greenMaximum, a, r, o, c, s);
      let p = this._maximize(e, Da._blue, e.blueMinimum + 1, e.blueMaximum, a, r, o, c, s);
      let g = this._maximize(e, Da._alpha, e.alphaMinimum + 1, e.alphaMaximum, a, r, o, c, s);
      if (g.max >= A.max && g.max >= l.max && g.max >= p.max) {
        t = Da._alpha;
        if (g.position < 0) {
          return false;
        }
      } else if (A.max >= g.max && A.max >= l.max && A.max >= p.max) {
        t = Da._red;
      } else if (l.max >= g.max && l.max >= A.max && l.max >= p.max) {
        t = Da._green;
      } else {
        t = Da._blue;
      }
      n.redMaximum = e.redMaximum;
      n.greenMaximum = e.greenMaximum;
      n.blueMaximum = e.blueMaximum;
      n.alphaMaximum = e.alphaMaximum;
      switch (t) {
        case Da._red:
          n.redMinimum = e.redMaximum = A.position;
          n.greenMinimum = e.greenMinimum;
          n.blueMinimum = e.blueMinimum;
          n.alphaMinimum = e.alphaMinimum;
          break;
        case Da._green:
          n.greenMinimum = e.greenMaximum = l.position;
          n.redMinimum = e.redMinimum;
          n.blueMinimum = e.blueMinimum;
          n.alphaMinimum = e.alphaMinimum;
          break;
        case Da._blue:
          n.blueMinimum = e.blueMaximum = p.position;
          n.redMinimum = e.redMinimum;
          n.greenMinimum = e.greenMinimum;
          n.alphaMinimum = e.alphaMinimum;
          break;
        case Da._alpha:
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
        this._cubes[n] = new Nln();
      }
      this._cubes[0].redMinimum = 0;
      this._cubes[0].greenMinimum = 0;
      this._cubes[0].blueMinimum = 0;
      this._cubes[0].alphaMinimum = 0;
      this._cubes[0].redMaximum = this._maxSideIndex;
      this._cubes[0].greenMaximum = this._maxSideIndex;
      this._cubes[0].blueMaximum = this._maxSideIndex;
      this._cubes[0].alphaMaximum = this._alphaMaxSideIndex;
      this._weights = JT(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._momentsRed = JT(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._momentsGreen = JT(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._momentsBlue = JT(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._momentsAlpha = JT(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
      this._moments = JT(this._alphaSideSize, this._sideSize, this._sideSize, this._sideSize);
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
  var WT = Da;
  xn(WT, "_alpha", 3);
  xn(WT, "_red", 2);
  xn(WT, "_green", 1);
  xn(WT, "_blue", 0);
  var Gln = {};
  Fb(Gln, {
    AbstractImageQuantizer: () => xye,
    ErrorDiffusionArray: () => Db,
    ErrorDiffusionArrayKernel: () => Mln,
    ErrorDiffusionRiemersma: () => c8e,
    NearestColor: () => Lln
  });
  var xye = class {
    quantizeSync(e, n) {
      for (let t of this.quantize(e, n)) {
        if (t.pointContainer) {
          return t.pointContainer;
        }
      }
      throw new Error("unreachable");
    }
  };
  var Lln = class extends xye {
    constructor(e) {
      super();
      xn(this, "_distance");
      this._distance = e;
    }
    *quantize(e, n) {
      let t = e.getPointArray();
      let a = e.getWidth();
      let r = e.getHeight();
      let o = new Fy(r, 99);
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
  var Mln = (e => {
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
  })(Mln || {});
  var Db = class extends xye {
    constructor(e, n, t = true, a = 0, r = false) {
      super();
      xn(this, "_minColorDistance");
      xn(this, "_serpentine");
      xn(this, "_kernel");
      xn(this, "_calculateErrorLikeGIMP");
      xn(this, "_distance");
      this._setKernel(n);
      this._distance = e;
      this._minColorDistance = a;
      this._serpentine = t;
      this._calculateErrorLikeGIMP = r;
    }
    *quantize(e, n) {
      let t = e.getPointArray();
      let a = new dp();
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
      let l = new Fy(o, 99);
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
          let I = dp.createByRGBA(jm(C.r + Q[0]), jm(C.g + Q[1]), jm(C.b + Q[2]), jm(C.a + Q[3]));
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
  function* mlt(e, n, t) {
    let a = Math.max(e, n);
    let r = Math.floor(Math.log(a) / Math.log(2) + 1);
    let o = new Fy(e * n, 99);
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
    yield* Qs(c, 1);
    mp(c, 0);
  }
  function* Qs(e, n) {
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
        yield* Qs(e, 1);
        mp(e, 3);
        yield* Qs(e, 2);
        mp(e, 4);
        yield* Qs(e, 2);
        mp(e, 2);
        yield* Qs(e, 4);
        break;
      case 3:
        yield* Qs(e, 4);
        mp(e, 2);
        yield* Qs(e, 3);
        mp(e, 1);
        yield* Qs(e, 3);
        mp(e, 3);
        yield* Qs(e, 1);
        break;
      case 1:
        yield* Qs(e, 2);
        mp(e, 4);
        yield* Qs(e, 1);
        mp(e, 3);
        yield* Qs(e, 1);
        mp(e, 1);
        yield* Qs(e, 3);
        break;
      case 4:
        yield* Qs(e, 3);
        mp(e, 1);
        yield* Qs(e, 4);
        mp(e, 2);
        yield* Qs(e, 4);
        mp(e, 4);
        yield* Qs(e, 2);
        break;
      default:
        break;
    }
    e.level++;
  }
  function mp(e, n) {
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
  var c8e = class extends xye {
    constructor(e, n = 16, t = 1) {
      super();
      xn(this, "_distance");
      xn(this, "_weights");
      xn(this, "_errorQueueSize");
      this._distance = e;
      this._errorQueueSize = n;
      this._weights = c8e._createWeights(t, n);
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
      yield* mlt(a, r, (s, A) => {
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
        let h = dp.createByRGBA(jm(p), jm(g), jm(b), jm(f));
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
  var qln = {};
  Fb(qln, {
    ssim: () => glt
  });
  var ult = 0.01;
  var dlt = 0.03;
  function glt(e, n) {
    if (e.getHeight() !== n.getHeight() || e.getWidth() !== n.getWidth()) {
      throw new Error("Images have different sizes!");
    }
    let a = 255;
    let r = (ult * a) ** 2;
    let o = (dlt * a) ** 2;
    let c = 0;
    let s = 0;
    blt(e, n, (A, l, p, g) => {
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
  function blt(e, n, t) {
    let r = e.getWidth();
    let o = e.getHeight();
    for (let c = 0; c < o; c += 8) {
      for (let s = 0; s < r; s += 8) {
        let A = Math.min(8, r - s);
        let l = Math.min(8, o - c);
        let p = eln(e, s, c, A, l);
        let g = eln(n, s, c, A, l);
        let b = nln(p);
        let f = nln(g);
        t(p, g, b, f);
      }
    }
  }
  function eln(e, n, t, a, r) {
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
  function nln(e) {
    let n = 0;
    for (let t of e) {
      n += t;
    }
    return n / e.length;
  }
  var kye = typeof setImmediate === "function" ? setImmediate : typeof process !== "undefined" && typeof (process == null ? undefined : process.nextTick) === "function" ? e => process.nextTick(e) : e => setTimeout(e, 0);
  function flt(e, {
    colorDistanceFormula: n,
    paletteQuantization: t,
    colors: a
  } = {}) {
    let r = vye(n);
    let o = Uln(r, t, a);
    e.forEach(c => o.sample(c));
    return o.quantizeSync();
  }
  async function hlt(e, {
    colorDistanceFormula: n,
    paletteQuantization: t,
    colors: a,
    onProgress: r
  } = {}) {
    return new Promise((o, c) => {
      let s = vye(n);
      let A = Uln(s, t, a);
      e.forEach(b => A.sample(b));
      let l;
      let p = A.quantize();
      let g = () => {
        try {
          let b = p.next();
          if (b.done) {
            o(l);
          } else {
            if (b.value.palette) {
              l = b.value.palette;
            }
            if (r) {
              r(b.value.progress);
            }
            kye(g);
          }
        } catch (b) {
          c(b);
        }
      };
      kye(g);
    });
  }
  function ylt(e, n, {
    colorDistanceFormula: t,
    imageQuantization: a
  } = {}) {
    let r = vye(t);
    return jln(r, a).quantizeSync(e, n);
  }
  async function wlt(e, n, {
    colorDistanceFormula: t,
    imageQuantization: a,
    onProgress: r
  } = {}) {
    return new Promise((o, c) => {
      let s = vye(t);
      let A = jln(s, a);
      let l;
      let p = A.quantize(e, n);
      let g = () => {
        try {
          let b = p.next();
          if (b.done) {
            o(l);
          } else {
            if (b.value.pointContainer) {
              l = b.value.pointContainer;
            }
            if (r) {
              r(b.value.progress);
            }
            kye(g);
          }
        } catch (b) {
          c(b);
        }
      };
      kye(g);
    });
  }
  function vye(e = "euclidean-bt709") {
    switch (e) {
      case "cie94-graphic-arts":
        return new yln();
      case "cie94-textiles":
        return new hln();
      case "ciede2000":
        return new dd();
      case "color-metric":
        return new wln();
      case "euclidean":
        return new Bln();
      case "euclidean-bt709":
        return new _ln();
      case "euclidean-bt709-noalpha":
        return new Cln();
      case "manhattan":
        return new kln();
      case "manhattan-bt709":
        return new Qln();
      case "manhattan-nommyde":
        return new Eln();
      case "pngquant":
        return new Iln();
      default:
        throw new Error(`Unknown colorDistanceFormula ${e}`);
    }
  }
  function jln(e, n = "floyd-steinberg") {
    switch (n) {
      case "nearest":
        return new Lln(e);
      case "riemersma":
        return new c8e(e);
      case "floyd-steinberg":
        return new Db(e, 0);
      case "false-floyd-steinberg":
        return new Db(e, 1);
      case "stucki":
        return new Db(e, 2);
      case "atkinson":
        return new Db(e, 3);
      case "jarvis":
        return new Db(e, 4);
      case "burkes":
        return new Db(e, 5);
      case "sierra":
        return new Db(e, 6);
      case "two-sierra":
        return new Db(e, 7);
      case "sierra-lite":
        return new Db(e, 8);
      default:
        throw new Error(`Unknown imageQuantization ${n}`);
    }
  }
  function Uln(e, n = "wuquant", t = 256) {
    switch (n) {
      case "neuquant":
        return new wo(e, t);
      case "rgbquant":
        return new $ln(e, t);
      case "wuquant":
        return new WT(e, t);
      case "neuquant-float":
        return new Bo(e, t);
      default:
        throw new Error(`Unknown paletteQuantization ${n}`);
    }
  }
  Sln.exports = VAt(tln);
});
