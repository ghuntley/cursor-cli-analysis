var C8e = he(wpt => {
  var wpn = b8e();
  var gpt = [function () {}, function (e, n, t, a) {
    if (a === n.length) {
      throw new Error("Ran out of data");
    }
    let r = n[a];
    e[t] = r;
    e[t + 1] = r;
    e[t + 2] = r;
    e[t + 3] = 255;
  }, function (e, n, t, a) {
    if (a + 1 >= n.length) {
      throw new Error("Ran out of data");
    }
    let r = n[a];
    e[t] = r;
    e[t + 1] = r;
    e[t + 2] = r;
    e[t + 3] = n[a + 1];
  }, function (e, n, t, a) {
    if (a + 2 >= n.length) {
      throw new Error("Ran out of data");
    }
    e[t] = n[a];
    e[t + 1] = n[a + 1];
    e[t + 2] = n[a + 2];
    e[t + 3] = 255;
  }, function (e, n, t, a) {
    if (a + 3 >= n.length) {
      throw new Error("Ran out of data");
    }
    e[t] = n[a];
    e[t + 1] = n[a + 1];
    e[t + 2] = n[a + 2];
    e[t + 3] = n[a + 3];
  }];
  var bpt = [function () {}, function (e, n, t, a) {
    let r = n[0];
    e[t] = r;
    e[t + 1] = r;
    e[t + 2] = r;
    e[t + 3] = a;
  }, function (e, n, t) {
    let a = n[0];
    e[t] = a;
    e[t + 1] = a;
    e[t + 2] = a;
    e[t + 3] = n[1];
  }, function (e, n, t, a) {
    e[t] = n[0];
    e[t + 1] = n[1];
    e[t + 2] = n[2];
    e[t + 3] = a;
  }, function (e, n, t) {
    e[t] = n[0];
    e[t + 1] = n[1];
    e[t + 2] = n[2];
    e[t + 3] = n[3];
  }];
  function fpt(e, n) {
    let t = [];
    let a = 0;
    function r() {
      if (a === e.length) {
        throw new Error("Ran out of data");
      }
      let o = e[a];
      a++;
      let c;
      let s;
      let A;
      let l;
      let p;
      let g;
      let b;
      let f;
      switch (n) {
        default:
          throw new Error("unrecognised depth");
        case 16:
          b = e[a];
          a++;
          t.push((o << 8) + b);
          break;
        case 4:
          b = o & 15;
          f = o >> 4;
          t.push(f, b);
          break;
        case 2:
          p = o & 3;
          g = o >> 2 & 3;
          b = o >> 4 & 3;
          f = o >> 6 & 3;
          t.push(f, b, g, p);
          break;
        case 1:
          c = o & 1;
          s = o >> 1 & 1;
          A = o >> 2 & 1;
          l = o >> 3 & 1;
          p = o >> 4 & 1;
          g = o >> 5 & 1;
          b = o >> 6 & 1;
          f = o >> 7 & 1;
          t.push(f, b, g, p, l, A, s, c);
          break;
      }
    }
    return {
      get: function (o) {
        while (t.length < o) {
          r();
        }
        let c = t.slice(0, o);
        t = t.slice(o);
        return c;
      },
      resetAfterLine: function () {
        t.length = 0;
      },
      end: function () {
        if (a !== e.length) {
          throw new Error("extra data found");
        }
      }
    };
  }
  function hpt(e, n, t, a, r, o) {
    let {
      width: c,
      height: s,
      index: A
    } = e;
    for (let l = 0; l < s; l++) {
      for (let p = 0; p < c; p++) {
        let g = t(p, l, A);
        gpt[a](n, r, g, o);
        o += a;
      }
    }
    return o;
  }
  function ypt(e, n, t, a, r, o) {
    let {
      width: c,
      height: s,
      index: A
    } = e;
    for (let l = 0; l < s; l++) {
      for (let p = 0; p < c; p++) {
        let g = r.get(a);
        let b = t(p, l, A);
        bpt[a](n, g, b, o);
      }
      r.resetAfterLine();
    }
  }
  wpt.dataToBitMap = function (e, n) {
    let {
      width: t,
      height: a,
      depth: r,
      bpp: o,
      interlace: c
    } = n;
    let s;
    if (r !== 8) {
      s = fpt(e, r);
    }
    let A;
    if (r <= 8) {
      A = Buffer.alloc(t * a * 4);
    } else {
      A = new Uint16Array(t * a * 4);
    }
    let l = Math.pow(2, r) - 1;
    let p = 0;
    let g;
    let b;
    if (c) {
      g = wpn.getImagePasses(t, a);
      b = wpn.getInterlaceIterator(t, a);
    } else {
      let f = 0;
      b = function () {
        let h = f;
        f += 4;
        return h;
      };
      g = [{
        width: t,
        height: a
      }];
    }
    for (let f = 0; f < g.length; f++) {
      if (r === 8) {
        p = hpt(g[f], A, b, o, e, p);
      } else {
        ypt(g[f], A, b, o, s, l);
      }
    }
    if (r === 8) {
      if (p !== e.length) {
        throw new Error("extra data found");
      }
    } else {
      s.end();
    }
    return A;
  };
});
