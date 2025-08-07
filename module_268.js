var Kon = he((pea, Jon) => {
  var Zon = Oon();
  var RFe = r6().toHash;
  Jon.exports = function e() {
    var n = [{
      type: "number",
      rules: [{
        maximum: ["exclusiveMaximum"]
      }, {
        minimum: ["exclusiveMinimum"]
      }, "multipleOf", "format"]
    }, {
      type: "string",
      rules: ["maxLength", "minLength", "pattern", "format"]
    }, {
      type: "array",
      rules: ["maxItems", "minItems", "items", "contains", "uniqueItems"]
    }, {
      type: "object",
      rules: ["maxProperties", "minProperties", "required", "dependencies", "propertyNames", {
        properties: ["additionalProperties", "patternProperties"]
      }]
    }, {
      rules: ["$ref", "const", "enum", "not", "anyOf", "oneOf", "allOf", "if"]
    }];
    var t = ["type", "$comment"];
    var a = ["$schema", "$id", "id", "$data", "$async", "title", "description", "default", "definitions", "examples", "readOnly", "writeOnly", "contentMediaType", "contentEncoding", "additionalItems", "then", "else"];
    var r = ["number", "integer", "string", "array", "object", "boolean", "null"];
    n.all = RFe(t);
    n.types = RFe(r);
    n.forEach(function (o) {
      o.rules = o.rules.map(function (c) {
        var s;
        if (typeof c == "object") {
          var A = Object.keys(c)[0];
          s = c[A];
          c = A;
          s.forEach(function (p) {
            t.push(p);
            n.all[p] = true;
          });
        }
        t.push(c);
        var l = n.all[c] = {
          keyword: c,
          code: Zon[c],
          implements: s
        };
        return l;
      });
      n.all.$comment = {
        keyword: "$comment",
        code: Zon.$comment
      };
      if (o.type) {
        n.types[o.type] = o;
      }
    });
    n.keywords = RFe(t.concat(a));
    n.custom = {};
    return n;
  };
});
