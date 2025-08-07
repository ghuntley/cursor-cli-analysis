var Wpn = he((fia, Tpn) => {
  var Kpn = true;
  var Ppn = wn("zlib");
  if (!Ppn.deflateSync) {
    Kpn = false;
  }
  var smt = eW();
  var Amt = Q8e();
  Tpn.exports = function (e, n) {
    if (!Kpn) {
      throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");
    }
    let a = new Amt(n || {});
    let r = [];
    r.push(Buffer.from(smt.PNG_SIGNATURE));
    r.push(a.packIHDR(e.width, e.height));
    if (e.gamma) {
      r.push(a.packGAMA(e.gamma));
    }
    let o = a.filterData(e.data, e.width, e.height);
    let c = Ppn.deflateSync(o, a.getDeflateOptions());
    o = null;
    if (!c || !c.length) {
      throw new Error("bad png - invalid compressed data response");
    }
    r.push(a.packIDAT(c));
    r.push(a.packIEND());
    return Buffer.concat(r);
  };
});
