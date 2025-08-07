var Txe = he((t7t, pWe) => {
  function QKn(e) {
    for (let n = 0; n < e.length; ++n) {
      let t = e.charCodeAt(n);
      if (t >= 0 && t <= 8 || t >= 10 && t <= 31 || t === 127) {
        return true;
      }
    }
    return false;
  }
  function cWe(e) {
    for (let n = 0; n < e.length; ++n) {
      let t = e.charCodeAt(n);
      if (t < 33 || t > 126 || t === 34 || t === 40 || t === 41 || t === 60 || t === 62 || t === 64 || t === 44 || t === 59 || t === 58 || t === 92 || t === 47 || t === 91 || t === 93 || t === 63 || t === 61 || t === 123 || t === 125) {
        throw new Error("Invalid cookie name");
      }
    }
  }
  function sWe(e) {
    let n = e.length;
    let t = 0;
    if (e[0] === "\"") {
      if (n === 1 || e[n - 1] !== "\"") {
        throw new Error("Invalid cookie value");
      }
      --n;
      ++t;
    }
    while (t < n) {
      let a = e.charCodeAt(t++);
      if (a < 33 || a > 126 || a === 34 || a === 44 || a === 59 || a === 92) {
        throw new Error("Invalid cookie value");
      }
    }
  }
  function AWe(e) {
    for (let n = 0; n < e.length; ++n) {
      let t = e.charCodeAt(n);
      if (t < 32 || t === 127 || t === 59) {
        throw new Error("Invalid cookie path");
      }
    }
  }
  function IKn(e) {
    if (e.startsWith("-") || e.endsWith(".") || e.endsWith("-")) {
      throw new Error("Invalid cookie domain");
    }
  }
  var xKn = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  var vKn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var Gge = Array(61).fill(0).map((e, n) => n.toString().padStart(2, "0"));
  function lWe(e) {
    if (typeof e === "number") {
      e = new Date(e);
    }
    return `${xKn[e.getUTCDay()]}, ${Gge[e.getUTCDate()]} ${vKn[e.getUTCMonth()]} ${e.getUTCFullYear()} ${Gge[e.getUTCHours()]}:${Gge[e.getUTCMinutes()]}:${Gge[e.getUTCSeconds()]} GMT`;
  }
  function DKn(e) {
    if (e < 0) {
      throw new Error("Invalid cookie max-age");
    }
  }
  function FKn(e) {
    if (e.name.length === 0) {
      return null;
    }
    cWe(e.name);
    sWe(e.value);
    let n = [`${e.name}=${e.value}`];
    if (e.name.startsWith("__Secure-")) {
      e.secure = true;
    }
    if (e.name.startsWith("__Host-")) {
      e.secure = true;
      e.domain = null;
      e.path = "/";
    }
    if (e.secure) {
      n.push("Secure");
    }
    if (e.httpOnly) {
      n.push("HttpOnly");
    }
    if (typeof e.maxAge === "number") {
      DKn(e.maxAge);
      n.push(`Max-Age=${e.maxAge}`);
    }
    if (e.domain) {
      IKn(e.domain);
      n.push(`Domain=${e.domain}`);
    }
    if (e.path) {
      AWe(e.path);
      n.push(`Path=${e.path}`);
    }
    if (e.expires && e.expires.toString() !== "Invalid Date") {
      n.push(`Expires=${lWe(e.expires)}`);
    }
    if (e.sameSite) {
      n.push(`SameSite=${e.sameSite}`);
    }
    for (let t of e.unparsed) {
      if (!t.includes("=")) {
        throw new Error("Invalid unparsed");
      }
      let [a, ...r] = t.split("=");
      n.push(`${a.trim()}=${r.join("=")}`);
    }
    return n.join("; ");
  }
  pWe.exports = {
    isCTLExcludingHtab: QKn,
    validateCookieName: cWe,
    validateCookiePath: AWe,
    validateCookieValue: sWe,
    toIMFDate: lWe,
    stringify: FKn
  };
});
