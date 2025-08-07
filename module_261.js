var Non = he((iea, $on) => {
  $on.exports = function e(n, t, a) {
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
    var C = h.baseId;
    var Q = "prevValid" + o;
    var I = "passingSchemas" + o;
    r += "var " + f + " = errors , " + Q + " = false , " + b + " = false , " + I + " = null; ";
    var M = n.compositeRule;
    n.compositeRule = h.compositeRule = true;
    var v = s;
    if (v) {
      var F;
      var E = -1;
      var z = v.length - 1;
      while (E < z) {
        F = v[E += 1];
        if (n.opts.strictKeywords ? typeof F == "object" && Object.keys(F).length > 0 || F === false : n.util.schemaHasRules(F, n.RULES.all)) {
          h.schema = F;
          h.schemaPath = A + "[" + E + "]";
          h.errSchemaPath = l + "/" + E;
          r += "  " + n.validate(h) + " ";
          h.baseId = C;
        } else {
          r += " var " + w + " = true; ";
        }
        if (E) {
          r += " if (" + w + " && " + Q + ") { " + b + " = false; " + I + " = [" + I + ", " + E + "]; } else { ";
          y += "}";
        }
        r += " if (" + w + ") { " + b + " = " + Q + " = true; " + I + " = " + E + "; }";
      }
    }
    n.compositeRule = h.compositeRule = M;
    r += "" + y + "if (!" + b + ") {   var err =   ";
    if (n.createErrors !== false) {
      r += " { keyword: 'oneOf' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { passingSchemas: " + I + " } ";
      if (n.opts.messages !== false) {
        r += " , message: 'should match exactly one schema in oneOf' ";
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
    r += "} else {  errors = " + f + "; if (vErrors !== null) { if (" + f + ") vErrors.length = " + f + "; else vErrors = null; }";
    if (n.opts.allErrors) {
      r += " } ";
    }
    return r;
  };
});
