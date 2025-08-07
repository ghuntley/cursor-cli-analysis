var Y7e = he(PMn => {
  function JMn(e, n) {
    if (Math.abs(e.length - n.length) > 3) {
      return Math.max(e.length, n.length);
    }
    let t = [];
    for (let a = 0; a <= e.length; a++) {
      t[a] = [a];
    }
    for (let a = 0; a <= n.length; a++) {
      t[0][a] = a;
    }
    for (let a = 1; a <= n.length; a++) {
      for (let r = 1; r <= e.length; r++) {
        let o = 1;
        if (e[r - 1] === n[a - 1]) {
          o = 0;
        } else {
          o = 1;
        }
        t[r][a] = Math.min(t[r - 1][a] + 1, t[r][a - 1] + 1, t[r - 1][a - 1] + o);
        if (r > 1 && a > 1 && e[r - 1] === n[a - 2] && e[r - 2] === n[a - 1]) {
          t[r][a] = Math.min(t[r][a], t[r - 2][a - 2] + 1);
        }
      }
    }
    return t[e.length][n.length];
  }
  function KMn(e, n) {
    if (!n || n.length === 0) {
      return "";
    }
    n = Array.from(new Set(n));
    let t = e.startsWith("--");
    if (t) {
      e = e.slice(2);
      n = n.map(c => c.slice(2));
    }
    let a = [];
    let r = 3;
    let o = 0.4;
    n.forEach(c => {
      if (c.length <= 1) {
        return;
      }
      let s = JMn(e, c);
      let A = Math.max(e.length, c.length);
      if ((A - s) / A > o) {
        if (s < r) {
          r = s;
          a = [c];
        } else if (s === r) {
          a.push(c);
        }
      }
    });
    a.sort((c, s) => c.localeCompare(s));
    if (t) {
      a = a.map(c => `--${c}`);
    }
    if (a.length > 1) {
      return `
(Did you mean one of ${a.join(", ")}?)`;
    }
    if (a.length === 1) {
      return `
(Did you mean ${a[0]}?)`;
    }
    return "";
  }
  PMn.suggestSimilar = KMn;
});
