var Bon = he((TVt, won) => {
  won.exports = function e(n, t, a) {
    var r = " ";
    var o = n.level;
    var c = n.dataLevel;
    var s = n.schema[t];
    var A = n.schemaPath + n.util.getProperty(t);
    var l = n.errSchemaPath + "/" + t;
    var p = !n.opts.allErrors;
    var g = "data" + (c || "");
    var b = "valid" + o;
    var f = "errs__" + o;
    var h = n.util.copy(n);
    h.level++;
    var y = "valid" + h.level;
    var w = n.schema.then;
    var C = n.schema.else;
    var Q = w !== undefined && (n.opts.strictKeywords ? typeof w == "object" && Object.keys(w).length > 0 || w === false : n.util.schemaHasRules(w, n.RULES.all));
    var I = C !== undefined && (n.opts.strictKeywords ? typeof C == "object" && Object.keys(C).length > 0 || C === false : n.util.schemaHasRules(C, n.RULES.all));
    var M = h.baseId;
    if (Q || I) {
      var v;
      h.createErrors = false;
      h.schema = s;
      h.schemaPath = A;
      h.errSchemaPath = l;
      r += " var " + f + " = errors; var " + b + " = true;  ";
      var F = n.compositeRule;
      n.compositeRule = h.compositeRule = true;
      r += "  " + n.validate(h) + " ";
      h.baseId = M;
      h.createErrors = true;
      r += "  errors = " + f + "; if (vErrors !== null) { if (" + f + ") vErrors.length = " + f + "; else vErrors = null; }  ";
      n.compositeRule = h.compositeRule = F;
      if (Q) {
        r += " if (" + y + ") {  ";
        h.schema = n.schema.then;
        h.schemaPath = n.schemaPath + ".then";
        h.errSchemaPath = n.errSchemaPath + "/then";
        r += "  " + n.validate(h) + " ";
        h.baseId = M;
        r += " " + b + " = " + y + "; ";
        if (Q && I) {
          v = "ifClause" + o;
          r += " var " + v + " = 'then'; ";
        } else {
          v = "'then'";
        }
        r += " } ";
        if (I) {
          r += " else { ";
        }
      } else {
        r += " if (!" + y + ") { ";
      }
      if (I) {
        h.schema = n.schema.else;
        h.schemaPath = n.schemaPath + ".else";
        h.errSchemaPath = n.errSchemaPath + "/else";
        r += "  " + n.validate(h) + " ";
        h.baseId = M;
        r += " " + b + " = " + y + "; ";
        if (Q && I) {
          v = "ifClause" + o;
          r += " var " + v + " = 'else'; ";
        } else {
          v = "'else'";
        }
        r += " } ";
      }
      r += " if (!" + b + ") {   var err =   ";
      if (n.createErrors !== false) {
        r += " { keyword: 'if' , dataPath: (dataPath || '') + " + n.errorPath + " , schemaPath: " + n.util.toQuotedString(l) + " , params: { failingKeyword: " + v + " } ";
        if (n.opts.messages !== false) {
          r += ` , message: 'should match "' + ${v} + '" schema' `;
        }
        if (n.opts.verbose) {
          r += " , schema: validate.schema" + A + " , parentSchema: validate.schema" + n.schemaPath + " , data: " + g + " ";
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
      r += " }   ";
      if (p) {
        r += " else { ";
      }
    } else if (p) {
      r += " if (true) { ";
    }
    return r;
  };
});
