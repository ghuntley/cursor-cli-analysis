var dL = he(dqe => {
  Object.defineProperty(dqe, "__esModule", {
    value: true
  });
  dqe.Emitter = dqe.Event = undefined;
  var M4n = Mw();
  var mqe;
  (function (e) {
    let n = {
      dispose() {}
    };
    e.None = function () {
      return n;
    };
  })(mqe || (dqe.Event = mqe = {}));
  class uqe {
    add(e, n = null, t) {
      if (!this._callbacks) {
        this._callbacks = [];
        this._contexts = [];
      }
      this._callbacks.push(e);
      this._contexts.push(n);
      if (Array.isArray(t)) {
        t.push({
          dispose: () => this.remove(e, n)
        });
      }
    }
    remove(e, n = null) {
      if (!this._callbacks) {
        return;
      }
      let t = false;
      for (let a = 0, r = this._callbacks.length; a < r; a++) {
        if (this._callbacks[a] === e) {
          if (this._contexts[a] === n) {
            this._callbacks.splice(a, 1);
            this._contexts.splice(a, 1);
            return;
          } else {
            t = true;
          }
        }
      }
      if (t) {
        throw new Error("When adding a listener with a context, you should remove it with the same context");
      }
    }
    invoke(...e) {
      if (!this._callbacks) {
        return [];
      }
      let n = [];
      let t = this._callbacks.slice(0);
      let a = this._contexts.slice(0);
      for (let r = 0, o = t.length; r < o; r++) {
        try {
          n.push(t[r].apply(a[r], e));
        } catch (c) {
          M4n.default().console.error(c);
        }
      }
      return n;
    }
    isEmpty() {
      return !this._callbacks || this._callbacks.length === 0;
    }
    dispose() {
      this._callbacks = undefined;
      this._contexts = undefined;
    }
  }
  class Lme {
    constructor(e) {
      this._options = e;
    }
    get event() {
      if (!this._event) {
        this._event = (e, n, t) => {
          if (!this._callbacks) {
            this._callbacks = new uqe();
          }
          if (this._options && this._options.onFirstListenerAdd && this._callbacks.isEmpty()) {
            this._options.onFirstListenerAdd(this);
          }
          this._callbacks.add(e, n);
          let a = {
            dispose: () => {
              if (!this._callbacks) {
                return;
              }
              this._callbacks.remove(e, n);
              a.dispose = Lme._noop;
              if (this._options && this._options.onLastListenerRemove && this._callbacks.isEmpty()) {
                this._options.onLastListenerRemove(this);
              }
            }
          };
          if (Array.isArray(t)) {
            t.push(a);
          }
          return a;
        };
      }
      return this._event;
    }
    fire(e) {
      if (this._callbacks) {
        this._callbacks.invoke.call(this._callbacks, e);
      }
    }
    dispose() {
      if (this._callbacks) {
        this._callbacks.dispose();
        this._callbacks = undefined;
      }
    }
  }
  dqe.Emitter = Lme;
  Lme._noop = function () {};
});
