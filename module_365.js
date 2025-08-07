var jgn = he((Ura, qgn) => {
  var Mgn = Fgn();
  function Tbt() {
    return (0, eval)("this");
  }
  qgn.exports = {
    create: function (e, n) {
      n = n || Tbt();
      if (e instanceof n.ArrayBuffer) {
        var t = Ngn();
        return new Mgn(new t(e, 0, e.byteLength, true, n));
      } else {
        var a = Lgn();
        return new Mgn(new a(e, 0, e.length, true));
      }
    }
  };
});
function I9e(e) {
  let n = e._exif;
  return n && n.tags && n.tags.Orientation || 1;
}
function Wbt(e) {
  let n = e.bitmap.width;
  let t = e.bitmap.height;
  switch (I9e(e)) {
    case 1:
      return null;
    case 2:
      return function (a, r) {
        return [n - a - 1, r];
      };
    case 3:
      return function (a, r) {
        return [n - a - 1, t - r - 1];
      };
    case 4:
      return function (a, r) {
        return [a, t - r - 1];
      };
    case 5:
      return function (a, r) {
        return [r, a];
      };
    case 6:
      return function (a, r) {
        return [r, t - a - 1];
      };
    case 7:
      return function (a, r) {
        return [n - r - 1, t - a - 1];
      };
    case 8:
      return function (a, r) {
        return [n - r - 1, a];
      };
    default:
      return null;
  }
}
function Xbt(e, n, t, a) {
  let r = e.bitmap.data;
  let o = e.bitmap.width;
  let c = Buffer.alloc(r.length);
  for (let s = 0; s < n; s++) {
    for (let A = 0; A < t; A++) {
      let [l, p] = a(s, A);
      let g = n * A + s << 2;
      let b = o * p + l << 2;
      let f = r.readUInt32BE(b);
      c.writeUInt32BE(f, g);
    }
  }
  e.bitmap.data = c;
  e.bitmap.width = n;
  e.bitmap.height = t;
  e._exif.tags.Orientation = 1;
}
function Vbt(e) {
  if (I9e(e) < 2) {
    return;
  }
  let n = Wbt(e);
  let t = I9e(e) > 4;
  let a = t ? e.bitmap.height : e.bitmap.width;
  let r = t ? e.bitmap.width : e.bitmap.height;
  if (n) {
    Xbt(e, a, r, n);
  }
}
async function Sgn(e, n) {
  try {
    e._exif = Ugn.default.create(n).parse();
    Vbt(e);
  } catch {}
}
var Ugn;
var zgn = G(() => {
  Ugn = nt(jgn(), 1);
});
function Rgn(e) {
  let n = Buffer.alloc(e.byteLength);
  let t = new Uint8Array(e);
  for (let a = 0; a < n.length; ++a) {
    n[a] = t[a];
  }
  return n;
}
function Ogn({
  plugins: e,
  formats: n
} = {}) {
  let t = e || [];
  let a = (n || []).map(o => o());
  let r = class o {
    bitmap = x9e;
    background = 0;
    formats = [];
    mime;
    constructor(c = x9e) {
      this.formats = a;
      if ("data" in c) {
        this.bitmap = c;
      } else {
        this.bitmap = {
          data: Buffer.alloc(c.width * c.height * 4),
          width: c.width,
          height: c.height
        };
        if (c.color) {
          this.background = typeof c.color === "string" ? OAn(c.color) : c.color;
          for (let s = 0; s < this.bitmap.data.length; s += 4) {
            this.bitmap.data.writeUInt32BE(this.background, s);
          }
        }
      }
      for (let s of t) {
        for (let A in s) {
          this[A] = (...l) => {
            let p = s[A]?.(this, ...l);
            if (typeof p === "object" && "bitmap" in p) {
              this.bitmap = p.bitmap;
              return this;
            }
            return p;
          };
        }
      }
    }
    static async read(c, s) {
      if (Buffer.isBuffer(c) || c instanceof ArrayBuffer) {
        return this.fromBuffer(c);
      }
      if (Pdn(c)) {
        return this.fromBuffer(await Jdn(c));
      }
      let [A, l] = await v9e.to(fetch(c));
      if (A) {
        throw new Error(`Could not load Buffer from URL: ${c}`);
      }
      if (!l.ok) {
        throw new Error(`HTTP Status ${l.status} for url ${c}`);
      }
      let [p, g] = await v9e.to(l.arrayBuffer());
      if (p) {
        throw new Error(`Could not load Buffer from ${c}`);
      }
      let b = Rgn(g);
      return this.fromBuffer(b, s);
    }
    static fromBitmap(c) {
      let s;
      if (c.data instanceof Buffer) {
        s = Buffer.from(c.data);
      }
      if (c.data instanceof Uint8Array || c.data instanceof Uint8ClampedArray) {
        s = Buffer.from(c.data.buffer);
      }
      if (Array.isArray(c.data)) {
        s = Buffer.concat(c.data.map(A => Buffer.from(A.toString(16).padStart(8, "0"), "hex")));
      }
      if (!s) {
        throw new Error("data must be a Buffer");
      }
      if (typeof c.height !== "number" || typeof c.width !== "number") {
        throw new Error("bitmap must have width and height");
      }
      return new r({
        height: c.height,
        width: c.width,
        data: s
      });
    }
    static async fromBuffer(c, s) {
      let A = c instanceof ArrayBuffer ? Rgn(c) : c;
      let l = await Hgn.default.fromBuffer(A);
      if (!l || !l.mime) {
        throw new Error("Could not find MIME for Buffer");
      }
      let p = a.find(b => b.mime === l.mime);
      if (!p || !p.decode) {
        throw new Error(`Mime type ${l.mime} does not support decoding`);
      }
      let g = new r(await p.decode(A, s?.[p.mime]));
      g.mime = l.mime;
      Sgn(g, A);
      return g;
    }
    inspect() {
      return "<Jimp " + (this.bitmap === x9e ? "pending..." : this.bitmap.width + "x" + this.bitmap.height) + ">";
    }
    toString() {
      return "[object Jimp]";
    }
    get width() {
      return this.bitmap.width;
    }
    get height() {
      return this.bitmap.height;
    }
    async getBuffer(c, s) {
      let A = this.formats.find(p => p.mime === c);
      if (!A || !A.encode) {
        throw new Error(`Unsupported MIME type: ${c}`);
      }
      let l;
      if (A.hasAlpha) {
        l = this;
      } else {
        l = new r({
          width: this.bitmap.width,
          height: this.bitmap.height,
          color: this.background
        });
        mW(l, this);
      }
      return A.encode(l.bitmap, s);
    }
    async getBase64(c, s) {
      let A = await this.getBuffer(c, s);
      return "data:" + c + ";base64," + A.toString("base64");
    }
    async write(c, s) {
      let A = Ygn.default.getType(c);
      await Kdn(c, await this.getBuffer(A, s));
    }
    clone() {
      return new r({
        ...this.bitmap,
        data: Buffer.from(this.bitmap.data)
      });
    }
    getPixelIndex(c, s, A) {
      let l;
      let p;
      if (!A) {
        A = fd.EXTEND;
      }
      if (typeof c !== "number" || typeof s !== "number") {
        throw new Error("x and y must be numbers");
      }
      c = Math.round(c);
      s = Math.round(s);
      l = c;
      p = s;
      if (A === fd.EXTEND) {
        if (c < 0) {
          l = 0;
        }
        if (c >= this.bitmap.width) {
          l = this.bitmap.width - 1;
        }
        if (s < 0) {
          p = 0;
        }
        if (s >= this.bitmap.height) {
          p = this.bitmap.height - 1;
        }
      }
      if (A === fd.WRAP) {
        if (c < 0) {
          l = this.bitmap.width + c;
        }
        if (c >= this.bitmap.width) {
          l = c % this.bitmap.width;
        }
        if (s < 0) {
          p = this.bitmap.height + s;
        }
        if (s >= this.bitmap.height) {
          p = s % this.bitmap.height;
        }
      }
      let g = this.bitmap.width * p + l << 2;
      if (l < 0 || l >= this.bitmap.width) {
        g = -1;
      }
      if (p < 0 || p >= this.bitmap.height) {
        g = -1;
      }
      return g;
    }
    getPixelColor(c, s) {
      if (typeof c !== "number" || typeof s !== "number") {
        throw new Error("x and y must be numbers");
      }
      let A = this.getPixelIndex(c, s);
      return this.bitmap.data.readUInt32BE(A);
    }
    setPixelColor(c, s, A) {
      if (typeof c !== "number" || typeof s !== "number" || typeof A !== "number") {
        throw new Error("hex, x and y must be numbers");
      }
      let l = this.getPixelIndex(s, A);
      this.bitmap.data.writeUInt32BE(c, l);
      return this;
    }
    hasAlpha() {
      let {
        width: c,
        height: s,
        data: A
      } = this.bitmap;
      let l = c * s << 2;
      for (let p = 3; p < l; p += 4) {
        if (A[p] !== 255) {
          return true;
        }
      }
      return false;
    }
    composite(c, s = 0, A = 0, l = {}) {
      return mW(this, c, s, A, l);
    }
    scan(c, s, A, l, p) {
      return qm(this, c, s, A, l, p);
    }
    scanIterator(c = 0, s = 0, A = this.bitmap.width, l = this.bitmap.height) {
      if (typeof c !== "number" || typeof s !== "number") {
        throw new Error("x and y must be numbers");
      }
      if (typeof A !== "number" || typeof l !== "number") {
        throw new Error("w and h must be numbers");
      }
      return YAn(this, c, s, A, l);
    }
  };
  return r;
}
var Hgn;
var v9e;
var Ygn;
var x9e;
var gW = G(() => {
  _6();
  hl();
  Hgn = nt(Hdn(), 1);
  v9e = nt(Odn(), 1);
  Tdn();
  Ygn = nt(tgn(), 1);
  C9e();
  zgn();
  C9e();
  B9e();
  x9e = {
    data: Buffer.alloc(0),
    width: 0,
    height: 0
  };
});
var bp;
var D9e = G(() => {
  (function (e) {
    e.NEAREST_NEIGHBOR = "nearestNeighbor";
    e.BILINEAR = "bilinearInterpolation";
    e.BICUBIC = "bicubicInterpolation";
    e.HERMITE = "hermiteInterpolation";
    e.BEZIER = "bezierInterpolation";
  })(bp ||= {});
});
function Bc(e, n, t, a, r, o, c) {
  this.widthOriginal = Math.abs(Math.floor(e) || 0);
  this.heightOriginal = Math.abs(Math.floor(n) || 0);
  this.targetWidth = Math.abs(Math.floor(t) || 0);
  this.targetHeight = Math.abs(Math.floor(a) || 0);
  this.colorChannels = r ? 4 : 3;
  this.interpolationPass = Boolean(o);
  this.resizeCallback = typeof c === "function" ? c : function () {};
  this.targetWidthMultipliedByChannels = this.targetWidth * this.colorChannels;
  this.originalWidthMultipliedByChannels = this.widthOriginal * this.colorChannels;
  this.originalHeightMultipliedByChannels = this.heightOriginal * this.colorChannels;
  this.widthPassResultSize = this.targetWidthMultipliedByChannels * this.heightOriginal;
  this.finalResultSize = this.targetWidthMultipliedByChannels * this.targetHeight;
  this.initialize();
}
var Zgn;
var Jgn = G(() => {
  Bc.prototype.initialize = function () {
    if (this.widthOriginal > 0 && this.heightOriginal > 0 && this.targetWidth > 0 && this.targetHeight > 0) {
      this.configurePasses();
    } else {
      console.log(this);
      throw new Error("Invalid settings specified for the resizer.");
    }
  };
  Bc.prototype.configurePasses = function () {
    if (this.widthOriginal === this.targetWidth) {
      this.resizeWidth = this.bypassResizer;
    } else {
      this.ratioWeightWidthPass = this.widthOriginal / this.targetWidth;
      if (this.ratioWeightWidthPass < 1 && this.interpolationPass) {
        this.initializeFirstPassBuffers(true);
        this.resizeWidth = this.colorChannels === 4 ? this.resizeWidthInterpolatedRGBA : this.resizeWidthInterpolatedRGB;
      } else {
        this.initializeFirstPassBuffers(false);
        this.resizeWidth = this.colorChannels === 4 ? this.resizeWidthRGBA : this.resizeWidthRGB;
      }
    }
    if (this.heightOriginal === this.targetHeight) {
      this.resizeHeight = this.bypassResizer;
    } else {
      this.ratioWeightHeightPass = this.heightOriginal / this.targetHeight;
      if (this.ratioWeightHeightPass < 1 && this.interpolationPass) {
        this.initializeSecondPassBuffers(true);
        this.resizeHeight = this.resizeHeightInterpolated;
      } else {
        this.initializeSecondPassBuffers(false);
        this.resizeHeight = this.colorChannels === 4 ? this.resizeHeightRGBA : this.resizeHeightRGB;
      }
    }
  };
  Bc.prototype._resizeWidthInterpolatedRGBChannels = function (e, n) {
    let t = n ? 4 : 3;
    let a = this.ratioWeightWidthPass;
    let r = this.widthBuffer;
    let o = 0;
    let c = 0;
    let s = 0;
    let A = 0;
    let l = 0;
    let p;
    for (p = 0; o < 0.3333333333333333; p += t, o += a) {
      c = p;
      s = 0;
      for (; c < this.widthPassResultSize; s += this.originalWidthMultipliedByChannels, c += this.targetWidthMultipliedByChannels) {
        r[c] = e[s];
        r[c + 1] = e[s + 1];
        r[c + 2] = e[s + 2];
        if (n) {
          r[c + 3] = e[s + 3];
        }
      }
    }
    o -= 0.3333333333333333;
    let g;
    for (g = this.widthOriginal - 1; o < g; p += t, o += a) {
      l = o % 1;
      A = 1 - l;
      c = p;
      s = Math.floor(o) * t;
      for (; c < this.widthPassResultSize; s += this.originalWidthMultipliedByChannels, c += this.targetWidthMultipliedByChannels) {
        r[c + 0] = e[s + 0] * A + e[s + t + 0] * l;
        r[c + 1] = e[s + 1] * A + e[s + t + 1] * l;
        r[c + 2] = e[s + 2] * A + e[s + t + 2] * l;
        if (n) {
          r[c + 3] = e[s + 3] * A + e[s + t + 3] * l;
        }
      }
    }
    for (g = this.originalWidthMultipliedByChannels - t; p < this.targetWidthMultipliedByChannels; p += t) {
      c = p;
      s = g;
      for (; c < this.widthPassResultSize; s += this.originalWidthMultipliedByChannels, c += this.targetWidthMultipliedByChannels) {
        r[c] = e[s];
        r[c + 1] = e[s + 1];
        r[c + 2] = e[s + 2];
        if (n) {
          r[c + 3] = e[s + 3];
        }
      }
    }
    return r;
  };
  Bc.prototype._resizeWidthRGBChannels = function (e, n) {
    let t = n ? 4 : 3;
    let a = this.ratioWeightWidthPass;
    let r = 1 / a;
    let o = this.originalWidthMultipliedByChannels - t + 1;
    let c = this.targetWidthMultipliedByChannels - t + 1;
    let s = this.outputWidthWorkBench;
    let A = this.widthBuffer;
    let l = this.outputWidthWorkBenchOpaquePixelsCount;
    let p = 0;
    let g = 0;
    let b = 0;
    let f = 0;
    let h = 0;
    let y = 0;
    let w = 0;
    let C = 1;
    let Q = 0;
    let I = 0;
    let M = 0;
    let v = 0;
    do {
      for (h = 0; h < this.originalHeightMultipliedByChannels;) {
        s[h++] = 0;
        s[h++] = 0;
        s[h++] = 0;
        if (n) {
          s[h++] = 0;
          l[h / t - 1] = 0;
        }
      }
      p = a;
      do {
        g = 1 + b - f;
        C = Math.min(p, g);
        h = 0;
        y = b;
        for (; h < this.originalHeightMultipliedByChannels; y += o) {
          Q = e[y];
          I = e[++y];
          M = e[++y];
          v = n ? e[++y] : 255;
          s[h++] += (v ? Q : 0) * C;
          s[h++] += (v ? I : 0) * C;
          s[h++] += (v ? M : 0) * C;
          if (n) {
            s[h++] += v * C;
            l[h / t - 1] += v ? C : 0;
          }
        }
        if (p >= g) {
          b += t;
          f = b;
          p -= g;
        } else {
          f += p;
          break;
        }
      } while (p > 0 && b < this.originalWidthMultipliedByChannels);
      h = 0;
      y = w;
      for (; h < this.originalHeightMultipliedByChannels; y += c) {
        p = n ? l[h / t] : 1;
        C = n ? p ? 1 / p : 0 : r;
        A[y] = s[h++] * C;
        A[++y] = s[h++] * C;
        A[++y] = s[h++] * C;
        if (n) {
          A[++y] = s[h++] * r;
        }
      }
      w += t;
    } while (w < this.targetWidthMultipliedByChannels);
    return A;
  };
  Bc.prototype._resizeHeightRGBChannels = function (e, n) {
    let t = this.ratioWeightHeightPass;
    let a = 1 / t;
    let r = this.outputHeightWorkBench;
    let o = this.heightBuffer;
    let c = this.outputHeightWorkBenchOpaquePixelsCount;
    let s = 0;
    let A = 0;
    let l = 0;
    let p = 0;
    let g = 0;
    let b = 0;
    let f = 0;
    let h = 1;
    let y = 0;
    let w = 0;
    let C = 0;
    let Q = 0;
    do {
      for (g = 0; g < this.targetWidthMultipliedByChannels;) {
        r[g++] = 0;
        r[g++] = 0;
        r[g++] = 0;
        if (n) {
          r[g++] = 0;
          c[g / 4 - 1] = 0;
        }
      }
      s = t;
      do {
        A = 1 + l - p;
        h = Math.min(s, A);
        f = l;
        for (g = 0; g < this.targetWidthMultipliedByChannels;) {
          y = e[f++];
          w = e[f++];
          C = e[f++];
          Q = n ? e[f++] : 255;
          r[g++] += (Q ? y : 0) * h;
          r[g++] += (Q ? w : 0) * h;
          r[g++] += (Q ? C : 0) * h;
          if (n) {
            r[g++] += Q * h;
            c[g / 4 - 1] += Q ? h : 0;
          }
        }
        if (s >= A) {
          l = f;
          p = l;
          s -= A;
        } else {
          p += s;
          break;
        }
      } while (s > 0 && l < this.widthPassResultSize);
      for (g = 0; g < this.targetWidthMultipliedByChannels;) {
        s = n ? c[g / 4] : 1;
        h = n ? s ? 1 / s : 0 : a;
        o[b++] = Math.round(r[g++] * h);
        o[b++] = Math.round(r[g++] * h);
        o[b++] = Math.round(r[g++] * h);
        if (n) {
          o[b++] = Math.round(r[g++] * a);
        }
      }
    } while (b < this.finalResultSize);
    return o;
  };
  Bc.prototype.resizeWidthInterpolatedRGB = function (e) {
    return this._resizeWidthInterpolatedRGBChannels(e, false);
  };
  Bc.prototype.resizeWidthInterpolatedRGBA = function (e) {
    return this._resizeWidthInterpolatedRGBChannels(e, true);
  };
  Bc.prototype.resizeWidthRGB = function (e) {
    return this._resizeWidthRGBChannels(e, false);
  };
  Bc.prototype.resizeWidthRGBA = function (e) {
    return this._resizeWidthRGBChannels(e, true);
  };
  Bc.prototype.resizeHeightInterpolated = function (e) {
    let n = this.ratioWeightHeightPass;
    let t = this.heightBuffer;
    let a = 0;
    let r = 0;
    let o = 0;
    let c = 0;
    let s = 0;
    let A = 0;
    let l = 0;
    let p;
    for (; a < 0.3333333333333333; a += n) {
      for (o = 0; o < this.targetWidthMultipliedByChannels;) {
        t[r++] = Math.round(e[o++]);
      }
    }
    a -= 0.3333333333333333;
    for (p = this.heightOriginal - 1; a < p; a += n) {
      l = a % 1;
      A = 1 - l;
      c = Math.floor(a) * this.targetWidthMultipliedByChannels;
      s = c + this.targetWidthMultipliedByChannels;
      for (o = 0; o < this.targetWidthMultipliedByChannels; ++o) {
        t[r++] = Math.round(e[c++] * A + e[s++] * l);
      }
    }
    while (r < this.finalResultSize) {
      o = 0;
      c = p * this.targetWidthMultipliedByChannels;
      for (; o < this.targetWidthMultipliedByChannels; ++o) {
        t[r++] = Math.round(e[c++]);
      }
    }
    return t;
  };
  Bc.prototype.resizeHeightRGB = function (e) {
    return this._resizeHeightRGBChannels(e, false);
  };
  Bc.prototype.resizeHeightRGBA = function (e) {
    return this._resizeHeightRGBChannels(e, true);
  };
  Bc.prototype.resize = function (e) {
    this.resizeCallback(this.resizeHeight(this.resizeWidth(e)));
  };
  Bc.prototype.bypassResizer = function (e) {
    return e;
  };
  Bc.prototype.initializeFirstPassBuffers = function (e) {
    this.widthBuffer = this.generateFloatBuffer(this.widthPassResultSize);
    if (!e) {
      this.outputWidthWorkBench = this.generateFloatBuffer(this.originalHeightMultipliedByChannels);
      if (this.colorChannels > 3) {
        this.outputWidthWorkBenchOpaquePixelsCount = this.generateFloat64Buffer(this.heightOriginal);
      }
    }
  };
  Bc.prototype.initializeSecondPassBuffers = function (e) {
    this.heightBuffer = this.generateUint8Buffer(this.finalResultSize);
    if (!e) {
      this.outputHeightWorkBench = this.generateFloatBuffer(this.targetWidthMultipliedByChannels);
      if (this.colorChannels > 3) {
        this.outputHeightWorkBenchOpaquePixelsCount = this.generateFloat64Buffer(this.targetWidth);
      }
    }
  };
  Bc.prototype.generateFloatBuffer = function (e) {
    try {
      return new Float32Array(e);
    } catch (n) {
      console.error(n);
      return [];
    }
  };
  Bc.prototype.generateFloat64Buffer = function (e) {
    try {
      return new Float64Array(e);
    } catch (n) {
      console.error(n);
      return [];
    }
  };
  Bc.prototype.generateUint8Buffer = function (e) {
    try {
      return new Uint8Array(e);
    } catch (n) {
      console.error(n);
      return [];
    }
  };
  Zgn = Bc;
});
var F9e;
var Kgn = G(() => {
  F9e = {
    nearestNeighbor(e, n) {
      let {
        width: t,
        height: a
      } = e;
      let r = n.width;
      let o = n.height;
      let c = e.data;
      let s = n.data;
      for (let A = 0; A < o; A++) {
        for (let l = 0; l < r; l++) {
          let p = (A * r + l) * 4;
          let g = Math.floor(A * a / o);
          let b = Math.floor(l * t / r);
          let f = (g * t + b) * 4;
          s[p++] = c[f++];
          s[p++] = c[f++];
          s[p++] = c[f++];
          s[p++] = c[f++];
        }
      }
    },
    bilinearInterpolation(e, n) {
      let {
        width: t,
        height: a
      } = e;
      let r = n.width;
      let o = n.height;
      let c = e.data;
      let s = n.data;
      let A = function (p, g, b, f, h) {
        if (g === f) {
          return b;
        }
        return Math.round((p - g) * h + (f - p) * b);
      };
      let l = function (p, g, b, f, h, y, w, C) {
        let Q = (w * t + f) * 4 + g;
        let I = (w * t + h) * 4 + g;
        let M = A(b, f, c[Q], h, c[I]);
        if (C === w) {
          s[p + g] = M;
        } else {
          Q = (C * t + f) * 4 + g;
          I = (C * t + h) * 4 + g;
          let v = A(b, f, c[Q], h, c[I]);
          s[p + g] = A(y, w, M, C, v);
        }
      };
      for (let p = 0; p < o; p++) {
        for (let g = 0; g < r; g++) {
          let b = (p * r + g) * 4;
          let f = g * t / r;
          let h = Math.floor(f);
          let y = Math.min(Math.ceil(f), t - 1);
          let w = p * a / o;
          let C = Math.floor(w);
          let Q = Math.min(Math.ceil(w), a - 1);
          l(b, 0, f, h, y, w, C, Q);
          l(b, 1, f, h, y, w, C, Q);
          l(b, 2, f, h, y, w, C, Q);
          l(b, 3, f, h, y, w, C, Q);
        }
      }
    },
    _interpolate2D(e, n, t, a) {
      let r = e.data;
      let o = n.data;
      let c = e.width;
      let s = e.height;
      let A = n.width;
      let l = n.height;
      let p = Math.max(1, Math.floor(c / A));
      let g = A * p;
      let b = Math.max(1, Math.floor(s / l));
      let f = l * b;
      let h = Buffer.alloc(g * s * 4);
      for (let C = 0; C < s; C++) {
        for (let Q = 0; Q < g; Q++) {
          let I = Q * (c - 1) / g;
          let M = Math.floor(I);
          let v = I - M;
          let F = (C * c + M) * 4;
          let E = (C * g + Q) * 4;
          for (let z = 0; z < 4; z++) {
            let U = F + z;
            let Z = M > 0 ? r[U - 4] : r[U] * 2 - r[U + 4];
            let Y = r[U];
            let O = r[U + 4];
            let H = M < c - 2 ? r[U + 8] : r[U + 4] * 2 - r[U];
            h[E + z] = a(Z, Y, O, H, v);
          }
        }
      }
      let y = Buffer.alloc(g * f * 4);
      for (let C = 0; C < f; C++) {
        for (let Q = 0; Q < g; Q++) {
          let I = C * (s - 1) / f;
          let M = Math.floor(I);
          let v = I - M;
          let F = (M * g + Q) * 4;
          let E = (C * g + Q) * 4;
          for (let z = 0; z < 4; z++) {
            let U = F + z;
            let Z = M > 0 ? h[U - g * 4] : h[U] * 2 - h[U + g * 4];
            let Y = h[U];
            let O = h[U + g * 4];
            let H = M < s - 2 ? h[U + g * 8] : h[U + g * 4] * 2 - h[U];
            y[E + z] = a(Z, Y, O, H, v);
          }
        }
      }
      let w = p * b;
      if (w > 1) {
        for (let C = 0; C < l; C++) {
          for (let Q = 0; Q < A; Q++) {
            let I = 0;
            let M = 0;
            let v = 0;
            let F = 0;
            let E = 0;
            for (let U = 0; U < b; U++) {
              let Z = C * b + U;
              for (let Y = 0; Y < p; Y++) {
                let O = Q * p + Y;
                let H = (Z * g + O) * 4;
                let j = y[H + 3];
                if (j) {
                  I += y[H];
                  M += y[H + 1];
                  v += y[H + 2];
                  E++;
                }
                F += j;
              }
            }
            let z = (C * A + Q) * 4;
            o[z] = E ? Math.round(I / E) : 0;
            o[z + 1] = E ? Math.round(M / E) : 0;
            o[z + 2] = E ? Math.round(v / E) : 0;
            o[z + 3] = Math.round(F / w);
          }
        }
      } else {
        n.data = y;
      }
    },
    bicubicInterpolation(e, n, t) {
      let a = function (r, o, c, s, A) {
        let l = s - c - r + o;
        let p = r - o - l;
        let g = c - r;
        let b = o;
        return Math.max(0, Math.min(255, l * (A * A * A) + p * (A * A) + g * A + b));
      };
      return this._interpolate2D(e, n, t, a);
    },
    hermiteInterpolation(e, n, t) {
      let a = function (r, o, c, s, A) {
        let l = o;
        let p = (c - r) * 0.5;
        let g = r - o * 2.5 + c * 2 - s * 0.5;
        let b = (s - r) * 0.5 + (o - c) * 1.5;
        return Math.max(0, Math.min(255, Math.round(((b * A + g) * A + p) * A + l)));
      };
      return this._interpolate2D(e, n, t, a);
    },
    bezierInterpolation(e, n, t) {
      let a = function (r, o, c, s, A) {
        let l = o + (c - r) / 4;
        let p = c - (s - o) / 4;
        let g = 1 - A;
        let b = o * g * g * g;
        let f = l * 3 * g * g * A;
        let h = p * 3 * g * A * A;
        let y = c * A * A * A;
        return Math.max(0, Math.min(255, Math.round(b + f + h + y)));
      };
      return this._interpolate2D(e, n, t, a);
    }
  };
});
var eft;
var nft;
var tft;
var hd;
var bW = G(() => {
  D9e();
  Kr();
  Jgn();
  Kgn();
  D9e();
  eft = $.union([$.object({
    w: $.number().min(0),
    h: $.number().min(0).optional(),
    mode: $.nativeEnum(bp).optional()
  }), $.object({
    w: $.number().min(0).optional(),
    h: $.number().min(0),
    mode: $.nativeEnum(bp).optional()
  })]);
  nft = $.object({
    w: $.number().min(0),
    h: $.number().min(0),
    mode: $.nativeEnum(bp).optional()
  });
  tft = $.object({
    f: $.number().min(0),
    mode: $.nativeEnum(bp).optional()
  });
  hd = {
    resize(e, n) {
      let {
        mode: t
      } = eft.parse(n);
      let a;
      let r;
      if (typeof n.w === "number") {
        a = n.w;
        r = n.h ?? e.bitmap.height * (a / e.bitmap.width);
      } else if (typeof n.h === "number") {
        r = n.h;
        a = n.w ?? e.bitmap.width * (r / e.bitmap.height);
      } else {
        throw new Error("w must be a number");
      }
      a = Math.round(a) || 1;
      r = Math.round(r) || 1;
      if (t && typeof F9e[t] === "function") {
        let o = {
          data: Buffer.alloc(a * r * 4),
          width: a,
          height: r
        };
        F9e[t](e.bitmap, o);
        e.bitmap = o;
      } else {
        new Zgn(e.bitmap.width, e.bitmap.height, a, r, true, true, c => {
          e.bitmap.data = Buffer.from(c);
          e.bitmap.width = a;
          e.bitmap.height = r;
        }).resize(e.bitmap.data);
      }
      return e;
    },
    scale(e, n) {
      let {
        f: t,
        mode: a
      } = typeof n === "number" ? {
        f: n
      } : tft.parse(n);
      let r = e.bitmap.width * t;
      let o = e.bitmap.height * t;
      return this.resize(e, {
        w: r,
        h: o,
        mode: a
      });
    },
    scaleToFit(e, n) {
      let {
        h: t,
        w: a,
        mode: r
      } = nft.parse(n);
      let o = a / t > e.bitmap.width / e.bitmap.height ? t / e.bitmap.height : a / e.bitmap.width;
      return this.scale(e, {
        f: o,
        mode: r
      });
    }
  };
});
var ift;
var Pgn;
var Tgn = G(() => {
  gW();
  hl();
  bW();
  nwe();
  Kr();
  ift = $.object({
    w: $.number(),
    h: $.number(),
    align: $.number().optional(),
    mode: $.nativeEnum(bp).optional()
  });
  Pgn = {
    contain(e, n) {
      let {
        w: t,
        h: a,
        align: r = Hm.CENTER | Ym.MIDDLE,
        mode: o
      } = ift.parse(n);
      let c = r & 7;
      let s = r >> 3;
      if ((c === 0 || !!(c & c - 1)) && (s === 0 || !!(s & s - 1))) {
        throw new Error("only use one flag per alignment direction");
      }
      let A = c >> 1;
      let l = s >> 1;
      let p = t / a > e.bitmap.width / e.bitmap.height ? a / e.bitmap.height : t / e.bitmap.width;
      let g = hd.scale(pp(e), {
        f: p,
        mode: o
      });
      e = hd.resize(e, {
        w: t,
        h: a,
        mode: o
      });
      e.scan((b, f, h) => {
        e.bitmap.data.writeUInt32BE(e.background, h);
      });
      e = lW.blit(e, {
        src: g,
        x: (e.bitmap.width - g.bitmap.width) / 2 * A,
        y: (e.bitmap.height - g.bitmap.height) / 2 * l
      });
      return e;
    }
  };
});
var oft;
var cft;
var fW;
var gwe = G(() => {
  hl();
  Kr();
  oft = $.object({
    x: $.number(),
    y: $.number(),
    w: $.number(),
    h: $.number()
  });
  cft = $.object({
    tolerance: $.number().min(0).max(1).optional(),
    cropOnlyFrames: $.boolean().optional(),
    cropSymmetric: $.boolean().optional(),
    leaveBorder: $.number().optional(),
    ignoreSides: $.object({
      north: $.boolean().optional(),
      south: $.boolean().optional(),
      east: $.boolean().optional(),
      west: $.boolean().optional()
    }).optional()
  });
  fW = {
    crop(e, n) {
      let {
        x: t,
        y: a,
        w: r,
        h: o
      } = oft.parse(n);
      t = Math.round(t);
      a = Math.round(a);
      r = Math.round(r);
      o = Math.round(o);
      if (t === 0 && r === e.bitmap.width) {
        let c = r * a + t << 2;
        let s = c + (o * r << 2);
        e.bitmap.data = e.bitmap.data.slice(c, s);
      } else {
        let c = Buffer.allocUnsafe(r * o * 4);
        let s = 0;
        qm(e, t, a, r, o, function (A, l, p) {
          let g = e.bitmap.data.readUInt32BE(p);
          c.writeUInt32BE(g, s);
          s += 4;
        });
        e.bitmap.data = c;
      }
      e.bitmap.width = r;
      e.bitmap.height = o;
      return e;
    },
    autocrop(e, n = {}) {
      let {
        tolerance: t = 0.0002,
        cropOnlyFrames: a = true,
        cropSymmetric: r = false,
        leaveBorder: o = 0,
        ignoreSides: c
      } = typeof n === "number" ? {
        tolerance: n
      } : cft.parse(n);
      let s = e.bitmap.width;
      let A = e.bitmap.height;
      let l = 1;
      let p = {
        north: false,
        south: false,
        east: false,
        west: false,
        ...c
      };
      let g = e.getPixelColor(0, 0);
      let b = OT(g);
      let f = 0;
      let h = 0;
      let y = 0;
      let w = 0;
      g = e.getPixelColor(0, 0);
      if (!p.north) {
        e: for (let M = 0; M < A - 1; M++) {
          for (let v = 0; v < s; v++) {
            let F = e.getPixelColor(v, M);
            let E = OT(F);
            if (Zse(b, E) > t) {
              break e;
            }
          }
          f++;
        }
      }
      g = e.getPixelColor(s, 0);
      if (!p.west) {
        e: for (let M = 0; M < s - 1; M++) {
          for (let v = 0 + f; v < A; v++) {
            let F = e.getPixelColor(M, v);
            let E = OT(F);
            if (Zse(b, E) > t) {
              break e;
            }
          }
          w++;
        }
      }
      g = e.getPixelColor(0, A);
      if (!p.south) {
        e: for (let M = A - 1; M >= f + 1; M--) {
          for (let v = s - h - 1; v >= 0; v--) {
            let F = e.getPixelColor(v, M);
            let E = OT(F);
            if (Zse(b, E) > t) {
              break e;
            }
          }
          y++;
        }
      }
      g = e.getPixelColor(s, A);
      if (!p.east) {
        e: for (let M = s - 1; M >= 0 + w + 1; M--) {
          for (let v = A - 1; v >= 0 + f; v--) {
            let F = e.getPixelColor(M, v);
            let E = OT(F);
            if (Zse(b, E) > t) {
              break e;
            }
          }
          h++;
        }
      }
      let C = false;
      w -= o;
      h -= o;
      f -= o;
      y -= o;
      if (r) {
        let M = Math.min(h, w);
        let v = Math.min(f, y);
        w = M;
        h = M;
        f = v;
        y = v;
      }
      w = w >= 0 ? w : 0;
      h = h >= 0 ? h : 0;
      f = f >= 0 ? f : 0;
      y = y >= 0 ? y : 0;
      let Q = s - (w + h);
      let I = A - (y + f);
      if (a) {
        C = h !== 0 && f !== 0 && w !== 0 && y !== 0;
      } else {
        C = h !== 0 || f !== 0 || w !== 0 || y !== 0;
      }
      if (C) {
        this.crop(e, {
          x: w,
          y: f,
          w: Q,
          h: I
        });
      }
      return e;
    }
  };
});
var Aft;
var Wgn;
var Xgn = G(() => {
  gW();
  bW();
  gwe();
  Kr();
  Aft = $.object({
    w: $.number(),
    h: $.number(),
    align: $.number().optional(),
    mode: $.nativeEnum(bp).optional()
  });
  Wgn = {
    cover(e, n) {
      let {
        w: t,
        h: a,
        align: r = Hm.CENTER | Ym.MIDDLE,
        mode: o
      } = Aft.parse(n);
      let c = r & 7;
      let s = r >> 3;
      if ((c === 0 || !!(c & c - 1)) && (s === 0 || !!(s & s - 1))) {
        throw new Error("only use one flag per alignment direction");
      }
      let A = c >> 1;
      let l = s >> 1;
      let p = t / a > e.bitmap.width / e.bitmap.height ? t / e.bitmap.width : a / e.bitmap.height;
      e = hd.scale(e, {
        f: p,
        mode: o
      });
      e = fW.crop(e, {
        x: (e.bitmap.width - t) / 2 * A,
        y: (e.bitmap.height - a) / 2 * l,
        w: t,
        h: a
      });
      return e;
    }
  };
});
var pft;
var Vgn;
var ebn = G(() => {
  _6();
  hl();
  Kr();
  pft = $.object({
    map: RC,
    offset: $.number()
  });
  Vgn = {
    displace(e, n) {
      let {
        map: t,
        offset: a
      } = pft.parse(n);
      let r = pp(e);
      e.scan((o, c, s) => {
        let A = t.bitmap.data[s] / 256 * a;
        A = Math.round(A);
        let l = e.getPixelIndex(o + A, c);
        e.bitmap.data[l] = r.bitmap.data[s];
        e.bitmap.data[l + 1] = r.bitmap.data[s + 1];
        e.bitmap.data[l + 2] = r.bitmap.data[s + 2];
      });
      return e;
    }
  };
});
var nbn;
var tbn = G(() => {
  nbn = {
    dither(e) {
      let n = [1, 9, 3, 11, 13, 5, 15, 7, 4, 12, 2, 10, 16, 8, 14, 6];
      e.scan((t, a, r) => {
        let o = ((a & 3) << 2) + t % 4;
        let c = n[o];
        e.bitmap.data[r] = Math.min(e.bitmap.data[r] + c, 255);
        e.bitmap.data[r + 1] = Math.min(e.bitmap.data[r + 1] + c, 255);
        e.bitmap.data[r + 2] = Math.min(e.bitmap.data[r + 2] + c, 255);
      });
      return e;
    }
  };
});
var dft;
var abn;
var ibn = G(() => {
  hl();
  Kr();
  dft = $.object({
    radius: $.number().min(0).optional()
  });
  abn = {
    fisheye(e, n = {}) {
      let {
        radius: t = 2.5
      } = dft.parse(n);
      let a = pp(e);
      let {
        width: r,
        height: o
      } = a.bitmap;
      a.scan((c, s) => {
        let A = c / r;
        let l = s / o;
        let p = Math.sqrt(Math.pow(A - 0.5, 2) + Math.pow(l - 0.5, 2));
        let g = Math.pow(p, t) * 2;
        let b = (A - 0.5) / p;
        let f = (l - 0.5) / p;
        let h = Math.round((g * b + 0.5) * r);
        let y = Math.round((g * f + 0.5) * o);
        let w = a.getPixelColor(h, y);
        e.setPixelColor(w, c, s);
      });
      e.setPixelColor(a.getPixelColor(r / 2, o / 2), r / 2, o / 2);
      return e;
    }
  };
});
var bft;
var rbn;
var obn = G(() => {
  Kr();
  bft = $.object({
    horizontal: $.boolean().optional(),
    vertical: $.boolean().optional()
  });
  rbn = {
    flip(e, n) {
      let {
        horizontal: t,
        vertical: a
      } = bft.parse(n);
      let r = Buffer.alloc(e.bitmap.data.length);
      e.scan((o, c, s) => {
        let A = t ? e.bitmap.width - 1 - o : o;
        let l = a ? e.bitmap.height - 1 - c : c;
        let p = e.bitmap.width * l + A << 2;
        let g = e.bitmap.data.readUInt32BE(s);
        r.writeUInt32BE(g, p);
      });
      e.bitmap.data = Buffer.from(r);
      return e;
    }
  };
});
