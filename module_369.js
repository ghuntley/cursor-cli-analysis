var lhn = he((xla, Ahn) => {
  var qwe = wn("path").sep || "/";
  Ahn.exports = hyt;
  function hyt(e) {
    if (typeof e != "string" || e.length <= 7 || e.substring(0, 7) != "file://") {
      throw new TypeError("must pass in a file:// URI to convert to a file path");
    }
    var n = decodeURI(e.substring(7));
    var t = n.indexOf("/");
    var a = n.substring(0, t);
    var r = n.substring(t + 1);
    if (a == "localhost") {
      a = "";
    }
    if (a) {
      a = qwe + qwe + a;
    }
    r = r.replace(/^(.+)\|/, "$1:");
    if (qwe == "\\") {
      r = r.replace(/\//g, "\\");
    }
    if (/^.+\:/.test(r)) ;else {
      r = qwe + r;
    }
    return a + r;
  }
});
