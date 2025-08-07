var Won = he((mea, Ton) => {
  var Pon = ["multipleOf", "maximum", "exclusiveMaximum", "minimum", "exclusiveMinimum", "maxLength", "minLength", "pattern", "additionalItems", "maxItems", "minItems", "uniqueItems", "maxProperties", "minProperties", "required", "additionalProperties", "enum", "format", "const"];
  Ton.exports = function (e, n) {
    for (var t = 0; t < n.length; t++) {
      e = JSON.parse(JSON.stringify(e));
      var a = n[t].split("/");
      var r = e;
      var o;
      for (o = 1; o < a.length; o++) {
        r = r[a[o]];
      }
      for (o = 0; o < Pon.length; o++) {
        var c = Pon[o];
        var s = r[c];
        if (s) {
          r[c] = {
            anyOf: [s, {
              $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
            }]
          };
        }
      }
    }
    return e;
  };
});
