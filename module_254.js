var Con = he((WVt, _on) => {
  _on.exports = function e(n, t, a) {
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
    r += "var " + f + " = errors;var " + b + ";";
    if (Array.isArray(s)) {
      var v = n.schema.additionalItems;
      if (v === false) {
        r += " " + b + " = " + g + ".length <= " + s.length + "; ";
        var F = l;
        l = n.errSchemaPath + "/additionalItems";
        r += "  if (!" + b + ") {   ";
        var E = E || [];
        E.push(r);
        r = "";
        if (n.createErrors !== false) {
          r += " { keyword: 'additionalItems' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { limit: " + s.length + " } ";
          if (n.opts.messages !== false) {
            r += " , message: 'should NOT have more than " + s.length + " items' ";
          }
          if (n.opts.verbose) {
            r += " , schema: false , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
          }
          r += " } ";
        } else {
          r += " {} ";
        }
        var z = r;
        r = E.pop();
        if (!n.compositeRule && p) {
          if (n.async) {
            r += " throw new ValidationError([" + z + "]); ";
          } else {
            r += " validate.errors = [" + z + "]; return false; ";
          }
        } else {
          r += " var err = " + z + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        }
        r += " } ";
        l = F;
        if (p) {
          y += "}";
          r += " else { ";
        }
      }
      var U = s;
      if (U) {
        var Z;
        var Y = -1;
        var O = U.length - 1;
        while (Y < O) {
          Z = U[Y += 1];
          if (n.opts.strictKeywords ? typeof Z == "object" && Object.keys(Z).length > 0 || Z === false : n.util.schemaHasRules(Z, n.RULES.all)) {
            r += " " + w + " = true; if (" + g + ".length > " + Y + ") { ";
            var H = g + "[" + Y + "]";
            h.schema = Z;
            h.schemaPath = A + "[" + Y + "]";
            h.errSchemaPath = l + "/" + Y;
            h.errorPath = n.util.getPathExpr(n.errorPath, Y, n.opts.jsonPointers, true);
            h.dataPathArr[Q] = Y;
            var j = n.validate(h);
            h.baseId = M;
            if (n.util.varOccurences(j, I) < 2) {
              r += " " + n.util.varReplace(j, I, H) + " ";
            } else {
              r += " var " + I + " = " + H + "; " + j + " ";
            }
            r += " }  ";
            if (p) {
              r += " if (" + w + ") { ";
              y += "}";
            }
          }
        }
      }
      if (typeof v == "object" && (n.opts.strictKeywords ? typeof v == "object" && Object.keys(v).length > 0 || v === false : n.util.schemaHasRules(v, n.RULES.all))) {
        h.schema = v;
        h.schemaPath = n.schemaPath + ".additionalItems";
        h.errSchemaPath = n.errSchemaPath + "/additionalItems";
        r += " " + w + " = true; if (" + g + ".length > " + s.length + ") {  for (var " + C + " = " + s.length + "; " + C + " < " + g + ".length; " + C + "++) { ";
        h.errorPath = n.util.getPathExpr(n.errorPath, C, n.opts.jsonPointers, true);
        var H = g + "[" + C + "]";
        h.dataPathArr[Q] = C;
        var j = n.validate(h);
        h.baseId = M;
        if (n.util.varOccurences(j, I) < 2) {
          r += " " + n.util.varReplace(j, I, H) + " ";
        } else {
          r += " var " + I + " = " + H + "; " + j + " ";
        }
        if (p) {
          r += " if (!" + w + ") break; ";
        }
        r += " } }  ";
        if (p) {
          r += " if (" + w + ") { ";
          y += "}";
        }
      }
    } else if (n.opts.strictKeywords ? typeof s == "object" && Object.keys(s).length > 0 || s === false : n.util.schemaHasRules(s, n.RULES.all)) {
      h.schema = s;
      h.schemaPath = A;
      h.errSchemaPath = l;
      r += "  for (var " + C + " = 0; " + C + " < " + g + ".length; " + C + "++) { ";
      h.errorPath = n.util.getPathExpr(n.errorPath, C, n.opts.jsonPointers, true);
      var H = g + "[" + C + "]";
      h.dataPathArr[Q] = C;
      var j = n.validate(h);
      h.baseId = M;
      if (n.util.varOccurences(j, I) < 2) {
        r += " " + n.util.varReplace(j, I, H) + " ";
      } else {
        r += " var " + I + " = " + H + "; " + j + " ";
      }
      if (p) {
        r += " if (!" + w + ") break; ";
      }
      r += " }";
    }
    if (p) {
      r += " " + y + " if (" + f + " == errors) {";
    }
    return r;
  };
});
