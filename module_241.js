var zrn = he((jVt, Srn) => {
  var Che = Bhe();
  var Ehe = r6();
  var jrn = _he();
  var mrt = LFe();
  var qrn = MFe();
  var urt = Ehe.ucs2length;
  var drt = dhe();
  var grt = jrn.Validation;
  Srn.exports = qFe;
  function qFe(e, n, t, a) {
    var r = this;
    var o = this._opts;
    var c = [undefined];
    var s = {};
    var A = [];
    var l = {};
    var p = [];
    var g = {};
    var b = [];
    n = n || {
      schema: e,
      refVal: c,
      refs: s
    };
    var f = brt.call(this, e, n, a);
    var h = this._compilations[f.index];
    if (f.compiling) {
      return h.callValidate = I;
    }
    var y = this._formats;
    var w = this.RULES;
    try {
      var C = M(e, n, t, a);
      h.validate = C;
      var Q = h.callValidate;
      if (Q) {
        Q.schema = C.schema;
        Q.errors = null;
        Q.refs = C.refs;
        Q.refVal = C.refVal;
        Q.root = C.root;
        Q.$async = C.$async;
        if (o.sourceCode) {
          Q.source = C.source;
        }
      }
      return C;
    } finally {
      frt.call(this, e, n, a);
    }
    function I() {
      var H = h.validate;
      var j = H.apply(this, arguments);
      I.errors = H.errors;
      return j;
    }
    function M(H, j, R, V) {
      var oe = !j || j && j.schema == H;
      if (j.schema != n.schema) {
        return qFe.call(r, H, j, R, V);
      }
      var te = H.$async === true;
      var de = qrn({
        isTop: true,
        schema: H,
        isRoot: oe,
        baseId: V,
        root: j,
        schemaPath: "",
        errSchemaPath: "#",
        errorPath: "\"\"",
        MissingRefError: jrn.MissingRef,
        RULES: w,
        validate: qrn,
        util: Ehe,
        resolve: Che,
        resolveRef: v,
        usePattern: Z,
        useDefault: Y,
        useCustomRule: O,
        opts: o,
        formats: y,
        logger: r.logger,
        self: r
      });
      de = khe(c, wrt) + khe(A, hrt) + khe(p, yrt) + khe(b, Brt) + de;
      if (o.processCode) {
        de = o.processCode(de, H);
      }
      var Ne;
      try {
        var me = new Function("self", "RULES", "formats", "root", "refVal", "defaults", "customRules", "equal", "ucs2length", "ValidationError", de);
        Ne = me(r, w, y, n, c, p, b, drt, urt, grt);
        c[0] = Ne;
      } catch (be) {
        r.logger.error("Error compiling schema, function code:", de);
        throw be;
      }
      Ne.schema = H;
      Ne.errors = null;
      Ne.refs = s;
      Ne.refVal = c;
      Ne.root = oe ? Ne : j;
      if (te) {
        Ne.$async = true;
      }
      if (o.sourceCode === true) {
        Ne.source = {
          code: de,
          patterns: A,
          defaults: p
        };
      }
      return Ne;
    }
    function v(H, j, R) {
      j = Che.url(H, j);
      var V = s[j];
      var oe;
      var te;
      if (V !== undefined) {
        oe = c[V];
        te = "refVal[" + V + "]";
        return U(oe, te);
      }
      if (!R && n.refs) {
        var de = n.refs[j];
        if (de !== undefined) {
          oe = n.refVal[de];
          te = F(j, oe);
          return U(oe, te);
        }
      }
      te = F(j);
      var Ne = Che.call(r, M, n, j);
      if (Ne === undefined) {
        var me = t && t[j];
        if (me) {
          Ne = Che.inlineRef(me, o.inlineRefs) ? me : qFe.call(r, me, n, t, H);
        }
      }
      if (Ne === undefined) {
        E(j);
      } else {
        z(j, Ne);
        return U(Ne, te);
      }
    }
    function F(H, j) {
      var R = c.length;
      c[R] = j;
      s[H] = R;
      return "refVal" + R;
    }
    function E(H) {
      delete s[H];
    }
    function z(H, j) {
      var R = s[H];
      c[R] = j;
    }
    function U(H, j) {
      if (typeof H == "object" || typeof H == "boolean") {
        return {
          code: j,
          schema: H,
          inline: true
        };
      } else {
        return {
          code: j,
          $async: H && !!H.$async
        };
      }
    }
    function Z(H) {
      var j = l[H];
      if (j === undefined) {
        j = l[H] = A.length;
        A[j] = H;
      }
      return "pattern" + j;
    }
    function Y(H) {
      switch (typeof H) {
        case "boolean":
        case "number":
          return "" + H;
        case "string":
          return Ehe.toQuotedString(H);
        case "object":
          if (H === null) {
            return "null";
          }
          var j = mrt(H);
          var R = g[j];
          if (R === undefined) {
            R = g[j] = p.length;
            p[R] = H;
          }
          return "default" + R;
      }
    }
    function O(H, j, R, V) {
      if (r._opts.validateSchema !== false) {
        var oe = H.definition.dependencies;
        if (oe && !oe.every(function (Ge) {
          return Object.prototype.hasOwnProperty.call(R, Ge);
        })) {
          throw new Error("parent schema must have all required keywords: " + oe.join(","));
        }
        var te = H.definition.validateSchema;
        if (te) {
          var de = te(j);
          if (!de) {
            var Ne = "keyword schema is invalid: " + r.errorsText(te.errors);
            if (r._opts.validateSchema == "log") {
              r.logger.error(Ne);
            } else {
              throw new Error(Ne);
            }
          }
        }
      }
      var me = H.definition.compile;
      var be = H.definition.inline;
      var ne = H.definition.macro;
      var T;
      if (me) {
        T = me.call(r, j, R, V);
      } else if (ne) {
        T = ne.call(r, j, R, V);
        if (o.validateSchema !== false) {
          r.validateSchema(T, true);
        }
      } else if (be) {
        T = be.call(r, V, H.keyword, j, R);
      } else {
        T = H.definition.validate;
        if (!T) {
          return;
        }
      }
      if (T === undefined) {
        throw new Error("custom keyword \"" + H.keyword + "\"failed to compile");
      }
      var ee = b.length;
      b[ee] = T;
      return {
        code: "customRule" + ee,
        validate: T
      };
    }
  }
  function brt(e, n, t) {
    var a = Urn.call(this, e, n, t);
    if (a >= 0) {
      return {
        index: a,
        compiling: true
      };
    }
    a = this._compilations.length;
    this._compilations[a] = {
      schema: e,
      root: n,
      baseId: t
    };
    return {
      index: a,
      compiling: false
    };
  }
  function frt(e, n, t) {
    var a = Urn.call(this, e, n, t);
    if (a >= 0) {
      this._compilations.splice(a, 1);
    }
  }
  function Urn(e, n, t) {
    for (var a = 0; a < this._compilations.length; a++) {
      var r = this._compilations[a];
      if (r.schema == e && r.root == n && r.baseId == t) {
        return a;
      }
    }
    return -1;
  }
  function hrt(e, n) {
    return "var pattern" + e + " = new RegExp(" + Ehe.toQuotedString(n[e]) + ");";
  }
  function yrt(e) {
    return "var default" + e + " = defaults[" + e + "];";
  }
  function wrt(e, n) {
    if (n[e] === undefined) {
      return "";
    } else {
      return "var refVal" + e + " = refVal[" + e + "];";
    }
  }
  function Brt(e) {
    return "var customRule" + e + " = customRules[" + e + "];";
  }
  function khe(e, n) {
    if (!e.length) {
      return "";
    }
    var t = "";
    for (var a = 0; a < e.length; a++) {
      t += n(a, e);
    }
    return t;
  }
});
