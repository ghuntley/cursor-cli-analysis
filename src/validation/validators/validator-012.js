var jFe = he((XVt, kon) => {
  kon.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var M;
    var g = "data" + (c || "");
    var b = n.opts.$data && s && s.$data;
    var f;
    if (b) {
      r += " var schema" + o + " = " + n.util.getData(s.$data, c, n.dataPathArr) + "; ";
      f = "schema" + o;
    } else {
      f = s;
    }
    var h = t == "maximum";
    var y = h ? "exclusiveMaximum" : "exclusiveMinimum";
    var w = n.schema[y];
    var C = n.opts.$data && w && w.$data;
    var Q = h ? "<" : ">";
    var I = h ? ">" : "<";
    var M = undefined;
    if (!b && typeof s != "number" && s !== undefined) {
      throw new Error(t + " must be number");
    }
    if (!C && w !== undefined && typeof w != "number" && typeof w != "boolean") {
      throw new Error(y + " must be number or boolean");
    }
    if (C) {
      var v = n.util.getData(w.$data, c, n.dataPathArr);
      var F = "exclusive" + o;
      var E = "exclType" + o;
      var z = "exclIsNumber" + o;
      var U = "op" + o;
      var Z = "' + " + U + " + '";
      r += " var schemaExcl" + o + " = " + v + "; ";
      v = "schemaExcl" + o;
      r += " var " + F + "; var " + E + " = typeof " + v + "; if (" + E + " != 'boolean' && " + E + " != 'undefined' && " + E + " != 'number') { ";
      var M = y;
      var Y = Y || [];
      Y.push(r);
      r = "";
      if (n.createErrors !== false) {
        r += " { keyword: '" + (M || "_exclusiveLimit") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: {} ";
        if (n.opts.messages !== false) {
          r += " , message: '" + y + " should be boolean' ";
        }
        if (n.opts.verbose) {
          r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
        }
        r += " } ";
      } else {
        r += " {} ";
      }
      var O = r;
      r = Y.pop();
      if (!n.compositeRule && p) {
        if (n.async) {
          r += " throw new ValidationError([" + O + "]); ";
        } else {
          r += " validate.errors = [" + O + "]; return false; ";
        }
      } else {
        r += " var err = " + O + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      }
      r += " } else if ( ";
      if (b) {
        r += " (" + f + " !== undefined && typeof " + f + " != 'number') || ";
      }
      r += " " + E + " == 'number' ? ( (" + F + " = " + f + " === undefined || " + v + " " + Q + "= " + f + ") ? " + g + " " + I + "= " + v + " : " + g + " " + I + " " + f + " ) : ( (" + F + " = " + v + " === true) ? " + g + " " + I + "= " + f + " : " + g + " " + I + " " + f + " ) || " + g + " !== " + g + ") { var op" + o + " = " + F + " ? '" + Q + "' : '" + Q + "='; ";
      if (s === undefined) {
        M = y;
        l = n.errSchemaPath + "/" + y;
        f = v;
        b = C;
      }
    } else {
      var z = typeof w == "number";
      var Z = Q;
      if (z && b) {
        var U = "'" + Z + "'";
        r += " if ( ";
        if (b) {
          r += " (" + f + " !== undefined && typeof " + f + " != 'number') || ";
        }
        r += " ( " + f + " === undefined || " + w + " " + Q + "= " + f + " ? " + g + " " + I + "= " + w + " : " + g + " " + I + " " + f + " ) || " + g + " !== " + g + ") { ";
      } else {
        if (z && s === undefined) {
          F = true;
          M = y;
          l = n.errSchemaPath + "/" + y;
          f = w;
          I += "=";
        } else {
          if (z) {
            f = Math[h ? "min" : "max"](w, s);
          }
          if (w === (z ? f : true)) {
            F = true;
            M = y;
            l = n.errSchemaPath + "/" + y;
            I += "=";
          } else {
            F = false;
            Z += "=";
          }
        }
        var U = "'" + Z + "'";
        r += " if ( ";
        if (b) {
          r += " (" + f + " !== undefined && typeof " + f + " != 'number') || ";
        }
        r += " " + g + " " + I + " " + f + " || " + g + " !== " + g + ") { ";
      }
    }
    M = M || t;
    var Y = Y || [];
    Y.push(r);
    r = "";
    if (n.createErrors !== false) {
      r += " { keyword: '" + (M || "_limit") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { comparison: " + U + ", limit: " + f + ", exclusive: " + F + " } ";
      if (n.opts.messages !== false) {
        r += " , message: 'should be " + Z + " ";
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
    var O = r;
    r = Y.pop();
    if (!n.compositeRule && p) {
      if (n.async) {
        r += " throw new ValidationError([" + O + "]); ";
      } else {
        r += " validate.errors = [" + O + "]; return false; ";
      }
    } else {
      r += " var err = " + O + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    r += " } ";
    if (p) {
      r += " else { ";
    }
    return r;
  };
});
