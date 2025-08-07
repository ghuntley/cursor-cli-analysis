var ccn = he((fea, ocn) => {
  var Mrt = /^[a-z_$][a-z0-9_$-]*$/i;
  var qrt = tcn();
  var jrt = rcn();
  ocn.exports = {
    add: Urt,
    get: Srt,
    remove: zrt,
    validate: YFe
  };
  function Urt(e, n) {
    var t = this.RULES;
    if (t.keywords[e]) {
      throw new Error("Keyword " + e + " is already defined");
    }
    if (!Mrt.test(e)) {
      throw new Error("Keyword " + e + " is not a valid identifier");
    }
    if (n) {
      this.validateKeyword(n, true);
      var a = n.type;
      if (Array.isArray(a)) {
        for (var r = 0; r < a.length; r++) {
          c(e, a[r], n);
        }
      } else {
        c(e, a, n);
      }
      var o = n.metaSchema;
      if (o) {
        if (n.$data && this._opts.$data) {
          o = {
            anyOf: [o, {
              $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
            }]
          };
        }
        n.validateSchema = this.compile(o, true);
      }
    }
    t.keywords[e] = t.all[e] = true;
    function c(s, A, l) {
      var p;
      for (var g = 0; g < t.length; g++) {
        var b = t[g];
        if (b.type == A) {
          p = b;
          break;
        }
      }
      if (!p) {
        p = {
          type: A,
          rules: []
        };
        t.push(p);
      }
      var f = {
        keyword: s,
        definition: l,
        custom: true,
        code: qrt,
        implements: l.implements
      };
      p.rules.push(f);
      t.custom[s] = f;
    }
    return this;
  }
  function Srt(e) {
    var n = this.RULES.custom[e];
    if (n) {
      return n.definition;
    } else {
      return this.RULES.keywords[e] || false;
    }
  }
  function zrt(e) {
    var n = this.RULES;
    delete n.keywords[e];
    delete n.all[e];
    delete n.custom[e];
    for (var t = 0; t < n.length; t++) {
      var a = n[t].rules;
      for (var r = 0; r < a.length; r++) {
        if (a[r].keyword == e) {
          a.splice(r, 1);
          break;
        }
      }
    }
    return this;
  }
  function YFe(e, n) {
    YFe.errors = null;
    var t = this._validateKeyword = this._validateKeyword || this.compile(jrt, true);
    if (t(e)) {
      return true;
    }
    YFe.errors = t.errors;
    if (n) {
      throw new Error("custom keyword definition is invalid: " + this.errorsText(t.errors));
    } else {
      return false;
    }
  }
});
