var $cn = he((Qea, Fcn) => {
  var Eea = wn("fs");
  var Fhe;
  if (process.platform === "win32" || global.TESTING_WINDOWS) {
    Fhe = Ecn();
  } else {
    Fhe = Dcn();
  }
  Fcn.exports = JFe;
  JFe.sync = Bot;
  function JFe(e, n, t) {
    if (typeof n === "function") {
      t = n;
      n = {};
    }
    if (!t) {
      if (typeof Promise !== "function") {
        throw new TypeError("callback not provided");
      }
      return new Promise(function (a, r) {
        JFe(e, n || {}, function (o, c) {
          if (o) {
            r(o);
          } else {
            a(c);
          }
        });
      });
    }
    Fhe(e, n || {}, function (a, r) {
      if (a) {
        if (a.code === "EACCES" || n && n.ignoreErrors) {
          a = null;
          r = false;
        }
      }
      t(a, r);
    });
  }
  function Bot(e, n) {
    try {
      return Fhe.sync(e, n || {});
    } catch (t) {
      if (n && n.ignoreErrors || t.code === "EACCES") {
        return false;
      } else {
        throw t;
      }
    }
  }
});
