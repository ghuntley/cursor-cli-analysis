var J8e = he(Jut => {
  var Jye = Ny();
  var jmn = true;
  var Umn = true;
  try {
    String.fromCharCode.apply(null, [0]);
  } catch (e) {
    jmn = false;
  }
  try {
    String.fromCharCode.apply(null, new Uint8Array(1));
  } catch (e) {
    Umn = false;
  }
  var mAe = new Jye.Buf8(256);
  for (Mb = 0; Mb < 256; Mb++) {
    mAe[Mb] = Mb >= 252 ? 6 : Mb >= 248 ? 5 : Mb >= 240 ? 4 : Mb >= 224 ? 3 : Mb >= 192 ? 2 : 1;
  }
  var Mb;
  mAe[254] = mAe[254] = 1;
  Jut.string2buf = function (e) {
    var n;
    var t;
    var a;
    var r;
    var o;
    var c = e.length;
    var s = 0;
    for (r = 0; r < c; r++) {
      t = e.charCodeAt(r);
      if ((t & 64512) === 55296 && r + 1 < c) {
        a = e.charCodeAt(r + 1);
        if ((a & 64512) === 56320) {
          t = 65536 + (t - 55296 << 10) + (a - 56320);
          r++;
        }
      }
      s += t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4;
    }
    n = new Jye.Buf8(s);
    o = 0;
    r = 0;
    for (; o < s; r++) {
      t = e.charCodeAt(r);
      if ((t & 64512) === 55296 && r + 1 < c) {
        a = e.charCodeAt(r + 1);
        if ((a & 64512) === 56320) {
          t = 65536 + (t - 55296 << 10) + (a - 56320);
          r++;
        }
      }
      if (t < 128) {
        n[o++] = t;
      } else if (t < 2048) {
        n[o++] = t >>> 6 | 192;
        n[o++] = t & 63 | 128;
      } else if (t < 65536) {
        n[o++] = t >>> 12 | 224;
        n[o++] = t >>> 6 & 63 | 128;
        n[o++] = t & 63 | 128;
      } else {
        n[o++] = t >>> 18 | 240;
        n[o++] = t >>> 12 & 63 | 128;
        n[o++] = t >>> 6 & 63 | 128;
        n[o++] = t & 63 | 128;
      }
    }
    return n;
  };
  function Smn(e, n) {
    if (n < 65534) {
      if (e.subarray && Umn || !e.subarray && jmn) {
        return String.fromCharCode.apply(null, Jye.shrinkBuf(e, n));
      }
    }
    var t = "";
    for (var a = 0; a < n; a++) {
      t += String.fromCharCode(e[a]);
    }
    return t;
  }
  Jut.buf2binstring = function (e) {
    return Smn(e, e.length);
  };
  Jut.binstring2buf = function (e) {
    var n = new Jye.Buf8(e.length);
    for (var t = 0, a = n.length; t < a; t++) {
      n[t] = e.charCodeAt(t);
    }
    return n;
  };
  Jut.buf2string = function (e, n) {
    var t;
    var a;
    var r;
    var o;
    var c = n || e.length;
    var s = new Array(c * 2);
    a = 0;
    t = 0;
    while (t < c) {
      r = e[t++];
      if (r < 128) {
        s[a++] = r;
        continue;
      }
      o = mAe[r];
      if (o > 4) {
        s[a++] = 65533;
        t += o - 1;
        continue;
      }
      r &= o === 2 ? 31 : o === 3 ? 15 : 7;
      while (o > 1 && t < c) {
        r = r << 6 | e[t++] & 63;
        o--;
      }
      if (o > 1) {
        s[a++] = 65533;
        continue;
      }
      if (r < 65536) {
        s[a++] = r;
      } else {
        r -= 65536;
        s[a++] = r >> 10 & 1023 | 55296;
        s[a++] = r & 1023 | 56320;
      }
    }
    return Smn(s, a);
  };
  Jut.utf8border = function (e, n) {
    var t;
    n = n || e.length;
    if (n > e.length) {
      n = e.length;
    }
    t = n - 1;
    while (t >= 0 && (e[t] & 192) === 128) {
      t--;
    }
    if (t < 0) {
      return n;
    }
    if (t === 0) {
      return n;
    }
    if (t + mAe[e[t]] > n) {
      return t;
    } else {
      return n;
    }
  };
});
