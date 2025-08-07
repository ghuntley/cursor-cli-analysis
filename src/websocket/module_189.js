var rre = he((s7t, vWe) => {
  var {
    maxUnsigned16Bit: QWe,
    opcodes: gPn
  } = j_();
  var Xxe;
  var ire = null;
  var eY = 8192;
  try {
    Xxe = wn("node:crypto");
  } catch {
    Xxe = {
      randomFillSync: function e(n, t, a) {
        for (let r = 0; r < n.length; ++r) {
          n[r] = Math.random() * 255 | 0;
        }
        return n;
      }
    };
  }
  function IWe() {
    if (eY === 8192) {
      eY = 0;
      Xxe.randomFillSync(ire ??= Buffer.allocUnsafeSlow(8192), 0, 8192);
    }
    return [ire[eY++], ire[eY++], ire[eY++], ire[eY++]];
  }
  class xWe {
    constructor(e) {
      this.frameData = e;
    }
    createFrame(e) {
      let n = this.frameData;
      let t = IWe();
      let a = n?.byteLength ?? 0;
      let r = a;
      let o = 6;
      if (a > QWe) {
        o += 8;
        r = 127;
      } else if (a > 125) {
        o += 2;
        r = 126;
      }
      let c = Buffer.allocUnsafe(a + o);
      c[0] = c[1] = 0;
      c[0] |= 128;
      c[0] = (c[0] & 240) + e;
      /*! ws. MIT License. Einar Otto Stangvik <einaros@gmail.com> */
      c[o - 4] = t[0];
      c[o - 3] = t[1];
      c[o - 2] = t[2];
      c[o - 1] = t[3];
      c[1] = r;
      if (r === 126) {
        c.writeUInt16BE(a, 2);
      } else if (r === 127) {
        c[2] = c[3] = 0;
        c.writeUIntBE(a, 4, 6);
      }
      c[1] |= 128;
      for (let s = 0; s < a; ++s) {
        c[o + s] = n[s] ^ t[s & 3];
      }
      return c;
    }
    static createFastTextFrame(e) {
      let n = IWe();
      let t = e.length;
      for (let c = 0; c < t; ++c) {
        e[c] ^= n[c & 3];
      }
      let a = t;
      let r = 6;
      if (t > QWe) {
        r += 8;
        a = 127;
      } else if (t > 125) {
        r += 2;
        a = 126;
      }
      let o = Buffer.allocUnsafeSlow(r);
      o[0] = gPn.TEXT | 128;
      o[1] = a | 128;
      o[r - 4] = n[0];
      o[r - 3] = n[1];
      o[r - 2] = n[2];
      o[r - 1] = n[3];
      if (a === 126) {
        o.writeUInt16BE(t, 2);
      } else if (a === 127) {
        o[2] = o[3] = 0;
        o.writeUIntBE(t, 4, 6);
      }
      return [o, e];
    }
  }
  vWe.exports = {
    WebsocketFrameSend: xWe
  };
});
