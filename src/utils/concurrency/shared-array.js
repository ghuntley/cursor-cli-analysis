var Eqe = he(Cqe => {
  Object.defineProperty(Cqe, "__esModule", {
    value: true
  });
  Cqe.SharedArrayReceiverStrategy = Cqe.SharedArraySenderStrategy = undefined;
  var R4n = qme();
  var qV;
  (function (e) {
    e.Continue = 0;
    e.Cancelled = 1;
  })(qV ||= {});
  class yqe {
    constructor() {
      this.buffers = new Map();
    }
    enableCancellation(e) {
      if (e.id === null) {
        return;
      }
      let n = new SharedArrayBuffer(4);
      let t = new Int32Array(n, 0, 1);
      t[0] = qV.Continue;
      this.buffers.set(e.id, n);
      e.$cancellationData = n;
    }
    async sendCancellation(e, n) {
      let t = this.buffers.get(n);
      if (t === undefined) {
        return;
      }
      let a = new Int32Array(t, 0, 1);
      Atomics.store(a, 0, qV.Cancelled);
    }
    cleanup(e) {
      this.buffers.delete(e);
    }
    dispose() {
      this.buffers.clear();
    }
  }
  Cqe.SharedArraySenderStrategy = yqe;
  class wqe {
    constructor(e) {
      this.data = new Int32Array(e, 0, 1);
    }
    get isCancellationRequested() {
      return Atomics.load(this.data, 0) === qV.Cancelled;
    }
    get onCancellationRequested() {
      throw new Error("Cancellation over SharedArrayBuffer doesn't support cancellation events");
    }
  }
  class Bqe {
    constructor(e) {
      this.token = new wqe(e);
    }
    cancel() {}
    dispose() {}
  }
  class _qe {
    constructor() {
      this.kind = "request";
    }
    createCancellationTokenSource(e) {
      let n = e.$cancellationData;
      if (n === undefined) {
        return new R4n.CancellationTokenSource();
      }
      return new Bqe(n);
    }
  }
  Cqe.SharedArrayReceiverStrategy = _qe;
});
