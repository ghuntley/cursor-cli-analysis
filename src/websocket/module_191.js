var qWe = he((l7t, MWe) => {
  var {
    createInflateRaw: DPn,
    Z_DEFAULT_WINDOWBITS: FPn
  } = wn("node:zlib");
  var {
    isValidClientWindowBits: $Pn
  } = r8();
  var NPn = Buffer.from([0, 0, 255, 255]);
  var zge = Symbol("kBuffer");
  var Rge = Symbol("kLength");
  class LWe {
    #e;
    #n = {};
    constructor(e) {
      this.#n.serverNoContextTakeover = e.has("server_no_context_takeover");
      this.#n.serverMaxWindowBits = e.get("server_max_window_bits");
    }
    decompress(e, n, t) {
      if (!this.#e) {
        let a = FPn;
        if (this.#n.serverMaxWindowBits) {
          if (!$Pn(this.#n.serverMaxWindowBits)) {
            t(new Error("Invalid server_max_window_bits"));
            return;
          }
          a = Number.parseInt(this.#n.serverMaxWindowBits);
        }
        this.#e = DPn({
          windowBits: a
        });
        this.#e[zge] = [];
        this.#e[Rge] = 0;
        this.#e.on("data", r => {
          this.#e[zge].push(r);
          this.#e[Rge] += r.length;
        });
        this.#e.on("error", r => {
          this.#e = null;
          t(r);
        });
      }
      this.#e.write(e);
      if (n) {
        this.#e.write(NPn);
      }
      this.#e.flush(() => {
        let a = Buffer.concat(this.#e[zge], this.#e[Rge]);
        this.#e[zge].length = 0;
        this.#e[Rge] = 0;
        t(null, a);
      });
    }
  }
  MWe.exports = {
    PerMessageDeflate: LWe
  };
});
