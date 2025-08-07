var tgn = he((Era, ngn) => {
  var jbt = Xdn();
  ngn.exports = new jbt(egn());
});
var Hm;
var Ym;
var mwe;
var B9e = G(() => {
  (function (e) {
    e[e.LEFT = 1] = "LEFT";
    e[e.CENTER = 2] = "CENTER";
    e[e.RIGHT = 4] = "RIGHT";
  })(Hm ||= {});
  (function (e) {
    e[e.TOP = 8] = "TOP";
    e[e.MIDDLE = 16] = "MIDDLE";
    e[e.BOTTOM = 32] = "BOTTOM";
  })(Ym ||= {});
  (function (e) {
    e.SRC_OVER = "srcOver";
    e.DST_OVER = "dstOver";
    e.MULTIPLY = "multiply";
    e.ADD = "add";
    e.SCREEN = "screen";
    e.OVERLAY = "overlay";
    e.DARKEN = "darken";
    e.LIGHTEN = "lighten";
    e.HARD_LIGHT = "hardLight";
    e.DIFFERENCE = "difference";
    e.EXCLUSION = "exclusion";
  })(mwe ||= {});
});
var _9e = {};
$e(_9e, {
  srcOver: () => agn,
  screen: () => cgn,
  overlay: () => sgn,
  names: () => Ubt,
  multiply: () => rgn,
  lighten: () => lgn,
  hardLight: () => pgn,
  exclusion: () => ugn,
  dstOver: () => ign,
  difference: () => mgn,
  darken: () => Agn,
  add: () => ogn
});
function agn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = (e.r * e.a + n.r * n.a * (1 - e.a)) / a;
  let o = (e.g * e.a + n.g * n.a * (1 - e.a)) / a;
  let c = (e.b * e.a + n.b * n.a * (1 - e.a)) / a;
  return {
    r,
    g: o,
    b: c,
    a
  };
}
function ign(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = (n.r * n.a + e.r * e.a * (1 - n.a)) / a;
  let o = (n.g * n.a + e.g * e.a * (1 - n.a)) / a;
  let c = (n.b * n.a + e.b * e.a * (1 - n.a)) / a;
  return {
    r,
    g: o,
    b: c,
    a
  };
}
function rgn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (r * s + r * (1 - n.a) + s * (1 - e.a)) / a;
  let g = (o * A + o * (1 - n.a) + A * (1 - e.a)) / a;
  let b = (c * l + c * (1 - n.a) + l * (1 - e.a)) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
function ogn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (r + s) / a;
  let g = (o + A) / a;
  let b = (c + l) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
function cgn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (r * n.a + s * e.a - r * s + r * (1 - n.a) + s * (1 - e.a)) / a;
  let g = (o * n.a + A * e.a - o * A + o * (1 - n.a) + A * (1 - e.a)) / a;
  let b = (c * n.a + l * e.a - c * l + c * (1 - n.a) + l * (1 - e.a)) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
function sgn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (s * 2 <= n.a ? r * 2 * s + r * (1 - n.a) + s * (1 - e.a) : r * (1 + n.a) + s * (1 + e.a) - s * 2 * r - n.a * e.a) / a;
  let g = (A * 2 <= n.a ? o * 2 * A + o * (1 - n.a) + A * (1 - e.a) : o * (1 + n.a) + A * (1 + e.a) - A * 2 * o - n.a * e.a) / a;
  let b = (l * 2 <= n.a ? c * 2 * l + c * (1 - n.a) + l * (1 - e.a) : c * (1 + n.a) + l * (1 + e.a) - l * 2 * c - n.a * e.a) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
function Agn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (Math.min(r * n.a, s * e.a) + r * (1 - n.a) + s * (1 - e.a)) / a;
  let g = (Math.min(o * n.a, A * e.a) + o * (1 - n.a) + A * (1 - e.a)) / a;
  let b = (Math.min(c * n.a, l * e.a) + c * (1 - n.a) + l * (1 - e.a)) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
