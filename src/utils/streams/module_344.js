var Cdn = he(b9e => {
  Object.defineProperty(b9e, "__esModule", {
    value: true
  });
  b9e.StreamReader = b9e.EndOfStreamError = undefined;
  var wdn = iwe();
  var mbt = ydn();
  var ubt = iwe();
  Object.defineProperty(b9e, "EndOfStreamError", {
    enumerable: true,
    get: function () {
      return ubt.EndOfStreamError;
    }
  });
  var dbt = 1048576;
  class Bdn {
    constructor(e) {
      this.s = e;
      this.deferred = null;
      this.endOfStream = false;
      this.peekQueue = [];
      if (!e.read || !e.once) {
        throw new Error("Expected an instance of stream.Readable");
      }
      this.s.once("end", () => this.reject(new wdn.EndOfStreamError()));
      this.s.once("error", n => this.reject(n));
      this.s.once("close", () => this.reject(new Error("Stream closed")));
    }
    async peek(e, n, t) {
      let a = await this.read(e, n, t);
      this.peekQueue.push(e.subarray(n, n + a));
      return a;
    }
    async read(e, n, t) {
      if (t === 0) {
        return 0;
      }
      if (this.peekQueue.length === 0 && this.endOfStream) {
        throw new wdn.EndOfStreamError();
      }
      let a = t;
      let r = 0;
      while (this.peekQueue.length > 0 && a > 0) {
        let o = this.peekQueue.pop();
        if (!o) {
          throw new Error("peekData should be defined");
        }
        let c = Math.min(o.length, a);
        e.set(o.subarray(0, c), n + r);
        r += c;
        a -= c;
        if (c < o.length) {
          this.peekQueue.push(o.subarray(c));
        }
      }
      while (a > 0 && !this.endOfStream) {
        let o = Math.min(a, dbt);
        let c = await this.readFromStream(e, n + r, o);
        r += c;
        if (c < o) {
          break;
        }
        a -= c;
      }
      return r;
    }
    async readFromStream(e, n, t) {
      let a = this.s.read(t);
      if (a) {
        e.set(a, n);
        return a.length;
      } else {
        let r = {
          buffer: e,
          offset: n,
          length: t,
          deferred: new mbt.Deferred()
        };
        this.deferred = r.deferred;
        this.s.once("readable", () => {
          this.readDeferred(r);
        });
        return r.deferred.promise;
      }
    }
    readDeferred(e) {
      let n = this.s.read(e.length);
      if (n) {
        e.buffer.set(n, e.offset);
        e.deferred.resolve(n.length);
        this.deferred = null;
      } else {
        this.s.once("readable", () => {
          this.readDeferred(e);
        });
      }
    }
    reject(e) {
      this.endOfStream = true;
      if (this.deferred) {
        this.deferred.reject(e);
        this.deferred = null;
      }
    }
  }
  b9e.StreamReader = Bdn;
});
