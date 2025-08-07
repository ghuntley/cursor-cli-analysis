var MFe = he((qVt, Mrn) => {
  Mrn.exports = function e(n, t, a) {
    var r = "";
    var o = n.schema.$async === true;
    var c = n.util.schemaHasRulesExcept(n.schema, n.RULES.all, "$ref");
    var s = n.self._getId(n.schema);
    if (n.opts.strictKeywords) {
      var A = n.util.schemaUnknownRules(n.schema, n.RULES.keywords);
      if (A) {
        var l = "unknown keyword: " + A;
        if (n.opts.strictKeywords === "log") {
          n.logger.warn(l);
        } else {
          throw new Error(l);
        }
      }
    }
    if (n.isTop) {
      r += " var validate = ";
      if (o) {
        n.async = true;
        r += "async ";
      }
      r += "function(data, dataPath, parentData, parentDataProperty, rootData) { 'use strict'; ";
      if (s && (n.opts.sourceCode || n.opts.processCode)) {
        r += " " + ("/*# sourceURL=" + s + " */") + " ";
      }
    }
    if (typeof n.schema == "boolean" || !c && !n.schema.$ref) {
      var t = "false schema";
      var p = n.level;
      var g = n.dataLevel;
      var b = n.schema[t];
      var f = n.schemaPath + n.util.getProperty(t);
      var h = n.errSchemaPath + "/" + t;
      var v = !n.opts.allErrors;
      var z;
      var y = "data" + (g || "");
      var M = "valid" + p;
      if (n.schema === false) {
        if (n.isTop) {
          v = true;
        } else {
          r += " var " + M + " = false; ";
        }
        var w = w || [];
        w.push(r);
        r = "";
        if (n.createErrors !== false) {
          r += " { keyword: '" + (z || "false schema") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(h) + " , params: {} ";
          if (n.opts.messages !== false) {
            r += " , message: 'boolean schema is false' ";
          }
          if (n.opts.verbose) {
            r += " , schema: false , parentSchema: validate.schema" + n.schemaPath + " , data: " + y + " ";
          }
          r += " } ";
        } else {
          r += " {} ";
        }
        var C = r;
        r = w.pop();
        if (!n.compositeRule && v) {
          if (n.async) {
            r += " throw new ValidationError([" + C + "]); ";
          } else {
            r += " validate.errors = [" + C + "]; return false; ";
          }
        } else {
          r += " var err = " + C + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        }
      } else if (n.isTop) {
        if (o) {
          r += " return data; ";
        } else {
          r += " validate.errors = null; return true; ";
        }
      } else {
        r += " var " + M + " = true; ";
      }
      if (n.isTop) {
        r += " }; return validate; ";
      }
      return r;
    }
    if (n.isTop) {
      var Q = n.isTop;
      var p = n.level = 0;
      var g = n.dataLevel = 0;
      var y = "data";
      n.rootId = n.resolve.fullPath(n.self._getId(n.root.schema));
      n.baseId = n.baseId || n.rootId;
      delete n.isTop;
      n.dataPathArr = [""];
      if (n.schema.default !== undefined && n.opts.useDefaults && n.opts.strictDefaults) {
        var I = "default is ignored in the schema root";
        if (n.opts.strictDefaults === "log") {
          n.logger.warn(I);
        } else {
          throw new Error(I);
        }
      }
      r += " var vErrors = null; ";
      r += " var errors = 0;     ";
      r += " if (rootData === undefined) rootData = data; ";
    } else {
      var {
        level: p,
        dataLevel: g
      } = n;
      var y = "data" + (g || "");
      if (s) {
        n.baseId = n.resolve.url(n.baseId, s);
      }
      if (o && !n.async) {
        throw new Error("async schema in sync schema");
      }
      r += " var errs_" + p + " = errors;";
    }
    var M = "valid" + p;
    var v = !n.opts.allErrors;
    var F = "";
    var E = "";
    var z;
    var U = n.schema.type;
    var Z = Array.isArray(U);
    if (U && n.opts.nullable && n.schema.nullable === true) {
      if (Z) {
        if (U.indexOf("null") == -1) {
          U = U.concat("null");
        }
      } else if (U != "null") {
        U = [U, "null"];
        Z = true;
      }
    }
    if (Z && U.length == 1) {
      U = U[0];
      Z = false;
    }
    if (n.schema.$ref && c) {
      if (n.opts.extendRefs == "fail") {
        throw new Error("$ref: validation keywords used in schema at path \"" + n.errSchemaPath + "\" (see option extendRefs)");
      } else if (n.opts.extendRefs !== true) {
        c = false;
        n.logger.warn("$ref: keywords ignored in schema at path \"" + n.errSchemaPath + "\"");
      }
    }
    if (n.schema.$comment && n.opts.$comment) {
      r += " " + n.RULES.all.$comment.code(n, "$comment");
    }
    if (U) {
      if (n.opts.coerceTypes) {
        var Y = n.util.coerceToTypes(n.opts.coerceTypes, U);
      }
      var O = n.RULES.types[U];
      if (Y || Z || O === true || O && !ze(O)) {
        var f = n.schemaPath + ".type";
        var h = n.errSchemaPath + "/type";
        var f = n.schemaPath + ".type";
        var h = n.errSchemaPath + "/type";
        var H = Z ? "checkDataTypes" : "checkDataType";
        r += " if (" + n.util[H](U, y, n.opts.strictNumbers, true) + ") { ";
        if (Y) {
          var j = "dataType" + p;
          var R = "coerced" + p;
          r += " var " + j + " = typeof " + y + "; var " + R + " = undefined; ";
          if (n.opts.coerceTypes == "array") {
            r += " if (" + j + " == 'object' && Array.isArray(" + y + ") && " + y + ".length == 1) { " + y + " = " + y + "[0]; " + j + " = typeof " + y + "; if (" + n.util.checkDataType(n.schema.type, y, n.opts.strictNumbers) + ") " + R + " = " + y + "; } ";
          }
          r += " if (" + R + " !== undefined) ; ";
          var V = Y;
          if (V) {
            var oe;
            var te = -1;
            var de = V.length - 1;
            while (te < de) {
              oe = V[te += 1];
              if (oe == "string") {
                r += " else if (" + j + " == 'number' || " + j + " == 'boolean') " + R + " = '' + " + y + "; else if (" + y + " === null) " + R + " = ''; ";
              } else if (oe == "number" || oe == "integer") {
                r += " else if (" + j + " == 'boolean' || " + y + " === null || (" + j + " == 'string' && " + y + " && " + y + " == +" + y + " ";
                if (oe == "integer") {
                  r += " && !(" + y + " % 1)";
                }
                r += ")) " + R + " = +" + y + "; ";
              } else if (oe == "boolean") {
                r += " else if (" + y + " === 'false' || " + y + " === 0 || " + y + " === null) " + R + " = false; else if (" + y + " === 'true' || " + y + " === 1) " + R + " = true; ";
              } else if (oe == "null") {
                r += " else if (" + y + " === '' || " + y + " === 0 || " + y + " === false) " + R + " = null; ";
              } else if (n.opts.coerceTypes == "array" && oe == "array") {
                r += " else if (" + j + " == 'string' || " + j + " == 'number' || " + j + " == 'boolean' || " + y + " == null) " + R + " = [" + y + "]; ";
              }
            }
          }
          r += " else {   ";
          var w = w || [];
          w.push(r);
          r = "";
          if (n.createErrors !== false) {
            r += " { keyword: '" + (z || "type") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(h) + " , params: { type: '";
            if (Z) {
              r += "" + U.join(",");
            } else {
              r += "" + U;
            }
            r += "' } ";
            if (n.opts.messages !== false) {
              r += " , message: 'should be ";
              if (Z) {
                r += "" + U.join(",");
              } else {
                r += "" + U;
              }
              r += "' ";
            }
            if (n.opts.verbose) {
              r += " , schema: validate.schema" + f + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + y + " ";
            }
            r += " } ";
          } else {
            r += " {} ";
          }
          var C = r;
          r = w.pop();
          if (!n.compositeRule && v) {
            if (n.async) {
              r += " throw new ValidationError([" + C + "]); ";
            } else {
              r += " validate.errors = [" + C + "]; return false; ";
            }
          } else {
            r += " var err = " + C + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
          r += " } if (" + R + " !== undefined) {  ";
          var Ne = g ? "data" + (g - 1 || "") : "parentData";
          var me = g ? n.dataPathArr[g] : "parentDataProperty";
          r += " " + y + " = " + R + "; ";
          if (!g) {
            r += "if (" + Ne + " !== undefined)";
          }
          r += " " + Ne + "[" + me + "] = " + R + "; } ";
        } else {
          var w = w || [];
          w.push(r);
          r = "";
          if (n.createErrors !== false) {
            r += " { keyword: '" + (z || "type") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(h) + " , params: { type: '";
            if (Z) {
              r += "" + U.join(",");
            } else {
              r += "" + U;
            }
            r += "' } ";
            if (n.opts.messages !== false) {
              r += " , message: 'should be ";
              if (Z) {
                r += "" + U.join(",");
              } else {
                r += "" + U;
              }
              r += "' ";
            }
            if (n.opts.verbose) {
              r += " , schema: validate.schema" + f + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + y + " ";
            }
            r += " } ";
          } else {
            r += " {} ";
          }
          var C = r;
          r = w.pop();
          if (!n.compositeRule && v) {
            if (n.async) {
              r += " throw new ValidationError([" + C + "]); ";
            } else {
              r += " validate.errors = [" + C + "]; return false; ";
            }
          } else {
            r += " var err = " + C + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
          }
        }
        r += " } ";
      }
    }
    if (n.schema.$ref && !c) {
      r += " " + n.RULES.all.$ref.code(n, "$ref") + " ";
      if (v) {
        r += " } if (errors === ";
        if (Q) {
          r += "0";
        } else {
          r += "errs_" + p;
        }
        r += ") { ";
        E += "}";
      }
    } else {
      var be = n.RULES;
      if (be) {
        var O;
        var ne = -1;
        var T = be.length - 1;
        while (ne < T) {
          O = be[ne += 1];
          if (ze(O)) {
            if (O.type) {
              r += " if (" + n.util.checkDataType(O.type, y, n.opts.strictNumbers) + ") { ";
            }
            if (n.opts.useDefaults) {
              if (O.type == "object" && n.schema.properties) {
                var b = n.schema.properties;
                var ee = Object.keys(b);
                var Ge = ee;
                if (Ge) {
                  var Le;
                  var qe = -1;
                  var _e = Ge.length - 1;
                  while (qe < _e) {
                    Le = Ge[qe += 1];
                    var we = b[Le];
                    if (we.default !== undefined) {
                      var ge = y + n.util.getProperty(Le);
                      if (n.compositeRule) {
                        if (n.opts.strictDefaults) {
                          var I = "default is ignored for: " + ge;
                          if (n.opts.strictDefaults === "log") {
                            n.logger.warn(I);
                          } else {
                            throw new Error(I);
                          }
                        }
                      } else {
                        r += " if (" + ge + " === undefined ";
                        if (n.opts.useDefaults == "empty") {
                          r += " || " + ge + " === null || " + ge + " === '' ";
                        }
                        r += " ) " + ge + " = ";
                        if (n.opts.useDefaults == "shared") {
                          r += " " + n.useDefault(we.default) + " ";
                        } else {
                          r += " " + JSON.stringify(we.default) + " ";
                        }
                        r += "; ";
                      }
                    }
                  }
                }
              } else if (O.type == "array" && Array.isArray(n.schema.items)) {
                var le = n.schema.items;
                if (le) {
                  var we;
                  var te = -1;
                  var ve = le.length - 1;
                  while (te < ve) {
                    we = le[te += 1];
                    if (we.default !== undefined) {
                      var ge = y + "[" + te + "]";
                      if (n.compositeRule) {
                        if (n.opts.strictDefaults) {
                          var I = "default is ignored for: " + ge;
                          if (n.opts.strictDefaults === "log") {
                            n.logger.warn(I);
                          } else {
                            throw new Error(I);
                          }
                        }
                      } else {
                        r += " if (" + ge + " === undefined ";
                        if (n.opts.useDefaults == "empty") {
                          r += " || " + ge + " === null || " + ge + " === '' ";
                        }
                        r += " ) " + ge + " = ";
                        if (n.opts.useDefaults == "shared") {
                          r += " " + n.useDefault(we.default) + " ";
                        } else {
                          r += " " + JSON.stringify(we.default) + " ";
                        }
                        r += "; ";
                      }
                    }
                  }
                }
              }
            }
            var Be = O.rules;
            if (Be) {
              var K;
              var Ee = -1;
              var Ke = Be.length - 1;
              while (Ee < Ke) {
                K = Be[Ee += 1];
                if (je(K)) {
                  var De = K.code(n, K.keyword, O.type);
                  if (De) {
                    r += " " + De + " ";
                    if (v) {
                      F += "}";
                    }
                  }
                }
              }
            }
            if (v) {
              r += " " + F + " ";
              F = "";
            }
            if (O.type) {
              r += " } ";
              if (U && U === O.type && !Y) {
                r += " else { ";
                var f = n.schemaPath + ".type";
                var h = n.errSchemaPath + "/type";
                var w = w || [];
                w.push(r);
                r = "";
                if (n.createErrors !== false) {
                  r += " { keyword: '" + (z || "type") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(h) + " , params: { type: '";
                  if (Z) {
                    r += "" + U.join(",");
                  } else {
                    r += "" + U;
                  }
                  r += "' } ";
                  if (n.opts.messages !== false) {
                    r += " , message: 'should be ";
                    if (Z) {
                      r += "" + U.join(",");
                    } else {
                      r += "" + U;
                    }
                    r += "' ";
                  }
                  if (n.opts.verbose) {
                    r += " , schema: validate.schema" + f + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + y + " ";
                  }
                  r += " } ";
                } else {
                  r += " {} ";
                }
                var C = r;
                r = w.pop();
                if (!n.compositeRule && v) {
                  if (n.async) {
                    r += " throw new ValidationError([" + C + "]); ";
                  } else {
                    r += " validate.errors = [" + C + "]; return false; ";
                  }
                } else {
                  r += " var err = " + C + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
                }
                r += " } ";
              }
            }
            if (v) {
              r += " if (errors === ";
              if (Q) {
                r += "0";
              } else {
                r += "errs_" + p;
              }
              r += ") { ";
              E += "}";
            }
          }
        }
      }
    }
    if (v) {
      r += " " + E + " ";
    }
    if (Q) {
      if (o) {
        r += " if (errors === 0) return data;           ";
        r += " else throw new ValidationError(vErrors); ";
      } else {
        r += " validate.errors = vErrors; ";
        r += " return errors === 0;       ";
      }
      r += " }; return validate;";
    } else {
      r += " var " + M + " = errors === errs_" + p + ";";
    }
    function ze(pn) {
      var sn = pn.rules;
      for (var Qn = 0; Qn < sn.length; Qn++) {
        if (je(sn[Qn])) {
          return true;
        }
      }
    }
    function je(pn) {
      return n.schema[pn.keyword] !== undefined || pn.implements && Je(pn);
    }
    function Je(pn) {
      var sn = pn.implements;
      for (var Qn = 0; Qn < sn.length; Qn++) {
        if (n.schema[sn[Qn]] !== undefined) {
          return true;
        }
      }
    }
    return r;
  };
});
