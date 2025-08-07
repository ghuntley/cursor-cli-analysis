var k8e = he((sia, Bpn) => {
  function _pt(e, n, t, a, r) {
    let o = 0;
    for (let c = 0; c < a; c++) {
      for (let s = 0; s < t; s++) {
        let A = r[e[o]];
        if (!A) {
          throw new Error("index " + e[o] + " not in palette");
        }
        for (let l = 0; l < 4; l++) {
          n[o + l] = A[l];
        }
        o += 4;
      }
    }
  }
  function Cpt(e, n, t, a, r) {
    let o = 0;
    for (let c = 0; c < a; c++) {
      for (let s = 0; s < t; s++) {
        let A = false;
        if (r.length === 1) {
          if (r[0] === e[o]) {
            A = true;
          }
        } else if (r[0] === e[o] && r[1] === e[o + 1] && r[2] === e[o + 2]) {
          A = true;
        }
        if (A) {
          for (let l = 0; l < 4; l++) {
            n[o + l] = 0;
          }
        }
        o += 4;
      }
    }
  }
  function kpt(e, n, t, a, r) {
    let o = 255;
    let c = Math.pow(2, r) - 1;
    let s = 0;
    for (let A = 0; A < a; A++) {
      for (let l = 0; l < t; l++) {
        for (let p = 0; p < 4; p++) {
          n[s + p] = Math.floor(e[s + p] * o / c + 0.5);
        }
        s += 4;
      }
    }
  }
  Bpn.exports = function (e, n, t = false) {
    let {
      depth: a,
      width: r,
      height: o,
      colorType: c,
      transColor: s,
      palette: A
    } = n;
    let l = e;
    if (c === 3) {
      _pt(e, l, r, o, A);
    } else {
      if (s) {
        Cpt(e, l, r, o, s);
      }
      if (a !== 8 && !t) {
        if (a === 16) {
          l = Buffer.alloc(r * o * 4);
        }
        kpt(e, l, r, o, a);
      }
    }
    return l;
  };
});
