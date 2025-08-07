var ron = he((RVt, ion) => {
  ion.exports = function e(n, t, a) {
    var r = " ";
    var o = n.schema[t];
    var c = n.schemaPath + n.util.getProperty(t);
    var s = n.errSchemaPath + "/" + t;
    var A = !n.opts.allErrors;
    var l = n.util.copy(n);
    var p = "";
    l.level++;
    var g = "valid" + l.level;
    var b = l.baseId;
    var f = true;
    var h = o;
    if (h) {
      var y;
      var w = -1;
      var C = h.length - 1;
      while (w < C) {
        y = h[w += 1];
        if (n.opts.strictKeywords ? typeof y == "object" && Object.keys(y).length > 0 || y === false : n.util.schemaHasRules(y, n.RULES.all)) {
          f = false;
          l.schema = y;
          l.schemaPath = c + "[" + w + "]";
          l.errSchemaPath = s + "/" + w;
          r += "  " + n.validate(l) + " ";
          l.baseId = b;
          if (A) {
            r += " if (" + g + ") { ";
            p += "}";
          }
        }
      }
    }
    if (A) {
      if (f) {
        r += " if (true) { ";
      } else {
        r += " " + p.slice(0, -1) + " ";
      }
    }
    return r;
  };
});
