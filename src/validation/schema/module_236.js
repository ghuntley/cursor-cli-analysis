var xrn = he((NVt, Irn) => {
  var kC = Irn.exports = function (e, n, t) {
    if (typeof n == "function") {
      t = n;
      n = {};
    }
    t = n.cb || t;
    var a = typeof t == "function" ? t : t.pre || function () {};
    var r = t.post || function () {};
    ghe(n, a, r, e, "", e);
  };
  kC.keywords = {
    additionalItems: true,
    items: true,
    contains: true,
    additionalProperties: true,
    propertyNames: true,
    not: true
  };
  kC.arrayKeywords = {
    items: true,
    allOf: true,
    anyOf: true,
    oneOf: true
  };
  kC.propsKeywords = {
    definitions: true,
    properties: true,
    patternProperties: true,
    dependencies: true
  };
  kC.skipKeywords = {
    default: true,
    enum: true,
    const: true,
    required: true,
    maximum: true,
    minimum: true,
    exclusiveMaximum: true,
    exclusiveMinimum: true,
    multipleOf: true,
    maxLength: true,
    minLength: true,
    pattern: true,
    format: true,
    maxItems: true,
    minItems: true,
    uniqueItems: true,
    maxProperties: true,
    minProperties: true
  };
  function ghe(e, n, t, a, r, o, c, s, A, l) {
    if (a && typeof a == "object" && !Array.isArray(a)) {
      n(a, r, o, c, s, A, l);
      for (var p in a) {
        var g = a[p];
        if (Array.isArray(g)) {
          if (p in kC.arrayKeywords) {
            for (var b = 0; b < g.length; b++) {
              ghe(e, n, t, g[b], r + "/" + p + "/" + b, o, r, p, a, b);
            }
          }
        } else if (p in kC.propsKeywords) {
          if (g && typeof g == "object") {
            for (var f in g) {
              ghe(e, n, t, g[f], r + "/" + p + "/" + irt(f), o, r, p, a, f);
            }
          }
        } else if (p in kC.keywords || e.allKeys && !(p in kC.skipKeywords)) {
          ghe(e, n, t, g, r + "/" + p, o, r, p, a);
        }
      }
      t(a, r, o, c, s, A, l);
    }
  }
  function irt(e) {
    return e.replace(/~/g, "~0").replace(/\//g, "~1");
  }
});
