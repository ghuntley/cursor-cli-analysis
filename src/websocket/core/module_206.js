var ise = he((_Kt, sfe) => {
  var {
    EMPTY_BUFFER: JVn
  } = hy();
  var VDe = Buffer[Symbol.species];
  function KVn(e, n) {
    if (e.length === 0) {
      return JVn;
    }
    if (e.length === 1) {
      return e[0];
    }
    let t = Buffer.allocUnsafe(n);
    let a = 0;
    for (let r = 0; r < e.length; r++) {
      let o = e[r];
      t.set(o, a);
      a += o.length;
    }
    if (a < n) {
      return new VDe(t.buffer, t.byteOffset, a);
    }
    return t;
  }
  function snn(e, n, t, a, r) {
    for (let o = 0; o < r; o++) {
      t[a + o] = e[o] ^ n[o & 3];
    }
  }
  function Ann(e, n) {
    for (let t = 0; t < e.length; t++) {
      e[t] ^= n[t & 3];
    }
  }
  function PVn(e) {
    if (e.length === e.buffer.byteLength) {
      return e.buffer;
    }
    return e.buffer.slice(e.byteOffset, e.byteOffset + e.length);
  }
  function e1e(e) {
    e1e.readOnly = true;
    if (Buffer.isBuffer(e)) {
      return e;
    }
    let n;
    if (e instanceof ArrayBuffer) {
      n = new VDe(e);
    } else if (ArrayBuffer.isView(e)) {
      n = new VDe(e.buffer, e.byteOffset, e.byteLength);
    } else {
      n = Buffer.from(e);
      e1e.readOnly = false;
    }
    return n;
  }
  sfe.exports = {
    concat: KVn,
    mask: snn,
    toArrayBuffer: PVn,
    toBuffer: e1e,
    unmask: Ann
  };
  if (!process.env.WS_NO_BUFFER_UTIL) {
    try {
      let e = (() => {
        throw new Error("Cannot require module bufferutil");
      })();
      sfe.exports.mask = function (n, t, a, r, o) {
        if (o < 48) {
          snn(n, t, a, r, o);
        } else {
          e.mask(n, t, a, r, o);
        }
      };
      sfe.exports.unmask = function (n, t) {
        if (n.length < 32) {
          Ann(n, t);
        } else {
          e.unmask(n, t);
        }
      };
    } catch (e) {}
  }
});
