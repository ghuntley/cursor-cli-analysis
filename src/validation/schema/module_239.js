var LFe = he((MVt, Lrn) => {
  Lrn.exports = function (e, n) {
    if (!n) {
      n = {};
    }
    if (typeof n === "function") {
      n = {
        cmp: n
      };
    }
    var t = typeof n.cycles === "boolean" ? n.cycles : false;
    var a = n.cmp && function (o) {
      return function (c) {
        return function (s, A) {
          var l = {
            key: s,
            value: c[s]
          };
          var p = {
            key: A,
            value: c[A]
          };
          return o(l, p);
        };
      };
    }(n.cmp);
    var r = [];
    return function o(c) {
      if (c && c.toJSON && typeof c.toJSON === "function") {
        c = c.toJSON();
      }
      if (c === undefined) {
        return;
      }
      if (typeof c == "number") {
        if (isFinite(c)) {
          return "" + c;
        } else {
          return "null";
        }
      }
      if (typeof c !== "object") {
        return JSON.stringify(c);
      }
      var s;
      var A;
      if (Array.isArray(c)) {
        A = "[";
        for (s = 0; s < c.length; s++) {
          if (s) {
            A += ",";
          }
          A += o(c[s]) || "null";
        }
        return A + "]";
      }
      if (c === null) {
        return "null";
      }
      if (r.indexOf(c) !== -1) {
        if (t) {
          return JSON.stringify("__cycle__");
        }
        throw new TypeError("Converting circular structure to JSON");
      }
      var l = r.push(c) - 1;
      var p = Object.keys(c).sort(a && a(c));
      A = "";
      for (s = 0; s < p.length; s++) {
        var g = p[s];
        var b = o(c[g]);
        if (!b) {
          continue;
        }
        if (A) {
          A += ",";
        }
        A += JSON.stringify(g) + ":" + b;
      }
      r.splice(l, 1);
      return "{" + A + "}";
    }(e);
  };
});
