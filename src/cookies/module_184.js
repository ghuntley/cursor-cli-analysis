var uWe = he((a7t, mWe) => {
  var {
    maxNameValuePairSize: $Kn,
    maxAttributeValueSize: NKn
  } = oWe();
  var {
    isCTLExcludingHtab: GKn
  } = Txe();
  var {
    collectASequenceOfCodePointsFast: Lge
  } = np();
  var LKn = wn("node:assert");
  var {
    unescape: MKn
  } = wn("node:querystring");
  function qKn(e) {
    if (GKn(e)) {
      return null;
    }
    let n = "";
    let t = "";
    let a = "";
    let r = "";
    if (e.includes(";")) {
      let o = {
        position: 0
      };
      n = Lge(";", e, o);
      t = e.slice(o.position);
    } else {
      n = e;
    }
    if (!n.includes("=")) {
      r = n;
    } else {
      let o = {
        position: 0
      };
      a = Lge("=", n, o);
      r = n.slice(o.position + 1);
    }
    a = a.trim();
    r = r.trim();
    if (a.length + r.length > $Kn) {
      return null;
    }
    return {
      name: a,
      value: MKn(r),
      ...W5(t)
    };
  }
  function W5(e, n = {}) {
    if (e.length === 0) {
      return n;
    }
    LKn(e[0] === ";");
    e = e.slice(1);
    let t = "";
    if (e.includes(";")) {
      t = Lge(";", e, {
        position: 0
      });
      e = e.slice(t.length);
    } else {
      t = e;
      e = "";
    }
    let a = "";
    let r = "";
    if (t.includes("=")) {
      let c = {
        position: 0
      };
      a = Lge("=", t, c);
      r = t.slice(c.position + 1);
    } else {
      a = t;
    }
    a = a.trim();
    r = r.trim();
    if (r.length > NKn) {
      return W5(e, n);
    }
    let o = a.toLowerCase();
    if (o === "expires") {
      let c = new Date(r);
      n.expires = c;
    } else if (o === "max-age") {
      let c = r.charCodeAt(0);
      if ((c < 48 || c > 57) && r[0] !== "-") {
        return W5(e, n);
      }
      if (!/^\d+$/.test(r)) {
        return W5(e, n);
      }
      let s = Number(r);
      n.maxAge = s;
    } else if (o === "domain") {
      let c = r;
      if (c[0] === ".") {
        c = c.slice(1);
      }
      c = c.toLowerCase();
      n.domain = c;
    } else if (o === "path") {
      let c = "";
      if (r.length === 0 || r[0] !== "/") {
        c = "/";
      } else {
        c = r;
      }
      n.path = c;
    } else if (o === "secure") {
      n.secure = true;
    } else if (o === "httponly") {
      n.httpOnly = true;
    } else if (o === "samesite") {
      let c = "Default";
      let s = r.toLowerCase();
      if (s.includes("none")) {
        c = "None";
      }
      if (s.includes("strict")) {
        c = "Strict";
      }
      if (s.includes("lax")) {
        c = "Lax";
      }
      n.sameSite = c;
    } else {
      n.unparsed ??= [];
      n.unparsed.push(`${a}=${r}`);
    }
    return W5(e, n);
  }
  mWe.exports = {
    parseSetCookie: qKn,
    parseUnparsedAttributes: W5
  };
});
