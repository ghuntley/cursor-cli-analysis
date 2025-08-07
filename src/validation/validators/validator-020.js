var qon = he((oea, Mon) => {
  Mon.exports = function e(n, t, a) {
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
    var w = "key" + o;
    var C = "idx" + o;
    var Q = f.dataLevel = n.dataLevel + 1;
    var I = "data" + Q;
    var M = "dataProperties" + o;
    var v = Object.keys(s || {}).filter(te);
    var F = n.schema.patternProperties || {};
    var E = Object.keys(F).filter(te);
    var z = n.schema.additionalProperties;
    var U = v.length || E.length;
    var Z = z === false;
    var Y = typeof z == "object" && Object.keys(z).length;
    var O = n.opts.removeAdditional;
    var H = Z || Y || O;
    var j = n.opts.ownProperties;
    var R = n.baseId;
    var V = n.schema.required;
    if (V && (!n.opts.$data || !V.$data) && V.length < n.opts.loopRequired) {
      var oe = n.util.toHash(V);
    }
    function te(Pn) {
      return Pn !== "__proto__";
    }
    r += "var " + b + " = errors;var " + y + " = true;";
    if (j) {
      r += " var " + M + " = undefined;";
    }
    if (H) {
      if (j) {
        r += " " + M + " = " + M + " || Object.keys(" + g + "); for (var " + C + "=0; " + C + "<" + M + ".length; " + C + "++) { var " + w + " = " + M + "[" + C + "]; ";
      } else {
        r += " for (var " + w + " in " + g + ") { ";
      }
      if (U) {
        r += " var isAdditional" + o + " = !(false ";
        if (v.length) {
          if (v.length > 8) {
            r += " || validate.schema" + A + ".hasOwnProperty(" + w + ") ";
          } else {
            var de = v;
            if (de) {
              var Ne;
              var me = -1;
              var be = de.length - 1;
              while (me < be) {
                Ne = de[me += 1];
                r += " || " + w + " == " + n.util.toQuotedString(Ne) + " ";
              }
            }
          }
        }
        if (E.length) {
          var ne = E;
          if (ne) {
            var T;
            var ee = -1;
            var Ge = ne.length - 1;
            while (ee < Ge) {
              T = ne[ee += 1];
              r += " || " + n.usePattern(T) + ".test(" + w + ") ";
            }
          }
        }
        r += " ); if (isAdditional" + o + ") { ";
      }
      if (O == "all") {
        r += " delete " + g + "[" + w + "]; ";
      } else {
        var Le = n.errorPath;
        var qe = "' + " + w + " + '";
        if (n.opts._errorDataPathProperty) {
          n.errorPath = n.util.getPathExpr(n.errorPath, w, n.opts.jsonPointers);
        }
        if (Z) {
          if (O) {
            r += " delete " + g + "[" + w + "]; ";
          } else {
            r += " " + y + " = false; ";
            var _e = l;
            l = n.errSchemaPath + "/additionalProperties";
            var we = we || [];
            we.push(r);
            r = "";
            if (n.createErrors !== false) {
              r += " { keyword: 'additionalProperties' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { additionalProperty: '" + qe + "' } ";
              if (n.opts.messages !== false) {
                r += " , message: '";
                if (n.opts._errorDataPathProperty) {
                  r += "is an invalid additional property";
                } else {
                  r += "should NOT have additional properties";
                }
                r += "' ";
              }
              if (n.opts.verbose) {
                r += " , schema: false , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
              }
              r += " } ";
            } else {
              r += " {} ";
            }
            var ge = r;
            r = we.pop();
            if (!n.compositeRule && p) {
              if (n.async) {
                r += " throw new ValidationError([" + ge + "]); ";
              } else {
                r += " validate.errors = [" + ge + "]; return false; ";
              }
            } else {
              r += " var err = " + ge + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
            }
            l = _e;
            if (p) {
              r += " break; ";
            }
          }
        } else if (Y) {
          if (O == "failing") {
            r += " var " + b + " = errors;  ";
            var le = n.compositeRule;
            n.compositeRule = f.compositeRule = true;
            f.schema = z;
            f.schemaPath = n.schemaPath + ".additionalProperties";
            f.errSchemaPath = n.errSchemaPath + "/additionalProperties";
            f.errorPath = n.opts._errorDataPathProperty ? n.errorPath : n.util.getPathExpr(n.errorPath, w, n.opts.jsonPointers);
            var ve = g + "[" + w + "]";
            f.dataPathArr[Q] = w;
            var Be = n.validate(f);
            f.baseId = R;
            if (n.util.varOccurences(Be, I) < 2) {
              r += " " + n.util.varReplace(Be, I, ve) + " ";
            } else {
              r += " var " + I + " = " + ve + "; " + Be + " ";
            }
            r += " if (!" + y + ") { errors = " + b + "; if (validate.errors !== null) { if (errors) validate.errors.length = errors; else validate.errors = null; } delete " + g + "[" + w + "]; }  ";
            n.compositeRule = f.compositeRule = le;
          } else {
            f.schema = z;
            f.schemaPath = n.schemaPath + ".additionalProperties";
            f.errSchemaPath = n.errSchemaPath + "/additionalProperties";
            f.errorPath = n.opts._errorDataPathProperty ? n.errorPath : n.util.getPathExpr(n.errorPath, w, n.opts.jsonPointers);
            var ve = g + "[" + w + "]";
            f.dataPathArr[Q] = w;
            var Be = n.validate(f);
            f.baseId = R;
            if (n.util.varOccurences(Be, I) < 2) {
              r += " " + n.util.varReplace(Be, I, ve) + " ";
            } else {
              r += " var " + I + " = " + ve + "; " + Be + " ";
            }
            if (p) {
              r += " if (!" + y + ") break; ";
            }
          }
        }
        n.errorPath = Le;
      }
      if (U) {
        r += " } ";
      }
      r += " }  ";
      if (p) {
        r += " if (" + y + ") { ";
        h += "}";
      }
    }
    var K = n.opts.useDefaults && !n.compositeRule;
    if (v.length) {
      var Ee = v;
      if (Ee) {
        var Ne;
        var Ke = -1;
        var De = Ee.length - 1;
        while (Ke < De) {
          Ne = Ee[Ke += 1];
          var ze = s[Ne];
          if (n.opts.strictKeywords ? typeof ze == "object" && Object.keys(ze).length > 0 || ze === false : n.util.schemaHasRules(ze, n.RULES.all)) {
            var je = n.util.getProperty(Ne);
            var ve = g + je;
            var Je = K && ze.default !== undefined;
            f.schema = ze;
            f.schemaPath = A + je;
            f.errSchemaPath = l + "/" + n.util.escapeFragment(Ne);
            f.errorPath = n.util.getPath(n.errorPath, Ne, n.opts.jsonPointers);
            f.dataPathArr[Q] = n.util.toQuotedString(Ne);
            var Be = n.validate(f);
            f.baseId = R;
            if (n.util.varOccurences(Be, I) < 2) {
              Be = n.util.varReplace(Be, I, ve);
              var pn = ve;
            } else {
              var pn = I;
              r += " var " + I + " = " + ve + "; ";
            }
            if (Je) {
              r += " " + Be + " ";
            } else {
              if (oe && oe[Ne]) {
                r += " if ( " + pn + " === undefined ";
                if (j) {
                  r += " || ! Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(Ne) + "') ";
                }
                r += ") { " + y + " = false; ";
                var Le = n.errorPath;
                var _e = l;
                var sn = n.util.escapeQuotes(Ne);
                if (n.opts._errorDataPathProperty) {
                  n.errorPath = n.util.getPath(Le, Ne, n.opts.jsonPointers);
                }
                l = n.errSchemaPath + "/required";
                var we = we || [];
                we.push(r);
                r = "";
                if (n.createErrors !== false) {
                  r += " { keyword: 'required' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { missingProperty: '" + sn + "' } ";
                  if (n.opts.messages !== false) {
                    r += " , message: '";
                    if (n.opts._errorDataPathProperty) {
                      r += "is a required property";
                    } else {
                      r += "should have required property \\'" + sn + "\\'";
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
                var ge = r;
                r = we.pop();
                if (!n.compositeRule && p) {
                  if (n.async) {
                    r += " throw new ValidationError([" + ge + "]); ";
                  } else {
                    r += " validate.errors = [" + ge + "]; return false; ";
                  }
                } else {
                  r += " var err = " + ge + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                }
                l = _e;
                n.errorPath = Le;
                r += " } else { ";
              } else if (p) {
                r += " if ( " + pn + " === undefined ";
                if (j) {
                  r += " || ! Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(Ne) + "') ";
                }
                r += ") { " + y + " = true; } else { ";
              } else {
                r += " if (" + pn + " !== undefined ";
                if (j) {
                  r += " &&   Object.prototype.hasOwnProperty.call(" + g + ", '" + n.util.escapeQuotes(Ne) + "') ";
                }
                r += " ) { ";
              }
              r += " " + Be + " } ";
            }
          }
          if (p) {
            r += " if (" + y + ") { ";
            h += "}";
          }
        }
      }
    }
    if (E.length) {
      var Qn = E;
      if (Qn) {
        var T;
        var Gn = -1;
        var On = Qn.length - 1;
        while (Gn < On) {
          T = Qn[Gn += 1];
          var ze = F[T];
          if (n.opts.strictKeywords ? typeof ze == "object" && Object.keys(ze).length > 0 || ze === false : n.util.schemaHasRules(ze, n.RULES.all)) {
            f.schema = ze;
            f.schemaPath = n.schemaPath + ".patternProperties" + n.util.getProperty(T);
            f.errSchemaPath = n.errSchemaPath + "/patternProperties/" + n.util.escapeFragment(T);
            if (j) {
              r += " " + M + " = " + M + " || Object.keys(" + g + "); for (var " + C + "=0; " + C + "<" + M + ".length; " + C + "++) { var " + w + " = " + M + "[" + C + "]; ";
            } else {
              r += " for (var " + w + " in " + g + ") { ";
            }
            r += " if (" + n.usePattern(T) + ".test(" + w + ")) { ";
            f.errorPath = n.util.getPathExpr(n.errorPath, w, n.opts.jsonPointers);
            var ve = g + "[" + w + "]";
            f.dataPathArr[Q] = w;
            var Be = n.validate(f);
            f.baseId = R;
            if (n.util.varOccurences(Be, I) < 2) {
              r += " " + n.util.varReplace(Be, I, ve) + " ";
            } else {
              r += " var " + I + " = " + ve + "; " + Be + " ";
            }
            if (p) {
              r += " if (!" + y + ") break; ";
            }
            r += " } ";
            if (p) {
              r += " else " + y + " = true; ";
            }
            r += " }  ";
            if (p) {
              r += " if (" + y + ") { ";
              h += "}";
            }
          }
        }
      }
    }
    if (p) {
      r += " " + h + " if (" + b + " == errors) {";
    }
    return r;
  };
});
