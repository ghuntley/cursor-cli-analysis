var dhe = he((vVt, wrn) => {
  wrn.exports = function e(n, t) {
    if (n === t) {
      return true;
    }
    if (n && t && typeof n == "object" && typeof t == "object") {
      if (n.constructor !== t.constructor) {
        return false;
      }
      var a;
      var r;
      var o;
      if (Array.isArray(n)) {
        a = n.length;
        if (a != t.length) {
          return false;
        }
        for (r = a; r-- !== 0;) {
          if (!e(n[r], t[r])) {
            return false;
          }
        }
        return true;
      }
      if (n.constructor === RegExp) {
        return n.source === t.source && n.flags === t.flags;
      }
      if (n.valueOf !== Object.prototype.valueOf) {
        return n.valueOf() === t.valueOf();
      }
      if (n.toString !== Object.prototype.toString) {
        return n.toString() === t.toString();
      }
      o = Object.keys(n);
      a = o.length;
      if (a !== Object.keys(t).length) {
        return false;
      }
      for (r = a; r-- !== 0;) {
        if (!Object.prototype.hasOwnProperty.call(t, o[r])) {
          return false;
        }
      }
      for (r = a; r-- !== 0;) {
        var c = o[r];
        if (!e(n[c], t[c])) {
          return false;
        }
      }
      return true;
    }
    return n !== n && t !== t;
  };
});
