var hhn = he(kyt => {
  var __filename = "/home/runner/_work/everysphere/everysphere/node_modules/.pnpm/sqlite3@5.1.7/node_modules/sqlite3/lib/trace.js";
  var _yt = wn("util");
  function Cyt(e, n, t) {
    let a = e[n];
    e[n] = function () {
      let r = new Error();
      let o = e.constructor.name + "#" + n + "(" + Array.prototype.slice.call(arguments).map(function (s) {
        return _yt.inspect(s, false, 0);
      }).join(", ") + ")";
      if (typeof t === "undefined") {
        t = -1;
      }
      if (t < 0) {
        t += arguments.length;
      }
      let c = arguments[t];
      if (typeof arguments[t] === "function") {
        arguments[t] = function s() {
          let A = arguments[0];
          if (A && A.stack && !A.__augmented) {
            A.stack = fhn(A).join(`
`);
            A.stack += `
--> in ${o}`;
            A.stack += `
${fhn(r).slice(1).join(`
`)}`;
            A.__augmented = true;
          }
          return c.apply(this, arguments);
        };
      }
      return a.apply(this, arguments);
    };
  }
  kyt.extendTrace = Cyt;
  function fhn(e) {
    return e.stack.split(`
`).filter(function (n) {
      return n.indexOf(__filename) < 0;
    });
  }
});
