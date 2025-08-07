var _rn = he((DVt, Brn) => {
  Brn.exports = function e(n) {
    var t = 0;
    var a = n.length;
    var r = 0;
    var o;
    while (r < a) {
      t++;
      o = n.charCodeAt(r++);
      if (o >= 55296 && o <= 56319 && r < a) {
        o = n.charCodeAt(r);
        if ((o & 64512) == 56320) {
          r++;
        }
      }
    }
    return t;
  };
});
