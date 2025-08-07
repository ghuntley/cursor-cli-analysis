var L2 = he((OSt, NYe) => {
  var DUn = bie();
  var FUn = FYe();
  var {
    ClientDestroyedError: K0e,
    ClientClosedError: $Un,
    InvalidArgumentError: Cde
  } = hi();
  var {
    kDestroy: NUn,
    kClose: GUn,
    kClosed: fie,
    kDestroyed: _5,
    kDispatch: LUn
  } = yr();
  var Yh = Symbol("onDestroyed");
  var C5 = Symbol("onClosed");
  class $Ye extends DUn {
    constructor() {
      super();
      this[_5] = false;
      this[Yh] = null;
      this[fie] = false;
      this[C5] = [];
    }
    get destroyed() {
      return this[_5];
    }
    get closed() {
      return this[fie];
    }
    close(e) {
      if (e === undefined) {
        return new Promise((t, a) => {
          this.close((r, o) => {
            if (r) {
              return a(r);
            } else {
              return t(o);
            }
          });
        });
      }
      if (typeof e !== "function") {
        throw new Cde("invalid callback");
      }
      if (this[_5]) {
        queueMicrotask(() => e(new K0e(), null));
        return;
      }
      if (this[fie]) {
        if (this[C5]) {
          this[C5].push(e);
        } else {
          queueMicrotask(() => e(null, null));
        }
        return;
      }
      this[fie] = true;
      this[C5].push(e);
      let n = () => {
        let t = this[C5];
        this[C5] = null;
        for (let a = 0; a < t.length; a++) {
          t[a](null, null);
        }
      };
      this[GUn]().then(() => this.destroy()).then(() => {
        queueMicrotask(n);
      });
    }
    destroy(e, n) {
      if (typeof e === "function") {
        n = e;
        e = null;
      }
      if (n === undefined) {
        return new Promise((a, r) => {
          this.destroy(e, (o, c) => {
            if (o) {
              return r(o);
            } else {
              return a(c);
            }
          });
        });
      }
      if (typeof n !== "function") {
        throw new Cde("invalid callback");
      }
      if (this[_5]) {
        if (this[Yh]) {
          this[Yh].push(n);
        } else {
          queueMicrotask(() => n(null, null));
        }
        return;
      }
      if (!e) {
        e = new K0e();
      }
      this[_5] = true;
      this[Yh] = this[Yh] || [];
      this[Yh].push(n);
      let t = () => {
        let a = this[Yh];
        this[Yh] = null;
        for (let r = 0; r < a.length; r++) {
          a[r](null, null);
        }
      };
      this[NUn](e).then(() => {
        queueMicrotask(t);
      });
    }
    dispatch(e, n) {
      if (!n || typeof n !== "object") {
        throw new Cde("handler must be an object");
      }
      n = FUn.unwrap(n);
      try {
        if (!e || typeof e !== "object") {
          throw new Cde("opts must be an object.");
        }
        if (this[_5] || this[Yh]) {
          throw new K0e();
        }
        if (this[fie]) {
          throw new $Un();
        }
        return this[LUn](e, n);
      } catch (t) {
        if (typeof n.onError !== "function") {
          throw t;
        }
        n.onError(t);
        return false;
      }
    }
  }
  NYe.exports = $Ye;
});
