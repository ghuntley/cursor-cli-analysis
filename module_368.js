var Ffn = he((ysa, Iwe) => {
  function _fn(e) {
    if (Array.isArray(e)) {
      return e;
    } else {
      return [e];
    }
  }
  var vht = undefined;
  var P9e = "";
  var wfn = " ";
  var K9e = "\\";
  var Dht = /^\s+$/;
  var Fht = /(?:[^\\]|^)\\$/;
  var $ht = /^\\!/;
  var Nht = /^\\#/;
  var Ght = /\r?\n/g;
  var Lht = /^\.{0,2}\/|^\.{1,2}$/;
  var Mht = /\/$/;
  var EW = "/";
  var Cfn = "node-ignore";
  if (typeof Symbol !== "undefined") {
    Cfn = Symbol.for("node-ignore");
  }
  var kfn = Cfn;
  var QW = (e, n, t) => {
    Object.defineProperty(e, n, {
      value: t
    });
    return t;
  };
  var qht = /([0-z])-([0-z])/g;
  var Efn = () => false;
  var jht = e => e.replace(qht, (n, t, a) => t.charCodeAt(0) <= a.charCodeAt(0) ? n : P9e);
  var Uht = e => {
    let {
      length: n
    } = e;
    return e.slice(0, n - n % 2);
  };
  var Sht = [[/^\uFEFF/, () => P9e], [/((?:\\\\)*?)(\\?\s+)$/, (e, n, t) => n + (t.indexOf("\\") === 0 ? wfn : P9e)], [/(\\+?)\s/g, (e, n) => {
    let {
      length: t
    } = n;
    return n.slice(0, t - t % 2) + wfn;
  }], [/[\\$.|*+(){^]/g, e => `\\${e}`], [/(?!\\)\?/g, () => "[^/]"], [/^\//, () => "^"], [/\//g, () => "\\/"], [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"], [/^(?=[^^])/, function e() {
    if (!/\/(?!$)/.test(this)) {
      return "(?:^|\\/)";
    } else {
      return "^";
    }
  }], [/\\\/\\\*\\\*(?=\\\/|$)/g, (e, n, t) => n + 6 < t.length ? "(?:\\/[^\\/]+)*" : "\\/.+"], [/(^|[^\\]+)(\\\*)+(?=.+)/g, (e, n, t) => {
    let a = t.replace(/\\\*/g, "[^\\/]*");
    return n + a;
  }], [/\\\\\\(?=[$.|*+(){^])/g, () => K9e], [/\\\\/g, () => K9e], [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (e, n, t, a, r) => n === K9e ? `\\[${t}${Uht(a)}${r}` : r === "]" ? a.length % 2 === 0 ? `[${jht(t)}${a}]` : "[]" : "[]"], [/(?:[^*])$/, e => /\/$/.test(e) ? `${e}$` : `${e}(?=$|\\/$)`]];
  var zht = /(^|\\\/)?\\\*$/;
  var IAe = "regex";
  var Ewe = "checkRegex";
  var Bfn = "_";
  var Rht = {
    [IAe](e, n) {
      return `${n ? `${n}[^/]+` : "[^/]*"}(?=$|\\/$)`;
    },
    [Ewe](e, n) {
      return `${n ? `${n}[^/]*` : "[^/]*"}(?=$|\\/$)`;
    }
  };
  var Hht = e => Sht.reduce((n, [t, a]) => n.replace(t, a.bind(e)), e);
  var Qwe = e => typeof e === "string";
  var Yht = e => e && Qwe(e) && !Dht.test(e) && !Fht.test(e) && e.indexOf("#") !== 0;
  var Oht = e => e.split(Ght).filter(Boolean);
  class Qfn {
    constructor(e, n, t, a, r, o) {
      this.pattern = e;
      this.mark = n;
      this.negative = r;
      QW(this, "body", t);
      QW(this, "ignoreCase", a);
      QW(this, "regexPrefix", o);
    }
    get regex() {
      let e = Bfn + IAe;
      if (this[e]) {
        return this[e];
      }
      return this._make(IAe, e);
    }
    get checkRegex() {
      let e = Bfn + Ewe;
      if (this[e]) {
        return this[e];
      }
      return this._make(Ewe, e);
    }
    _make(e, n) {
      let t = this.regexPrefix.replace(zht, Rht[e]);
      let a = this.ignoreCase ? new RegExp(t, "i") : new RegExp(t);
      return QW(this, n, a);
    }
  }
  var Zht = ({
    pattern: e,
    mark: n
  }, t) => {
    let a = false;
    let r = e;
    if (r.indexOf("!") === 0) {
      a = true;
      r = r.substr(1);
    }
    r = r.replace($ht, "!").replace(Nht, "#");
    let o = Hht(r);
    return new Qfn(e, n, r, t, a, o);
  };
  class Ifn {
    constructor(e) {
      this._ignoreCase = e;
      this._rules = [];
    }
    _add(e) {
      if (e && e[kfn]) {
        this._rules = this._rules.concat(e._rules._rules);
        this._added = true;
        return;
      }
      if (Qwe(e)) {
        e = {
          pattern: e
        };
      }
      if (Yht(e.pattern)) {
        let n = Zht(e, this._ignoreCase);
        this._added = true;
        this._rules.push(n);
      }
    }
    add(e) {
      this._added = false;
      _fn(Qwe(e) ? Oht(e) : e).forEach(this._add, this);
      return this._added;
    }
    test(e, n, t) {
      let a = false;
      let r = false;
      let o;
      this._rules.forEach(s => {
        let {
          negative: A
        } = s;
        if (r === A && a !== r || A && !a && !r && !n) {
          return;
        }
        if (!s[t].test(e)) {
          return;
        }
        a = !A;
        r = A;
        o = A ? vht : s;
      });
      let c = {
        ignored: a,
        unignored: r
      };
      if (o) {
        c.rule = o;
      }
      return c;
    }
  }
  var Jht = (e, n) => {
    throw new n(e);
  };
  var Sy = (e, n, t) => {
    if (!Qwe(e)) {
      return t(`path must be a string, but got \`${n}\``, TypeError);
    }
    if (!e) {
      return t("path must not be empty", TypeError);
    }
    if (Sy.isNotRelative(e)) {
      return t(`path should be a \`path.relative()\`d string, but got "${n}"`, RangeError);
    }
    return true;
  };
  var xfn = e => Lht.test(e);
  Sy.isNotRelative = xfn;
  Sy.convert = e => e;
  class vfn {
    constructor({
      ignorecase: e = true,
      ignoreCase: n = e,
      allowRelativePaths: t = false
    } = {}) {
      QW(this, kfn, true);
      this._rules = new Ifn(n);
      this._strictPathCheck = !t;
      this._initCache();
    }
    _initCache() {
      this._ignoreCache = Object.create(null);
      this._testCache = Object.create(null);
    }
    add(e) {
      if (this._rules.add(e)) {
        this._initCache();
      }
      return this;
    }
    addPattern(e) {
      return this.add(e);
    }
    _test(e, n, t, a) {
      let r = e && Sy.convert(e);
      Sy(r, e, this._strictPathCheck ? Jht : Efn);
      return this._t(r, n, t, a);
    }
    checkIgnore(e) {
      if (!Mht.test(e)) {
        return this.test(e);
      }
      let n = e.split(EW).filter(Boolean);
      n.pop();
      if (n.length) {
        let t = this._t(n.join(EW) + EW, this._testCache, true, n);
        if (t.ignored) {
          return t;
        }
      }
      return this._rules.test(e, false, Ewe);
    }
    _t(e, n, t, a) {
      if (e in n) {
        return n[e];
      }
      if (!a) {
        a = e.split(EW).filter(Boolean);
      }
      a.pop();
      if (!a.length) {
        return n[e] = this._rules.test(e, t, IAe);
      }
      let r = this._t(a.join(EW) + EW, n, t, a);
      return n[e] = r.ignored ? r : this._rules.test(e, t, IAe);
    }
    ignores(e) {
      return this._test(e, this._ignoreCache, false).ignored;
    }
    createFilter() {
      return e => !this.ignores(e);
    }
    filter(e) {
      return _fn(e).filter(this.createFilter());
    }
    test(e) {
      return this._test(e, this._testCache, true);
    }
  }
  var T9e = e => new vfn(e);
  var Kht = e => Sy(e && Sy.convert(e), e, Efn);
  var Dfn = () => {
    let e = t => /^\\\\\?\\/.test(t) || /["<>|\u0000-\u001F]+/u.test(t) ? t : t.replace(/\\/g, "/");
    Sy.convert = e;
    let n = /^[a-z]:\//i;
    Sy.isNotRelative = t => n.test(t) || xfn(t);
  };
  if (typeof process !== "undefined" && process.platform === "win32") {
    Dfn();
  }
  Iwe.exports = T9e;
  T9e.default = T9e;
  Iwe.exports.isPathValid = Kht;
  QW(Iwe.exports, Symbol.for("setupWindows"), Dfn);
});
import * as IW from "fs";
import { promisify as Lfn } from "util";
import { dirname as xAe, join as $fn, parse as Nfn, relative as Pht } from "path";
class Zm {
  gitIgnoreMapping;
  cursorIgnoreMapping;
  gitIgnoreCache = new Map();
  cursorIgnoreCache = new Map();
  rootDirectory;
  constructor(e, n) {
    this.gitIgnoreMapping = e;
    this.cursorIgnoreMapping = n;
    this.rootDirectory = process.cwd();
  }
  static async init() {
    let e = process.cwd();
    let n = {};
    let t = {};
    if (await Rse(e)) {
      await Promise.all([Zm.initializeIgnoreMapping(e, ".gitignore", n), Zm.initializeIgnoreMapping(e, ".cursorignore", t)]);
    }
    return new Zm(n, t);
  }
  static async initializeIgnoreMapping(e, n, t) {
    try {
      let a = await HT(`**/${n}`, {
        cwd: e,
        absolute: true,
        dot: true,
        ignore: uye
      });
      await Promise.all(a.map(async r => {
        try {
          let o = await Gfn(r, "utf8");
          let c = Zm.parseIgnoreRules(o);
          let s = xAe(r);
          t[s] = W9e.default().add(c);
        } catch (o) {
          console.error(`Error processing ${n} file at ${r}:`, o);
        }
      }));
      await Zm.preloadHierarchy(e, n, t);
    } catch (a) {
      console.error(`Error initializing ${n} mapping:`, a);
    }
  }
  static async preloadHierarchy(e, n, t) {
    let a = wc(e);
    let r = Nfn(a).root;
    while (a !== r) {
      if (t[a] === undefined) {
        await Zm.handleHierarchyIgnore(a, n, t);
      }
      let o = xAe(a);
      if (o === a) {
        break;
      }
      a = o;
    }
  }
  static async handleHierarchyIgnore(e, n, t) {
    let a = $fn(e, n);
    try {
      await Tht(a, IW.constants.F_OK);
      let r = await Gfn(a, "utf8");
      let o = Zm.parseIgnoreRules(r);
      t[e] = W9e.default().add(o);
    } catch (r) {
      if (r.code === "ENOENT") {
        t[e] = {
          __noIgnore: true
        };
      } else {
        console.error(`Error reading ${n} file at ${a}:`, r);
        t[e] = {
          __noIgnore: true
        };
      }
    }
  }
  async isIgnoredByAny(e) {
    let [n, t] = await Promise.all([this.isGitIgnored(e), this.isCursorIgnored(e)]);
    return n || t;
  }
  async isGitIgnored(e) {
    let n = wc(e);
    if (this.gitIgnoreCache.has(n)) {
      return this.gitIgnoreCache.get(n);
    }
    await this.populateHierarchyIfNeeded(n, ".gitignore", this.gitIgnoreMapping);
    let t = this.checkIgnored(n, this.gitIgnoreMapping);
    this.gitIgnoreCache.set(n, t);
    return t;
  }
  async isCursorIgnored(e) {
    let n = wc(e);
    if (this.cursorIgnoreCache.has(n)) {
      return this.cursorIgnoreCache.get(n);
    }
    await this.populateHierarchyIfNeeded(n, ".cursorignore", this.cursorIgnoreMapping);
    let t = this.checkIgnored(n, this.cursorIgnoreMapping);
    this.cursorIgnoreCache.set(n, t);
    return t;
  }
  async populateHierarchyIfNeeded(e, n, t) {
    let a = xAe(wc(e));
    let r = [];
    let o = Nfn(a).root;
    while (a !== o) {
      if (a.startsWith(this.rootDirectory)) {
        a = xAe(a);
        continue;
      }
      if (t[a] !== undefined) {
        break;
      }
      r.push(a);
      let c = xAe(a);
      if (c === a) {
        break;
      }
      a = c;
    }
    if (r.length > 0) {
      await Promise.all(r.map(c => Zm.handleHierarchyIgnore(c, n, t)));
      if (n === ".gitignore") {
        this.gitIgnoreCache.clear();
      } else {
        this.cursorIgnoreCache.clear();
      }
    }
  }
  checkIgnored(e, n) {
    for (let [t, a] of Object.entries(n)) {
      if (!e.startsWith(t)) {
        continue;
      }
      if (!this.isIgnoreInstance(a)) {
        continue;
      }
      let r = Pht(t, e);
      if (r === "") {
        continue;
      }
      let o = a.test(r);
      if (o.ignored && !o.unignored) {
        return true;
      }
    }
    return false;
  }
  listCursorIgnoreFilesByRoot(e) {
    let n = [];
    for (let [t, a] of Object.entries(this.cursorIgnoreMapping)) {
      if (!this.isIgnoreInstance(a)) {
        continue;
      }
      if (!t.startsWith(e)) {
        continue;
      }
      n.push($fn(t, ".cursorignore"));
    }
    return n;
  }
  isIgnoreInstance(e) {
    return "ignores" in e && typeof e.ignores === "function";
  }
  static parseIgnoreRules(e) {
    return e.split(`
`).map(n => n.replace(/\r$/, "").trimStart()).filter(n => n !== "" && !n.startsWith("#"));
  }
  clearCaches() {
    this.gitIgnoreCache.clear();
    this.cursorIgnoreCache.clear();
  }
}
var W9e;
var Gfn;
var Tht;
var Mfn = G(() => {
  Ey();
  W9e = nt(Ffn(), 1);
  H2e();
  Y2e();
  Gfn = Lfn(IW.readFile);
  Tht = Lfn(IW.access);
});
class is {
  diff(e, n, t = {}) {
    let a;
    if (typeof t === "function") {
      a = t;
      t = {};
    } else if ("callback" in t) {
      a = t.callback;
    }
    let r = this.castInput(e, t);
    let o = this.castInput(n, t);
    let c = this.removeEmpty(this.tokenize(r, t));
    let s = this.removeEmpty(this.tokenize(o, t));
    return this.diffWithOptionsObj(c, s, t, a);
  }
  diffWithOptionsObj(e, n, t, a) {
    let o = C => {
      C = this.postProcess(C, t);
      if (a) {
        setTimeout(function () {
          a(C);
        }, 0);
        return;
      } else {
        return C;
      }
    };
    let c = n.length;
    let s = e.length;
    let A = 1;
    let l = c + s;
    if (t.maxEditLength != null) {
      l = Math.min(l, t.maxEditLength);
    }
    let p = t.timeout ?? Infinity;
    let g = Date.now() + p;
    let b = [{
      oldPos: -1,
      lastComponent: undefined
    }];
    let f = this.extractCommon(b[0], n, e, 0, t);
    if (b[0].oldPos + 1 >= s && f + 1 >= c) {
      return o(this.buildValues(b[0].lastComponent, n, e));
    }
    let h = -Infinity;
    let y = Infinity;
    let w = () => {
      for (let C = Math.max(h, -A); C <= Math.min(y, A); C += 2) {
        let Q;
        let I = b[C - 1];
        let M = b[C + 1];
        if (I) {
          b[C - 1] = undefined;
        }
        let v = false;
        if (M) {
          let E = M.oldPos - C;
          v = M && E >= 0 && E < c;
        }
        let F = I && I.oldPos + 1 < s;
        if (!v && !F) {
          b[C] = undefined;
          continue;
        }
        if (!F || v && I.oldPos < M.oldPos) {
          Q = this.addToPath(M, true, false, 0, t);
        } else {
          Q = this.addToPath(I, false, true, 1, t);
        }
        f = this.extractCommon(Q, n, e, C, t);
        if (Q.oldPos + 1 >= s && f + 1 >= c) {
          return o(this.buildValues(Q.lastComponent, n, e)) || true;
        } else {
          b[C] = Q;
          if (Q.oldPos + 1 >= s) {
            y = Math.min(y, C - 1);
          }
          if (f + 1 >= c) {
            h = Math.max(h, C + 1);
          }
        }
      }
      A++;
    };
    if (a) {
      (function C() {
        setTimeout(function () {
          if (A > l || Date.now() > g) {
            return a(undefined);
          }
          if (!w()) {
            C();
          }
        }, 0);
      })();
    } else {
      while (A <= l && Date.now() <= g) {
        let C = w();
        if (C) {
          return C;
        }
      }
    }
  }
  addToPath(e, n, t, a, r) {
    let o = e.lastComponent;
    if (o && !r.oneChangePerToken && o.added === n && o.removed === t) {
      return {
        oldPos: e.oldPos + a,
        lastComponent: {
          count: o.count + 1,
          added: n,
          removed: t,
          previousComponent: o.previousComponent
        }
      };
    } else {
      return {
        oldPos: e.oldPos + a,
        lastComponent: {
          count: 1,
          added: n,
          removed: t,
          previousComponent: o
        }
      };
    }
  }
  extractCommon(e, n, t, a, r) {
    let o = n.length;
    let c = t.length;
    let s = e.oldPos;
    let A = s - a;
    let l = 0;
    while (A + 1 < o && s + 1 < c && this.equals(t[s + 1], n[A + 1], r)) {
      A++;
      s++;
      l++;
      if (r.oneChangePerToken) {
        e.lastComponent = {
          count: 1,
          previousComponent: e.lastComponent,
          added: false,
          removed: false
        };
      }
    }
    if (l && !r.oneChangePerToken) {
      e.lastComponent = {
        count: l,
        previousComponent: e.lastComponent,
        added: false,
        removed: false
      };
    }
    e.oldPos = s;
    return A;
  }
  equals(e, n, t) {
    if (t.comparator) {
      return t.comparator(e, n);
    } else {
      return e === n || !!t.ignoreCase && e.toLowerCase() === n.toLowerCase();
    }
  }
  removeEmpty(e) {
    let n = [];
    for (let t = 0; t < e.length; t++) {
      if (e[t]) {
        n.push(e[t]);
      }
    }
    return n;
  }
  castInput(e, n) {
    return e;
  }
  tokenize(e, n) {
    return Array.from(e);
  }
  join(e) {
    return e.join("");
  }
  postProcess(e, n) {
    return e;
  }
  get useLongestToken() {
    return false;
  }
  buildValues(e, n, t) {
    let a = [];
    let r;
    while (e) {
      a.push(e);
      r = e.previousComponent;
      delete e.previousComponent;
      e = r;
    }
    a.reverse();
    let o = a.length;
    let c = 0;
    let s = 0;
    let A = 0;
    for (; c < o; c++) {
      let l = a[c];
      if (!l.removed) {
        if (!l.added && this.useLongestToken) {
          let p = n.slice(s, s + l.count);
          p = p.map(function (g, b) {
            let f = t[A + b];
            if (f.length > g.length) {
              return f;
            } else {
              return g;
            }
          });
          l.value = this.join(p);
        } else {
          l.value = this.join(n.slice(s, s + l.count));
        }
        s += l.count;
        if (!l.added) {
          A += l.count;
        }
      } else {
        l.value = this.join(t.slice(A, A + l.count));
        A += l.count;
      }
    }
    return a;
  }
}
var qfn;
var Wht;
var jfn = G(() => {
  qfn = class qfn extends is {};
  Wht = new qfn();
});
function X9e(e, n) {
  let t;
  for (t = 0; t < e.length && t < n.length; t++) {
    if (e[t] != n[t]) {
      return e.slice(0, t);
    }
  }
  return e.slice(0, t);
}
function V9e(e, n) {
  let t;
  if (!e || !n || e[e.length - 1] != n[n.length - 1]) {
    return "";
  }
  for (t = 0; t < e.length && t < n.length; t++) {
    if (e[e.length - (t + 1)] != n[n.length - (t + 1)]) {
      return e.slice(-t);
    }
  }
  return e.slice(-t);
}
function xwe(e, n, t) {
  if (e.slice(0, n.length) != n) {
    throw Error(`string ${JSON.stringify(e)} doesn't start with prefix ${JSON.stringify(n)}; this is a bug`);
  }
  return t + e.slice(n.length);
}
function vwe(e, n, t) {
  if (!n) {
    return e + t;
  }
  if (e.slice(-n.length) != n) {
    throw Error(`string ${JSON.stringify(e)} doesn't end with suffix ${JSON.stringify(n)}; this is a bug`);
  }
  return e.slice(0, -n.length) + t;
}
function xW(e, n) {
  return xwe(e, n, "");
}
function vAe(e, n) {
  return vwe(e, n, "");
}
function e$e(e, n) {
  return n.slice(0, Xht(e, n));
}
function Xht(e, n) {
  let t = 0;
  if (e.length > n.length) {
    t = e.length - n.length;
  }
  let a = n.length;
  if (e.length < n.length) {
    a = e.length;
  }
  let r = Array(a);
  let o = 0;
  r[0] = 0;
  for (let c = 1; c < a; c++) {
    if (n[c] == n[o]) {
      r[c] = r[o];
    } else {
      r[c] = o;
    }
    while (o > 0 && n[c] != n[o]) {
      o = r[o];
    }
    if (n[c] == n[o]) {
      o++;
    }
  }
  o = 0;
  for (let c = t; c < e.length; c++) {
    while (o > 0 && e[c] != n[o]) {
      o = r[o];
    }
    if (e[c] == n[o]) {
      o++;
    }
  }
  return o;
}
function vW(e) {
  let n;
  for (n = e.length - 1; n >= 0; n--) {
    if (!e[n].match(/\s/)) {
      break;
    }
  }
  return e.substring(n + 1);
}
function zy(e) {
  let n = e.match(/^\s*/);
  if (n) {
    return n[0];
  } else {
    return "";
  }
}
function Ufn(e, n, t, a) {
  if (n && t) {
    let r = zy(n.value);
    let o = vW(n.value);
    let c = zy(t.value);
    let s = vW(t.value);
    if (e) {
      let A = X9e(r, c);
      e.value = vwe(e.value, c, A);
      n.value = xW(n.value, A);
      t.value = xW(t.value, A);
    }
    if (a) {
      let A = V9e(o, s);
      a.value = xwe(a.value, s, A);
      n.value = vAe(n.value, A);
      t.value = vAe(t.value, A);
    }
  } else if (t) {
    if (e) {
      let r = zy(t.value);
      t.value = t.value.substring(r.length);
    }
    if (a) {
      let r = zy(a.value);
      a.value = a.value.substring(r.length);
    }
  } else if (e && a) {
    let r = zy(a.value);
    let o = zy(n.value);
    let c = vW(n.value);
    let s = X9e(r, o);
    n.value = xW(n.value, s);
    let A = V9e(xW(r, s), c);
    n.value = vAe(n.value, A);
    a.value = xwe(a.value, r, A);
    e.value = vwe(e.value, r, r.slice(0, r.length - A.length));
  } else if (a) {
    let r = zy(a.value);
    let o = vW(n.value);
    let c = e$e(o, r);
    n.value = vAe(n.value, c);
  } else if (e) {
    let r = vW(e.value);
    let o = zy(n.value);
    let c = e$e(r, o);
    n.value = xW(n.value, c);
  }
}
var Dwe = "a-zA-Z0-9_\\u{C0}-\\u{FF}\\u{D8}-\\u{F6}\\u{F8}-\\u{2C6}\\u{2C8}-\\u{2D7}\\u{2DE}-\\u{2FF}\\u{1E00}-\\u{1EFF}";
var Vht;
var Sfn;
var eyt;
var zfn;
var nyt;
var Rfn = G(() => {
  Vht = new RegExp(`[${Dwe}]+|\\s+|[^${Dwe}]`, "ug");
  Sfn = class Sfn extends is {
    equals(e, n, t) {
      if (t.ignoreCase) {
        e = e.toLowerCase();
        n = n.toLowerCase();
      }
      return e.trim() === n.trim();
    }
    tokenize(e, n = {}) {
      let t;
      if (n.intlSegmenter) {
        let o = n.intlSegmenter;
        if (o.resolvedOptions().granularity != "word") {
          throw new Error("The segmenter passed must have a granularity of \"word\"");
        }
        t = Array.from(o.segment(e), c => c.segment);
      } else {
        t = e.match(Vht) || [];
      }
      let a = [];
      let r = null;
      t.forEach(o => {
        if (/\s/.test(o)) {
          if (r == null) {
            a.push(o);
          } else {
            a.push(a.pop() + o);
          }
        } else if (r != null && /\s/.test(r)) {
          if (a[a.length - 1] == r) {
            a.push(a.pop() + o);
          } else {
            a.push(r + o);
          }
        } else {
          a.push(o);
        }
        r = o;
      });
      return a;
    }
    join(e) {
      return e.map((n, t) => {
        if (t == 0) {
          return n;
        } else {
          return n.replace(/^\s+/, "");
        }
      }).join("");
    }
    postProcess(e, n) {
      if (!e || n.oneChangePerToken) {
        return e;
      }
      let t = null;
      let a = null;
      let r = null;
      e.forEach(o => {
        if (o.added) {
          a = o;
        } else if (o.removed) {
          r = o;
        } else {
          if (a || r) {
            Ufn(t, r, a, o);
          }
          t = o;
          a = null;
          r = null;
        }
      });
      if (a || r) {
        Ufn(t, r, a, null);
      }
      return e;
    }
  };
  eyt = new Sfn();
  zfn = class zfn extends is {
    tokenize(e) {
      let n = new RegExp(`(\\r?\\n)|[${Dwe}]+|[^\\S\\n\\r]+|[^${Dwe}]`, "ug");
      return e.match(n) || [];
    }
  };
  nyt = new zfn();
});
function Fwe(e, n, t) {
  return Yfn.diff(e, n, t);
}
function n$e(e, n) {
  if (n.stripTrailingCr) {
    e = e.replace(/\r\n/g, `
`);
  }
  let t = [];
  let a = e.split(/(\n|\r\n)/);
  if (!a[a.length - 1]) {
    a.pop();
  }
  for (let r = 0; r < a.length; r++) {
    let o = a[r];
    if (r % 2 && !n.newlineIsToken) {
      t[t.length - 1] += o;
    } else {
      t.push(o);
    }
  }
  return t;
}
var Hfn;
var Yfn;
var $we = G(() => {
  Hfn = class Hfn extends is {
    constructor() {
      super(...arguments);
      this.tokenize = n$e;
    }
    equals(e, n, t) {
      if (t.ignoreWhitespace) {
        if (!t.newlineIsToken || !e.includes(`
`)) {
          e = e.trim();
        }
        if (!t.newlineIsToken || !n.includes(`
`)) {
          n = n.trim();
        }
      } else if (t.ignoreNewlineAtEof && !t.newlineIsToken) {
        if (e.endsWith(`
`)) {
          e = e.slice(0, -1);
        }
        if (n.endsWith(`
`)) {
          n = n.slice(0, -1);
        }
      }
      return super.equals(e, n, t);
    }
  };
  Yfn = new Hfn();
});
function tyt(e) {
  return e == "." || e == "!" || e == "?";
}
var Ofn;
var ayt;
var Zfn = G(() => {
  Ofn = class Ofn extends is {
    tokenize(e) {
      var n;
      let t = [];
      let a = 0;
      for (let r = 0; r < e.length; r++) {
        if (r == e.length - 1) {
          t.push(e.slice(a));
          break;
        }
        if (tyt(e[r]) && e[r + 1].match(/\s/)) {
          t.push(e.slice(a, r + 1));
          r = a = r + 1;
          while ((n = e[r + 1]) === null || n === undefined ? undefined : n.match(/\s/)) {
            r++;
          }
          t.push(e.slice(a, r + 1));
          a = r + 1;
        }
      }
      return t;
    }
  };
  ayt = new Ofn();
});
var Jfn;
var iyt;
var Kfn = G(() => {
  Jfn = class Jfn extends is {
    tokenize(e) {
      return e.split(/([{}:;,]|\s+)/);
    }
  };
  iyt = new Jfn();
});
function Nwe(e, n, t, a, r) {
  n = n || [];
  t = t || [];
  if (a) {
    e = a(r === undefined ? "" : r, e);
  }
  let o;
  for (o = 0; o < n.length; o += 1) {
    if (n[o] === e) {
      return t[o];
    }
  }
  let c;
  if (Object.prototype.toString.call(e) === "[object Array]") {
    n.push(e);
    c = new Array(e.length);
    t.push(c);
    for (o = 0; o < e.length; o += 1) {
      c[o] = Nwe(e[o], n, t, a, String(o));
    }
    n.pop();
    t.pop();
    return c;
  }
  if (e && e.toJSON) {
    e = e.toJSON();
  }
  if (typeof e === "object" && e !== null) {
    n.push(e);
    c = {};
    t.push(c);
    let s = [];
    let A;
    for (A in e) {
      if (Object.prototype.hasOwnProperty.call(e, A)) {
        s.push(A);
      }
    }
    s.sort();
    for (o = 0; o < s.length; o += 1) {
      A = s[o];
      c[A] = Nwe(e[A], n, t, a, A);
    }
    n.pop();
    t.pop();
  } else {
    c = e;
  }
  return c;
}
var Pfn;
var ryt;
var Tfn = G(() => {
  $we();
  Pfn = class Pfn extends is {
    constructor() {
      super(...arguments);
      this.tokenize = n$e;
    }
    get useLongestToken() {
      return true;
    }
    castInput(e, n) {
      let {
        undefinedReplacement: t,
        stringifyReplacer: a = (r, o) => typeof o === "undefined" ? t : o
      } = n;
      if (typeof e === "string") {
        return e;
      } else {
        return JSON.stringify(Nwe(e, null, null, a), null, "  ");
      }
    }
    equals(e, n, t) {
      return super.equals(e.replace(/,([\r\n])/g, "$1"), n.replace(/,([\r\n])/g, "$1"), t);
    }
  };
  ryt = new Pfn();
});
var Wfn;
var oyt;
var Xfn = G(() => {
  Wfn = class Wfn extends is {
    tokenize(e) {
      return e.slice();
    }
    join(e) {
      return e;
    }
    removeEmpty(e) {
      return e;
    }
  };
  oyt = new Wfn();
});
var Vfn = () => {};
function t$e(e, n, t, a, r, o, c) {
  let s;
  if (!c) {
    s = {};
  } else if (typeof c === "function") {
    s = {
      callback: c
    };
  } else {
    s = c;
  }
  if (typeof s.context === "undefined") {
    s.context = 4;
  }
  let A = s.context;
  if (s.newlineIsToken) {
    throw new Error("newlineIsToken may not be used with patch-generation functions, only with diffing functions");
  }
  if (!s.callback) {
    return l(Fwe(t, a, s));
  } else {
    let {
      callback: p
    } = s;
    Fwe(t, a, Object.assign(Object.assign({}, s), {
      callback: g => {
        let b = l(g);
        p(b);
      }
    }));
  }
  function l(p) {
    if (!p) {
      return;
    }
    p.push({
      value: "",
      lines: []
    });
    function g(Q) {
      return Q.map(function (I) {
        return " " + I;
      });
    }
    let b = [];
    let f = 0;
    let h = 0;
    let y = [];
    let w = 1;
    let C = 1;
    for (let Q = 0; Q < p.length; Q++) {
      let I = p[Q];
      let M = I.lines || syt(I.value);
      I.lines = M;
      if (I.added || I.removed) {
        if (!f) {
          let v = p[Q - 1];
          f = w;
          h = C;
          if (v) {
            y = A > 0 ? g(v.lines.slice(-A)) : [];
            f -= y.length;
            h -= y.length;
          }
        }
        for (let v of M) {
          y.push((I.added ? "+" : "-") + v);
        }
        if (I.added) {
          C += M.length;
        } else {
          w += M.length;
        }
      } else {
        if (f) {
          if (M.length <= A * 2 && Q < p.length - 2) {
            for (let v of g(M)) {
              y.push(v);
            }
          } else {
            let v = Math.min(M.length, A);
            for (let E of g(M.slice(0, v))) {
              y.push(E);
            }
            let F = {
              oldStart: f,
              oldLines: w - f + v,
              newStart: h,
              newLines: C - h + v,
              lines: y
            };
            b.push(F);
            f = 0;
            h = 0;
            y = [];
          }
        }
        w += M.length;
        C += M.length;
      }
    }
    for (let Q of b) {
      for (let I = 0; I < Q.lines.length; I++) {
        if (Q.lines[I].endsWith(`
`)) {
          Q.lines[I] = Q.lines[I].slice(0, -1);
        } else {
          Q.lines.splice(I + 1, 0, "\\ No newline at end of file");
          I++;
        }
      }
    }
    return {
      oldFileName: e,
      newFileName: n,
      oldHeader: r,
      newHeader: o,
      hunks: b
    };
  }
}
function syt(e) {
  let n = e.endsWith(`
`);
  let t = e.split(`
`).map(a => `${a}
`);
  if (n) {
    t.pop();
  } else {
    t.push(t.pop().slice(0, -1));
  }
  return t;
}
var ehn = G(() => {
  $we();
});
var nhn = G(() => {
  jfn();
  Rfn();
  $we();
  Zfn();
  Kfn();
  Tfn();
  Xfn();
  Vfn();
  ehn();
});
import { relative as Ayt, sep as lyt } from "path";
import { readFile as pyt } from "fs/promises";
import { homedir as thn } from "os";
class Gwe {
  ignoreService;
  pendingDecisionStore;
  configProvider;
  agentStore;
  rootDirectory;
  constructor(e, n, t, a) {
    this.ignoreService = e;
    this.pendingDecisionStore = n;
    this.configProvider = t;
    this.agentStore = a;
    this.rootDirectory = process.cwd();
  }
  setAgentStore(e) {
    this.agentStore = e;
  }
  async shouldBlockRead(e) {
    let n = wc(e);
    if (this.isPathExplicitlyDenied("Read", n)) {
      return {
        type: "permissionsConfig"
      };
    }
    if (await this.ignoreService.isCursorIgnored(n)) {
      return {
        type: "cursorIgnore"
      };
    }
    if (this.isPathExplicitlyAllowed("Read", n)) {
      return false;
    }
    return false;
  }
  async shouldBlockWrite(e, n) {
    let t = wc(e);
    if (this.isPathExplicitlyDenied("Write", t)) {
      return {
        type: "permissionsConfig"
      };
    }
    if (await this.ignoreService.isCursorIgnored(t)) {
      return {
        type: "cursorIgnore"
      };
    }
    if (this.isPathExplicitlyAllowed("Write", t)) {
      return false;
    }
    let a = async () => {
      let c = false;
      let s = "";
      try {
        s = await pyt(t, "utf-8");
        c = false;
      } catch {
        c = true;
      }
      let A = "";
      if (c) {
        A = n;
      } else {
        let l = g => g.endsWith(`
`) ? g : `${g}
`;
        let {
          hunks: p
        } = t$e("a", "b", l(s), l(n), "", "", {
          context: 2
        });
        A = p.map(g => g.lines.map(b => b.length > 0 ? b[0] + " " + b.slice(1) : b).join(`
`)).join(`
...
`);
      }
      return {
        isNewFile: c,
        diffString: A
      };
    };
    if (!t.startsWith(this.rootDirectory)) {
      let {
        isNewFile: c,
        diffString: s
      } = await a();
      let A = await this.pendingDecisionStore.requestApproval({
        type: "write",
        details: {
          path: t,
          reason: "Out of workspace",
          isNewFile: c,
          diffString: s
        }
      });
      if (!A.approved) {
        return {
          type: "userRejected",
          reason: A.reason
        };
      }
      return false;
    }
    if (Ayt(this.rootDirectory, t).split(lyt).some(c => c.startsWith(".") && c !== ".cursor" && c.length > 1)) {
      let {
        isNewFile: c,
        diffString: s
      } = await a();
      let A = await this.pendingDecisionStore.requestApproval({
        type: "write",
        details: {
          path: t,
          reason: "Dot file",
          isNewFile: c,
          diffString: s
        }
      });
      if (!A.approved) {
        return {
          type: "userRejected",
          reason: A.reason
        };
      }
      return false;
    }
    return false;
  }
  async shouldBlockShellCommand(e, n) {
    let t = this.getPermissions();
    let a = n.analysis ?? {};
    let r = {
      commands: (a.simpleCommands ?? this.splitSimpleCommands(e)).map(f => ({
        text: f
      })),
      hasInputRedirect: a.hasInputRedirect ?? /(^|\s)<\s*\S/.test(e),
      hasOutputRedirect: a.hasOutputRedirect ?? /(>>?|&>|\d>>?)/.test(e)
    };
    let o = new Set();
    let c = [];
    for (let f of r.commands) {
      let h = f.text.replace(/\s+/g, " ").trim();
      if (h && !o.has(h)) {
        o.add(h);
        c.push(h);
      }
    }
    if (c.some(f => t.deny.some(h => this.isShellEntry(h) && this.matchesShellEntry(h, f)))) {
      return {
        type: "permissionsConfig"
      };
    }
    if (this.agentStore) {
      try {
        if (this.agentStore.getMetadata("mode") === "auto-run") {
          return false;
        }
      } catch (f) {
        let h = f instanceof Error ? f.message : String(f);
        console.warn("Failed to get agent mode, falling back to normal approval flow:", h);
      }
    }
    let A = c.filter(f => !t.allow.some(h => this.isShellEntry(h) && this.matchesShellEntry(h, f)));
    let l = [];
    if (A.length > 0) {
      l.push(`Not in allowlist: ${A.join(", ")}`);
    }
    if (r.hasOutputRedirect) {
      l.push("Contains output redirection");
    }
    if (r.hasInputRedirect) {
      l.push("Contains input redirection");
    }
    let p = l.join(" • ");
    let g = A.length > 0 && !r.hasOutputRedirect && !r.hasInputRedirect;
    if (l.length === 0) {
      return false;
    }
    let b = await this.pendingDecisionStore.requestApproval({
      type: "shell",
      details: {
        command: e,
        workingDirectory: n.workingDirectory,
        timeout: n.timeout,
        reason: p,
        canAllowlist: g,
        notAllowedCommands: A
      }
    });
    if (!b.approved) {
      return {
        type: "userRejected",
        reason: b.reason
      };
    }
    return false;
  }
  splitSimpleCommands(e) {
    let n = [];
    let t = "";
    let a = false;
    let r = false;
    let o = false;
    for (let c = 0; c < e.length; c++) {
      let s = e[c];
      let A = e[c + 1];
      if (o) {
        t += s;
        o = false;
        continue;
      }
      if (s === "\\") {
        o = true;
        t += s;
        continue;
      }
      if (s === "'" && !r) {
        a = !a;
        t += s;
        continue;
      }
      if (s === "\"" && !a) {
        r = !r;
        t += s;
        continue;
      }
      if (a || r) {
        t += s;
        continue;
      }
      if (s === "&" && A === "&" || s === "|" && A === "|") {
        if (t.trim()) {
          n.push(t.trim());
        }
        t = "";
        c++;
        continue;
      }
      if (s === ";" || s === "|" && A !== "|" || s === "&") {
        if (t.trim()) {
          n.push(t.trim());
        }
        t = "";
        continue;
      }
      t += s;
    }
    if (t.trim()) {
      n.push(t.trim());
    }
    return n;
  }
  getPermissions() {
    let n = this.configProvider.get().permissions;
    return {
      allow: n.allow,
      deny: n.deny
    };
  }
  isShellEntry(e) {
    return /^\s*(Shell|Bash)\s*\(/.test(e);
  }
  isPathEntry(e, n) {
    return new RegExp(`^\\s*${e}\\s*\\(`).test(n);
  }
  matchesShellEntry(e, n) {
    let t = e.match(/^\s*(Shell|Bash)\s*\((.*)\)\s*$/);
    if (!t) {
      return false;
    }
    let a = t[2]?.trim() ?? "";
    let r = n.trim();
    let o = this.extractBaseCommand(r);
    let c = a.indexOf(":");
    if (c !== -1) {
      let s = a.slice(0, c).trim();
      let A = a.slice(c + 1).trim();
      let l = r.includes(" ") ? r.slice(r.indexOf(" ") + 1).trim() : "";
      let p = this.matchGlob(s, o) || this.matchGlob(s, r);
      let g = this.matchGlob(A, l);
      if (p && g) {
        return true;
      }
    }
    if (this.matchGlob(a, r)) {
      return true;
    }
    if (r.startsWith(a + " ")) {
      return true;
    }
    if (this.matchGlob(a, o)) {
      return true;
    }
    if (o === a) {
      return true;
    }
    return false;
  }
  extractBaseCommand(e) {
    let n = e.trim();
    let t = n.indexOf(" ");
    if (t === -1) {
      return n;
    } else {
      return n.substring(0, t);
    }
  }
  matchesPathEntry(e, n, t) {
    let a = new RegExp(`^\\s*${e}\\s*\\((.*)\\)\\s*$`);
    let r = n.match(a);
    if (!r) {
      return false;
    }
    let o = (r[1] ?? "").trim();
    let c = this.expandTilde(o);
    return this.matchGlob(c, t);
  }
  isPathExplicitlyDenied(e, n) {
    return this.getPermissions().deny.some(a => this.isPathEntry(e, a) && this.matchesPathEntry(e, a, n));
  }
  isPathExplicitlyAllowed(e, n) {
    return this.getPermissions().allow.some(a => this.isPathEntry(e, a) && this.matchesPathEntry(e, a, n));
  }
  expandTilde(e) {
    if (e === "~") {
      return thn();
    }
    if (e.startsWith("~/")) {
      return thn() + e.slice(1);
    }
    return e;
  }
  escapeRegExp(e) {
    return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }
  matchGlob(e, n) {
    let a = "^" + this.escapeRegExp(e.trim()).replace(/\\\*/g, ".*") + "$";
    try {
      return new RegExp(a).test(n);
    } catch {
      return e.trim() === n;
    }
  }
  async addToAllowList(e, n) {
    let t = `${e}(${n})`;
    await this.configProvider.transform(a => {
      let r = a.permissions.allow.includes(t) ? a.permissions.allow : [...a.permissions.allow, t];
      return {
        ...a,
        permissions: {
          ...a.permissions,
          allow: r
        }
      };
    });
  }
  async addToDenyList(e, n) {
    let t = `${e}(${n})`;
    await this.configProvider.transform(a => {
      let r = a.permissions.deny.includes(t) ? a.permissions.deny : [...a.permissions.deny, t];
      return {
        ...a,
        permissions: {
          ...a.permissions,
          deny: r
        }
      };
    });
  }
}
var ahn = G(() => {
  Ey();
  nhn();
});
var myt;
var Lwe;
var ihn = G(() => {
  tl();
  Kr();
  myt = $.any().transform((e, n) => {
    if (e instanceof hs) {
      return e;
    }
    try {
      return hs.fromJson(e, {
        ignoreUnknownFields: false
      });
    } catch (t) {
      n.addIssue({
        code: $.ZodIssueCode.custom,
        message: t instanceof Error ? t.message : String(t)
      });
      return e;
    }
  });
  Lwe = $.object({
    version: $.number(),
    editor: $.object({
      vimMode: $.boolean()
    }),
    model: myt.optional(),
    hasChangedDefaultModel: $.boolean().default(false).optional(),
    permissions: $.object({
      allow: $.array($.string()),
      deny: $.array($.string())
    }),
    privacyCache: $.object({
      ghostMode: $.boolean(),
      privacyMode: $.number().optional(),
      updatedAt: $.number()
    }).optional(),
    cliAccessCache: $.object({
      hasAccess: $.boolean(),
      updatedAt: $.number()
    }).optional()
  });
});
var DAe = G(() => {
  T1e();
  X1e();
  V1e();
  sFe();
  b2e();
  f2e();
  Y9e();
  O2e();
  O9e();
  Z9e();
  ffn();
  yfn();
  Mfn();
  ahn();
  ihn();
});
