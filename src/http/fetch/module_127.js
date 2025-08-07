var SOe = he((azt, UOe) => {
  var {
    isUSVString: MOe,
    bufferToLowerCasedHeaderName: Ozn
  } = za();
  var {
    utf8DecodeBytes: Zzn
  } = CA();
  var {
    HTTP_TOKEN_CODEPOINTS: Jzn,
    isomorphicDecode: qOe
  } = np();
  var {
    makeEntry: Kzn
  } = Fde();
  var {
    webidl: Pzn
  } = ys();
  var $de = wn("node:assert");
  var {
    File: Tzn
  } = wn("node:buffer");
  var Wzn = globalThis.File ?? Tzn;
  var Xzn = Buffer.from("form-data; name=\"");
  var Vzn = Buffer.from("filename");
  var e7n = Buffer.from("--");
  var n7n = Buffer.from(`--\r
`);
  function t7n(e) {
    for (let n = 0; n < e.length; ++n) {
      if ((e.charCodeAt(n) & -128) !== 0) {
        return false;
      }
    }
    return true;
  }
  function a7n(e) {
    let n = e.length;
    if (n < 27 || n > 70) {
      return false;
    }
    for (let t = 0; t < n; ++t) {
      let a = e.charCodeAt(t);
      if ((!(a >= 48) || !(a <= 57)) && (!(a >= 65) || !(a <= 90)) && (!(a >= 97) || !(a <= 122)) && a !== 39 && a !== 45 && a !== 95) {
        return false;
      }
    }
    return true;
  }
  function i7n(e, n) {
    $de(n !== "failure" && n.essence === "multipart/form-data");
    let t = n.parameters.get("boundary");
    if (t === undefined) {
      throw um("missing boundary in content-type header");
    }
    let a = Buffer.from(`--${t}`, "utf8");
    let r = [];
    let o = {
      position: 0
    };
    while (e[o.position] === 13 && e[o.position + 1] === 10) {
      o.position += 2;
    }
    let c = e.length;
    while (e[c - 1] === 10 && e[c - 2] === 13) {
      c -= 2;
    }
    if (c !== e.length) {
      e = e.subarray(0, c);
    }
    while (true) {
      if (e.subarray(o.position, o.position + a.length).equals(a)) {
        o.position += a.length;
      } else {
        throw um("expected a value starting with -- and the boundary");
      }
      if (o.position === e.length - 2 && Nde(e, e7n, o) || o.position === e.length - 4 && Nde(e, n7n, o)) {
        return r;
      }
      if (e[o.position] !== 13 || e[o.position + 1] !== 10) {
        throw um("expected CRLF");
      }
      o.position += 2;
      let s = r7n(e, o);
      let {
        name: A,
        filename: l,
        contentType: p,
        encoding: g
      } = s;
      o.position += 2;
      let b;
      {
        let h = e.indexOf(a.subarray(2), o.position);
        if (h === -1) {
          throw um("expected boundary after body");
        }
        b = e.subarray(o.position, h - 4);
        o.position += b.length;
        if (g === "base64") {
          b = Buffer.from(b.toString(), "base64");
        }
      }
      if (e[o.position] !== 13 || e[o.position + 1] !== 10) {
        throw um("expected CRLF");
      } else {
        o.position += 2;
      }
      let f;
      if (l !== null) {
        p ??= "text/plain";
        if (!t7n(p)) {
          p = "";
        }
        f = new Wzn([b], l, {
          type: p
        });
      } else {
        f = Zzn(Buffer.from(b));
      }
      $de(MOe(A));
      $de(typeof f === "string" && MOe(f) || Pzn.is.File(f));
      r.push(Kzn(A, f, l));
    }
  }
  function r7n(e, n) {
    let t = null;
    let a = null;
    let r = null;
    let o = null;
    while (true) {
      if (e[n.position] === 13 && e[n.position + 1] === 10) {
        if (t === null) {
          throw um("header name is null");
        }
        return {
          name: t,
          filename: a,
          contentType: r,
          encoding: o
        };
      }
      let c = Oh(s => s !== 10 && s !== 13 && s !== 58, e, n);
      c = lIe(c, true, true, s => s === 9 || s === 32);
      if (!Jzn.test(c.toString())) {
        throw um("header name does not match the field-name token production");
      }
      if (e[n.position] !== 58) {
        throw um("expected :");
      }
      n.position++;
      Oh(s => s === 32 || s === 9, e, n);
      switch (Ozn(c)) {
        case "content-disposition":
          {
            t = a = null;
            if (!Nde(e, Xzn, n)) {
              throw um("expected form-data; name=\" for content-disposition header");
            }
            n.position += 17;
            t = jOe(e, n);
            if (e[n.position] === 59 && e[n.position + 1] === 32) {
              let s = {
                position: n.position + 2
              };
              if (Nde(e, Vzn, s)) {
                if (e[s.position + 8] === 42) {
                  s.position += 10;
                  Oh(l => l === 32 || l === 9, e, s);
                  let A = Oh(l => l !== 32 && l !== 13 && l !== 10, e, s);
                  if (A[0] !== 117 && A[0] !== 85 || A[1] !== 116 && A[1] !== 84 || A[2] !== 102 && A[2] !== 70 || A[3] !== 45 || A[4] !== 56) {
                    throw um("unknown encoding, expected utf-8''");
                  }
                  a = decodeURIComponent(new TextDecoder().decode(A.subarray(7)));
                  n.position = s.position;
                } else {
                  n.position += 11;
                  Oh(A => A === 32 || A === 9, e, n);
                  n.position++;
                  a = jOe(e, n);
                }
              }
            }
            break;
          }
        case "content-type":
          {
            let s = Oh(A => A !== 10 && A !== 13, e, n);
            s = lIe(s, false, true, A => A === 9 || A === 32);
            r = qOe(s);
            break;
          }
        case "content-transfer-encoding":
          {
            let s = Oh(A => A !== 10 && A !== 13, e, n);
            s = lIe(s, false, true, A => A === 9 || A === 32);
            o = qOe(s);
            break;
          }
        default:
          Oh(s => s !== 10 && s !== 13, e, n);
      }
      if (e[n.position] !== 13 && e[n.position + 1] !== 10) {
        throw um("expected CRLF");
      } else {
        n.position += 2;
      }
    }
  }
  function jOe(e, n) {
    $de(e[n.position - 1] === 34);
    let t = Oh(a => a !== 10 && a !== 13 && a !== 34, e, n);
    if (e[n.position] !== 34) {
      throw um("expected \"");
    } else {
      n.position++;
    }
    t = new TextDecoder().decode(t).replace(/%0A/ig, `
`).replace(/%0D/ig, "\r").replace(/%22/g, "\"");
    return t;
  }
  function Oh(e, n, t) {
    let a = t.position;
    while (a < n.length && e(n[a])) {
      ++a;
    }
    return n.subarray(t.position, t.position = a);
  }
  function lIe(e, n, t, a) {
    let r = 0;
    let o = e.length - 1;
    if (n) {
      while (r < e.length && a(e[r])) {
        r++;
      }
    }
    if (t) {
      while (o > 0 && a(e[o])) {
        o--;
      }
    }
    if (r === 0 && o === e.length - 1) {
      return e;
    } else {
      return e.subarray(r, o + 1);
    }
  }
  function Nde(e, n, t) {
    if (e.length < n.length) {
      return false;
    }
    for (let a = 0; a < n.length; a++) {
      if (n[a] !== e[t.position + a]) {
        return false;
      }
    }
    return true;
  }
  function um(e) {
    return new TypeError("Failed to parse body as FormData.", {
      cause: new TypeError(e)
    });
  }
  UOe.exports = {
    multipartFormDataParser: i7n,
    validateBoundary: a7n
  };
});
