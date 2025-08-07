var ecn = he((uea, Von) => {
  var Grt = _he().MissingRef;
  Von.exports = Xon;
  function Xon(e, n, t) {
    var a = this;
    if (typeof this._opts.loadSchema != "function") {
      throw new Error("options.loadSchema should be a function");
    }
    if (typeof n == "function") {
      t = n;
      n = undefined;
    }
    var r = o(e).then(function () {
      var s = a._addSchema(e, undefined, n);
      return s.validate || c(s);
    });
    if (t) {
      r.then(function (s) {
        t(null, s);
      }, t);
    }
    return r;
    function o(s) {
      var A = s.$schema;
      if (A && !a.getSchema(A)) {
        return Xon.call(a, {
          $ref: A
        }, true);
      } else {
        return Promise.resolve();
      }
    }
    function c(s) {
      try {
        return a._compile(s);
      } catch (l) {
        if (l instanceof Grt) {
          return A(l);
        }
        throw l;
      }
      function A(l) {
        var p = l.missingSchema;
        if (f(p)) {
          throw new Error("Schema " + p + " is loaded but " + l.missingRef + " cannot be resolved");
        }
        var g = a._loadingSchemas[p];
        if (!g) {
          g = a._loadingSchemas[p] = a._opts.loadSchema(p);
          g.then(b, b);
        }
        return g.then(function (h) {
          if (!f(p)) {
            return o(h).then(function () {
              if (!f(p)) {
                a.addSchema(h, p, undefined, n);
              }
            });
          }
        }).then(function () {
          return c(s);
        });
        function b() {
          delete a._loadingSchemas[p];
        }
        function f(h) {
          return a._refs[h] || a._schemas[h];
        }
      }
    }
  }
});
