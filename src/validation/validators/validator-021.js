var Uon = he((cea, jon) => {
  jon.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var g = "data" + (c || "");
    var b = "errs__" + o;
    var f = n.util.copy(n);
    var h = "";
    f.level++;
    var y = "valid" + f.level;
    r += "var " + b + " = errors;";
    if (n.opts.strictKeywords ? typeof s == "object" && Object.keys(s).length > 0 || s === false : n.util.schemaHasRules(s, n.RULES.all)) {
      f.schema = s;
      f.schemaPath = A;
      f.errSchemaPath = l;
      var w = "key" + o;
      var C = "idx" + o;
      var Q = "i" + o;
      var I = "' + " + w + " + '";
      var M = f.dataLevel = n.dataLevel + 1;
      var v = "data" + M;
      var F = "dataProperties" + o;
      var E = n.opts.ownProperties;
      var z = n.baseId;
      if (E) {
        r += " var " + F + " = undefined; ";
      }
      if (E) {
        r += " " + F + " = " + F + " || Object.keys(" + g + "); for (var " + C + "=0; " + C + "<" + F + ".length; " + C + "++) { var " + w + " = " + F + "[" + C + "]; ";
      } else {
        r += " for (var " + w + " in " + g + ") { ";
      }
      r += " var startErrs" + o + " = errors; ";
      var U = w;
      var Z = n.compositeRule;
      n.compositeRule = f.compositeRule = true;
      var Y = n.validate(f);
      f.baseId = z;
      if (n.util.varOccurences(Y, v) < 2) {
        r += " " + n.util.varReplace(Y, v, U) + " ";
      } else {
        r += " var " + v + " = " + U + "; " + Y + " ";
      }
      n.compositeRule = f.compositeRule = Z;
      r += " if (!" + y + ") { for (var " + Q + "=startErrs" + o + "; " + Q + "<errors; " + Q + "++) { vErrors[" + Q + "].propertyName = " + w + "; }   var err =   ";
      if (n.createErrors !== false) {
        r += " { keyword: 'propertyNames' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { propertyName: '" + I + "' } ";
        if (n.opts.messages !== false) {
          r += " , message: 'property name \\'" + I + "\\' is invalid' ";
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
      if (p) {
        r += " break; ";
      }
      r += " } }";
    }
    if (p) {
      r += " " + h + " if (" + b + " == errors) {";
    }
    return r;
  };
});
