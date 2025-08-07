var gon = he((JVt, don) => {
  don.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var g = "data" + (c || "");
    var b = "errs__" + o;
    var f = n.util.copy(n);
    var h = "";
    f.level++;
    var y = "valid" + f.level;
    var w = {};
    var C = {};
    var Q = n.opts.ownProperties;
    for (F in s) {
      if (F == "__proto__") {
        continue;
      }
      var I = s[F];
      var M = Array.isArray(I) ? C : w;
      M[F] = I;
    }
    r += "var " + b + " = errors;";
    var v = n.errorPath;
    r += "var missing" + o + ";";
    for (var F in C) {
      M = C[F];
      if (M.length) {
        r += " if ( " + g + n.util.getProperty(F) + " !== undefined ";
        if (Q) {
          r += " && Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(F) + "') ";
        }
        if (p) {
          r += " && ( ";
          var E = M;
          if (E) {
            var z;
            var U = -1;
            var Z = E.length - 1;
            while (U < Z) {
              z = E[U += 1];
              if (U) {
                r += " || ";
              }
              var Y = n.util.getProperty(z);
              var O = g + Y;
              r += " ( ( " + O + " === undefined ";
              if (Q) {
                r += " || ! Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(z) + "') ";
              }
              r += ") && (missing" + o + " = " + n.util.toQuotedString(n.opts.jsonPointers ? z : Y) + ") ) ";
            }
          }
          r += ")) {  ";
          var H = "missing" + o;
          var j = "' + " + H + " + '";
          if (n.opts._errorDataPathProperty) {
            n.errorPath = n.opts.jsonPointers ? n.util.getPathExpr(v, H, true) : v + " + " + H;
          }
          var R = R || [];
          R.push(r);
          r = "";
          if (n.createErrors !== false) {
            r += " { keyword: 'dependencies' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { property: '" + n.util.escapeQuotes(F) + "', missingProperty: '" + j + "', depsCount: " + M.length + ", deps: '" + n.util.escapeQuotes(M.length == 1 ? M[0] : M.join(", ")) + "' } ";
            if (n.opts.messages !== false) {
              r += " , message: 'should have ";
              if (M.length == 1) {
                r += "property " + n.util.escapeQuotes(M[0]);
              } else {
                r += "properties " + n.util.escapeQuotes(M.join(", "));
              }
              r += " when property " + n.util.escapeQuotes(F) + " is present' ";
            }
            if (n.opts.verbose) {
              r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
            }
            r += " } ";
          } else {
            r += " {} ";
          }
          var V = r;
          r = R.pop();
          if (!n.compositeRule && p) {
            if (n.async) {
              r += " throw new ValidationError([" + V + "]); ";
            } else {
              r += " validate.errors = [" + V + "]; return false; ";
            }
          } else {
            r += " var err = " + V + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
        } else {
          r += " ) { ";
          var oe = M;
          if (oe) {
            var z;
            var te = -1;
            var de = oe.length - 1;
            while (te < de) {
              z = oe[te += 1];
              var Y = n.util.getProperty(z);
              var j = n.util.escapeQuotes(z);
              var O = g + Y;
              if (n.opts._errorDataPathProperty) {
                n.errorPath = n.util.getPath(v, z, n.opts.jsonPointers);
              }
              r += " if ( " + O + " === undefined ";
              if (Q) {
                r += " || ! Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(z) + "') ";
              }
              r += ") {  var err =   ";
              if (n.createErrors !== false) {
                r += " { keyword: 'dependencies' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { property: '" + n.util.escapeQuotes(F) + "', missingProperty: '" + j + "', depsCount: " + M.length + ", deps: '" + n.util.escapeQuotes(M.length == 1 ? M[0] : M.join(", ")) + "' } ";
                if (n.opts.messages !== false) {
                  r += " , message: 'should have ";
                  if (M.length == 1) {
                    r += "property " + n.util.escapeQuotes(M[0]);
                  } else {
                    r += "properties " + n.util.escapeQuotes(M.join(", "));
                  }
                  r += " when property " + n.util.escapeQuotes(F) + " is present' ";
                }
                if (n.opts.verbose) {
                  r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
                }
                r += " } ";
              } else {
                r += " {} ";
              }
              r += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } ";
            }
          }
        }
        r += " }   ";
        if (p) {
          h += "}";
          r += " else { ";
        }
      }
    }
    n.errorPath = v;
    var Ne = f.baseId;
    for (var F in w) {
      var I = w[F];
      if (n.opts.strictKeywords ? typeof I == "object" && Object.keys(I).length > 0 || I === false : n.util.schemaHasRules(I, n.RULES.all)) {
        r += " " + y + " = true; if ( " + g + n.util.getProperty(F) + " !== undefined ";
        if (Q) {
          r += " && Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(F) + "') ";
        }
        r += ") { ";
        f.schema = I;
        f.schemaPath = A + n.util.getProperty(F);
        f.errSchemaPath = l + "/" + n.util.escapeFragment(F);
        r += "  " + n.validate(f) + " ";
        f.baseId = Ne;
        r += " }  ";
        if (p) {
          r += " if (" + y + ") { ";
          h += "}";
        }
      }
    }
    if (p) {
      r += "   " + h + " if (" + b + " == errors) {";
    }
    return r;
  };
});
