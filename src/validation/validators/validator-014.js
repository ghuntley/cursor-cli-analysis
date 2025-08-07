var SFe = he((eea, Qon) => {
  Qon.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var y;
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
    var h = t == "maxLength" ? ">" : "<";
    r += "if ( ";
    if (b) {
      r += " (" + f + " !== undefined && typeof " + f + " != 'number') || ";
    }
    if (n.opts.unicode === false) {
      r += " " + g + ".length ";
    } else {
      r += " ucs2length(" + g + ") ";
    }
    r += " " + h + " " + f + ") { ";
    var y = t;
    var w = w || [];
    w.push(r);
    r = "";
    if (n.createErrors !== false) {
      r += " { keyword: '" + (y || "_limitLength") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { limit: " + f + " } ";
      if (n.opts.messages !== false) {
        r += " , message: 'should NOT be ";
        if (t == "maxLength") {
          r += "longer";
        } else {
          r += "shorter";
        }
        r += " than ";
        if (b) {
          r += "' + " + f + " + '";
        } else {
          r += "" + s;
        }
        r += " characters' ";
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
    var C = r;
    r = w.pop();
    if (!n.compositeRule && p) {
      if (n.async) {
        r += " throw new ValidationError([" + C + "]); ";
      } else {
        r += " validate.errors = [" + C + "]; return false; ";
      }
    } else {
      r += " var err = " + C + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    r += "} ";
    if (p) {
      r += " else { ";
    }
    return r;
  };
});
