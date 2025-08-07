var fon = he((KVt, bon) => {
  bon.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var g = "data" + (c || "");
    var b = "valid" + o;
    var f = n.opts.$data && s && s.$data;
    var h;
    if (f) {
      r += " var schema" + o + " = " + n.util.getData(s.$data, c, n.dataPathArr) + "; ";
      h = "schema" + o;
    } else {
      h = s;
    }
    var y = "i" + o;
    var w = "schema" + o;
    if (!f) {
      r += " var " + w + " = validate.schema" + A + ";";
    }
    r += "var " + b + ";";
    if (f) {
      r += " if (schema" + o + " === undefined) " + b + " = true; else if (!Array.isArray(schema" + o + ")) " + b + " = false; else {";
    }
    r += "" + b + " = false;for (var " + y + "=0; " + y + "<" + w + ".length; " + y + "++) if (equal(" + g + ", " + w + "[" + y + "])) { " + b + " = true; break; }";
    if (f) {
      r += "  }  ";
    }
    r += " if (!" + b + ") {   ";
    var C = C || [];
    C.push(r);
    r = "";
    if (n.createErrors !== false) {
      r += " { keyword: 'enum' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { allowedValues: schema" + o + " } ";
      if (n.opts.messages !== false) {
        r += " , message: 'should be equal to one of the allowed values' ";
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
    r += " }";
    if (p) {
      r += " else { ";
    }
    return r;
  };
});
