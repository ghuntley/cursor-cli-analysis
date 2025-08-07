var aon = he((zVt, ton) => {
  ton.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.errSchemaPath + "/" + t;
    var l = !n.opts.allErrors;
    var p = "data" + (c || "");
    var g = "valid" + o;
    var b;
    var f;
    if (s == "#" || s == "#/") {
      if (n.isRoot) {
        b = n.async;
        f = "validate";
      } else {
        b = n.root.schema.$async === true;
        f = "root.refVal[0]";
      }
    } else {
      var h = n.resolveRef(n.baseId, s, n.isRoot);
      if (h === undefined) {
        var y = n.MissingRefError.message(n.baseId, s);
        if (n.opts.missingRefs == "fail") {
          n.logger.error(y);
          var w = w || [];
          w.push(r);
          r = "";
          if (n.createErrors !== false) {
            r += " { keyword: '$ref' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(A) + " , params: { ref: '" + n.util.escapeQuotes(s) + "' } ";
            if (n.opts.messages !== false) {
              r += " , message: 'can\\'t resolve reference " + n.util.escapeQuotes(s) + "' ";
            }
            if (n.opts.verbose) {
              r += " , schema: " + n.util.toQuotedString(s) + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + p + " ";
            }
            r += " } ";
          } else {
            r += " {} ";
          }
          var C = r;
          r = w.pop();
          if (!n.compositeRule && l) {
            if (n.async) {
              r += " throw new ValidationError([" + C + "]); ";
            } else {
              r += " validate.errors = [" + C + "]; return false; ";
            }
          } else {
            r += " var err = " + C + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
          if (l) {
            r += " if (false) { ";
          }
        } else if (n.opts.missingRefs == "ignore") {
          n.logger.warn(y);
          if (l) {
            r += " if (true) { ";
          }
        } else {
          throw new n.MissingRefError(n.baseId, s, y);
        }
      } else if (h.inline) {
        var Q = n.util.copy(n);
        Q.level++;
        var I = "valid" + Q.level;
        Q.schema = h.schema;
        Q.schemaPath = "";
        Q.errSchemaPath = s;
        var M = n.validate(Q).replace(/validate\.schema/g, h.code);
        r += " " + M + " ";
        if (l) {
          r += " if (" + I + ") { ";
        }
      } else {
        b = h.$async === true || n.async && h.$async !== false;
        f = h.code;
      }
    }
    if (f) {
      var w = w || [];
      w.push(r);
      r = "";
      if (n.opts.passContext) {
        r += " " + f + ".call(this, ";
      } else {
        r += " " + f + "( ";
      }
      r += " " + p + ", (dataPath || '')";
      if (n.errorPath != "\"\"") {
        r += " + " + n.errorPath;
      }
      var v = c ? "data" + (c - 1 || "") : "parentData";
      var F = c ? n.dataPathArr[c] : "parentDataProperty";
      r += " , " + v + " , " + F + ", rootData)  ";
      var E = r;
      r = w.pop();
      if (b) {
        if (!n.async) {
          throw new Error("async schema referenced by sync schema");
        }
        if (l) {
          r += " var " + g + "; ";
        }
        r += " try { await " + E + "; ";
        if (l) {
          r += " " + g + " = true; ";
        }
        r += " } catch (e) { if (!(e instanceof ValidationError)) throw e; if (vErrors === null) vErrors = e.errors; else vErrors = vErrors.concat(e.errors); errors = vErrors.length; ";
        if (l) {
          r += " " + g + " = false; ";
        }
        r += " } ";
        if (l) {
          r += " if (" + g + ") { ";
        }
      } else {
        r += " if (!" + E + ") { if (vErrors === null) vErrors = " + f + ".errors; else vErrors = vErrors.concat(" + f + ".errors); errors = vErrors.length; } ";
        if (l) {
          r += " else { ";
        }
      }
    }
    return r;
  };
});
