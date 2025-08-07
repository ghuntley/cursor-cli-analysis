var GPe = he((zzt, NPe) => {
  var $Pe = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
  var DOn = [4, 7, 11, 16, 25];
  var vxe = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  var FOn = [19, 22];
  var $On = [3, 7, 10, 19];
  var NOn = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];
  function GOn(e, n) {
    e = e.toLowerCase();
    switch (e[3]) {
      case ",":
        return LOn(e);
      case " ":
        return MOn(e);
      default:
        return qOn(e, n);
    }
  }
  function LOn(e) {
    if (e.length !== 29) {
      return;
    }
    if (!e.endsWith("gmt")) {
      return;
    }
    for (let f of DOn) {
      if (e[f] !== " ") {
        return;
      }
    }
    for (let f of FOn) {
      if (e[f] !== ":") {
        return;
      }
    }
    let n = e.substring(0, 3);
    if (!$Pe.includes(n)) {
      return;
    }
    let t = e.substring(5, 7);
    let a = Number.parseInt(t);
    if (isNaN(a) || a < 10 && t[0] !== "0") {
      return;
    }
    let r = e.substring(8, 11);
    let o = vxe.indexOf(r);
    if (o === -1) {
      return;
    }
    let c = Number.parseInt(e.substring(12, 16));
    if (isNaN(c)) {
      return;
    }
    let s = e.substring(17, 19);
    let A = Number.parseInt(s);
    if (isNaN(A) || A < 10 && s[0] !== "0") {
      return;
    }
    let l = e.substring(20, 22);
    let p = Number.parseInt(l);
    if (isNaN(p) || p < 10 && l[0] !== "0") {
      return;
    }
    let g = e.substring(23, 25);
    let b = Number.parseInt(g);
    if (isNaN(b) || b < 10 && g[0] !== "0") {
      return;
    }
    return new Date(Date.UTC(c, o, a, A, p, b));
  }
  function MOn(e) {
    if (e.length !== 24) {
      return;
    }
    for (let f of $On) {
      if (e[f] !== " ") {
        return;
      }
    }
    let n = e.substring(0, 3);
    if (!$Pe.includes(n)) {
      return;
    }
    let t = e.substring(4, 7);
    let a = vxe.indexOf(t);
    if (a === -1) {
      return;
    }
    let r = e.substring(8, 10);
    let o = Number.parseInt(r);
    if (isNaN(o) || o < 10 && r[0] !== " ") {
      return;
    }
    let c = e.substring(11, 13);
    let s = Number.parseInt(c);
    if (isNaN(s) || s < 10 && c[0] !== "0") {
      return;
    }
    let A = e.substring(14, 16);
    let l = Number.parseInt(A);
    if (isNaN(l) || l < 10 && A[0] !== "0") {
      return;
    }
    let p = e.substring(17, 19);
    let g = Number.parseInt(p);
    if (isNaN(g) || g < 10 && p[0] !== "0") {
      return;
    }
    let b = Number.parseInt(e.substring(20, 24));
    if (isNaN(b)) {
      return;
    }
    return new Date(Date.UTC(b, a, o, s, l, g));
  }
  function qOn(e, n = new Date()) {
    if (!e.endsWith("gmt")) {
      return;
    }
    let t = e.indexOf(",");
    if (t === -1) {
      return;
    }
    if (e.length - t - 1 !== 23) {
      return;
    }
    let a = e.substring(0, t);
    if (!NOn.includes(a)) {
      return;
    }
    if (e[t + 1] !== " " || e[t + 4] !== "-" || e[t + 8] !== "-" || e[t + 11] !== " " || e[t + 14] !== ":" || e[t + 17] !== ":" || e[t + 20] !== " ") {
      return;
    }
    let r = e.substring(t + 2, t + 4);
    let o = Number.parseInt(r);
    if (isNaN(o) || o < 10 && r[0] !== "0") {
      return;
    }
    let c = e.substring(t + 5, t + 8);
    let s = vxe.indexOf(c);
    if (s === -1) {
      return;
    }
    let A = Number.parseInt(e.substring(t + 9, t + 11));
    if (isNaN(A)) {
      return;
    }
    let l = n.getUTCFullYear();
    let p = l % 100;
    let g = Math.floor(l / 100);
    if (A > p && A - p >= 50) {
      A += (g - 1) * 100;
    } else {
      A += g * 100;
    }
    let b = e.substring(t + 12, t + 14);
    let f = Number.parseInt(b);
    if (isNaN(f) || f < 10 && b[0] !== "0") {
      return;
    }
    let h = e.substring(t + 15, t + 17);
    let y = Number.parseInt(h);
    if (isNaN(y) || y < 10 && h[0] !== "0") {
      return;
    }
    let w = e.substring(t + 18, t + 20);
    let C = Number.parseInt(w);
    if (isNaN(C) || C < 10 && w[0] !== "0") {
      return;
    }
    return new Date(Date.UTC(A, s, o, f, y, C));
  }
  NPe.exports = {
    parseHttpDate: GOn
  };
});
