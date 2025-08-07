var Fon = he((aea, Don) => {
  Don.exports = function e(n, t, a) {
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
    f.level++;
    var h = "valid" + f.level;
    if (n.opts.strictKeywords ? typeof s == "object" && Object.keys(s).length > 0 || s === false : n.util.schemaHasRules(s, n.RULES.all)) {
      f.schema = s;
      f.schemaPath = A;
      f.errSchemaPath = l;
      r += " var " + b + " = errors;  ";
      var y = n.compositeRule;
      n.compositeRule = f.compositeRule = true;
      f.createErrors = false;
      var w;
      if (f.opts.allErrors) {
        w = f.opts.allErrors;
        f.opts.allErrors = false;
      }
      r += " " + n.validate(f) + " ";
      f.createErrors = true;
      if (w) {
        f.opts.allErrors = w;
      }
      n.compositeRule = f.compositeRule = y;
      r += " if (" + h + ") {   ";
      var C = C || [];
      C.push(r);
      r = "";
      if (n.createErrors !== false) {
        r += " { keyword: 'not' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: {} ";
        if (n.opts.messages !== false) {
          r += " , message: 'should NOT be valid' ";
        }
        if (n.opts.verbose) {
          r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
        }
        r += " } ";
      } else {
        r += " {} ";
      }
      var Q = r;
      r = C.pop();
      if (!n.compositeRule && p) {
        if (n.async) {
          r += " throw new ValidationError([" + Q + "]); ";
        } else {
          r += " validate.errors = [" + Q + "]; return false; ";
        }
      } else {
        r += " var err = " + Q + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      }
      r += " } else {  errors = " + b + "; if (vErrors !== null) { if (" + b + ") vErrors.length = " + b + "; else vErrors = null; } ";
      if (n.opts.allErrors) {
        r += " } ";
      }
    } else {
      r += "  var err =   ";
      if (n.createErrors !== false) {
        r += " { keyword: 'not' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: {} ";
        if (n.opts.messages !== false) {
          r += " , message: 'should NOT be valid' ";
        }
        if (n.opts.verbose) {
          r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
        }
        r += " } ";
      } else {
        r += " {} ";
      }
      r += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      if (p) {
        r += " if (false) { ";
      }
    }
    return r;
  };
});
