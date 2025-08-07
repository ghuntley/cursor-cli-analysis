var Ddn = he(xdn => {
  Object.defineProperty(xdn, "__esModule", {
    value: true
  });
  xdn.ReadStreamTokenizer = undefined;
  var hbt = f9e();
  var cwe = hAe();
  var ybt = 256000;
  class Idn extends hbt.AbstractTokenizer {
    constructor(e, n) {
      super(n);
      this.streamReader = new cwe.StreamReader(e);
    }
    async getFileInfo() {
      return this.fileInfo;
    }
    async readBuffer(e, n) {
      let t = this.normalizeOptions(e, n);
      let a = t.position - this.position;
      if (a > 0) {
        await this.ignore(a);
        return this.readBuffer(e, n);
      } else if (a < 0) {
        throw new Error("`options.position` must be equal or greater than `tokenizer.position`");
      }
      if (t.length === 0) {
        return 0;
      }
      let r = await this.streamReader.read(e, t.offset, t.length);
      this.position += r;
      if ((!n || !n.mayBeLess) && r < t.length) {
        throw new cwe.EndOfStreamError();
      }
      return r;
    }
    async peekBuffer(e, n) {
      let t = this.normalizeOptions(e, n);
      let a = 0;
      if (t.position) {
        let r = t.position - this.position;
        if (r > 0) {
          let o = new Uint8Array(t.length + r);
          a = await this.peekBuffer(o, {
            mayBeLess: t.mayBeLess
          });
          e.set(o.subarray(r), t.offset);
          return a - r;
        } else if (r < 0) {
          throw new Error("Cannot peek from a negative offset in a stream");
        }
      }
      if (t.length > 0) {
        try {
          a = await this.streamReader.peek(e, t.offset, t.length);
        } catch (r) {
          if (n && n.mayBeLess && r instanceof cwe.EndOfStreamError) {
            return 0;
          }
          throw r;
        }
        if (!t.mayBeLess && a < t.length) {
          throw new cwe.EndOfStreamError();
        }
      }
      return a;
    }
    async ignore(e) {
      let n = Math.min(ybt, e);
      let t = new Uint8Array(n);
      let a = 0;
      while (a < e) {
        let r = e - a;
        let o = await this.readBuffer(t, {
          length: Math.min(n, r)
        });
        if (o < 0) {
          return o;
        }
        a += o;
      }
      return a;
    }
  }
  xdn.ReadStreamTokenizer = Idn;
});
