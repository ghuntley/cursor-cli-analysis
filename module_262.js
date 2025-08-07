var Lon = he((rea, Gon) => {
  Gon.exports = function e(n, t, a) {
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
    var h = b ? "(new RegExp(" + f + "))" : n.usePattern(s);
    r += "if ( ";
    if (b) {
      r += " (" + f + " !== undefined && typeof " + f + " != 'string') || ";
    }
    r += " !" + h + ".test(" + g + ") ) {   ";
    var y = y || [];
    y.push(r);
    r = "";
    if (n.createErrors !== false) {
      r += " { keyword: 'pattern' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { pattern:  ";
      if (b) {
        r += "" + f;
      } else {
        r += "" + n.util.toQuotedString(s);
      }
      r += "  } ";
      if (n.opts.messages !== false) {
        r += ` , message: 'should match pattern "`;
        if (b) {
          r += "' + " + f + " + '";
        } else {
          r += "" + n.util.escapeQuotes(s);
        }
        r += `"' `;
      }
      if (n.opts.verbose) {
        r += " , schema:  ";
        if (b) {
          r += "validate.schema" + A;
        } else {
          r += "" + n.util.toQuotedString(s);
        }
        r += "         , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
      }
      r += " } ";
    } else {
      r += " {} ";
    }
    var w = r;
    r = y.pop();
    if (!n.compositeRule && p) {
      if (n.async) {
        r += " throw new ValidationError([" + w + "]); ";
      } else {
        r += " validate.errors = [" + w + "]; return false; ";
      }
    } else {
      r += " var err = " + w + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    r += "} ";
    if (p) {
      r += " else { ";
    }
    return r;
  };
});
