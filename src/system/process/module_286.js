var Xcn = he(($ea, Wcn) => {
  var WFe = wn("fs");
  var Not = Tcn();
  function Got(e) {
    let t = Buffer.alloc(150);
    let a;
    try {
      a = WFe.openSync(e, "r");
      WFe.readSync(a, t, 0, 150, 0);
      WFe.closeSync(a);
    } catch (r) {}
    return Not(t.toString());
  }
  Wcn.exports = Got;
});
