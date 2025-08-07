var Nqe = he(Fqe => {
  Object.defineProperty(Fqe, "__esModule", {
    value: true
  });
  Fqe.ReadableStreamMessageReader = Fqe.AbstractMessageReader = Fqe.MessageReader = undefined;
  var kEe = Mw();
  var gL = uL();
  var CEe = dL();
  var O4n = _Ee();
  var vqe;
  (function (e) {
    function n(t) {
      let a = t;
      return a && gL.func(a.listen) && gL.func(a.dispose) && gL.func(a.onError) && gL.func(a.onClose) && gL.func(a.onPartialMessage);
    }
    e.is = n;
  })(vqe || (Fqe.MessageReader = vqe = {}));
  class QEe {
    constructor() {
      this.errorEmitter = new CEe.Emitter();
      this.closeEmitter = new CEe.Emitter();
      this.partialMessageEmitter = new CEe.Emitter();
    }
    dispose() {
      this.errorEmitter.dispose();
      this.closeEmitter.dispose();
    }
    get onError() {
      return this.errorEmitter.event;
    }
    fireError(e) {
      this.errorEmitter.fire(this.asError(e));
    }
    get onClose() {
      return this.closeEmitter.event;
    }
    fireClose() {
      this.closeEmitter.fire(undefined);
    }
    get onPartialMessage() {
      return this.partialMessageEmitter.event;
    }
    firePartialMessage(e) {
      this.partialMessageEmitter.fire(e);
    }
    asError(e) {
      if (e instanceof Error) {
        return e;
      } else {
        return new Error(`Reader received error. Reason: ${gL.string(e.message) ? e.message : "unknown"}`);
      }
    }
  }
  Fqe.AbstractMessageReader = QEe;
  var EEe;
  (function (e) {
    function n(t) {
      let a;
      let r;
      let o;
      let c = new Map();
      let s;
      let A = new Map();
      if (t === undefined || typeof t === "string") {
        a = t ?? "utf-8";
      } else {
        a = t.charset ?? "utf-8";
        if (t.contentDecoder !== undefined) {
          o = t.contentDecoder;
          c.set(o.name, o);
        }
        if (t.contentDecoders !== undefined) {
          for (let l of t.contentDecoders) {
            c.set(l.name, l);
          }
        }
        if (t.contentTypeDecoder !== undefined) {
          s = t.contentTypeDecoder;
          A.set(s.name, s);
        }
        if (t.contentTypeDecoders !== undefined) {
          for (let l of t.contentTypeDecoders) {
            A.set(l.name, l);
          }
        }
      }
      if (s === undefined) {
        s = kEe.default().applicationJson.decoder;
        A.set(s.name, s);
      }
      return {
        charset: a,
        contentDecoder: o,
        contentDecoders: c,
        contentTypeDecoder: s,
        contentTypeDecoders: A
      };
    }
    e.fromOptions = n;
  })(EEe ||= {});
  class Dqe extends QEe {
    constructor(e, n) {
      super();
      this.readable = e;
      this.options = EEe.fromOptions(n);
      this.buffer = kEe.default().messageBuffer.create(this.options.charset);
      this._partialMessageTimeout = 10000;
      this.nextMessageLength = -1;
      this.messageToken = 0;
      this.readSemaphore = new O4n.Semaphore(1);
    }
    set partialMessageTimeout(e) {
      this._partialMessageTimeout = e;
    }
    get partialMessageTimeout() {
      return this._partialMessageTimeout;
    }
    listen(e) {
      this.nextMessageLength = -1;
      this.messageToken = 0;
      this.partialMessageTimer = undefined;
      this.callback = e;
      let n = this.readable.onData(t => {
        this.onData(t);
      });
      this.readable.onError(t => this.fireError(t));
      this.readable.onClose(() => this.fireClose());
      return n;
    }
    onData(e) {
      try {
        this.buffer.append(e);
        while (true) {
          if (this.nextMessageLength === -1) {
            let t = this.buffer.tryReadHeaders(true);
            if (!t) {
              return;
            }
            let a = t.get("content-length");
            if (!a) {
              this.fireError(new Error(`Header must provide a Content-Length property.
${JSON.stringify(Object.fromEntries(t))}`));
              return;
            }
            let r = parseInt(a);
            if (isNaN(r)) {
              this.fireError(new Error(`Content-Length value must be a number. Got ${a}`));
              return;
            }
            this.nextMessageLength = r;
          }
          let n = this.buffer.tryReadBody(this.nextMessageLength);
          if (n === undefined) {
            this.setPartialMessageTimer();
            return;
          }
          this.clearPartialMessageTimer();
          this.nextMessageLength = -1;
          this.readSemaphore.lock(async () => {
            let t = this.options.contentDecoder !== undefined ? await this.options.contentDecoder.decode(n) : n;
            let a = await this.options.contentTypeDecoder.decode(t, this.options);
            this.callback(a);
          }).catch(t => {
            this.fireError(t);
          });
        }
      } catch (n) {
        this.fireError(n);
      }
    }
    clearPartialMessageTimer() {
      if (this.partialMessageTimer) {
        this.partialMessageTimer.dispose();
        this.partialMessageTimer = undefined;
      }
    }
    setPartialMessageTimer() {
      this.clearPartialMessageTimer();
      if (this._partialMessageTimeout <= 0) {
        return;
      }
      this.partialMessageTimer = kEe.default().timer.setTimeout((e, n) => {
        this.partialMessageTimer = undefined;
        if (e === this.messageToken) {
          this.firePartialMessage({
            messageToken: e,
            waitingTime: n
          });
          this.setPartialMessageTimer();
        }
      }, this._partialMessageTimeout, this.messageToken, this._partialMessageTimeout);
    }
  }
  Fqe.ReadableStreamMessageReader = Dqe;
});
