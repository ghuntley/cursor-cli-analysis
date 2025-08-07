var np = he((VSt, pOe) => {
  var Ide = wn("node:assert");
  var kSn = new TextEncoder();
  var wie = /^[!#$%&'*+\-.^_|~A-Za-z0-9]+$/;
  var ESn = /[\u000A\u000D\u0009\u0020]/;
  var QSn = /[\u0009\u000A\u000C\u000D\u0020]/g;
  var ISn = /^[\u0009\u0020-\u007E\u0080-\u00FF]+$/;
  function xSn(e) {
    Ide(e.protocol === "data:");
    let n = cOe(e, true);
    n = n.slice(5);
    let t = {
      position: 0
    };
    let a = E5(",", n, t);
    let r = a.length;
    a = GSn(a, true, true);
    if (t.position >= n.length) {
      return "failure";
    }
    t.position++;
    let o = n.slice(r + 1);
    let c = sOe(o);
    if (/;(\u0020){0,}base64$/i.test(a)) {
      let A = lOe(c);
      c = DSn(A);
      if (c === "failure") {
        return "failure";
      }
      a = a.slice(0, -6);
      a = a.replace(/(\u0020)+$/, "");
      a = a.slice(0, -1);
    }
    if (a.startsWith(";")) {
      a = "text/plain" + a;
    }
    let s = rIe(a);
    if (s === "failure") {
      s = rIe("text/plain;charset=US-ASCII");
    }
    return {
      mimeType: s,
      body: c
    };
  }
  function cOe(e, n = false) {
    if (!n) {
      return e.href;
    }
    let t = e.href;
    let a = e.hash.length;
    let r = a === 0 ? t : t.substring(0, t.length - a);
    if (!a && t.endsWith("#")) {
      return r.slice(0, -1);
    }
    return r;
  }
  function xde(e, n, t) {
    let a = "";
    while (t.position < n.length && e(n[t.position])) {
      a += n[t.position];
      t.position++;
    }
    return a;
  }
  function E5(e, n, t) {
    let a = n.indexOf(e, t.position);
    let r = t.position;
    if (a === -1) {
      t.position = n.length;
      return n.slice(r);
    }
    t.position = a;
    return n.slice(r, t.position);
  }
  function sOe(e) {
    let n = kSn.encode(e);
    return vSn(n);
  }
  function rOe(e) {
    return e >= 48 && e <= 57 || e >= 65 && e <= 70 || e >= 97 && e <= 102;
  }
  function oOe(e) {
    if (e >= 48 && e <= 57) {
      return e - 48;
    } else {
      return (e & 223) - 55;
    }
  }
  function vSn(e) {
    let n = e.length;
    let t = new Uint8Array(n);
    let a = 0;
    for (let r = 0; r < n; ++r) {
      let o = e[r];
      if (o !== 37) {
        t[a++] = o;
      } else if (o === 37 && (!rOe(e[r + 1]) || !rOe(e[r + 2]))) {
        t[a++] = 37;
      } else {
        t[a++] = oOe(e[r + 1]) << 4 | oOe(e[r + 2]);
        r += 2;
      }
    }
    if (n === a) {
      return t;
    } else {
      return t.subarray(0, a);
    }
  }
  function rIe(e) {
    e = Qde(e, true, true);
    let n = {
      position: 0
    };
    let t = E5("/", e, n);
    if (t.length === 0 || !wie.test(t)) {
      return "failure";
    }
    if (n.position >= e.length) {
      return "failure";
    }
    n.position++;
    let a = E5(";", e, n);
    a = Qde(a, false, true);
    if (a.length === 0 || !wie.test(a)) {
      return "failure";
    }
    let r = t.toLowerCase();
    let o = a.toLowerCase();
    let c = {
      type: r,
      subtype: o,
      parameters: new Map(),
      essence: `${r}/${o}`
    };
    while (n.position < e.length) {
      n.position++;
      xde(l => ESn.test(l), e, n);
      let s = xde(l => l !== ";" && l !== "=", e, n);
      s = s.toLowerCase();
      if (n.position < e.length) {
        if (e[n.position] === ";") {
          continue;
        }
        n.position++;
      }
      if (n.position >= e.length) {
        break;
      }
      let A = null;
      if (e[n.position] === "\"") {
        A = AOe(e, n, true);
        E5(";", e, n);
      } else {
        A = E5(";", e, n);
        A = Qde(A, false, true);
        if (A.length === 0) {
          continue;
        }
      }
      if (s.length !== 0 && wie.test(s) && (A.length === 0 || ISn.test(A)) && !c.parameters.has(s)) {
        c.parameters.set(s, A);
      }
    }
    return c;
  }
  function DSn(e) {
    e = e.replace(QSn, "");
    let n = e.length;
    if (n % 4 === 0) {
      if (e.charCodeAt(n - 1) === 61) {
        --n;
        if (e.charCodeAt(n - 1) === 61) {
          --n;
        }
      }
    }
    if (n % 4 === 1) {
      return "failure";
    }
    if (/[^+/0-9A-Za-z]/.test(e.length === n ? e : e.substring(0, n))) {
      return "failure";
    }
    let t = Buffer.from(e, "base64");
    return new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
  }
  function AOe(e, n, t = false) {
    let a = n.position;
    let r = "";
    Ide(e[n.position] === "\"");
    n.position++;
    while (true) {
      r += xde(c => c !== "\"" && c !== "\\", e, n);
      if (n.position >= e.length) {
        break;
      }
      let o = e[n.position];
      n.position++;
      if (o === "\\") {
        if (n.position >= e.length) {
          r += "\\";
          break;
        }
        r += e[n.position];
        n.position++;
      } else {
        Ide(o === "\"");
        break;
      }
    }
    if (t) {
      return r;
    }
    return e.slice(a, n.position);
  }
  function FSn(e) {
    Ide(e !== "failure");
    let {
      parameters: n,
      essence: t
    } = e;
    let a = t;
    for (let [r, o] of n.entries()) {
      a += ";";
      a += r;
      a += "=";
      if (!wie.test(o)) {
        o = o.replace(/(\\|")/g, "\\$1");
        o = "\"" + o;
        o += "\"";
      }
      a += o;
    }
    return a;
  }
  function $Sn(e) {
    return e === 13 || e === 10 || e === 9 || e === 32;
  }
  function Qde(e, n = true, t = true) {
    return oIe(e, n, t, $Sn);
  }
  function NSn(e) {
    return e === 13 || e === 10 || e === 9 || e === 12 || e === 32;
  }
  function GSn(e, n = true, t = true) {
    return oIe(e, n, t, NSn);
  }
  function oIe(e, n, t, a) {
    let r = 0;
    let o = e.length - 1;
    if (n) {
      while (r < e.length && a(e.charCodeAt(r))) {
        r++;
      }
    }
    if (t) {
      while (o > 0 && a(e.charCodeAt(o))) {
        o--;
      }
    }
    if (r === 0 && o === e.length - 1) {
      return e;
    } else {
      return e.slice(r, o + 1);
    }
  }
  function lOe(e) {
    let n = e.length;
    if (n < 65535) {
      return String.fromCharCode.apply(null, e);
    }
    let t = "";
    let a = 0;
    let r = 65535;
    while (a < n) {
      if (a + r > n) {
        r = n - a;
      }
      t += String.fromCharCode.apply(null, e.subarray(a, a += r));
    }
    return t;
  }
  function LSn(e) {
    switch (e.essence) {
      case "application/ecmascript":
      case "application/javascript":
      case "application/x-ecmascript":
      case "application/x-javascript":
      case "text/ecmascript":
      case "text/javascript":
      case "text/javascript1.0":
      case "text/javascript1.1":
      case "text/javascript1.2":
      case "text/javascript1.3":
      case "text/javascript1.4":
      case "text/javascript1.5":
      case "text/jscript":
      case "text/livescript":
      case "text/x-ecmascript":
      case "text/x-javascript":
        return "text/javascript";
      case "application/json":
      case "text/json":
        return "application/json";
      case "image/svg+xml":
        return "image/svg+xml";
      case "text/xml":
      case "application/xml":
        return "application/xml";
    }
    if (e.subtype.endsWith("+json")) {
      return "application/json";
    }
    if (e.subtype.endsWith("+xml")) {
      return "application/xml";
    }
    return "";
  }
  pOe.exports = {
    dataURLProcessor: xSn,
    URLSerializer: cOe,
    collectASequenceOfCodePoints: xde,
    collectASequenceOfCodePointsFast: E5,
    stringPercentDecode: sOe,
    parseMIMEType: rIe,
    collectAnHTTPQuotedString: AOe,
    serializeAMimeType: FSn,
    removeChars: oIe,
    removeHTTPWhitespace: Qde,
    minimizeSupportedMimeType: LSn,
    HTTP_TOKEN_CODEPOINTS: wie,
    isomorphicDecode: lOe
  };
});
