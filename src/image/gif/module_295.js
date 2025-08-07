var A8e = he(Dlt => {
  var Hln = wn("fs");
  var XT = zln();
  var Clt = _ye();
  var {
    GifFrame: klt
  } = Dye();
  var {
    GifError: Elt
  } = Pse();
  var {
    GifCodec: Qlt
  } = l8e();
  var Ilt = [".jpg", ".jpeg", ".png", ".bmp"];
  var Yln = new Qlt();
  Dlt.cloneFrames = function (e) {
    let n = [];
    e.forEach(t => {
      n.push(new klt(t));
    });
    return n;
  };
  Dlt.getColorInfo = function (e, n) {
    let t = false;
    let a = [];
    for (let A = 0; A < e.length; ++A) {
      let l = e[A].getPalette();
      if (l.usesTransparency) {
        t = true;
      }
      if (l.indexCount > 256) {
        throw new Elt(`Frame ${A} uses more than 256 color indexes`);
      }
      a.push(l);
    }
    if (n === 0) {
      return {
        usesTransparency: t,
        palettes: a
      };
    }
    let r = new Set();
    a.forEach(A => {
      A.colors.forEach(l => {
        r.add(l);
      });
    });
    let o = r.size;
    if (t) {
      ++o;
    }
    if (n && o > n) {
      return {
        usesTransparency: t,
        palettes: a
      };
    }
    let c = new Array(r.size);
    let s = r.values();
    for (let A = 0; A < c.length; ++A) {
      c[A] = s.next().value;
    }
    c.sort((A, l) => A - l);
    return {
      colors: c,
      indexCount: o,
      usesTransparency: t,
      palettes: a
    };
  };
  Dlt.copyAsJimp = function (e, n) {
    return Dlt.shareAsJimp(e, new Clt(n));
  };
  Dlt.getMaxDimensions = function (e) {
    let n = 0;
    let t = 0;
    e.forEach(a => {
      let r = a.xOffset + a.bitmap.width;
      if (r > n) {
        n = r;
      }
      let o = a.yOffset + a.bitmap.height;
      if (o > t) {
        t = o;
      }
    });
    return {
      maxWidth: n,
      maxHeight: t
    };
  };
  Dlt.quantizeDekker = function (e, n, t) {
    n = n || 256;
    s8e(e, "NeuQuantFloat", n, 0, t);
  };
  Dlt.quantizeSorokin = function (e, n, t, a) {
    n = n || 256;
    t = t || "min-pop";
    let r;
    switch (t) {
      case "min-pop":
        r = 2;
        break;
      case "top-pop":
        r = 1;
        break;
      default:
        throw new Error(`Invalid quantizeSorokin histogram '${t}'`);
    }
    s8e(e, "RGBQuant", n, r, a);
  };
  Dlt.quantizeWu = function (e, n, t, a) {
    n = n || 256;
    t = t || 5;
    if (t < 1 || t > 8) {
      throw new Error("Invalid quantization quality");
    }
    s8e(e, "WuQuant", n, t, a);
  };
  Dlt.read = function (e, n) {
    n = n || Yln;
    if (Buffer.isBuffer(e)) {
      return n.decodeGif(e);
    }
    return xlt(e).then(t => {
      return n.decodeGif(t);
    });
  };
  Dlt.shareAsJimp = function (e, n) {
    let t = new e(n.bitmap.width, n.bitmap.height, 0);
    t.bitmap.data = n.bitmap.data;
    return t;
  };
  Dlt.write = function (e, n, t, a) {
    a = a || Yln;
    let r = e.match(/\.[a-zA-Z]+$/);
    if (r !== null && Ilt.includes(r[0].toLowerCase())) {
      throw new Error(`GIF '${e}' has an unexpected suffix`);
    }
    return a.encodeGif(n, t).then(o => {
      return vlt(e, o.buffer).then(() => {
        return o;
      });
    });
  };
  function s8e(e, n, t, a, r) {
    let o = Array.isArray(e) ? e : [e];
    let c = ["FloydSteinberg", "FalseFloydSteinberg", "Stucki", "Atkinson", "Jarvis", "Burkes", "Sierra", "TwoSierra", "SierraLite"];
    if (r) {
      if (c.indexOf(r.ditherAlgorithm) < 0) {
        throw new Error(`Invalid ditherAlgorithm '${r.ditherAlgorithm}'`);
      }
      if (r.serpentine === undefined) {
        r.serpentine = true;
      }
      if (r.minimumColorDistanceToDither === undefined) {
        r.minimumColorDistanceToDither = 0;
      }
      if (r.calculateErrorLikeGIMP === undefined) {
        r.calculateErrorLikeGIMP = false;
      }
    }
    let s = new XT.distance.Euclidean();
    let A = new XT.palette[n](s, t, a);
    let l;
    if (r) {
      l = new XT.image.ErrorDiffusionArray(s, XT.image.ErrorDiffusionArrayKernel[r.ditherAlgorithm], r.serpentine, r.minimumColorDistanceToDither, r.calculateErrorLikeGIMP);
    } else {
      l = new XT.image.NearestColor(s);
    }
    let p = [];
    o.forEach(b => {
      let f = b.bitmap.data;
      let h = new ArrayBuffer(f.length);
      let y = new Uint32Array(h);
      for (let C = 0, Q = 0; C < f.length; C += 4, ++Q) {
        y[Q] = f.readUInt32LE(C, true);
      }
      let w = XT.utils.PointContainer.fromUint32Array(y, b.bitmap.width, b.bitmap.height);
      A.sample(w);
      p.push(w);
    });
    let g = A.quantizeSync();
    for (let b = 0; b < o.length; ++b) {
      let f = o[b].bitmap.data;
      let y = l.quantizeSync(p[b], g).toUint32Array();
      for (let w = 0, C = 0; w < f.length; w += 4, ++C) {
        f.writeUInt32LE(y[C], w);
      }
    }
  }
  function xlt(e) {
    return new Promise((n, t) => {
      Hln.readFile(e, (a, r) => {
        if (a) {
          return t(a);
        }
        return n(r);
      });
    });
  }
  function vlt(e, n) {
    return new Promise((t, a) => {
      Hln.writeFile(e, n, r => {
        if (r) {
          return a(r);
        }
        return t();
      });
    });
  }
});
