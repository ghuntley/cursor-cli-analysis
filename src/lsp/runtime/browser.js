var qw = he(Qi => {
  var k3n = Qi && Qi.__createBinding || (Object.create ? function (e, n, t, a = t) {
    var r = Object.getOwnPropertyDescriptor(n, t);
    if (!r || ("get" in r ? !n.__esModule : r.writable || r.configurable)) {
      r = {
        enumerable: true,
        get: function () {
          return n[t];
        }
      };
    }
    Object.defineProperty(e, a, r);
  } : function (e, n, t, a = t) {
    e[a] = n[t];
  });
  var E3n = Qi && Qi.__exportStar || function (e, n) {
    for (var t in e) {
      if (t !== "default" && !Object.prototype.hasOwnProperty.call(n, t)) {
        k3n(n, e, t);
      }
    }
  };
  Object.defineProperty(Qi, "__esModule", {
    value: true
  });
  Qi.createMessageConnection = Qi.createServerSocketTransport = Qi.createClientSocketTransport = Qi.createServerPipeTransport = Qi.createClientPipeTransport = Qi.generateRandomPipeName = Qi.StreamMessageWriter = Qi.StreamMessageReader = Qi.SocketMessageWriter = Qi.SocketMessageReader = Qi.PortMessageWriter = Qi.PortMessageReader = Qi.IPCMessageWriter = Qi.IPCMessageReader = undefined;
  var fL = pje();
  fL.default.install();
  var mje = wn("path");
  var Q3n = wn("os");
  var I3n = wn("crypto");
  var Zme = wn("net");
  var jl = Yme();
  E3n(Yme(), Qi);
  class dje extends jl.AbstractMessageReader {
    constructor(e) {
      super();
      this.process = e;
      let n = this.process;
      n.on("error", t => this.fireError(t));
      n.on("close", () => this.fireClose());
    }
    listen(e) {
      this.process.on("message", e);
      return jl.Disposable.create(() => this.process.off("message", e));
    }
  }
  Qi.IPCMessageReader = dje;
  class gje extends jl.AbstractMessageWriter {
    constructor(e) {
      super();
      this.process = e;
      this.errorCount = 0;
      let n = this.process;
      n.on("error", t => this.fireError(t));
      n.on("close", () => this.fireClose);
    }
    write(e) {
      try {
        if (typeof this.process.send === "function") {
          this.process.send(e, undefined, undefined, n => {
            if (n) {
              this.errorCount++;
              this.handleError(n, e);
            } else {
              this.errorCount = 0;
            }
          });
        }
        return Promise.resolve();
      } catch (n) {
        this.handleError(n, e);
        return Promise.reject(n);
      }
    }
    handleError(e, n) {
      this.errorCount++;
      this.fireError(e, n, this.errorCount);
    }
    end() {}
  }
  Qi.IPCMessageWriter = gje;
  class bje extends jl.AbstractMessageReader {
    constructor(e) {
      super();
      this.onData = new jl.Emitter();
      e.on("close", () => this.fireClose);
      e.on("error", n => this.fireError(n));
      e.on("message", n => {
        this.onData.fire(n);
      });
    }
    listen(e) {
      return this.onData.event(e);
    }
  }
  Qi.PortMessageReader = bje;
  class fje extends jl.AbstractMessageWriter {
    constructor(e) {
      super();
      this.port = e;
      this.errorCount = 0;
      e.on("close", () => this.fireClose());
      e.on("error", n => this.fireError(n));
    }
    write(e) {
      try {
        this.port.postMessage(e);
        return Promise.resolve();
      } catch (n) {
        this.handleError(n, e);
        return Promise.reject(n);
      }
    }
    handleError(e, n) {
      this.errorCount++;
      this.fireError(e, n, this.errorCount);
    }
    end() {}
  }
  Qi.PortMessageWriter = fje;
  class hL extends jl.ReadableStreamMessageReader {
    constructor(e, n = "utf-8") {
      super(fL.default().stream.asReadableStream(e), n);
    }
  }
  Qi.SocketMessageReader = hL;
  class yL extends jl.WriteableStreamMessageWriter {
    constructor(e, n) {
      super(fL.default().stream.asWritableStream(e), n);
      this.socket = e;
    }
    dispose() {
      super.dispose();
      this.socket.destroy();
    }
  }
  Qi.SocketMessageWriter = yL;
  class UEe extends jl.ReadableStreamMessageReader {
    constructor(e, n) {
      super(fL.default().stream.asReadableStream(e), n);
    }
  }
  Qi.StreamMessageReader = UEe;
  class SEe extends jl.WriteableStreamMessageWriter {
    constructor(e, n) {
      super(fL.default().stream.asWritableStream(e), n);
    }
  }
  Qi.StreamMessageWriter = SEe;
  var uje = process.env.XDG_RUNTIME_DIR;
  var x3n = new Map([["linux", 107], ["darwin", 103]]);
  function v3n() {
    let e = I3n.randomBytes(21).toString("hex");
    if (process.platform === "win32") {
      return `\\\\.\\pipe\\vscode-jsonrpc-${e}-sock`;
    }
    let n;
    if (uje) {
      n = mje.join(uje, `vscode-ipc-${e}.sock`);
    } else {
      n = mje.join(Q3n.tmpdir(), `vscode-${e}.sock`);
    }
    let t = x3n.get(process.platform);
    if (t !== undefined && n.length > t) {
      fL.default().console.warn(`WARNING: IPC handle "${n}" is longer than ${t} characters.`);
    }
    return n;
  }
  Qi.generateRandomPipeName = v3n;
  function D3n(e, n = "utf-8") {
    let t;
    let a = new Promise((r, o) => {
      t = r;
    });
    return new Promise((r, o) => {
      let c = Zme.createServer(s => {
        c.close();
        t([new hL(s, n), new yL(s, n)]);
      });
      c.on("error", o);
      c.listen(e, () => {
        c.removeListener("error", o);
        r({
          onConnected: () => {
            return a;
          }
        });
      });
    });
  }
  Qi.createClientPipeTransport = D3n;
  function F3n(e, n = "utf-8") {
    let t = Zme.createConnection(e);
    return [new hL(t, n), new yL(t, n)];
  }
  Qi.createServerPipeTransport = F3n;
  function $3n(e, n = "utf-8") {
    let t;
    let a = new Promise((r, o) => {
      t = r;
    });
    return new Promise((r, o) => {
      let c = Zme.createServer(s => {
        c.close();
        t([new hL(s, n), new yL(s, n)]);
      });
      c.on("error", o);
      c.listen(e, "127.0.0.1", () => {
        c.removeListener("error", o);
        r({
          onConnected: () => {
            return a;
          }
        });
      });
    });
  }
  Qi.createClientSocketTransport = $3n;
  function N3n(e, n = "utf-8") {
    let t = Zme.createConnection(e, "127.0.0.1");
    return [new hL(t, n), new yL(t, n)];
  }
  Qi.createServerSocketTransport = N3n;
  function G3n(e) {
    let n = e;
    return n.read !== undefined && n.addListener !== undefined;
  }
  function L3n(e) {
    let n = e;
    return n.write !== undefined && n.addListener !== undefined;
  }
  function M3n(e, n, t, a) {
    if (!t) {
      t = jl.NullLogger;
    }
    let r = G3n(e) ? new UEe(e) : e;
    let o = L3n(n) ? new SEe(n) : n;
    if (jl.ConnectionStrategy.is(a)) {
      a = {
        connectionStrategy: a
      };
    }
    return jl.createMessageConnection(r, o, t, a);
  }
  Qi.createMessageConnection = M3n;
});
