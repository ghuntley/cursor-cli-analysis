var Ecn = he((Cea, kcn) => {
  kcn.exports = Ccn;
  Ccn.sync = hot;
  var Bcn = wn("fs");
  function fot(e, n) {
    var t = n.pathExt !== undefined ? n.pathExt : process.env.PATHEXT;
    if (!t) {
      return true;
    }
    t = t.split(";");
    if (t.indexOf("") !== -1) {
      return true;
    }
    for (var a = 0; a < t.length; a++) {
      var r = t[a].toLowerCase();
      if (r && e.substr(-r.length).toLowerCase() === r) {
        return true;
      }
    }
    return false;
  }
  function _cn(e, n, t) {
    if (!e.isSymbolicLink() && !e.isFile()) {
      return false;
    }
    return fot(n, t);
  }
  function Ccn(e, n, t) {
    Bcn.stat(e, function (a, r) {
      t(a, a ? false : _cn(r, e, n));
    });
  }
  function hot(e, n) {
    return _cn(Bcn.statSync(e), e, n);
  }
});
