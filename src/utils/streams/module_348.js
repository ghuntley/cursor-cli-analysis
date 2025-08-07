var Gdn = he($dn => {
  Object.defineProperty($dn, "__esModule", {
    value: true
  });
  $dn.BufferTokenizer = undefined;
  var wbt = hAe();
  var Bbt = f9e();
  class Fdn extends Bbt.AbstractTokenizer {
    constructor(e, n) {
      super(n);
      this.uint8Array = e;
      this.fileInfo.size = this.fileInfo.size ? this.fileInfo.size : e.length;
    }
    async readBuffer(e, n) {
      if (n && n.position) {
        if (n.position < this.position) {
          throw new Error("`options.position` must be equal or greater than `tokenizer.position`");
        }
        this.position = n.position;
      }
      let t = await this.peekBuffer(e, n);
      this.position += t;
      return t;
    }
    async peekBuffer(e, n) {
      let t = this.normalizeOptions(e, n);
      let a = Math.min(this.uint8Array.length - t.position, t.length);
      if (!t.mayBeLess && a < t.length) {
        throw new wbt.EndOfStreamError();
      } else {
        e.set(this.uint8Array.subarray(t.position, t.position + a), t.offset);
        return a;
      }
    }
    async close() {}
  }
  $dn.BufferTokenizer = Fdn;
});
