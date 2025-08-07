var uon = he((ZVt, mon) => {
  mon.exports = function e(n, t, a) {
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
    var C = "i" + o;
    var Q = h.dataLevel = n.dataLevel + 1;
    var I = "data" + Q;
    var M = n.baseId;
    var v = n.opts.strictKeywords ? typeof s == "object" && Object.keys(s).length > 0 || s === false : n.util.schemaHasRules(s, n.RULES.all);
    r += "var " + f + " = errors;var " + b + ";";
    if (v) {
      var F = n.compositeRule;
      n.compositeRule = h.compositeRule = true;
      h.schema = s;
      h.schemaPath = A;
      h.errSchemaPath = l;
      r += " var " + w + " = false; for (var " + C + " = 0; " + C + " < " + g + ".length; " + C + "++) { ";
      h.errorPath = n.util.getPathExpr(n.errorPath, C, n.opts.jsonPointers, true);
      var E = g + "[" + C + "]";
      h.dataPathArr[Q] = C;
      var z = n.validate(h);
      h.baseId = M;
      if (n.util.varOccurences(z, I) < 2) {
        r += " " + n.util.varReplace(z, I, E) + " ";
      } else {
        r += " var " + I + " = " + E + "; " + z + " ";
      }
      r += " if (" + w + ") break; }  ";
      n.compositeRule = h.compositeRule = F;
      r += " " + y + " if (!" + w + ") {";
    } else {
      r += " if (" + g + ".length == 0) {";
    }
    var U = U || [];
    U.push(r);
    r = "";
    if (n.createErrors !== false) {
      r += " { keyword: 'contains' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: {} ";
      if (n.opts.messages !== false) {
        r += " , message: 'should contain a valid item' ";
      }
      if (n.opts.verbose) {
        r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
      }
      r += " } ";
    } else {
      r += " {} ";
    }
    var Z = r;
    r = U.pop();
    if (!n.compositeRule && p) {
      if (n.async) {
        r += " throw new ValidationError([" + Z + "]); ";
      } else {
        r += " validate.errors = [" + Z + "]; return false; ";
      }
    } else {
      r += " var err = " + Z + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    r += " } else { ";
    if (v) {
      r += "  errors = " + f + "; if (vErrors !== null) { if (" + f + ") vErrors.length = " + f + "; else vErrors = null; } ";
    }
    if (n.opts.allErrors) {
      r += " } ";
    }
    return r;
  };
});
