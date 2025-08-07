var con = he((HVt, oon) => {
  oon.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var g = "data" + (c || "");
    var b = "valid" + o;
    var f = "errs__" + o;
    var h = n.util.copy(n);
    var y = "";
    h.level++;
    var w = "valid" + h.level;
    var C = s.every(function (z) {
      if (n.opts.strictKeywords) {
        return typeof z == "object" && Object.keys(z).length > 0 || z === false;
      } else {
        return n.util.schemaHasRules(z, n.RULES.all);
      }
    });
    if (C) {
      var Q = h.baseId;
      r += " var " + f + " = errors; var " + b + " = false;  ";
      var I = n.compositeRule;
      n.compositeRule = h.compositeRule = true;
      var M = s;
      if (M) {
        var v;
        var F = -1;
        var E = M.length - 1;
        while (F < E) {
          v = M[F += 1];
          h.schema = v;
          h.schemaPath = A + "[" + F + "]";
          h.errSchemaPath = l + "/" + F;
          r += "  " + n.validate(h) + " ";
          h.baseId = Q;
          r += " " + b + " = " + b + " || " + w + "; if (!" + b + ") { ";
          y += "}";
        }
      }
      n.compositeRule = h.compositeRule = I;
      r += " " + y + " if (!" + b + ") {   var err =   ";
      if (n.createErrors !== false) {
        r += " { keyword: 'anyOf' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: {} ";
        if (n.opts.messages !== false) {
          r += " , message: 'should match some schema in anyOf' ";
        }
        if (n.opts.verbose) {
          r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
        }
        r += " } ";
      } else {
        r += " {} ";
      }
      r += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      if (!n.compositeRule && p) {
        if (n.async) {
          r += " throw new ValidationError(vErrors); ";
        } else {
          r += " validate.errors = vErrors; return false; ";
        }
      }
      r += " } else {  errors = " + f + "; if (vErrors !== null) { if (" + f + ") vErrors.length = " + f + "; else vErrors = null; } ";
      if (n.opts.allErrors) {
        r += " } ";
      }
    } else if (p) {
      r += " if (true) { ";
    }
    return r;
  };
});
