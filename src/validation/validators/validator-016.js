var von = he((tea, xon) => {
  xon.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var g = "data" + (c || "");
    var b = n.opts.$data && s && s.$data;
    var f;
    if (b) {
      r += " var schema" + o + " = " + n.util.getData(s.$data, c, n.dataPathArr) + "; ";
      f = "schema" + o;
    } else {
      f = s;
    }
    if (!b && typeof s != "number") {
      throw new Error(t + " must be number");
    }
    r += "var division" + o + ";if (";
    if (b) {
      r += " " + f + " !== undefined && ( typeof " + f + " != 'number' || ";
    }
    r += " (division" + o + " = " + g + " / " + f + ", ";
    if (n.opts.multipleOfPrecision) {
      r += " Math.abs(Math.round(division" + o + ") - division" + o + ") > 1e-" + n.opts.multipleOfPrecision + " ";
    } else {
      r += " division" + o + " !== parseInt(division" + o + ") ";
    }
    r += " ) ";
    if (b) {
      r += "  )  ";
    }
    r += " ) {   ";
    var h = h || [];
    h.push(r);
    r = "";
    if (n.createErrors !== false) {
      r += " { keyword: 'multipleOf' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { multipleOf: " + f + " } ";
      if (n.opts.messages !== false) {
        r += " , message: 'should be multiple of ";
        if (b) {
          r += "' + " + f;
        } else {
          r += "" + f + "'";
        }
      }
      if (n.opts.verbose) {
        r += " , schema:  ";
        if (b) {
          r += "validate.schema" + A;
        } else {
          r += "" + s;
        }
        r += "         , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
      }
      r += " } ";
    } else {
      r += " {} ";
    }
    var y = r;
    r = h.pop();
    if (!n.compositeRule && p) {
      if (n.async) {
        r += " throw new ValidationError([" + y + "]); ";
      } else {
        r += " validate.errors = [" + y + "]; return false; ";
      }
    } else {
      r += " var err = " + y + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    r += "} ";
    if (p) {
      r += " else { ";
    }
    return r;
  };
});
