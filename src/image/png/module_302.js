var b8e = he(opt => {
  var GC = [{
    x: [0],
    y: [0]
  }, {
    x: [4],
    y: [0]
  }, {
    x: [0, 4],
    y: [4]
  }, {
    x: [2, 6],
    y: [0, 4]
  }, {
    x: [0, 2, 4, 6],
    y: [2, 6]
  }, {
    x: [1, 3, 5, 7],
    y: [0, 2, 4, 6]
  }, {
    x: [0, 1, 2, 3, 4, 5, 6, 7],
    y: [1, 3, 5, 7]
  }];
  opt.getImagePasses = function (e, n) {
    let t = [];
    let a = e % 8;
    let r = n % 8;
    let o = (e - a) / 8;
    let c = (n - r) / 8;
    for (let s = 0; s < GC.length; s++) {
      let A = GC[s];
      let l = o * A.x.length;
      let p = c * A.y.length;
      for (let g = 0; g < A.x.length; g++) {
        if (A.x[g] < a) {
          l++;
        } else {
          break;
        }
      }
      for (let g = 0; g < A.y.length; g++) {
        if (A.y[g] < r) {
          p++;
        } else {
          break;
        }
      }
      if (l > 0 && p > 0) {
        t.push({
          width: l,
          height: p,
          index: s
        });
      }
    }
    return t;
  };
  opt.getInterlaceIterator = function (e) {
    return function (n, t, a) {
      let r = n % GC[a].x.length;
      let o = (n - r) / GC[a].x.length * 8 + GC[a].x[r];
      let c = t % GC[a].y.length;
      let s = (t - c) / GC[a].y.length * 8 + GC[a].y[c];
      return o * 4 + s * e * 4;
    };
  };
});