function lgn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (Math.max(r * n.a, s * e.a) + r * (1 - n.a) + s * (1 - e.a)) / a;
  let g = (Math.max(o * n.a, A * e.a) + o * (1 - n.a) + A * (1 - e.a)) / a;
  let b = (Math.max(c * n.a, l * e.a) + c * (1 - n.a) + l * (1 - e.a)) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
function pgn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (r * 2 <= e.a ? r * 2 * s + r * (1 - n.a) + s * (1 - e.a) : r * (1 + n.a) + s * (1 + e.a) - s * 2 * r - n.a * e.a) / a;
  let g = (o * 2 <= e.a ? o * 2 * A + o * (1 - n.a) + A * (1 - e.a) : o * (1 + n.a) + A * (1 + e.a) - A * 2 * o - n.a * e.a) / a;
  let b = (c * 2 <= e.a ? c * 2 * l + c * (1 - n.a) + l * (1 - e.a) : c * (1 + n.a) + l * (1 + e.a) - l * 2 * c - n.a * e.a) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
function mgn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (r + s - Math.min(r * n.a, s * e.a) * 2) / a;
  let g = (o + A - Math.min(o * n.a, A * e.a) * 2) / a;
  let b = (c + l - Math.min(c * n.a, l * e.a) * 2) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
function ugn(e, n, t = 1) {
  e.a *= t;
  let a = n.a + e.a - n.a * e.a;
  let r = e.r * e.a;
  let o = e.g * e.a;
  let c = e.b * e.a;
  let s = n.r * n.a;
  let A = n.g * n.a;
  let l = n.b * n.a;
  let p = (r * n.a + s * e.a - r * 2 * s + r * (1 - n.a) + s * (1 - e.a)) / a;
  let g = (o * n.a + A * e.a - o * 2 * A + o * (1 - n.a) + A * (1 - e.a)) / a;
  let b = (c * n.a + l * e.a - c * 2 * l + c * (1 - n.a) + l * (1 - e.a)) / a;
  return {
    r: p,
    g,
    b,
    a
  };
}
var Ubt;
var dgn = G(() => {
  Ubt = [agn, ign, rgn, ogn, cgn, sgn, Agn, lgn, pgn, mgn, ugn];
});
function mW(e, n, t = 0, a = 0, r = {}) {
  if (!(n instanceof e.constructor)) {
    throw new Error("The source must be a Jimp image");
  }
  if (typeof t !== "number" || typeof a !== "number") {
    throw new Error("x and y must be numbers");
  }
  let {
    mode: o = mwe.SRC_OVER
  } = r;
  let {
    opacitySource: c = 1,
    opacityDest: s = 1
  } = r;
  if (typeof c !== "number" || c < 0 || c > 1) {
    c = 1;
  }
  if (typeof s !== "number" || s < 0 || s > 1) {
    s = 1;
  }
  let A = _9e[o];
  t = Math.round(t);
  a = Math.round(a);
  if (s !== 1) {
    e.scan((l, p, g) => {
      let b = e.bitmap.data[g + 3] * s;
      e.bitmap.data[g + 3] = b;
    });
  }
  n.scan((l, p, g) => {
    let b = e.getPixelIndex(t + l, a + p, fd.CROP);
    if (b === -1) {
      return;
    }
    let f = A({
      r: n.bitmap.data[g + 0] / 255,
      g: n.bitmap.data[g + 1] / 255,
      b: n.bitmap.data[g + 2] / 255,
      a: n.bitmap.data[g + 3] / 255
    }, {
      r: e.bitmap.data[b + 0] / 255,
      g: e.bitmap.data[b + 1] / 255,
      b: e.bitmap.data[b + 2] / 255,
      a: e.bitmap.data[b + 3] / 255
    }, c);
    e.bitmap.data[b + 0] = io(f.r * 255);
    e.bitmap.data[b + 1] = io(f.g * 255);
    e.bitmap.data[b + 2] = io(f.b * 255);
    e.bitmap.data[b + 3] = io(f.a * 255);
  });
  return e;
}
var C9e = G(() => {
  _6();
  B9e();
  dgn();
  hl();
});
