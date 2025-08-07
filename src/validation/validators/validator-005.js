var pon = he((OVt, lon) => {
  lon.exports = function e(n, t, a) {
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
    if (!f) {
      r += " var schema" + o + " = validate.schema" + A + ";";
    }
    r += "var " + b + " = equal(" + g + ", schema" + o + "); if (!" + b + ") {   ";
    var y = y || [];
    y.push(r);
    r = "";
    if (n.createErrors !== false) {
      r += " { keyword: 'const' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { allowedValue: schema" + o + " } ";
      if (n.opts.messages !== false) {
        r += " , message: 'should be equal to constant' ";
      }
      if (n.opts.verbose) {
        r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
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
    r += " }";
    if (p) {
      r += " else { ";
    }
    return r;
  };
});
