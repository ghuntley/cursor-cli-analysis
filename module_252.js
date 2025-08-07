var yon = he((PVt, hon) => {
  hon.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var g = "data" + (c || "");
    if (n.opts.format === false) {
      if (p) {
        r += " if (true) { ";
      }
      return r;
    }
    var b = n.opts.$data && s && s.$data;
    var f;
    if (b) {
      r += " var schema" + o + " = " + n.util.getData(s.$data, c, n.dataPathArr) + "; ";
      f = "schema" + o;
    } else {
      f = s;
    }
    var h = n.opts.unknownFormats;
    var y = Array.isArray(h);
    if (b) {
      var w = "format" + o;
      var C = "isObject" + o;
      var Q = "formatType" + o;
      r += " var " + w + " = formats[" + f + "]; var " + C + " = typeof " + w + " == 'object' && !(" + w + " instanceof RegExp) && " + w + ".validate; var " + Q + " = " + C + " && " + w + ".type || 'string'; if (" + C + ") { ";
      if (n.async) {
        r += " var async" + o + " = " + w + ".async; ";
      }
      r += " " + w + " = " + w + ".validate; } if (  ";
      if (b) {
        r += " (" + f + " !== undefined && typeof " + f + " != 'string') || ";
      }
      r += " (";
      if (h != "ignore") {
        r += " (" + f + " && !" + w + " ";
        if (y) {
          r += " && self._opts.unknownFormats.indexOf(" + f + ") == -1 ";
        }
        r += ") || ";
      }
      r += " (" + w + " && " + Q + " == '" + a + "' && !(typeof " + w + " == 'function' ? ";
      if (n.async) {
        r += " (async" + o + " ? await " + w + "(" + g + ") : " + w + "(" + g + ")) ";
      } else {
        r += " " + w + "(" + g + ") ";
      }
      r += " : " + w + ".test(" + g + "))))) {";
    } else {
      var w = n.formats[s];
      if (!w) {
        if (h == "ignore") {
          n.logger.warn("unknown format \"" + s + "\" ignored in schema at path \"" + n.errSchemaPath + "\"");
          if (p) {
            r += " if (true) { ";
          }
          return r;
        } else if (y && h.indexOf(s) >= 0) {
          if (p) {
            r += " if (true) { ";
          }
          return r;
        } else {
          throw new Error("unknown format \"" + s + "\" is used in schema at path \"" + n.errSchemaPath + "\"");
        }
      }
      var C = typeof w == "object" && !(w instanceof RegExp) && w.validate;
      var Q = C && w.type || "string";
      if (C) {
        var I = w.async === true;
        w = w.validate;
      }
      if (Q != a) {
        if (p) {
          r += " if (true) { ";
        }
        return r;
      }
      if (I) {
        if (!n.async) {
          throw new Error("async format in sync schema");
        }
        var M = "formats" + n.util.getProperty(s) + ".validate";
        r += " if (!(await " + M + "(" + g + "))) { ";
      } else {
        r += " if (! ";
        var M = "formats" + n.util.getProperty(s);
        if (C) {
          M += ".validate";
        }
        if (typeof w == "function") {
          r += " " + M + "(" + g + ") ";
        } else {
          r += " " + M + ".test(" + g + ") ";
        }
        r += ") { ";
      }
    }
    var v = v || [];
    v.push(r);
    r = "";
    if (n.createErrors !== false) {
      r += " { keyword: 'format' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { format:  ";
      if (b) {
        r += "" + f;
      } else {
        r += "" + n.util.toQuotedString(s);
      }
      r += "  } ";
      if (n.opts.messages !== false) {
        r += ` , message: 'should match format "`;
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
    var F = r;
    r = v.pop();
    if (!n.compositeRule && p) {
      if (n.async) {
        r += " throw new ValidationError([" + F + "]); ";
      } else {
        r += " validate.errors = [" + F + "]; return false; ";
      }
    } else {
      r += " var err = " + F + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
    }
    r += " } ";
    if (p) {
      r += " else { ";
    }
    return r;
  };
});
