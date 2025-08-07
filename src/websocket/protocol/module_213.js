var s1e = he((DKt, qnn) => {
  var {
    tokenChars: Ase
  } = mT();
  function Cb(e, n, t) {
    if (e[n] === undefined) {
      e[n] = [t];
    } else {
      e[n].push(t);
    }
  }
  function Cet(e) {
    let n = Object.create(null);
    let t = Object.create(null);
    let a = false;
    let r = false;
    let o = false;
    let c;
    let s;
    let A = -1;
    let l = -1;
    let p = -1;
    let g = 0;
    for (; g < e.length; g++) {
      l = e.charCodeAt(g);
      if (c === undefined) {
        if (p === -1 && Ase[l] === 1) {
          if (A === -1) {
            A = g;
          }
        } else if (g !== 0 && (l === 32 || l === 9)) {
          if (p === -1 && A !== -1) {
            p = g;
          }
        } else if (l === 59 || l === 44) {
          if (A === -1) {
            throw new SyntaxError(`Unexpected character at index ${g}`);
          }
          if (p === -1) {
            p = g;
          }
          let f = e.slice(A, p);
          if (l === 44) {
            Cb(n, f, t);
            t = Object.create(null);
          } else {
            c = f;
          }
          A = p = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${g}`);
        }
      } else if (s === undefined) {
        if (p === -1 && Ase[l] === 1) {
          if (A === -1) {
            A = g;
          }
        } else if (l === 32 || l === 9) {
          if (p === -1 && A !== -1) {
            p = g;
          }
        } else if (l === 59 || l === 44) {
          if (A === -1) {
            throw new SyntaxError(`Unexpected character at index ${g}`);
          }
          if (p === -1) {
            p = g;
          }
          Cb(t, e.slice(A, p), true);
          if (l === 44) {
            Cb(n, c, t);
            t = Object.create(null);
            c = undefined;
          }
          A = p = -1;
        } else if (l === 61 && A !== -1 && p === -1) {
          s = e.slice(A, g);
          A = p = -1;
        } else {
          throw new SyntaxError(`Unexpected character at index ${g}`);
        }
      } else if (r) {
        if (Ase[l] !== 1) {
          throw new SyntaxError(`Unexpected character at index ${g}`);
        }
        if (A === -1) {
          A = g;
        } else if (!a) {
          a = true;
        }
        r = false;
      } else if (o) {
        if (Ase[l] === 1) {
          if (A === -1) {
            A = g;
          }
        } else if (l === 34 && A !== -1) {
          o = false;
          p = g;
        } else if (l === 92) {
          r = true;
        } else {
          throw new SyntaxError(`Unexpected character at index ${g}`);
        }
      } else if (l === 34 && e.charCodeAt(g - 1) === 61) {
        o = true;
      } else if (p === -1 && Ase[l] === 1) {
        if (A === -1) {
          A = g;
        }
      } else if (A !== -1 && (l === 32 || l === 9)) {
        if (p === -1) {
          p = g;
        }
      } else if (l === 59 || l === 44) {
        if (A === -1) {
          throw new SyntaxError(`Unexpected character at index ${g}`);
        }
        if (p === -1) {
          p = g;
        }
        let f = e.slice(A, p);
        if (a) {
          f = f.replace(/\\/g, "");
          a = false;
        }
        Cb(t, s, f);
        if (l === 44) {
          Cb(n, c, t);
          t = Object.create(null);
          c = undefined;
        }
        s = undefined;
        A = p = -1;
      } else {
        throw new SyntaxError(`Unexpected character at index ${g}`);
      }
    }
    if (A === -1 || o || l === 32 || l === 9) {
      throw new SyntaxError("Unexpected end of input");
    }
    if (p === -1) {
      p = g;
    }
    let b = e.slice(A, p);
    if (c === undefined) {
      Cb(n, b, t);
    } else {
      if (s === undefined) {
        Cb(t, b, true);
      } else if (a) {
        Cb(t, s, b.replace(/\\/g, ""));
      } else {
        Cb(t, s, b);
      }
      Cb(n, c, t);
    }
    return n;
  }
  function ket(e) {
    return Object.keys(e).map(n => {
      let t = e[n];
      if (!Array.isArray(t)) {
        t = [t];
      }
      return t.map(a => {
        return [n].concat(Object.keys(a).map(r => {
          let o = a[r];
          if (!Array.isArray(o)) {
            o = [o];
          }
          return o.map(c => c === true ? r : `${r}=${c}`).join("; ");
        })).join("; ");
      }).join(", ");
    }).join(", ");
  }
  qnn.exports = {
    format: ket,
    parse: Cet
  };
});
