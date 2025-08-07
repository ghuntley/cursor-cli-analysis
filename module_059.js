var _Ee = he(Iqe => {
  Object.defineProperty(Iqe, "__esModule", {
    value: true
  });
  Iqe.Semaphore = undefined;
  var Y4n = Mw();
  class Qqe {
    constructor(e = 1) {
      if (e <= 0) {
        throw new Error("Capacity must be greater than 0");
      }
      this._capacity = e;
      this._active = 0;
      this._waiting = [];
    }
    lock(e) {
      return new Promise((n, t) => {
        this._waiting.push({
          thunk: e,
          resolve: n,
          reject: t
        });
        this.runNext();
      });
    }
    get active() {
      return this._active;
    }
    runNext() {
      if (this._waiting.length === 0 || this._active === this._capacity) {
        return;
      }
      Y4n.default().timer.setImmediate(() => this.doRunNext());
    }
    doRunNext() {
      if (this._waiting.length === 0 || this._active === this._capacity) {
        return;
      }
      let e = this._waiting.shift();
      this._active++;
      if (this._active > this._capacity) {
        throw new Error("To many thunks active");
      }
      try {
        let n = e.thunk();
        if (n instanceof Promise) {
          n.then(t => {
            this._active--;
            e.resolve(t);
            this.runNext();
          }, t => {
            this._active--;
            e.reject(t);
            this.runNext();
          });
        } else {
          this._active--;
          e.resolve(n);
          this.runNext();
        }
      } catch (n) {
        this._active--;
        e.reject(n);
        this.runNext();
      }
    }
  }
  Iqe.Semaphore = Qqe;
});
