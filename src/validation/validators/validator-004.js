var Aon = he((YVt, son) => {
  son.exports = function e(n, t, a) {
    var r = " ";
    var o = n.schema[t];
    var c = n.errSchemaPath + "/" + t;
    var s = !n.opts.allErrors;
    var A = n.util.toQuotedString(o);
    if (n.opts.$comment === true) {
      r += " console.log(" + A + ");";
    } else if (typeof n.opts.$comment == "function") {
      r += " self._opts.$comment(" + A + ", " + n.util.toQuotedString(c) + ", validate.root.schema);";
    }
    return r;
  };
});
