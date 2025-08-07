var vpn = he((pia, xpn) => {
  var Ipn = f8e();
  function Dpt(e, n, t, a, r) {
    for (let o = 0; o < t; o++) {
      a[r + o] = e[n + o];
    }
  }
  function Fpt(e, n, t) {
    let a = 0;
    let r = n + t;
    for (let o = n; o < r; o++) {
      a += Math.abs(e[o]);
    }
    return a;
  }
  function $pt(e, n, t, a, r, o) {
    for (let c = 0; c < t; c++) {
      let s = c >= o ? e[n + c - o] : 0;
      let A = e[n + c] - s;
      a[r + c] = A;
    }
  }
  function Npt(e, n, t, a) {
    let r = 0;
    for (let o = 0; o < t; o++) {
      let c = o >= a ? e[n + o - a] : 0;
      let s = e[n + o] - c;
      r += Math.abs(s);
    }
    return r;
  }
  function Gpt(e, n, t, a, r) {
    for (let o = 0; o < t; o++) {
      let c = n > 0 ? e[n + o - t] : 0;
      let s = e[n + o] - c;
      a[r + o] = s;
    }
  }
  function Lpt(e, n, t) {
    let a = 0;
    let r = n + t;
    for (let o = n; o < r; o++) {
      let c = n > 0 ? e[o - t] : 0;
      let s = e[o] - c;
      a += Math.abs(s);
    }
    return a;
  }
  function Mpt(e, n, t, a, r, o) {
    for (let c = 0; c < t; c++) {
      let s = c >= o ? e[n + c - o] : 0;
      let A = n > 0 ? e[n + c - t] : 0;
      let l = e[n + c] - (s + A >> 1);
      a[r + c] = l;
    }
  }
  function qpt(e, n, t, a) {
    let r = 0;
    for (let o = 0; o < t; o++) {
      let c = o >= a ? e[n + o - a] : 0;
      let s = n > 0 ? e[n + o - t] : 0;
      let A = e[n + o] - (c + s >> 1);
      r += Math.abs(A);
    }
    return r;
  }
  function jpt(e, n, t, a, r, o) {
    for (let c = 0; c < t; c++) {
      let s = c >= o ? e[n + c - o] : 0;
      let A = n > 0 ? e[n + c - t] : 0;
      let l = n > 0 && c >= o ? e[n + c - (t + o)] : 0;
      let p = e[n + c] - Ipn(s, A, l);
      a[r + c] = p;
    }
  }
  function Upt(e, n, t, a) {
    let r = 0;
    for (let o = 0; o < t; o++) {
      let c = o >= a ? e[n + o - a] : 0;
      let s = n > 0 ? e[n + o - t] : 0;
      let A = n > 0 && o >= a ? e[n + o - (t + a)] : 0;
      let l = e[n + o] - Ipn(c, s, A);
      r += Math.abs(l);
    }
    return r;
  }
  var Spt = {
    0: Dpt,
    1: $pt,
    2: Gpt,
    3: Mpt,
    4: jpt
  };
  var zpt = {
    0: Fpt,
    1: Npt,
    2: Lpt,
    3: qpt,
    4: Upt
  };
  xpn.exports = function (e, n, t, a, r) {
    let o;
    if (!("filterType" in a) || a.filterType === -1) {
      o = [0, 1, 2, 3, 4];
    } else if (typeof a.filterType === "number") {
      o = [a.filterType];
    } else {
      throw new Error("unrecognised filter types");
    }
    if (a.bitDepth === 16) {
      r *= 2;
    }
    let c = n * r;
    let s = 0;
    let A = 0;
    let l = Buffer.alloc((c + 1) * t);
    let p = o[0];
    for (let g = 0; g < t; g++) {
      if (o.length > 1) {
        let b = Infinity;
        for (let f = 0; f < o.length; f++) {
          let h = zpt[o[f]](e, A, c, r);
          if (h < b) {
            p = o[f];
            b = h;
          }
        }
      }
      l[s] = p;
      s++;
      Spt[p](e, A, c, l, s, r);
      s += c;
      A += c;
    }
    return l;
  };
});
