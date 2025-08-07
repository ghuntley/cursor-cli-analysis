var r6 = he((FVt, Ern) => {
  Ern.exports = {
    copy: Uit,
    checkDataType: _Fe,
    checkDataTypes: Sit,
    coerceToTypes: zit,
    toHash: kFe,
    getProperty: EFe,
    escapeQuotes: QFe,
    equal: dhe(),
    ucs2length: _rn(),
    varOccurences: Yit,
    varReplace: Oit,
    schemaHasRules: Zit,
    schemaHasRulesExcept: Jit,
    schemaUnknownRules: Kit,
    toQuotedString: CFe,
    getPathExpr: Pit,
    getPath: Tit,
    getData: Vit,
    unescapeFragment: ert,
    unescapeJsonPointer: xFe,
    escapeFragment: nrt,
    escapeJsonPointer: IFe
  };
  function Uit(e, n) {
    n = n || {};
    for (var t in e) {
      n[t] = e[t];
    }
    return n;
  }
  function _Fe(e, n, t, a) {
    var r = a ? " !== " : " === ";
    var o = a ? " || " : " && ";
    var c = a ? "!" : "";
    var s = a ? "" : "!";
    switch (e) {
      case "null":
        return n + r + "null";
      case "array":
        return c + "Array.isArray(" + n + ")";
      case "object":
        return "(" + c + n + o + "typeof " + n + r + "\"object\"" + o + s + "Array.isArray(" + n + "))";
      case "integer":
        return "(typeof " + n + r + "\"number\"" + o + s + "(" + n + " % 1)" + o + n + r + n + (t ? o + c + "isFinite(" + n + ")" : "") + ")";
      case "number":
        return "(typeof " + n + r + "\"" + e + "\"" + (t ? o + c + "isFinite(" + n + ")" : "") + ")";
      default:
        return "typeof " + n + r + "\"" + e + "\"";
    }
  }
  function Sit(e, n, t) {
    switch (e.length) {
      case 1:
        return _Fe(e[0], n, t, true);
      default:
        var a = "";
        var r = kFe(e);
        if (r.array && r.object) {
          a = r.null ? "(" : "(!" + n + " || ";
          a += "typeof " + n + " !== \"object\")";
          delete r.null;
          delete r.array;
          delete r.object;
        }
        if (r.number) {
          delete r.integer;
        }
        for (var o in r) {
          a += (a ? " && " : "") + _Fe(o, n, t, true);
        }
        return a;
    }
  }
  var Crn = kFe(["string", "number", "integer", "boolean", "null"]);
  function zit(e, n) {
    if (Array.isArray(n)) {
      var t = [];
      for (var a = 0; a < n.length; a++) {
        var r = n[a];
        if (Crn[r]) {
          t[t.length] = r;
        } else if (e === "array" && r === "array") {
          t[t.length] = r;
        }
      }
      if (t.length) {
        return t;
      }
    } else if (Crn[n]) {
      return [n];
    } else if (e === "array" && n === "array") {
      return ["array"];
    }
  }
  function kFe(e) {
    var n = {};
    for (var t = 0; t < e.length; t++) {
      n[e[t]] = true;
    }
    return n;
  }
  var Rit = /^[a-z$_][a-z$_0-9]*$/i;
  var Hit = /'|\\/g;
  function EFe(e) {
    if (typeof e == "number") {
      return "[" + e + "]";
    } else if (Rit.test(e)) {
      return "." + e;
    } else {
      return "['" + QFe(e) + "']";
    }
  }
  function QFe(e) {
    return e.replace(Hit, "\\$&").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\f/g, "\\f").replace(/\t/g, "\\t");
  }
  function Yit(e, n) {
    n += "[^0-9]";
    var t = e.match(new RegExp(n, "g"));
    if (t) {
      return t.length;
    } else {
      return 0;
    }
  }
  function Oit(e, n, t) {
    n += "([^0-9])";
    t = t.replace(/\$/g, "$$$$");
    return e.replace(new RegExp(n, "g"), t + "$1");
  }
  function Zit(e, n) {
    if (typeof e == "boolean") {
      return !e;
    }
    for (var t in e) {
      if (n[t]) {
        return true;
      }
    }
  }
  function Jit(e, n, t) {
    if (typeof e == "boolean") {
      return !e && t != "not";
    }
    for (var a in e) {
      if (a != t && n[a]) {
        return true;
      }
    }
  }
  function Kit(e, n) {
    if (typeof e == "boolean") {
      return;
    }
    for (var t in e) {
      if (!n[t]) {
        return t;
      }
    }
  }
  function CFe(e) {
    return "'" + QFe(e) + "'";
  }
  function Pit(e, n, t, a) {
    var r = t ? "'/' + " + n + (a ? "" : ".replace(/~/g, '~0').replace(/\\//g, '~1')") : a ? "'[' + " + n + " + ']'" : "'[\\'' + " + n + " + '\\']'";
    return krn(e, r);
  }
  function Tit(e, n, t) {
    var a = t ? CFe("/" + IFe(n)) : CFe(EFe(n));
    return krn(e, a);
  }
  var Wit = /^\/(?:[^~]|~0|~1)*$/;
  var Xit = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;
  function Vit(e, n, t) {
    var a;
    var r;
    var o;
    var c;
    if (e === "") {
      return "rootData";
    }
    if (e[0] == "/") {
      if (!Wit.test(e)) {
        throw new Error("Invalid JSON-pointer: " + e);
      }
      r = e;
      o = "rootData";
    } else {
      c = e.match(Xit);
      if (!c) {
        throw new Error("Invalid JSON-pointer: " + e);
      }
      a = +c[1];
      r = c[2];
      if (r == "#") {
        if (a >= n) {
          throw new Error("Cannot access property/index " + a + " levels up, current level is " + n);
        }
        return t[n - a];
      }
      if (a > n) {
        throw new Error("Cannot access data " + a + " levels up, current level is " + n);
      }
      o = "data" + (n - a || "");
      if (!r) {
        return o;
      }
    }
    var s = o;
    var A = r.split("/");
    for (var l = 0; l < A.length; l++) {
      var p = A[l];
      if (p) {
        o += EFe(xFe(p));
        s += " && " + o;
      }
    }
    return s;
  }
  function krn(e, n) {
    if (e == "\"\"") {
      return n;
    }
    return (e + " + " + n).replace(/([^\\])' \+ '/g, "$1");
  }
  function ert(e) {
    return xFe(decodeURIComponent(e));
  }
  function nrt(e) {
    return encodeURIComponent(IFe(e));
  }
  function IFe(e) {
    return e.replace(/~/g, "~0").replace(/\//g, "~1");
  }
  function xFe(e) {
    return e.replace(/~1/g, "/").replace(/~0/g, "~");
  }
});
