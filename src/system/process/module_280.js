var Ucn = he((Iea, jcn) => {
  var NT = process.platform === "win32" || process.env.OSTYPE === "cygwin" || process.env.OSTYPE === "msys";
  var Ncn = wn("path");
  var _ot = NT ? ";" : ":";
  var Gcn = $cn();
  var Lcn = e => Object.assign(new Error(`not found: ${e}`), {
    code: "ENOENT"
  });
  var Mcn = (e, n) => {
    let t = n.colon || _ot;
    let a = e.match(/\//) || NT && e.match(/\\/) ? [""] : [...(NT ? [process.cwd()] : []), ...(n.path || process.env.PATH || "").split(t)];
    let r = NT ? n.pathExt || process.env.PATHEXT || ".EXE;.CMD;.BAT;.COM" : "";
    let o = NT ? r.split(t) : [""];
    if (NT) {
      if (e.indexOf(".") !== -1 && o[0] !== "") {
        o.unshift("");
      }
    }
    return {
      pathEnv: a,
      pathExt: o,
      pathExtExe: r
    };
  };
  var qcn = (e, n, t) => {
    if (typeof n === "function") {
      t = n;
      n = {};
    }
    if (!n) {
      n = {};
    }
    let {
      pathEnv: a,
      pathExt: r,
      pathExtExe: o
    } = Mcn(e, n);
    let c = [];
    let s = l => new Promise((p, g) => {
      if (l === a.length) {
        if (n.all && c.length) {
          return p(c);
        } else {
          return g(Lcn(e));
        }
      }
      let b = a[l];
      let f = /^".*"$/.test(b) ? b.slice(1, -1) : b;
      let h = Ncn.join(f, e);
      let y = !f && /^\.[\\\/]/.test(e) ? e.slice(0, 2) + h : h;
      p(A(y, l, 0));
    });
    let A = (l, p, g) => new Promise((b, f) => {
      if (g === r.length) {
        return b(s(p + 1));
      }
      let h = r[g];
      Gcn(l + h, {
        pathExt: o
      }, (y, w) => {
        if (!y && w) {
          if (n.all) {
            c.push(l + h);
          } else {
            return b(l + h);
          }
        }
        return b(A(l, p, g + 1));
      });
    });
    if (t) {
      return s(0).then(l => t(null, l), t);
    } else {
      return s(0);
    }
  };
  var Cot = (e, n) => {
    n = n || {};
    let {
      pathEnv: t,
      pathExt: a,
      pathExtExe: r
    } = Mcn(e, n);
    let o = [];
    for (let c = 0; c < t.length; c++) {
      let s = t[c];
      let A = /^".*"$/.test(s) ? s.slice(1, -1) : s;
      let l = Ncn.join(A, e);
      let p = !A && /^\.[\\\/]/.test(e) ? e.slice(0, 2) + l : l;
      for (let g = 0; g < a.length; g++) {
        let b = p + a[g];
        try {
          if (Gcn.sync(b, {
            pathExt: r
          })) {
            if (n.all) {
              o.push(b);
            } else {
              return b;
            }
          }
        } catch (f) {}
      }
    }
    if (n.all && o.length) {
      return o;
    }
    if (n.nothrow) {
      return null;
    }
    throw Lcn(e);
  };
  jcn.exports = qcn;
  qcn.sync = Cot;
});
