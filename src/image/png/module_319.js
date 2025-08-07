var Jpn = he((bia, Zpn) => {
  var Ypn = true;
  var Opn = wn("zlib");
  var tmt = Spn();
  if (!Opn.deflateSync) {
    Ypn = false;
  }
  var amt = I8e();
  var imt = Hpn();
  var rmt = _8e();
  var omt = C8e();
  var cmt = k8e();
  Zpn.exports = function (e, n) {
    if (!Ypn) {
      throw new Error("To use the sync capability of this library in old node versions, please pin pngjs to v2.3.0");
    }
    let t;
    function a(M) {
      t = M;
    }
    let r;
    function o(M) {
      r = M;
    }
    function c(M) {
      r.transColor = M;
    }
    function s(M) {
      r.palette = M;
    }
    function A() {
      r.alpha = true;
    }
    let l;
    function p(M) {
      l = M;
    }
    let g = [];
    function b(M) {
      g.push(M);
    }
    let f = new amt(e);
    new rmt(n, {
      read: f.read.bind(f),
      error: a,
      metadata: o,
      gamma: p,
      palette: s,
      transColor: c,
      inflateData: b,
      simpleTransparency: A
    }).start();
    f.process();
    if (t) {
      throw t;
    }
    let y = Buffer.concat(g);
    g.length = 0;
    let w;
    if (r.interlace) {
      w = Opn.inflateSync(y);
    } else {
      let v = ((r.width * r.bpp * r.depth + 7 >> 3) + 1) * r.height;
      w = tmt(y, {
        chunkSize: v,
        maxLength: v
      });
    }
    y = null;
    if (!w || !w.length) {
      throw new Error("bad png - invalid inflate data response");
    }
    let C = imt.process(w, r);
    y = null;
    let Q = omt.dataToBitMap(C, r);
    C = null;
    let I = cmt(Q, r, n.skipRescale);
    r.data = I;
    r.gamma = l || 0;
    return r;
  };
});
