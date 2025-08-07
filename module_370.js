var dhn = he((Swe, uhn) => {
  var __filename = "/home/runner/_work/everysphere/everysphere/node_modules/.pnpm/bindings@1.5.0/node_modules/bindings/bindings.js";
  var r$e = wn("fs");
  var Uwe = wn("path");
  var yyt = lhn();
  var jwe = Uwe.join;
  var wyt = Uwe.dirname;
  var phn = r$e.accessSync && function (e) {
    try {
      r$e.accessSync(e);
    } catch (n) {
      return false;
    }
    return true;
  } || r$e.existsSync || Uwe.existsSync;
  var mhn = {
    arrow: process.env.NODE_BINDINGS_ARROW || " → ",
    compiled: process.env.NODE_BINDINGS_COMPILED_DIR || "compiled",
    platform: process.platform,
    arch: process.arch,
    nodePreGyp: "node-v" + process.versions.modules + "-" + process.platform + "-" + process.arch,
    version: process.versions.node,
    bindings: "bindings.node",
    try: [["module_root", "build", "bindings"], ["module_root", "build", "Debug", "bindings"], ["module_root", "build", "Release", "bindings"], ["module_root", "out", "Debug", "bindings"], ["module_root", "Debug", "bindings"], ["module_root", "out", "Release", "bindings"], ["module_root", "Release", "bindings"], ["module_root", "build", "default", "bindings"], ["module_root", "compiled", "version", "platform", "arch", "bindings"], ["module_root", "addon-build", "release", "install-root", "bindings"], ["module_root", "addon-build", "debug", "install-root", "bindings"], ["module_root", "addon-build", "default", "install-root", "bindings"], ["module_root", "lib", "binding", "nodePreGyp", "bindings"]]
  };
  function Byt(e) {
    if (typeof e == "string") {
      e = {
        bindings: e
      };
    } else if (!e) {
      e = {};
    }
    Object.keys(mhn).map(function (A) {
      if (!(A in e)) {
        e[A] = mhn[A];
      }
    });
    if (!e.module_root) {
      e.module_root = Swe.getRoot(Swe.getFileName());
    }
    if (Uwe.extname(e.bindings) != ".node") {
      e.bindings += ".node";
    }
    var n = typeof __webpack_require__ === "function" ? __non_webpack_require__ : wn;
    var t = [];
    var a = 0;
    var r = e.try.length;
    var o;
    var c;
    var s;
    for (; a < r; a++) {
      o = jwe.apply(null, e.try[a].map(function (A) {
        return e[A] || A;
      }));
      t.push(o);
      try {
        c = e.path ? n.resolve(o) : n(o);
        if (!e.path) {
          c.path = o;
        }
        return c;
      } catch (A) {
        if (A.code !== "MODULE_NOT_FOUND" && A.code !== "QUALIFIED_PATH_RESOLUTION_FAILED" && !/not find/i.test(A.message)) {
          throw A;
        }
      }
    }
    s = new Error(`Could not locate the bindings file. Tried:
${t.map(function (A) {
      return e.arrow + A;
    }).join(`
`)}`);
    s.tries = t;
    throw s;
  }
  uhn.exports = Swe = Byt;
  Swe.getFileName = function e(n) {
    var {
      prepareStackTrace: t,
      stackTraceLimit: a
    } = Error;
    var r = {};
    var o;
    Error.stackTraceLimit = 10;
    Error.prepareStackTrace = function (s, A) {
      for (var l = 0, p = A.length; l < p; l++) {
        o = A[l].getFileName();
        if (o !== __filename) {
          if (n) {
            if (o !== n) {
              return;
            }
          } else {
            return;
          }
        }
      }
    };
    Error.captureStackTrace(r);
    r.stack;
    Error.prepareStackTrace = t;
    Error.stackTraceLimit = a;
    var c = "file://";
    if (o.indexOf(c) === 0) {
      o = yyt(o);
    }
    return o;
  };
  Swe.getRoot = function e(n) {
    var t = wyt(n);
    var a;
    while (true) {
      if (t === ".") {
        t = process.cwd();
      }
      if (phn(jwe(t, "package.json")) || phn(jwe(t, "node_modules"))) {
        return t;
      }
      if (a === t) {
        throw new Error("Could not find module root given file: \"" + n + "\". Do you have a `package.json` file? ");
      }
      a = t;
      t = jwe(t, "..");
    }
  };
});
