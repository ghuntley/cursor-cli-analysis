var zon = he((sea, Son) => {
  Son.exports = function e(n, t, a) {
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
    var y = "schema" + o;
    if (!f) {
      if (s.length < n.opts.loopRequired && n.schema.properties && Object.keys(n.schema.properties).length) {
        var w = [];
        var C = s;
        if (C) {
          var Q;
          var I = -1;
          var M = C.length - 1;
          while (I < M) {
            Q = C[I += 1];
            var v = n.schema.properties[Q];
            if (!v || !(n.opts.strictKeywords ? typeof v == "object" && Object.keys(v).length > 0 || v === false : n.util.schemaHasRules(v, n.RULES.all))) {
              w[w.length] = Q;
            }
          }
        }
      } else {
        var w = s;
      }
    }
    if (f || w.length) {
      var F = n.errorPath;
      var E = f || w.length >= n.opts.loopRequired;
      var z = n.opts.ownProperties;
      if (p) {
        r += " var missing" + o + "; ";
        if (E) {
          if (!f) {
            r += " var " + y + " = validate.schema" + A + "; ";
          }
          var U = "i" + o;
          var Z = "schema" + o + "[" + U + "]";
          var Y = "' + " + Z + " + '";
          if (n.opts._errorDataPathProperty) {
            n.errorPath = n.util.getPathExpr(F, Z, n.opts.jsonPointers);
          }
          r += " var " + b + " = true; ";
          if (f) {
            r += " if (schema" + o + " === undefined) " + b + " = true; else if (!Array.isArray(schema" + o + ")) " + b + " = false; else {";
          }
          r += " for (var " + U + " = 0; " + U + " < " + y + ".length; " + U + "++) { " + b + " = " + g + "[" + y + "[" + U + "]] !== undefined ";
          if (z) {
            r += " &&   Object.prototype.hasOwnProperty.call(" + g + ", " + y + "[" + U + "]) ";
          }
          r += "; if (!" + b + ") break; } ";
          if (f) {
            r += "  }  ";
          }
          r += "  if (!" + b + ") {   ";
          var O = O || [];
          O.push(r);
          r = "";
          if (n.createErrors !== false) {
            r += " { keyword: 'required' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { missingProperty: '" + Y + "' } ";
            if (n.opts.messages !== false) {
              r += " , message: '";
              if (n.opts._errorDataPathProperty) {
                r += "is a required property";
              } else {
                r += "should have required property \\'" + Y + "\\'";
              }
              r += "' ";
            }
            if (n.opts.verbose) {
              r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
            }
            r += " } ";
          } else {
            r += " {} ";
          }
          var H = r;
          r = O.pop();
          if (!n.compositeRule && p) {
            if (n.async) {
              r += " throw new ValidationError([" + H + "]); ";
            } else {
              r += " validate.errors = [" + H + "]; return false; ";
            }
          } else {
            r += " var err = " + H + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
          r += " } else { ";
        } else {
          r += " if ( ";
          var j = w;
          if (j) {
            var R;
            var U = -1;
            var V = j.length - 1;
            while (U < V) {
              R = j[U += 1];
              if (U) {
                r += " || ";
              }
              var oe = n.util.getProperty(R);
              var te = g + oe;
              r += " ( ( " + te + " === undefined ";
              if (z) {
                r += " || ! Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(R) + "') ";
              }
              r += ") && (missing" + o + " = " + n.util.toQuotedString(n.opts.jsonPointers ? R : oe) + ") ) ";
            }
          }
          r += ") {  ";
          var Z = "missing" + o;
          var Y = "' + " + Z + " + '";
          if (n.opts._errorDataPathProperty) {
            n.errorPath = n.opts.jsonPointers ? n.util.getPathExpr(F, Z, true) : F + " + " + Z;
          }
          var O = O || [];
          O.push(r);
          r = "";
          if (n.createErrors !== false) {
            r += " { keyword: 'required' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { missingProperty: '" + Y + "' } ";
            if (n.opts.messages !== false) {
              r += " , message: '";
              if (n.opts._errorDataPathProperty) {
                r += "is a required property";
              } else {
                r += "should have required property \\'" + Y + "\\'";
              }
              r += "' ";
            }
            if (n.opts.verbose) {
              r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
            }
            r += " } ";
          } else {
            r += " {} ";
          }
          var H = r;
          r = O.pop();
          if (!n.compositeRule && p) {
            if (n.async) {
              r += " throw new ValidationError([" + H + "]); ";
            } else {
              r += " validate.errors = [" + H + "]; return false; ";
            }
          } else {
            r += " var err = " + H + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
          r += " } else { ";
        }
      } else if (E) {
        if (!f) {
          r += " var " + y + " = validate.schema" + A + "; ";
        }
        var U = "i" + o;
        var Z = "schema" + o + "[" + U + "]";
        var Y = "' + " + Z + " + '";
        if (n.opts._errorDataPathProperty) {
          n.errorPath = n.util.getPathExpr(F, Z, n.opts.jsonPointers);
        }
        if (f) {
          r += " if (" + y + " && !Array.isArray(" + y + ")) {  var err =   ";
          if (n.createErrors !== false) {
            r += " { keyword: 'required' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { missingProperty: '" + Y + "' } ";
            if (n.opts.messages !== false) {
              r += " , message: '";
              if (n.opts._errorDataPathProperty) {
                r += "is a required property";
              } else {
                r += "should have required property \\'" + Y + "\\'";
              }
              r += "' ";
            }
            if (n.opts.verbose) {
              r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
            }
            r += " } ";
          } else {
            r += " {} ";
          }
          r += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } else if (" + y + " !== undefined) { ";
        }
        r += " for (var " + U + " = 0; " + U + " < " + y + ".length; " + U + "++) { if (" + g + "[" + y + "[" + U + "]] === undefined ";
        if (z) {
          r += " || ! Object.prototype.hasOwnProperty.call(" + g + ", " + y + "[" + U + "]) ";
        }
        r += ") {  var err =   ";
        if (n.createErrors !== false) {
          r += " { keyword: 'required' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { missingProperty: '" + Y + "' } ";
          if (n.opts.messages !== false) {
            r += " , message: '";
            if (n.opts._errorDataPathProperty) {
              r += "is a required property";
            } else {
              r += "should have required property \\'" + Y + "\\'";
            }
            r += "' ";
          }
          if (n.opts.verbose) {
            r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
          }
          r += " } ";
        } else {
          r += " {} ";
        }
        r += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; } } ";
        if (f) {
          r += "  }  ";
        }
      } else {
        var de = w;
        if (de) {
          var R;
          var Ne = -1;
          var me = de.length - 1;
          while (Ne < me) {
            R = de[Ne += 1];
            var oe = n.util.getProperty(R);
            var Y = n.util.escapeQuotes(R);
            var te = g + oe;
            if (n.opts._errorDataPathProperty) {
              n.errorPath = n.util.getPath(F, R, n.opts.jsonPointers);
            }
            r += " if ( " + te + " === undefined ";
            if (z) {
              r += " || ! Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(R) + "') ";
            }
            r += ") {  var err =   ";
            if (n.createErrors !== false) {
              r += " { keyword: 'required' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { missingProperty: '" + Y + "' } ";
              if (n.opts.messages !== false) {
                r += " , message: '";
                if (n.opts._errorDataPathProperty) {
                  r += "is a required property";
                } else {
                  r += "should have required property \\'" + Y + "\\'";
                }
                r += "' ";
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
      n.errorPath = F;
    } else if (p) {
      r += " if (true) {";
    }
    return r;
  };
});
