var k9e = he(($ra, fgn) => {
  function Sbt(e, n) {
    switch (e) {
      case 1:
        return n.nextUInt8();
      case 3:
        return n.nextUInt16();
      case 4:
        return n.nextUInt32();
      case 5:
        return [n.nextUInt32(), n.nextUInt32()];
      case 6:
        return n.nextInt8();
      case 8:
        return n.nextUInt16();
      case 9:
        return n.nextUInt32();
      case 10:
        return [n.nextInt32(), n.nextInt32()];
      case 11:
        return n.nextFloat();
      case 12:
        return n.nextDouble();
      default:
        throw new Error("Invalid format while decoding: " + e);
    }
  }
  function zbt(e) {
    switch (e) {
      case 1:
      case 2:
      case 6:
      case 7:
        return 1;
      case 3:
      case 8:
        return 2;
      case 4:
      case 9:
      case 11:
        return 4;
      case 5:
      case 10:
      case 12:
        return 8;
      default:
        return 0;
    }
  }
  function Rbt(e, n) {
    var t = n.nextUInt16();
    var a = n.nextUInt16();
    var r = zbt(a);
    var o = n.nextUInt32();
    var c = r * o;
    var s;
    var A;
    var l;
    if (c > 4) {
      n = e.openWithOffset(n.nextUInt32());
    }
    if (a === 2) {
      s = n.nextString(o);
      var p = s.indexOf("\0");
      if (p !== -1) {
        s = s.substr(0, p);
      }
    } else if (a === 7) {
      s = n.nextBuffer(o);
    } else if (a !== 0) {
      s = [];
      for (l = 0; l < o; ++l) {
        s.push(Sbt(a, n));
      }
    }
    if (c < 4) {
      n.skip(4 - c);
    }
    return [t, s, a];
  }
  function yAe(e, n, t) {
    var a = n.nextUInt16();
    var r;
    var o;
    for (o = 0; o < a; ++o) {
      r = Rbt(e, n);
      t(r[0], r[1], r[2]);
    }
  }
  function Hbt(e) {
    var n = e.nextString(6);
    if (n !== "Exif\0\0") {
      throw new Error("Invalid EXIF header");
    }
    var t = e.mark();
    var a = e.nextUInt16();
    if (a === 18761) {
      e.setBigEndian(false);
    } else if (a === 19789) {
      e.setBigEndian(true);
    } else {
      throw new Error("Invalid TIFF header");
    }
    if (e.nextUInt16() !== 42) {
      throw new Error("Invalid TIFF data");
    }
    return t;
  }
  fgn.exports = {
    IFD0: 1,
    IFD1: 2,
    GPSIFD: 3,
    SubIFD: 4,
    InteropIFD: 5,
    parseTags: function (e, n) {
      var t;
      try {
        t = Hbt(e);
      } catch (h) {
        return false;
      }
      var a;
      var r;
      var o;
      var c = t.openWithOffset(e.nextUInt32());
      var s = this.IFD0;
      yAe(t, c, function (h, y, w) {
        switch (h) {
          case 34853:
            r = y[0];
            break;
          case 34665:
            a = y[0];
            break;
          default:
            n(s, h, y, w);
            break;
        }
      });
      var A = c.nextUInt32();
      if (A !== 0) {
        var l = t.openWithOffset(A);
        yAe(t, l, n.bind(null, this.IFD1));
      }
      if (r) {
        var p = t.openWithOffset(r);
        yAe(t, p, n.bind(null, this.GPSIFD));
      }
      if (a) {
        var g = t.openWithOffset(a);
        var b = this.InteropIFD;
        yAe(t, g, function (h, y, w) {
          if (h === 40965) {
            o = y[0];
          } else {
            n(b, h, y, w);
          }
        });
      }
      if (o) {
        var f = t.openWithOffset(o);
        yAe(t, f, n.bind(null, this.InteropIFD));
      }
      return true;
    }
  };
});
