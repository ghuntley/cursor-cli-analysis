var Bhe = he((GVt, $rn) => {
  var Ese = yrn();
  var vrn = dhe();
  var yhe = r6();
  var bhe = vFe();
  var rrt = xrn();
  $rn.exports = QC;
  QC.normalizeId = EC;
  QC.fullPath = fhe;
  QC.url = hhe;
  QC.ids = lrt;
  QC.inlineRef = DFe;
  QC.schema = whe;
  function QC(e, n, t) {
    var a = this._refs[t];
    if (typeof a == "string") {
      if (this._refs[a]) {
        a = this._refs[a];
      } else {
        return QC.call(this, e, n, a);
      }
    }
    a = a || this._schemas[t];
    if (a instanceof bhe) {
      if (DFe(a.schema, this._opts.inlineRefs)) {
        return a.schema;
      } else {
        return a.validate || this._compile(a);
      }
    }
    var r = whe.call(this, n, t);
    var o;
    var c;
    var s;
    if (r) {
      o = r.schema;
      n = r.root;
      s = r.baseId;
    }
    if (o instanceof bhe) {
      c = o.validate || e.call(this, o.schema, n, undefined, s);
    } else if (o !== undefined) {
      c = DFe(o, this._opts.inlineRefs) ? o : e.call(this, o, n, undefined, s);
    }
    return c;
  }
  function whe(e, n) {
    var t = Ese.parse(n);
    var a = Frn(t);
    var r = fhe(this._getId(e.schema));
    if (Object.keys(e.schema).length === 0 || a !== r) {
      var o = EC(a);
      var c = this._refs[o];
      if (typeof c == "string") {
        return ort.call(this, e, c, t);
      } else if (c instanceof bhe) {
        if (!c.validate) {
          this._compile(c);
        }
        e = c;
      } else {
        c = this._schemas[o];
        if (c instanceof bhe) {
          if (!c.validate) {
            this._compile(c);
          }
          if (o == EC(n)) {
            return {
              schema: c,
              root: e,
              baseId: r
            };
          }
          e = c;
        } else {
          return;
        }
      }
      if (!e.schema) {
        return;
      }
      r = fhe(this._getId(e.schema));
    }
    return Drn.call(this, t, r, e.schema, e);
  }
  function ort(e, n, t) {
    var a = whe.call(this, e, n);
    if (a) {
      var {
        schema: r,
        baseId: o
      } = a;
      e = a.root;
      var c = this._getId(r);
      if (c) {
        o = hhe(o, c);
      }
      return Drn.call(this, t, o, r, e);
    }
  }
  var crt = yhe.toHash(["properties", "patternProperties", "enum", "dependencies", "definitions"]);
  function Drn(e, n, t, a) {
    e.fragment = e.fragment || "";
    if (e.fragment.slice(0, 1) != "/") {
      return;
    }
    var r = e.fragment.split("/");
    for (var o = 1; o < r.length; o++) {
      var c = r[o];
      if (c) {
        c = yhe.unescapeFragment(c);
        t = t[c];
        if (t === undefined) {
          break;
        }
        var s;
        if (!crt[c]) {
          s = this._getId(t);
          if (s) {
            n = hhe(n, s);
          }
          if (t.$ref) {
            var A = hhe(n, t.$ref);
            var l = whe.call(this, a, A);
            if (l) {
              t = l.schema;
              a = l.root;
              n = l.baseId;
            }
          }
        }
      }
    }
    if (t !== undefined && t !== a.schema) {
      return {
        schema: t,
        root: a,
        baseId: n
      };
    }
  }
  var srt = yhe.toHash(["type", "format", "pattern", "maxLength", "minLength", "maxProperties", "minProperties", "maxItems", "minItems", "maximum", "minimum", "uniqueItems", "multipleOf", "required", "enum"]);
  function DFe(e, n) {
    if (n === false) {
      return false;
    }
    if (n === undefined || n === true) {
      return FFe(e);
    } else if (n) {
      return $Fe(e) <= n;
    }
  }
  function FFe(e) {
    var n;
    if (Array.isArray(e)) {
      for (var t = 0; t < e.length; t++) {
        n = e[t];
        if (typeof n == "object" && !FFe(n)) {
          return false;
        }
      }
    } else {
      for (var a in e) {
        if (a == "$ref") {
          return false;
        }
        n = e[a];
        if (typeof n == "object" && !FFe(n)) {
          return false;
        }
      }
    }
    return true;
  }
  function $Fe(e) {
    var n = 0;
    var t;
    if (Array.isArray(e)) {
      for (var a = 0; a < e.length; a++) {
        t = e[a];
        if (typeof t == "object") {
          n += $Fe(t);
        }
        if (n == Infinity) {
          return Infinity;
        }
      }
    } else {
      for (var r in e) {
        if (r == "$ref") {
          return Infinity;
        }
        if (srt[r]) {
          n++;
        } else {
          t = e[r];
          if (typeof t == "object") {
            n += $Fe(t) + 1;
          }
          if (n == Infinity) {
            return Infinity;
          }
        }
      }
    }
    return n;
  }
  function fhe(e, n) {
    if (n !== false) {
      e = EC(e);
    }
    var t = Ese.parse(e);
    return Frn(t);
  }
  function Frn(e) {
    return Ese.serialize(e).split("#")[0] + "#";
  }
  var Art = /#\/?$/;
  function EC(e) {
    if (e) {
      return e.replace(Art, "");
    } else {
      return "";
    }
  }
  function hhe(e, n) {
    n = EC(n);
    return Ese.resolve(e, n);
  }
  function lrt(e) {
    var n = EC(this._getId(e));
    var t = {
      "": n
    };
    var a = {
      "": fhe(n, false)
    };
    var r = {};
    var o = this;
    rrt(e, {
      allKeys: true
    }, function (c, s, A, l, p, g, b) {
      if (s === "") {
        return;
      }
      var f = o._getId(c);
      var h = t[l];
      var y = a[l] + "/" + p;
      if (b !== undefined) {
        y += "/" + (typeof b == "number" ? b : yhe.escapeFragment(b));
      }
      if (typeof f == "string") {
        f = h = EC(h ? Ese.resolve(h, f) : f);
        var w = o._refs[f];
        if (typeof w == "string") {
          w = o._refs[w];
        }
        if (w && w.schema) {
          if (!vrn(c, w.schema)) {
            throw new Error("id \"" + f + "\" resolves to more than one schema");
          }
        } else if (f != EC(y)) {
          if (f[0] == "#") {
            if (r[f] && !vrn(c, r[f])) {
              throw new Error("id \"" + f + "\" resolves to more than one schema");
            }
            r[f] = c;
          } else {
            o._refs[f] = y;
          }
        }
      }
      t[s] = h;
      a[s] = y;
    });
    return r;
  }
});
