var Dcn = he((kea, vcn) => {
  vcn.exports = Icn;
  Icn.sync = yot;
  var Qcn = wn("fs");
  function Icn(e, n, t) {
    Qcn.stat(e, function (a, r) {
      t(a, a ? false : xcn(r, n));
    });
  }
  function yot(e, n) {
    return xcn(Qcn.statSync(e), n);
  }
  function xcn(e, n) {
    return e.isFile() && wot(e, n);
  }
  function wot(e, n) {
    var {
      mode: t,
      uid: a,
      gid: r
    } = e;
    var o = n.uid !== undefined ? n.uid : process.getuid && process.getuid();
    var c = n.gid !== undefined ? n.gid : process.getgid && process.getgid();
    var s = parseInt("100", 8);
    var A = parseInt("010", 8);
    var l = parseInt("001", 8);
    var p = s | A;
    var g = t & l || t & A && r === c || t & s && a === o || t & p && o === 0;
    return g;
  }
});
