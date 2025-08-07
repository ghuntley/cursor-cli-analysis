var _tn = he((XKt, f1e) => {
  var Btn = wtn();
  f1e.exports = Btn;
  f1e.exports.default = Btn;
});
function _nt() {
  let e = new Map();
  for (let [n, t] of Object.entries(to)) {
    for (let [a, r] of Object.entries(t)) {
      to[a] = {
        open: `\x1B[${r[0]}m`,
        close: `\x1B[${r[1]}m`
      };
      t[a] = to[a];
      e.set(r[0], r[1]);
    }
    Object.defineProperty(to, n, {
      value: t,
      enumerable: false
    });
  }
  Object.defineProperty(to, "codes", {
    value: e,
    enumerable: false
  });
  to.color.close = "[39m";
  to.bgColor.close = "[49m";
  to.color.ansi = Ctn();
  to.color.ansi256 = ktn();
  to.color.ansi16m = Etn();
  to.bgColor.ansi = Ctn(10);
  to.bgColor.ansi256 = ktn(10);
  to.bgColor.ansi16m = Etn(10);
  Object.defineProperties(to, {
    rgbToAnsi256: {
      value(n, t, a) {
        if (n === t && t === a) {
          if (n < 8) {
            return 16;
          }
          if (n > 248) {
            return 231;
          }
          return Math.round((n - 8) / 247 * 24) + 232;
        }
        return 16 + Math.round(n / 255 * 5) * 36 + Math.round(t / 255 * 5) * 6 + Math.round(a / 255 * 5);
      },
      enumerable: false
    },
    hexToRgb: {
      value(n) {
        let t = /[a-f\d]{6}|[a-f\d]{3}/i.exec(n.toString(16));
        if (!t) {
          return [0, 0, 0];
        }
        let [a] = t;
        if (a.length === 3) {
          a = [...a].map(o => o + o).join("");
        }
        let r = Number.parseInt(a, 16);
        return [r >> 16 & 255, r >> 8 & 255, r & 255];
      },
      enumerable: false
    },
    hexToAnsi256: {
      value: n => to.rgbToAnsi256(...to.hexToRgb(n)),
      enumerable: false
    },
    ansi256ToAnsi: {
      value(n) {
        if (n < 8) {
          return 30 + n;
        }
        if (n < 16) {
          return 90 + (n - 8);
        }
        let t;
        let a;
        let r;
        if (n >= 232) {
          t = ((n - 232) * 10 + 8) / 255;
          a = t;
          r = t;
        } else {
          n -= 16;
          let s = n % 36;
          t = Math.floor(n / 36) / 5;
          a = Math.floor(s / 6) / 5;
          r = s % 6 / 5;
        }
        let o = Math.max(t, a, r) * 2;
        if (o === 0) {
          return 30;
        }
        let c = 30 + (Math.round(r) << 2 | Math.round(a) << 1 | Math.round(t));
        if (o === 2) {
          c += 60;
        }
        return c;
      },
      enumerable: false
    },
    rgbToAnsi: {
      value: (n, t, a) => to.ansi256ToAnsi(to.rgbToAnsi256(n, t, a)),
      enumerable: false
    },
    hexToAnsi: {
      value: n => to.ansi256ToAnsi(to.hexToAnsi256(n)),
      enumerable: false
    }
  });
  return to;
}
var Ctn = (e = 0) => n => `\x1B[${n + e}m`;
var ktn = (e = 0) => n => `\x1B[${38 + e};5;${n}m`;
var Etn = (e = 0) => (n, t, a) => `\x1B[${38 + e};2;${n};${t};${a}m`;
var to;
var VKt;
var wnt;
var Bnt;
var ePt;
var Cnt;
var id;
var Qtn = G(() => {
  to = {
    modifier: {
      reset: [0, 0],
      bold: [1, 22],
      dim: [2, 22],
      italic: [3, 23],
      underline: [4, 24],
      overline: [53, 55],
      inverse: [7, 27],
      hidden: [8, 28],
      strikethrough: [9, 29]
    },
    color: {
      black: [30, 39],
      red: [31, 39],
      green: [32, 39],
      yellow: [33, 39],
      blue: [34, 39],
      magenta: [35, 39],
      cyan: [36, 39],
      white: [37, 39],
      blackBright: [90, 39],
      gray: [90, 39],
      grey: [90, 39],
      redBright: [91, 39],
      greenBright: [92, 39],
      yellowBright: [93, 39],
      blueBright: [94, 39],
      magentaBright: [95, 39],
      cyanBright: [96, 39],
      whiteBright: [97, 39]
    },
    bgColor: {
      bgBlack: [40, 49],
      bgRed: [41, 49],
      bgGreen: [42, 49],
      bgYellow: [43, 49],
      bgBlue: [44, 49],
      bgMagenta: [45, 49],
      bgCyan: [46, 49],
      bgWhite: [47, 49],
      bgBlackBright: [100, 49],
      bgGray: [100, 49],
      bgGrey: [100, 49],
      bgRedBright: [101, 49],
      bgGreenBright: [102, 49],
      bgYellowBright: [103, 49],
      bgBlueBright: [104, 49],
      bgMagentaBright: [105, 49],
      bgCyanBright: [106, 49],
      bgWhiteBright: [107, 49]
    }
  };
  VKt = Object.keys(to.modifier);
  wnt = Object.keys(to.color);
  Bnt = Object.keys(to.bgColor);
  ePt = [...wnt, ...Bnt];
  Cnt = _nt();
  id = Cnt;
});
import h1e from "node:process";
import knt from "node:os";
import Itn from "node:tty";
function Im(e, n = globalThis.Deno ? globalThis.Deno.args : h1e.argv) {
  let t = e.startsWith("-") ? "" : e.length === 1 ? "-" : "--";
  let a = n.indexOf(t + e);
  let r = n.indexOf("--");
  return a !== -1 && (r === -1 || a < r);
}
function Ent() {
  if ("FORCE_COLOR" in $o) {
    if ($o.FORCE_COLOR === "true") {
      return 1;
    }
    if ($o.FORCE_COLOR === "false") {
      return 0;
    }
    if ($o.FORCE_COLOR.length === 0) {
      return 1;
    } else {
      return Math.min(Number.parseInt($o.FORCE_COLOR, 10), 3);
    }
  }
}
function Qnt(e) {
  if (e === 0) {
    return false;
  }
  return {
    level: e,
    hasBasic: true,
    has256: e >= 2,
    has16m: e >= 3
  };
}
function Int(e, {
  streamIsTTY: n,
  sniffFlags: t = true
} = {}) {
  let a = Ent();
  if (a !== undefined) {
    Cfe = a;
  }
  let r = t ? Cfe : a;
  if (r === 0) {
    return 0;
  }
  if (t) {
    if (Im("color=16m") || Im("color=full") || Im("color=truecolor")) {
      return 3;
    }
    if (Im("color=256")) {
      return 2;
    }
  }
  if ("TF_BUILD" in $o && "AGENT_NAME" in $o) {
    return 1;
  }
  if (e && !n && r === undefined) {
    return 0;
  }
  let o = r || 0;
  if ($o.TERM === "dumb") {
    return o;
  }
  if (h1e.platform === "win32") {
    let c = knt.release().split(".");
    if (Number(c[0]) >= 10 && Number(c[2]) >= 10586) {
      if (Number(c[2]) >= 14931) {
        return 3;
      } else {
        return 2;
      }
    }
    return 1;
  }
  if ("CI" in $o) {
    if (["GITHUB_ACTIONS", "GITEA_ACTIONS", "CIRCLECI"].some(c => c in $o)) {
      return 3;
    }
    if (["TRAVIS", "APPVEYOR", "GITLAB_CI", "BUILDKITE", "DRONE"].some(c => c in $o) || $o.CI_NAME === "codeship") {
      return 1;
    }
    return o;
  }
  if ("TEAMCITY_VERSION" in $o) {
    if (/^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test($o.TEAMCITY_VERSION)) {
      return 1;
    } else {
      return 0;
    }
  }
  if ($o.COLORTERM === "truecolor") {
    return 3;
  }
  if ($o.TERM === "xterm-kitty") {
    return 3;
  }
  if ("TERM_PROGRAM" in $o) {
    let c = Number.parseInt(($o.TERM_PROGRAM_VERSION || "").split(".")[0], 10);
    switch ($o.TERM_PROGRAM) {
      case "iTerm.app":
        if (c >= 3) {
          return 3;
        } else {
          return 2;
        }
      case "Apple_Terminal":
        return 2;
    }
  }
  if (/-256(color)?$/i.test($o.TERM)) {
    return 2;
  }
  if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test($o.TERM)) {
    return 1;
  }
  if ("COLORTERM" in $o) {
    return 1;
  }
  return o;
}
function xtn(e, n = {}) {
  let t = Int(e, {
    streamIsTTY: e && e.isTTY,
    ...n
  });
  return Qnt(t);
}
var $o;
var Cfe;
var xnt;
var vtn;
var Dtn = G(() => {
  ({
    env: $o
  } = h1e);
  if (Im("no-color") || Im("no-colors") || Im("color=false") || Im("color=never")) {
    Cfe = 0;
  } else if (Im("color") || Im("colors") || Im("color=true") || Im("color=always")) {
    Cfe = 1;
  }
  xnt = {
    stdout: xtn({
      isTTY: Itn.isatty(1)
    }),
    stderr: xtn({
      isTTY: Itn.isatty(2)
    })
  };
  vtn = xnt;
});
function Ftn(e, n, t) {
  let a = e.indexOf(n);
  if (a === -1) {
    return e;
  }
  let r = n.length;
  let o = 0;
  let c = "";
  do {
    c += e.slice(o, a) + n + t;
    o = a + r;
    a = e.indexOf(n, o);
  } while (a !== -1);
  c += e.slice(o);
  return c;
}
function $tn(e, n, t, a) {
  let r = 0;
  let o = "";
  do {
    let c = e[a - 1] === "\r";
    o += e.slice(r, c ? a - 1 : a) + n + (c ? `\r
` : `
`) + t;
    r = a + 1;
    a = e.indexOf(`
`, r);
  } while (a !== -1);
  o += e.slice(r);
  return o;
}
function use(e) {
  return Dnt(e);
}
var Ntn;
var Gtn;
var y1e;
var fT;
var mse;
var Ltn;
var hT;
var vnt = (e, n = {}) => {
  if (n.level && (!Number.isInteger(n.level) || !(n.level >= 0) || !(n.level <= 3))) {
    throw new Error("The `level` option should be an integer from 0 to 3");
  }
  let t = Ntn ? Ntn.level : 0;
  e.level = n.level === undefined ? t : n.level;
};
var Dnt = e => {
  let n = (...t) => t.join(" ");
  vnt(n, e);
  Object.setPrototypeOf(n, use.prototype);
  return n;
};
var w1e = (e, n, t, ...a) => {
  if (e === "rgb") {
    if (n === "ansi16m") {
      return id[t].ansi16m(...a);
    }
    if (n === "ansi256") {
      return id[t].ansi256(id.rgbToAnsi256(...a));
    }
    return id[t].ansi(id.rgbToAnsi(...a));
  }
  if (e === "hex") {
    return w1e("rgb", n, t, ...id.hexToRgb(...a));
  }
  return id[t][e](...a);
};
var Fnt;
var $nt;
var B1e = (e, n, t) => {
  let a;
  let r;
  if (t === undefined) {
    a = e;
    r = n;
  } else {
    a = t.openAll + e;
    r = n + t.closeAll;
  }
  return {
    open: e,
    close: n,
    openAll: a,
    closeAll: r,
    parent: t
  };
};
var kfe = (e, n, t) => {
  let a = (...r) => Nnt(a, r.length === 1 ? "" + r[0] : r.join(" "));
  Object.setPrototypeOf(a, $nt);
  a[y1e] = e;
  a[fT] = n;
  a[mse] = t;
  return a;
};
var Nnt = (e, n) => {
  if (e.level <= 0 || !n) {
    if (e[mse]) {
      return "";
    } else {
      return n;
    }
  }
  let t = e[fT];
  if (t === undefined) {
    return n;
  }
  let {
    openAll: a,
    closeAll: r
  } = t;
  if (n.includes("")) {
    while (t !== undefined) {
      n = Ftn(n, t.close, t.open);
      t = t.parent;
    }
  }
  let o = n.indexOf(`
`);
  if (o !== -1) {
    n = $tn(n, r, a, o);
  }
  return a + n + r;
};
var Gnt;
var lPt;
var Et;
var yT = G(() => {
  Qtn();
  Dtn();
  ({
    stdout: Ntn,
    stderr: Gtn
  } = vtn);
  y1e = Symbol("GENERATOR");
  fT = Symbol("STYLER");
  mse = Symbol("IS_EMPTY");
  Ltn = ["ansi", "ansi", "ansi256", "ansi16m"];
  hT = Object.create(null);
  Object.setPrototypeOf(use.prototype, Function.prototype);
  for (let [e, n] of Object.entries(id)) {
    hT[e] = {
      get() {
        let t = kfe(this, B1e(n.open, n.close, this[fT]), this[mse]);
        Object.defineProperty(this, e, {
          value: t
        });
        return t;
      }
    };
  }
  hT.visible = {
    get() {
      let e = kfe(this, this[fT], true);
      Object.defineProperty(this, "visible", {
        value: e
      });
      return e;
    }
  };
  Fnt = ["rgb", "hex", "ansi256"];
  for (let e of Fnt) {
    hT[e] = {
      get() {
        let {
          level: t
        } = this;
        return function (...a) {
          let r = B1e(w1e(e, Ltn[t], "color", ...a), id.color.close, this[fT]);
          return kfe(this, r, this[mse]);
        };
      }
    };
    let n = "bg" + e[0].toUpperCase() + e.slice(1);
    hT[n] = {
      get() {
        let {
          level: t
        } = this;
        return function (...a) {
          let r = B1e(w1e(e, Ltn[t], "bgColor", ...a), id.bgColor.close, this[fT]);
          return kfe(this, r, this[mse]);
        };
      }
    };
  }
  $nt = Object.defineProperties(() => {}, {
    ...hT,
    level: {
      enumerable: true,
      get() {
        return this[y1e].level;
      },
      set(e) {
        this[y1e].level = e;
      }
    }
  });
  Object.defineProperties(use.prototype, hT);
  Gnt = use();
  lPt = use({
    level: Gtn ? Gtn.level : 0
  });
  Et = Gnt;
});
var Lnt;
var Mnt;
var qnt = e => {
  return e in Et;
};
var jnt = (e, n, t) => {
  if (!n) {
    return e;
  }
  if (qnt(n)) {
    if (t === "foreground") {
      return Et[n](e);
    }
    let a = `bg${n[0].toUpperCase() + n.slice(1)}`;
    return Et[a](e);
  }
  if (n.startsWith("#")) {
    if (t === "foreground") {
      return Et.hex(n)(e);
    } else {
      return Et.bgHex(n)(e);
    }
  }
  if (n.startsWith("ansi256")) {
    let a = Mnt.exec(n);
    if (!a) {
      return e;
    }
    let r = Number(a[1]);
    if (t === "foreground") {
      return Et.ansi256(r)(e);
    } else {
      return Et.bgAnsi256(r)(e);
    }
  }
  if (n.startsWith("rgb")) {
    let a = Lnt.exec(n);
    if (!a) {
      return e;
    }
    let r = Number(a[1]);
    let o = Number(a[2]);
    let c = Number(a[3]);
    if (t === "foreground") {
      return Et.rgb(r, o, c)(e);
    } else {
      return Et.bgRgb(r, o, c)(e);
    }
  }
  return e;
};
var kb;
var Efe = G(() => {
  yT();
  Lnt = /^rgb\(\s?(\d+),\s?(\d+),\s?(\d+)\s?\)$/;
  Mnt = /^ansi256\(\s?(\d+)\s?\)$/;
  kb = jnt;
});
var Mtn;
var Unt = (e, n, t, a) => {
  if (t.style.borderStyle) {
    let r = t.yogaNode.getComputedWidth();
    let o = t.yogaNode.getComputedHeight();
    let c = typeof t.style.borderStyle === "string" ? Mtn.default[t.style.borderStyle] : t.style.borderStyle;
    let s = t.style.borderTopColor ?? t.style.borderColor;
    let A = t.style.borderBottomColor ?? t.style.borderColor;
    let l = t.style.borderLeftColor ?? t.style.borderColor;
    let p = t.style.borderRightColor ?? t.style.borderColor;
    let g = t.style.borderTopDimColor ?? t.style.borderDimColor;
    let b = t.style.borderBottomDimColor ?? t.style.borderDimColor;
    let f = t.style.borderLeftDimColor ?? t.style.borderDimColor;
    let h = t.style.borderRightDimColor ?? t.style.borderDimColor;
    let y = t.style.borderTop !== false;
    let w = t.style.borderBottom !== false;
    let C = t.style.borderLeft !== false;
    let Q = t.style.borderRight !== false;
    let I = r - (C ? 1 : 0) - (Q ? 1 : 0);
    let M = y ? kb((C ? c.topLeft : "") + c.top.repeat(I) + (Q ? c.topRight : ""), s, "foreground") : undefined;
    if (y && g) {
      M = Et.dim(M);
    }
    let v = o;
    if (y) {
      v -= 1;
    }
    if (w) {
      v -= 1;
    }
    let F = `${kb(c.left, l, "foreground")}
`.repeat(v);
    if (f) {
      F = Et.dim(F);
    }
    let E = `${kb(c.right, p, "foreground")}
`.repeat(v);
    if (h) {
      E = Et.dim(E);
    }
    let z = w ? kb((C ? c.bottomLeft : "") + c.bottom.repeat(I) + (Q ? c.bottomRight : ""), A, "foreground") : undefined;
    if (w && b) {
      z = Et.dim(z);
    }
    let U = y ? 1 : 0;
    if (M) {
      a.write(e, n, M, {
        transformers: []
      });
    }
    if (C) {
      a.write(e, n + U, F, {
        transformers: []
      });
    }
    if (Q) {
      a.write(e + r - 1, n + U, E, {
        transformers: []
      });
    }
    if (z) {
      a.write(e, n + o - 1, z, {
        transformers: []
      });
    }
  }
};
var qtn;
var jtn = G(() => {
  Mtn = nt(_tn(), 1);
  yT();
  Efe();
  qtn = Unt;
});
var Snt = (e, n, t, a) => {
  if (!t.style.backgroundColor) {
    return;
  }
  let r = t.yogaNode.getComputedWidth();
  let o = t.yogaNode.getComputedHeight();
  let c = t.style.borderStyle && t.style.borderLeft !== false ? 1 : 0;
  let s = t.style.borderStyle && t.style.borderRight !== false ? 1 : 0;
  let A = t.style.borderStyle && t.style.borderTop !== false ? 1 : 0;
  let l = t.style.borderStyle && t.style.borderBottom !== false ? 1 : 0;
  let p = r - c - s;
  let g = o - A - l;
  if (!(p > 0) || !(g > 0)) {
    return;
  }
  let b = kb(" ".repeat(p), t.style.backgroundColor, "background");
  for (let f = 0; f < g; f++) {
    a.write(e + c, n + A + f, b, {
      transformers: []
    });
  }
};
var Utn;
var Stn = G(() => {
  Efe();
  Utn = Snt;
});
var znt = (e, n) => {
  let t = e.childNodes[0]?.yogaNode;
  if (t) {
    let a = t.getComputedLeft();
    let r = t.getComputedTop();
    n = `
`.repeat(r) + b1e(n, a);
  }
  return n;
};
var ztn = (e, n, t) => {
  let {
    offsetX: a = 0,
    offsetY: r = 0,
    transformers: o = [],
    skipStaticElements: c
  } = t;
  if (c && e.internal_static) {
    return;
  }
  let {
    yogaNode: s
  } = e;
  if (s) {
    if (s.getDisplay() === Kt.DISPLAY_NONE) {
      return;
    }
    let A = a + s.getComputedLeft();
    let l = r + s.getComputedTop();
    let p = o;
    if (typeof e.internal_transform === "function") {
      p = [e.internal_transform, ...o];
    }
    if (e.nodeName === "ink-text") {
      let b = ife(e);
      if (b.length > 0) {
        let f = J3(b);
        let h = htn(s);
        if (f > h) {
          let y = e.style.textWrap ?? "wrap";
          b = afe(b, h, y);
        }
        b = znt(e, b);
        n.write(A, l, b, {
          transformers: p
        });
      }
      return;
    }
    let g = false;
    if (e.nodeName === "ink-box") {
      Utn(A, l, e, n);
      qtn(A, l, e, n);
      let b = e.style.overflowX === "hidden" || e.style.overflow === "hidden";
      let f = e.style.overflowY === "hidden" || e.style.overflow === "hidden";
      if (b || f) {
        let h = b ? A + s.getComputedBorder(Kt.EDGE_LEFT) : undefined;
        let y = b ? A + s.getComputedWidth() - s.getComputedBorder(Kt.EDGE_RIGHT) : undefined;
        let w = f ? l + s.getComputedBorder(Kt.EDGE_TOP) : undefined;
        let C = f ? l + s.getComputedHeight() - s.getComputedBorder(Kt.EDGE_BOTTOM) : undefined;
        n.clip({
          x1: h,
          x2: y,
          y1: w,
          y2: C
        });
        g = true;
      }
    }
    if (e.nodeName === "ink-root" || e.nodeName === "ink-box") {
      for (let b of e.childNodes) {
        ztn(b, n, {
          offsetX: A,
          offsetY: l,
          transformers: p,
          skipStaticElements: c
        });
      }
      if (g) {
        n.unclip();
      }
    }
  }
};
var _1e;
var Rtn = G(async () => {
  Xbe();
  await Z3();
  ODe();
  await ytn();
  ZDe();
  jtn();
  Stn();
  _1e = ztn;
});
function C1e(e) {
  if (!Number.isInteger(e)) {
    return false;
  }
  return Wbe(e) === 2;
}
var Htn = G(() => {
  UDe();
});
function Ont(e) {
  if (E1e.has(e)) {
    return e;
  }
  if (k1e.has(e)) {
    return k1e.get(e);
  }
  e = e.slice(2);
  if (e.includes(";")) {
    e = e[0] + "0";
  }
  let n = no.codes.get(Number.parseInt(e, 10));
  if (n) {
    return no.color.ansi(n);
  }
  return no.reset.open;
}
function Znt(e) {
  for (let n = 0; n < e.length; n++) {
    let t = e.codePointAt(n);
    if (t >= Hnt && t <= Ynt) {
      return n;
    }
  }
  return -1;
}
function Jnt(e, n) {
  e = e.slice(n, n + 19);
  let t = Znt(e);
  if (t !== -1) {
    let a = e.indexOf("m", t);
    if (a === -1) {
      a = e.length;
    }
    return e.slice(0, a + 1);
  }
}
function Knt(e, n = Number.POSITIVE_INFINITY) {
  let t = [];
  let a = 0;
  let r = 0;
  while (a < e.length) {
    let o = e.codePointAt(a);
    if (Rnt.has(o)) {
      let A = Jnt(e, a);
      if (A) {
        t.push({
          type: "ansi",
          code: A,
          endCode: Ont(A)
        });
        a += A.length;
        continue;
      }
    }
    let c = C1e(o);
    let s = String.fromCodePoint(o);
    t.push({
      type: "character",
      value: s,
      isFullWidth: c
    });
    a += s.length;
    r += c ? 2 : s.length;
    if (r >= n) {
      break;
    }
  }
  return t;
}
function Ytn(e) {
  let n = [];
  for (let t of e) {
    if (t.code === no.reset.open) {
      n = [];
    } else if (E1e.has(t.code)) {
      n = n.filter(a => a.endCode !== t.code);
    } else {
      n = n.filter(a => a.endCode !== t.endCode);
      n.push(t);
    }
  }
  return n;
}
function Pnt(e) {
  return Ytn(e).map(({
    endCode: a
  }) => a).reverse().join("");
}
function Q1e(e, n, t) {
  let a = Knt(e, t);
  let r = [];
  let o = 0;
  let c = "";
  let s = false;
  for (let A of a) {
    if (t !== undefined && o >= t) {
      break;
    }
    if (A.type === "ansi") {
      r.push(A);
      if (s) {
        c += A.code;
      }
    } else {
      if (!s && o >= n) {
        s = true;
        r = Ytn(r);
        c = r.map(({
          code: l
        }) => l).join("");
      }
      if (s) {
        c += A.value;
      }
      o += A.isFullWidth ? 2 : A.value.length;
    }
  }
  c += Pnt(r);
  return c;
}
var Rnt;
var Hnt;
var Ynt;
var E1e;
var k1e;
var Otn = G(() => {
  AT();
  Htn();
  Rnt = new Set([27, 155]);
  Hnt = "0".codePointAt(0);
  Ynt = "9".codePointAt(0);
  E1e = new Set();
  k1e = new Map();
  for (let [e, n] of no.codes) {
    E1e.add(no.color.ansi(n));
    k1e.set(no.color.ansi(e), no.color.ansi(n));
  }
});
function Ktn(e) {
  if (Qfe.has(e)) {
    return e;
  }
  if (I1e.has(e)) {
    return I1e.get(e);
  }
  if (e.startsWith(Ife)) {
    return Tnt;
  }
  e = e.slice(2);
  if (e.includes(";")) {
    e = e[0] + "0";
  }
  let n = no.codes.get(parseInt(e, 10));
  if (n) {
    return no.color.ansi(n);
  } else {
    return no.reset.open;
  }
}
function dse(e) {
  return e.map(n => n.code).join("");
}
var Ztn;
var Qfe;
var I1e;
var Ife = "]8;;";
var x1e;
var Jtn = "";
var GPt;
var Tnt;
var gse = G(() => {
  AT();
  Ztn = new Set([27, 155]);
  Qfe = new Set();
  I1e = new Map();
  for (let [e, n] of no.codes) {
    Qfe.add(no.color.ansi(n));
    I1e.set(no.color.ansi(e), no.color.ansi(n));
  }
  x1e = Ife.split("").map(e => e.charCodeAt(0));
  GPt = Jtn.charCodeAt(0);
  Tnt = `\x1B]8;;${Jtn}`;
});
function v1e(e) {
  return xfe([], e);
}
function xfe(e, n) {
  let t = [...e];
  for (let a of n) {
    if (a.code === no.reset.open) {
      t = [];
    } else if (Qfe.has(a.code)) {
      t = t.filter(r => r.endCode !== a.code);
    } else {
      t = t.filter(r => r.endCode !== a.endCode);
      t.push(a);
    }
  }
  return t;
}
var vfe = G(() => {
  AT();
  gse();
});
function D1e(e) {
  return v1e(e).reverse().map(n => ({
    ...n,
    code: n.endCode
  }));
}
var F1e = G(() => {
  vfe();
});
function Dfe(e, n) {
  let t = new Set(n.map(r => r.endCode));
  let a = new Set(e.map(r => r.code));
  return [...D1e(e.filter(r => !t.has(r.endCode))), ...n.filter(r => !a.has(r.code))];
}
var $1e = G(() => {
  F1e();
});
function Ptn(e) {
  let n = [];
  let t = [];
  for (let a of e) {
    if (a.type === "ansi") {
      n = xfe(n, [a]);
    } else if (a.type === "char") {
      t.push({
        ...a,
        styles: [...n]
      });
    }
  }
  return t;
}
function Ttn(e) {
  let n = "";
  for (let t = 0; t < e.length; t++) {
    let a = e[t];
    if (t === 0) {
      n += dse(a.styles);
    } else {
      n += dse(Dfe(e[t - 1].styles, a.styles));
    }
    n += a.value;
    if (t === e.length - 1) {
      n += dse(Dfe(a.styles, []));
    }
  }
  return n;
}
var Wtn = G(() => {
  gse();
  $1e();
  vfe();
});
function Wnt(e) {
  for (let n = 0; n < e.length; n++) {
    let t = e.charCodeAt(n);
    if (t >= 48 && t <= 57) {
      return n;
    }
  }
  return -1;
}
function Xnt(e, n) {
  e = e.slice(n);
  for (let a = 1; a < x1e.length; a++) {
    if (e.charCodeAt(a) !== x1e[a]) {
      return;
    }
  }
  let t = e.indexOf("", Ife.length);
  if (t === -1) {
    return;
  }
  return e.slice(0, t + 1);
}
function Vnt(e, n) {
  e = e.slice(n, n + 19);
  let t = Wnt(e);
  if (t !== -1) {
    let a = e.indexOf("m", t);
    if (a === -1) {
      a = e.length;
    }
    return e.slice(0, a + 1);
  }
}
function Xtn(e, n = Number.POSITIVE_INFINITY) {
  let t = [];
  let a = 0;
  let r = 0;
  while (a < e.length) {
    let o = e.codePointAt(a);
    if (Ztn.has(o)) {
      let A = Xnt(e, a) || Vnt(e, a);
      if (A) {
        t.push({
          type: "ansi",
          code: A,
          endCode: Ktn(A)
        });
        a += A.length;
        continue;
      }
    }
    let c = nse(o);
    let s = String.fromCodePoint(o);
    t.push({
      type: "char",
      value: s,
      fullWidth: c
    });
    a += s.length;
    r += c ? 2 : s.length;
    if (r >= n) {
      break;
    }
  }
  return t;
}
var Vtn = G(() => {
  gse();
});
var ean = G(() => {
  gse();
  $1e();
  vfe();
  Wtn();
  Vtn();
  F1e();
});
class bse {
  width;
  height;
  operations = [];
  constructor(e) {
    let {
      width: n,
      height: t
    } = e;
    this.width = n;
    this.height = t;
  }
  write(e, n, t, a) {
    let {
      transformers: r
    } = a;
    if (!t) {
      return;
    }
    this.operations.push({
      type: "write",
      x: e,
      y: n,
      text: t,
      transformers: r
    });
  }
  clip(e) {
    this.operations.push({
      type: "clip",
      clip: e
    });
  }
  unclip() {
    this.operations.push({
      type: "unclip"
    });
  }
  get() {
    let e = [];
    for (let a = 0; a < this.height; a++) {
      let r = [];
      for (let o = 0; o < this.width; o++) {
        r.push({
          type: "char",
          value: " ",
          fullWidth: false,
          styles: []
        });
      }
      e.push(r);
    }
    let n = [];
    for (let a of this.operations) {
      if (a.type === "clip") {
        n.push(a.clip);
      }
      if (a.type === "unclip") {
        n.pop();
      }
      if (a.type === "write") {
        let {
          text: r,
          transformers: o
        } = a;
        let {
          x: c,
          y: s
        } = a;
        let A = r.split(`
`);
        let l = n.at(-1);
        if (l) {
          let g = typeof l?.x1 === "number" && typeof l?.x2 === "number";
          let b = typeof l?.y1 === "number" && typeof l?.y2 === "number";
          if (g) {
            let f = J3(r);
            if (c + f < l.x1 || c > l.x2) {
              continue;
            }
          }
          if (b) {
            let f = A.length;
            if (s + f < l.y1 || s > l.y2) {
              continue;
            }
          }
          if (g) {
            A = A.map(f => {
              let h = c < l.x1 ? l.x1 - c : 0;
              let y = tA(f);
              let w = c + y > l.x2 ? l.x2 - c : y;
              return Q1e(f, h, w);
            });
            if (c < l.x1) {
              c = l.x1;
            }
          }
          if (b) {
            let f = s < l.y1 ? l.y1 - s : 0;
            let h = A.length;
            let y = s + h > l.y2 ? l.y2 - s : h;
            A = A.slice(f, y);
            if (s < l.y1) {
              s = l.y1;
            }
          }
        }
        let p = 0;
        for (let [g, b] of A.entries()) {
          let f = e[s + p];
          if (!f) {
            continue;
          }
          for (let w of o) {
            b = w(b, g);
          }
          let h = Ptn(Xtn(b));
          let y = c;
          for (let w of h) {
            f[y] = w;
            let C = w.fullWidth || w.value.length > 1;
            if (C) {
              f[y + 1] = {
                type: "char",
                value: "",
                fullWidth: false,
                styles: w.styles
              };
            }
            y += C ? 2 : 1;
          }
          p++;
        }
      }
    }
    return {
      output: e.map(a => {
        let r = a.filter(o => o !== undefined);
        return Ttn(r).trimEnd();
      }).join(`
`),
      height: e.length
    };
  }
}
var nan = G(() => {
  Otn();
  ese();
  Xbe();
  ean();
});
var ett = e => {
  if (e.yogaNode) {
    let n = new bse({
      width: e.yogaNode.getComputedWidth(),
      height: e.yogaNode.getComputedHeight()
    });
    _1e(e, n, {
      skipStaticElements: true
    });
    let t = (s, A) => {
      for (let l of s.childNodes) {
        let p = l;
        if (!p || !p.yogaNode) {
          continue;
        }
        if (p.internal_static) {
          A.push(p);
          continue;
        }
        t(p, A);
      }
    };
    let a = [];
    t(e, a);
    let r = "";
    if (a.length > 0) {
      for (let s of a) {
        if (!s.yogaNode) {
          continue;
        }
        let A = new bse({
          width: s.yogaNode.getComputedWidth(),
          height: s.yogaNode.getComputedHeight()
        });
        _1e(s, A, {
          skipStaticElements: false
        });
        let {
          output: l
        } = A.get();
        if (l) {
          r += l;
        }
      }
    }
    let {
      output: o,
      height: c
    } = n.get();
    return {
      output: o,
      outputHeight: c,
      staticOutput: r ? `${r}
` : ""
    };
  }
  return {
    output: "",
    outputHeight: 0,
    staticOutput: ""
  };
};
var tan;
var aan = G(async () => {
  await Rtn();
  nan();
  tan = ett;
});
