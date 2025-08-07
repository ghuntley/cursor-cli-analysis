var qme = he(fqe => {
  Object.defineProperty(fqe, "__esModule", {
    value: true
  });
  fqe.CancellationTokenSource = fqe.CancellationToken = undefined;
  var j4n = Mw();
  var U4n = uL();
  var wEe = dL();
  var Mme;
  (function (e) {
    e.None = Object.freeze({
      isCancellationRequested: false,
      onCancellationRequested: wEe.Event.None
    });
    e.Cancelled = Object.freeze({
      isCancellationRequested: true,
      onCancellationRequested: wEe.Event.None
    });
    function n(t) {
      let a = t;
      return a && (a === e.None || a === e.Cancelled || U4n.boolean(a.isCancellationRequested) && !!a.onCancellationRequested);
    }
    e.is = n;
  })(Mme || (fqe.CancellationToken = Mme = {}));
  var S4n = Object.freeze(function (e, n) {
    let t = j4n.default().timer.setTimeout(e.bind(n), 0);
    return {
      dispose() {
        t.dispose();
      }
    };
  });
  class BEe {
    constructor() {
      this._isCancelled = false;
    }
    cancel() {
      if (!this._isCancelled) {
        this._isCancelled = true;
        if (this._emitter) {
          this._emitter.fire(undefined);
          this.dispose();
        }
      }
    }
    get isCancellationRequested() {
      return this._isCancelled;
    }
    get onCancellationRequested() {
      if (this._isCancelled) {
        return S4n;
      }
      if (!this._emitter) {
        this._emitter = new wEe.Emitter();
      }
      return this._emitter.event;
    }
    dispose() {
      if (this._emitter) {
        this._emitter.dispose();
        this._emitter = undefined;
      }
    }
  }
  class bqe {
    get token() {
      if (!this._token) {
        this._token = new BEe();
      }
      return this._token;
    }
    cancel() {
      if (!this._token) {
        this._token = Mme.Cancelled;
      } else {
        this._token.cancel();
      }
    }
    dispose() {
      if (!this._token) {
        this._token = Mme.None;
      } else if (this._token instanceof BEe) {
        this._token.dispose();
      }
    }
  }
  fqe.CancellationTokenSource = bqe;
});
