var _gn = he((Nra, Bgn) => {
  function E9e(e) {
    return parseInt(e, 10);
  }
  var Ybt = 3600;
  var Obt = 60;
  function hgn(e, n) {
    e = e.map(E9e);
    n = n.map(E9e);
    var t = e[0];
    var a = e[1] - 1;
    var r = e[2];
    var o = n[0];
    var c = n[1];
    var s = n[2];
    var A = Date.UTC(t, a, r, o, c, s, 0);
    var l = A / 1000;
    return l;
  }
  function ygn(e) {
    var n = e.substr(0, 10).split("-");
    var t = e.substr(11, 8).split(":");
    var a = e.substr(19, 6);
    var r = a.split(":").map(E9e);
    var o = r[0] * Ybt + r[1] * Obt;
    var c = hgn(n, t);
    c -= o;
    if (typeof c === "number" && !isNaN(c)) {
      return c;
    }
  }
  function wgn(e) {
    var n = e.split(" ");
    var t = n[0].split(":");
    var a = n[1].split(":");
    var r = hgn(t, a);
    if (typeof r === "number" && !isNaN(r)) {
      return r;
    }
  }
  function Zbt(e) {
    var n = e.length === 19 && e.charAt(4) === ":";
    var t = e.length === 25 && e.charAt(10) === "T";
    var a;
    if (t) {
      return ygn(e);
    } else if (n) {
      return wgn(e);
    }
  }
  Bgn.exports = {
    parseDateWithSpecFormat: wgn,
    parseDateWithTimezoneFormat: ygn,
    parseExifDate: Zbt
  };
});
