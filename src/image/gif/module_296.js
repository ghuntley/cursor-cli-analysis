var l8e = he(Klt => {
  var p8e = e8e();
  var {
    Gif: $C,
    GifError: $y
  } = Pse();
  function Fye() {
    let e = A8e();
    Fye = function () {
      return e;
    };
    return e;
  }
  var {
    GifFrame: zlt
  } = Dye();
  var Oln = 200;
  var Rlt = 100;
  class Kln {
    constructor(e = {}) {
      this._transparentRGB = null;
      if (typeof e.transparentRGB === "number" && e.transparentRGB !== 0) {
        this._transparentRGBA = e.transparentRGB * 256;
      }
      this._testInitialBufferSize = 0;
    }
    decodeGif(e) {
      try {
        let n;
        try {
          n = new p8e.GifReader(e);
        } catch (o) {
          throw new $y(o);
        }
        let t = n.numFrames();
        let a = [];
        let r = {
          width: n.width,
          height: n.height,
          loops: n.loopCount()
        };
        r.usesTransparency = false;
        for (let o = 0; o < t; ++o) {
          let c = this._decodeFrame(n, o, r.usesTransparency);
          a.push(c.frame);
          if (c.usesTransparency) {
            r.usesTransparency = true;
          }
        }
        return Promise.resolve(new $C(e, a, r));
      } catch (n) {
        return Promise.reject(n);
      }
    }
    encodeGif(e, n = {}) {
      try {
        if (e === null || e.length === 0) {
          throw new $y("there are no frames");
        }
        let t = Fye().getMaxDimensions(e);
        n = Object.assign({}, n);
        n.width = t.maxWidth;
        n.height = t.maxHeight;
        if (n.loops === undefined) {
          n.loops = 0;
        }
        n.colorScope = n.colorScope || $C.GlobalColorsPreferred;
        return Promise.resolve(this._encodeGif(e, n));
      } catch (t) {
        return Promise.reject(t);
      }
    }
    _decodeFrame(e, n, t) {
      let a;
      let r;
      try {
        a = e.frameInfo(n);
        r = new Buffer(e.width * e.height * 4);
        e.decodeAndBlitFrameRGBA(n, r);
        if (a.width !== e.width || a.height !== e.height) {
          if (a.y) {
            r = r.slice(a.y * e.width * 4);
          }
          if (e.width > a.width) {
            for (let s = 0; s < a.height; ++s) {
              r.copy(r, s * a.width * 4, (a.x + s * e.width) * 4, (a.x + s * e.width) * 4 + a.width * 4);
            }
          }
          r = r.slice(0, a.width * a.height * 4);
        }
      } catch (s) {
        throw new $y(s);
      }
      let o = false;
      if (this._transparentRGBA === null) {
        if (!t) {
          for (let s = 3; s < r.length; s += 4) {
            if (r[s] === 0) {
              o = true;
              s = r.length;
            }
          }
        }
      } else {
        for (let s = 3; s < r.length; s += 4) {
          if (r[s] === 0) {
            r.writeUInt32BE(this._transparentRGBA, s - 3);
            o = true;
          }
        }
      }
      return {
        frame: new zlt(a.width, a.height, r, {
          xOffset: a.x,
          yOffset: a.y,
          disposalMethod: a.disposal,
          interlaced: a.interlaced,
          delayCentisecs: a.delay
        }),
        usesTransparency: o
      };
    }
    _encodeGif(e, n) {
      let t;
      if (n.colorScope === $C.LocalColorsOnly) {
        t = Fye().getColorInfo(e, 0);
      } else {
        t = Fye().getColorInfo(e, 256);
        if (!t.colors) {
          if (n.colorScope === $C.GlobalColorsOnly) {
            throw new $y("Too many color indexes for global color table");
          }
          n.colorScope = $C.LocalColorsOnly;
        }
      }
      n.usesTransparency = t.usesTransparency;
      let a = t.palettes;
      if (n.colorScope === $C.LocalColorsOnly) {
        return Zlt(e, n, 2000, a);
      }
      return Olt(e, n, 2000, t);
    }
    _getSizeEstimateGlobal(e, n) {
      if (this._testInitialBufferSize > 0) {
        return this._testInitialBufferSize;
      }
      let t = Oln + 768;
      let a = Jln(e);
      n.forEach(r => {
        t += Zln(r, a);
      });
      return t;
    }
    _getSizeEstimateLocal(e, n) {
      if (this._testInitialBufferSize > 0) {
        return this._testInitialBufferSize;
      }
      let t = Oln;
      for (let a = 0; a < n.length; ++a) {
        let r = e[a];
        let o = Jln(r);
        t += Zln(n[a], o);
      }
      return t;
    }
  }
  Klt.GifCodec = Kln;
  function Hlt(e, n) {
    let t = e.indexOf(n);
    if (t === -1) {
      return null;
    } else {
      return t;
    }
  }
  function Ylt(e, n) {
    var t = 0;
    var a = e.length - 1;
    var r;
    while (t <= a) {
      r = Math.floor((t + a) / 2);
      if (e[r] > n) {
        a = r - 1;
      } else if (e[r] < n) {
        t = r + 1;
      } else {
        return r;
      }
    }
    return null;
  }
  function Olt(e, n, t, a) {
    let r = {
      colors: a.colors.slice(),
      usesTransparency: a.usesTransparency
    };
    Pln(r);
    let o = {
      palette: r.colors,
      loop: n.loops
    };
    let c = new Buffer(t);
    let s;
    try {
      s = new p8e.GifWriter(c, n.width, n.height, o);
    } catch (A) {
      throw new $y(A);
    }
    for (let A = 0; A < e.length; ++A) {
      c = Tln(s, A, e[A], a, false);
    }
    return new $C(c.slice(0, s.end()), e, n);
  }
  function Zlt(e, n, t, a) {
    let r = {
      loop: n.loops
    };
    let o = new Buffer(t);
    let c;
    try {
      c = new p8e.GifWriter(o, n.width, n.height, r);
    } catch (s) {
      throw new $y(s);
    }
    for (let s = 0; s < e.length; ++s) {
      o = Tln(c, s, e[s], a[s], true);
    }
    return new $C(o.slice(0, c.end()), e, n);
  }
  function Pln(e) {
    let n = e.colors;
    if (e.usesTransparency) {
      n.push(0);
    }
    let t = n.length;
    let a = 2;
    while (t > a) {
      a <<= 1;
    }
    n.length = a;
    n.fill(0, t);
  }
  function Zln(e, n) {
    let t = e.bitmap.width * e.bitmap.height;
    t = Math.ceil(t * n / 8);
    t += Math.ceil(t / 255);
    return Rlt + t + 768;
  }
  function Jlt(e, n, t) {
    let a = t.colors;
    let r = a.length <= 8 ? Hlt : Ylt;
    let o = n.bitmap.data;
    let c = new Buffer(o.length / 4);
    let s = a.length;
    let A = 0;
    let l = 0;
    while (A < o.length) {
      if (o[A + 3] !== 0) {
        let p = o.readUInt32BE(A, true) >> 8 & 16777215;
        c[l] = r(a, p);
      } else {
        c[l] = s;
      }
      A += 4;
      ++l;
    }
    if (t.usesTransparency) {
      if (s === 256) {
        throw new $y(`Frame ${e} already has 256 colorsand so can't use transparency`);
      }
    } else {
      s = null;
    }
    return {
      buffer: c,
      transparentIndex: s
    };
  }
  function Jln(e) {
    let n = e.indexCount;
    let t = 0;
    --n;
    while (n) {
      ++t;
      n >>= 1;
    }
    if (t > 0) {
      return t;
    } else {
      return 1;
    }
  }
  function Tln(e, n, t, a, r) {
    if (t.interlaced) {
      throw new $y("writing interlaced GIFs is not supported");
    }
    let o = Jlt(n, t, a);
    let c = {
      delay: t.delayCentisecs,
      disposal: t.disposalMethod,
      transparent: o.transparentIndex
    };
    if (r) {
      Pln(a);
      c.palette = a.colors;
    }
    try {
      let s = e.getOutputBuffer();
      let A = e.getOutputBufferPosition();
      let l;
      let p = true;
      while (p) {
        l = e.addFrame(t.xOffset, t.yOffset, t.bitmap.width, t.bitmap.height, o.buffer, c);
        p = false;
        if (l >= s.length - 1) {
          let g = new Buffer(s.length * 1.5);
          s.copy(g);
          e.setOutputBuffer(g);
          e.setOutputBufferPosition(A);
          s = g;
          p = true;
        }
      }
      return s;
    } catch (s) {
      throw new $y(s);
    }
  }
});
