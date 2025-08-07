var zqe = he(Uqe => {
  Object.defineProperty(Uqe, "__esModule", {
    value: true
  });
  Uqe.WriteableStreamMessageWriter = Uqe.AbstractMessageWriter = Uqe.MessageWriter = undefined;
  var Gqe = Mw();
  var jV = uL();
  var K4n = _Ee();
  var Lqe = dL();
  var P4n = "Content-Length: ";
  var Mqe = `\r
`;
  var qqe;
  (function (e) {
    function n(t) {
      let a = t;
      return a && jV.func(a.dispose) && jV.func(a.onClose) && jV.func(a.onError) && jV.func(a.write);
    }
    e.is = n;
  })(qqe || (Uqe.MessageWriter = qqe = {}));
  class xEe {
    constructor() {
      this.errorEmitter = new Lqe.Emitter();
      this.closeEmitter = new Lqe.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose();
      this.closeEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(e, n, t) {
      this.errorEmitter.fire([this.asError(e), n, t]);
    }
    get onClose() {
      return this.closeEmitter.event;
    }
    fireClose() {
      this.closeEmitter.fire(undefined);
    }
    asError(e) {
      if (e instanceof Error) {
        return e;
      } else {
        return new Error(`Writer received error. Reason: ${jV.string(e.message) ? e.message : "unknown"}`);
      }
    }
  }
  Uqe.AbstractMessageWriter = xEe;
  var IEe;
  (function (e) {
    function n(t) {
      if (t === undefined || typeof t === "string") {
        return {
          charset: t ?? "utf-8",
          contentTypeEncoder: Gqe.default().applicationJson.encoder
        };
      } else {
        return {
          charset: t.charset ?? "utf-8",
          contentEncoder: t.contentEncoder,
          contentTypeEncoder: t.contentTypeEncoder ?? Gqe.default().applicationJson.encoder
        };
      }
    }
    e.fromOptions = n;
  })(IEe ||= {});
  class jqe extends xEe {
    constructor(e, n) {
      super();
      this.writable = e;
      this.options = IEe.fromOptions(n);
      this.errorCount = 0;
      this.writeSemaphore = new K4n.Semaphore(1);
      this.writable.onError(t => this.fireError(t));
      this.writable.onClose(() => this.fireClose());
    }
    async write(e) {
      return this.writeSemaphore.lock(async () => {
        return this.options.contentTypeEncoder.encode(e, this.options).then(t => {
          if (this.options.contentEncoder !== undefined) {
            return this.options.contentEncoder.encode(t);
          } else {
            return t;
          }
        }).then(t => {
          let a = [];
          a.push(P4n, t.byteLength.toString(), Mqe);
          a.push(Mqe);
          return this.doWrite(e, a, t);
        }, t => {
          this.fireError(t);
          throw t;
        });
      });
    }
    async doWrite(e, n, t) {
      try {
        await this.writable.write(n.join(""), "ascii");
        return this.writable.write(t);
      } catch (a) {
        this.handleError(a, e);
        return Promise.reject(a);
      }
    }
    handleError(e, n) {
      this.errorCount++;
      this.fireError(e, n, this.errorCount);
    }
    end() {
      this.writable.end();
    }
  }
  Uqe.WriteableStreamMessageWriter = jqe;
});
