var f9e = he(Edn => {
  Object.defineProperty(Edn, "__esModule", {
    value: true
  });
  Edn.AbstractTokenizer = undefined;
  var owe = hAe();
  class kdn {
    constructor(e) {
      this.position = 0;
      this.numBuffer = new Uint8Array(8);
      this.fileInfo = e ? e : {};
    }
    async readToken(e, n = this.position) {
      let t = Buffer.alloc(e.len);
      if ((await this.readBuffer(t, {
        position: n
      })) < e.len) {
        throw new owe.EndOfStreamError();
      }
      return e.get(t, 0);
    }
    async peekToken(e, n = this.position) {
      let t = Buffer.alloc(e.len);
      if ((await this.peekBuffer(t, {
        position: n
      })) < e.len) {
        throw new owe.EndOfStreamError();
      }
      return e.get(t, 0);
    }
    async readNumber(e) {
      if ((await this.readBuffer(this.numBuffer, {
        length: e.len
      })) < e.len) {
        throw new owe.EndOfStreamError();
      }
      return e.get(this.numBuffer, 0);
    }
    async peekNumber(e) {
      if ((await this.peekBuffer(this.numBuffer, {
        length: e.len
      })) < e.len) {
        throw new owe.EndOfStreamError();
      }
      return e.get(this.numBuffer, 0);
    }
    async ignore(e) {
      if (this.fileInfo.size !== undefined) {
        let n = this.fileInfo.size - this.position;
        if (e > n) {
          this.position += n;
          return n;
        }
      }
      this.position += e;
      return e;
    }
    async close() {}
    normalizeOptions(e, n) {
      if (n && n.position !== undefined && n.position < this.position) {
        throw new Error("`options.position` must be equal or greater than `tokenizer.position`");
      }
      if (n) {
        return {
          mayBeLess: n.mayBeLess === true,
          offset: n.offset ? n.offset : 0,
          length: n.length ? n.length : e.length - (n.offset ? n.offset : 0),
          position: n.position ? n.position : this.position
        };
      }
      return {
        mayBeLess: false,
        offset: 0,
        length: e.length,
        position: this.position
      };
    }
  }
  Edn.AbstractTokenizer = kdn;
});
