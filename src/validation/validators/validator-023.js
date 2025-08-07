var Hon = he((Aea, Ron) => {
  Ron.exports = function e(n, t, a) {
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
    if ((s || f) && n.opts.uniqueItems !== false) {
      if (f) {
        r += " var " + b + "; if (" + h + " === false || " + h + " === undefined) " + b + " = true; else if (typeof " + h + " != 'boolean') " + b + " = false; else { ";
      }
      r += " var i = " + g + ".length , " + b + " = true , j; if (i > 1) { ";
      var y = n.schema.items && n.schema.items.type;
      var w = Array.isArray(y);
      if (!y || y == "object" || y == "array" || w && (y.indexOf("object") >= 0 || y.indexOf("array") >= 0)) {
        r += " outer: for (;i--;) { for (j = i; j--;) { if (equal(" + g + "[i], " + g + "[j])) { " + b + " = false; break outer; } } } ";
      } else {
        r += " var itemIndices = {}, item; for (;i--;) { var item = " + g + "[i]; ";
        var C = "checkDataType" + (w ? "s" : "");
        r += " if (" + n.util[C](y, "item", n.opts.strictNumbers, true) + ") continue; ";
        if (w) {
          r += ` if (typeof item == 'string') item = '"' + item; `;
        }
        r += " if (typeof itemIndices[item] == 'number') { " + b + " = false; j = itemIndices[item]; break; } itemIndices[item] = i; } ";
      }
      r += " } ";
      if (f) {
        r += "  }  ";
      }
      r += " if (!" + b + ") {   ";
      var Q = Q || [];
      Q.push(r);
      r = "";
      if (n.createErrors !== false) {
        r += " { keyword: 'uniqueItems' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { i: i, j: j } ";
        if (n.opts.messages !== false) {
          r += " , message: 'should NOT have duplicate items (items ## ' + j + ' and ' + i + ' are identical)' ";
        }
        if (n.opts.verbose) {
          r += " , schema:  ";
          if (f) {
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
      var I = r;
      r = Q.pop();
      if (!n.compositeRule && p) {
        if (n.async) {
          r += " throw new ValidationError([" + I + "]); ";
        } else {
          r += " validate.errors = [" + I + "]; return false; ";
        }
      } else {
        r += " var err = " + I + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      }
      r += " } ";
      if (p) {
        r += " else { ";
      }
    } else if (p) {
      r += " if (true) { ";
    }
    return r;
  };
});
