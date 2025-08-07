var VTe = he((Xzt, XTe) => {
  var uKn = wn("node:assert");
  var {
    URLSerializer: WTe
  } = np();
  var {
    isValidHeaderName: dKn
  } = CA();
  function gKn(e, n, t = false) {
    let a = WTe(e, t);
    let r = WTe(n, t);
    return a === r;
  }
  function bKn(e) {
    uKn(e !== null);
    let n = [];
    for (let t of e.split(",")) {
      t = t.trim();
      if (dKn(t)) {
        n.push(t);
      }
    }
    return n;
  }
  XTe.exports = {
    urlEquals: gKn,
    getFieldValues: bKn
  };
});
