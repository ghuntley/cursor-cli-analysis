var KWe = he((m7t, JWe) => {
  var {
    WebsocketFrameSend: OWe
  } = rre();
  var {
    opcodes: YWe,
    sendHints: o8
  } = j_();
  var RPn = $Ie();
  class ZWe {
    #e = new RPn();
    #n = false;
    #t;
    constructor(e) {
      this.#t = e;
    }
    add(e, n, t) {
      if (t !== o8.blob) {
        if (!this.#n) {
          if (t === o8.text) {
            let {
              0: r,
              1: o
            } = OWe.createFastTextFrame(e);
            this.#t.cork();
            this.#t.write(r);
            this.#t.write(o, n);
            this.#t.uncork();
          } else {
            this.#t.write(ave(e, t), n);
          }
        } else {
          let r = {
            promise: null,
            callback: n,
            frame: ave(e, t)
          };
          this.#e.push(r);
        }
        return;
      }
      let a = {
        promise: e.arrayBuffer().then(r => {
          a.promise = null;
          a.frame = ave(r, t);
        }),
        callback: n,
        frame: null
      };
      this.#e.push(a);
      if (!this.#n) {
        this.#a();
      }
    }
    async #a() {
      this.#n = true;
      let e = this.#e;
      while (!e.isEmpty()) {
        let n = e.shift();
        if (n.promise !== null) {
          await n.promise;
        }
        this.#t.write(n.frame, n.callback);
        n.callback = n.frame = null;
      }
      this.#n = false;
    }
  }
  function ave(e, n) {
    return new OWe(HPn(e, n)).createFrame(n === o8.text ? YWe.TEXT : YWe.BINARY);
  }
  function HPn(e, n) {
    switch (n) {
      case o8.text:
      case o8.typedArray:
        return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
      case o8.arrayBuffer:
      case o8.blob:
        return new Uint8Array(e);
    }
  }
  JWe.exports = {
    SendQueue: ZWe
  };
});
