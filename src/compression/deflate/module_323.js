var Ny = he(v8e => {
  var Cmt = typeof Uint8Array !== "undefined" && typeof Uint16Array !== "undefined" && typeof Int32Array !== "undefined";
  function kmt(e, n) {
    return Object.prototype.hasOwnProperty.call(e, n);
  }
  v8e.assign = function (e) {
    var n = Array.prototype.slice.call(arguments, 1);
    while (n.length) {
      var t = n.shift();
      if (!t) {
        continue;
      }
      if (typeof t !== "object") {
        throw new TypeError(t + "must be non-object");
      }
      for (var a in t) {
        if (kmt(t, a)) {
          e[a] = t[a];
        }
      }
    }
    return e;
  };
  v8e.shrinkBuf = function (e, n) {
    if (e.length === n) {
      return e;
    }
    if (e.subarray) {
      return e.subarray(0, n);
    }
    e.length = n;
    return e;
  };
  var Emt = {
    arraySet: function (e, n, t, a, r) {
      if (n.subarray && e.subarray) {
        e.set(n.subarray(t, t + a), r);
        return;
      }
      for (var o = 0; o < a; o++) {
        e[r + o] = n[t + o];
      }
    },
    flattenChunks: function (e) {
      var n;
      var t;
      var a;
      var r;
      var o;
      var c;
      a = 0;
      n = 0;
      t = e.length;
      for (; n < t; n++) {
        a += e[n].length;
      }
      c = new Uint8Array(a);
      r = 0;
      n = 0;
      t = e.length;
      for (; n < t; n++) {
        o = e[n];
        c.set(o, r);
        r += o.length;
      }
      return c;
    }
  };
  var Qmt = {
    arraySet: function (e, n, t, a, r) {
      for (var o = 0; o < a; o++) {
        e[r + o] = n[t + o];
      }
    },
    flattenChunks: function (e) {
      return [].concat.apply([], e);
    }
  };
  v8e.setTyped = function (e) {
    if (e) {
      v8e.Buf8 = Uint8Array;
      v8e.Buf16 = Uint16Array;
      v8e.Buf32 = Int32Array;
      v8e.assign(v8e, Emt);
    } else {
      v8e.Buf8 = Array;
      v8e.Buf16 = Array;
      v8e.Buf32 = Array;
      v8e.assign(v8e, Qmt);
    }
  };
  v8e.setTyped(Cmt);
});
