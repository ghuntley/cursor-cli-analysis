var tcn = he((dea, ncn) => {
  ncn.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var g;
    var b = "data" + (c || "");
    var f = "valid" + o;
    var h = "errs__" + o;
    var y = n.opts.$data && s && s.$data;
    var w;
    if (y) {
      r += " var schema" + o + " = " + n.util.getData(s.$data, c, n.dataPathArr) + "; ";
      w = "schema" + o;
    } else {
      w = s;
    }
    var C = this;
    var Q = "definition" + o;
    var I = C.definition;
    var M = "";
    var v;
    var F;
    var E;
    var z;
    var U;
    if (y && I.$data) {
      U = "keywordValidate" + o;
      var Z = I.validateSchema;
      r += " var " + Q + " = RULES.custom['" + t + "'].definition; var " + U + " = " + Q + ".validate;";
    } else {
      z = n.useCustomRule(C, s, n.schema, n);
      if (!z) {
        return;
      }
      w = "validate.schema" + A;
      U = z.code;
      v = I.compile;
      F = I.inline;
      E = I.macro;
    }
    var Y = U + ".errors";
    var O = "i" + o;
    var H = "ruleErr" + o;
    var j = I.async;
    if (j && !n.async) {
      throw new Error("async keyword in sync schema");
    }
    if (!F && !E) {
      r += "" + Y + " = null;";
    }
    r += "var " + h + " = errors;var " + f + ";";
    if (y && I.$data) {
      M += "}";
      r += " if (" + w + " === undefined) { " + f + " = true; } else { ";
      if (Z) {
        M += "}";
        r += " " + f + " = " + Q + ".validateSchema(" + w + "); if (" + f + ") { ";
      }
    }
    if (F) {
      if (I.statements) {
        r += " " + z.validate + " ";
      } else {
        r += " " + f + " = " + z.validate + "; ";
      }
    } else if (E) {
      var R = n.util.copy(n);
      var M = "";
      R.level++;
      var V = "valid" + R.level;
      R.schema = z.validate;
      R.schemaPath = "";
      var oe = n.compositeRule;
      n.compositeRule = R.compositeRule = true;
      var te = n.validate(R).replace(/validate\.schema/g, U);
      n.compositeRule = R.compositeRule = oe;
      r += " " + te;
    } else {
      var de = de || [];
      de.push(r);
      r = "";
      r += "  " + U + ".call( ";
      if (n.opts.passContext) {
        r += "this";
      } else {
        r += "self";
      }
      if (v || I.schema === false) {
        r += " , " + b + " ";
      } else {
        r += " , " + w + " , " + b + " , validate.schema" + n.schemaPath + " ";
      }
      r += " , (dataPath || '')";
      if (n.errorPath != "\"\"") {
        r += " + " + n.errorPath;
      }
      var Ne = c ? "data" + (c - 1 || "") : "parentData";
      var me = c ? n.dataPathArr[c] : "parentDataProperty";
      r += " , " + Ne + " , " + me + " , rootData )  ";
      var be = r;
      r = de.pop();
      if (I.errors === false) {
        r += " " + f + " = ";
        if (j) {
          r += "await ";
        }
        r += "" + be + "; ";
      } else if (j) {
        Y = "customErrors" + o;
        r += " var " + Y + " = null; try { " + f + " = await " + be + "; } catch (e) { " + f + " = false; if (e instanceof ValidationError) " + Y + " = e.errors; else throw e; } ";
      } else {
        r += " " + Y + " = null; " + f + " = " + be + "; ";
      }
    }
    if (I.modifying) {
      r += " if (" + Ne + ") " + b + " = " + Ne + "[" + me + "];";
    }
    r += "" + M;
    if (I.valid) {
      if (p) {
        r += " if (true) { ";
      }
    } else {
      r += " if ( ";
      if (I.valid === undefined) {
        r += " !";
        if (E) {
          r += "" + V;
        } else {
          r += "" + f;
        }
      } else {
        r += " " + !I.valid + " ";
      }
      r += ") { ";
      g = C.keyword;
      var de = de || [];
      de.push(r);
      r = "";
      var de = de || [];
      de.push(r);
      r = "";
      if (n.createErrors !== false) {
        r += " { keyword: '" + (g || "custom") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { keyword: '" + C.keyword + "' } ";
        if (n.opts.messages !== false) {
          r += ` , message: 'should pass "${C.keyword}" keyword validation' `;
        }
        if (n.opts.verbose) {
          r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + b + " ";
        }
        r += " } ";
      } else {
        r += " {} ";
      }
      var ne = r;
      r = de.pop();
      if (!n.compositeRule && p) {
        if (n.async) {
          r += " throw new ValidationError([" + ne + "]); ";
        } else {
          r += " validate.errors = [" + ne + "]; return false; ";
        }
      } else {
        r += " var err = " + ne + ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
      }
      var T = r;
      r = de.pop();
      if (F) {
        if (I.errors) {
          if (I.errors != "full") {
            r += "  for (var " + O + "=" + h + "; " + O + "<errors; " + O + "++) { var " + H + " = vErrors[" + O + "]; if (" + H + ".dataPath === undefined) " + H + ".dataPath = (dataPath || '') + " + n.errorPath + "; if (" + H + ".schemaPath === undefined) { " + H + ".schemaPath = \"" + l + "\"; } ";
            if (n.opts.verbose) {
              r += " " + H + ".schema = " + w + "; " + H + ".data = " + b + "; ";
            }
            r += " } ";
          }
        } else if (I.errors === false) {
          r += " " + T + " ";
        } else {
          r += " if (" + h + " == errors) { " + T + " } else {  for (var " + O + "=" + h + "; " + O + "<errors; " + O + "++) { var " + H + " = vErrors[" + O + "]; if (" + H + ".dataPath === undefined) " + H + ".dataPath = (dataPath || '') + " + n.errorPath + "; if (" + H + ".schemaPath === undefined) { " + H + ".schemaPath = \"" + l + "\"; } ";
          if (n.opts.verbose) {
            r += " " + H + ".schema = " + w + "; " + H + ".data = " + b + "; ";
          }
          r += " } } ";
        }
      } else if (E) {
        r += "   var err =   ";
        if (n.createErrors !== false) {
          r += " { keyword: '" + (g || "custom") + "' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { keyword: '" + C.keyword + "' } ";
          if (n.opts.messages !== false) {
            r += ` , message: 'should pass "${C.keyword}" keyword validation' `;
          }
          if (n.opts.verbose) {
            r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + b + " ";
          }
          r += " } ";
        } else {
          r += " {} ";
        }
        r += ";  if (vErrors === null) vErrors = [err]; else vErrors.push(err); errors++; ";
        if (!n.compositeRule && p) {
          if (n.async) {
            r += " throw new ValidationError(vErrors); ";
          } else {
            r += " validate.errors = vErrors; return false; ";
          }
        }
      } else if (I.errors === false) {
        r += " " + T + " ";
      } else {
        r += " if (Array.isArray(" + Y + ")) { if (vErrors === null) vErrors = " + Y + "; else vErrors = vErrors.concat(" + Y + "); errors = vErrors.length;  for (var " + O + "=" + h + "; " + O + "<errors; " + O + "++) { var " + H + " = vErrors[" + O + "]; if (" + H + ".dataPath === undefined) " + H + ".dataPath = (dataPath || '') + " + n.errorPath + ";  " + H + ".schemaPath = \"" + l + "\";  ";
        if (n.opts.verbose) {
          r += " " + H + ".schema = " + w + "; " + H + ".data = " + b + "; ";
        }
        r += " } } else { " + T + " } ";
      }
      r += " } ";
      if (p) {
        r += " else { ";
      }
    }
    return r;
  };
});
