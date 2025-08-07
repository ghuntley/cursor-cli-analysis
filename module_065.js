var pje = he(lje => {
  Object.defineProperty(lje, "__esModule", {
    value: true
  });
  var oje = wn("util");
  var mf = Yme();
  class Ome extends mf.AbstractMessageBuffer {
    constructor(e = "utf-8") {
      super(e);
    }
    emptyBuffer() {
      return Ome.emptyBuffer;
    }
    fromString(e, n) {
      return Buffer.from(e, n);
    }
    toString(e, n) {
      if (e instanceof Buffer) {
        return e.toString(n);
      } else {
        return new oje.TextDecoder(n).decode(e);
      }
    }
    asNative(e, n) {
      if (n === undefined) {
        if (e instanceof Buffer) {
          return e;
        } else {
          return Buffer.from(e);
        }
      } else if (e instanceof Buffer) {
        return e.slice(0, n);
      } else {
        return Buffer.from(e, 0, n);
      }
    }
    allocNative(e) {
      return Buffer.allocUnsafe(e);
    }
  }
  Ome.emptyBuffer = Buffer.allocUnsafe(0);
  class cje {
    constructor(e) {
      this.stream = e;
    }
    onClose(e) {
      this.stream.on("close", e);
      return mf.Disposable.create(() => this.stream.off("close", e));
    }
    onError(e) {
      this.stream.on("error", e);
      return mf.Disposable.create(() => this.stream.off("error", e));
    }
    onEnd(e) {
      this.stream.on("end", e);
      return mf.Disposable.create(() => this.stream.off("end", e));
    }
    onData(e) {
      this.stream.on("data", e);
      return mf.Disposable.create(() => this.stream.off("data", e));
    }
  }
  class sje {
    constructor(e) {
      this.stream = e;
    }
    onClose(e) {
      this.stream.on("close", e);
      return mf.Disposable.create(() => this.stream.off("close", e));
    }
    onError(e) {
      this.stream.on("error", e);
      return mf.Disposable.create(() => this.stream.off("error", e));
    }
    onEnd(e) {
      this.stream.on("end", e);
      return mf.Disposable.create(() => this.stream.off("end", e));
    }
    write(e, n) {
      return new Promise((t, a) => {
        let r = o => {
          if (o === undefined || o === null) {
            t();
          } else {
            a(o);
          }
        };
        if (typeof e === "string") {
          this.stream.write(e, n, r);
        } else {
          this.stream.write(e, r);
        }
      });
    }
    end() {
      this.stream.end();
    }
  }
  var Aje = Object.freeze({
    messageBuffer: Object.freeze({
      create: e => new Ome(e)
    }),
    applicationJson: Object.freeze({
      encoder: Object.freeze({
        name: "application/json",
        encode: (e, n) => {
          try {
            return Promise.resolve(Buffer.from(JSON.stringify(e, undefined, 0), n.charset));
          } catch (t) {
            return Promise.reject(t);
          }
        }
      }),
      decoder: Object.freeze({
        name: "application/json",
        decode: (e, n) => {
          try {
            if (e instanceof Buffer) {
              return Promise.resolve(JSON.parse(e.toString(n.charset)));
            } else {
              return Promise.resolve(JSON.parse(new oje.TextDecoder(n.charset).decode(e)));
            }
          } catch (t) {
            return Promise.reject(t);
          }
        }
      })
    }),
    stream: Object.freeze({
      asReadableStream: e => new cje(e),
      asWritableStream: e => new sje(e)
    }),
    console,
    timer: Object.freeze({
      setTimeout(e, n, ...t) {
        let a = setTimeout(e, n, ...t);
        return {
          dispose: () => clearTimeout(a)
        };
      },
      setImmediate(e, ...n) {
        let t = setImmediate(e, ...n);
        return {
          dispose: () => clearImmediate(t)
        };
      },
      setInterval(e, n, ...t) {
        let a = setInterval(e, n, ...t);
        return {
          dispose: () => clearInterval(a)
        };
      }
    })
  });
  function jEe() {
    return Aje;
  }
  (function (e) {
    function n() {
      mf.RAL.install(Aje);
    }
    e.install = n;
  })(jEe ||= {});
  lje.default = jEe;
});
