var bie = he((HSt, xYe) => {
  var QUn = wn("node:events");
  var IUn = _de();
  var xUn = e => (n, t) => e(n, IUn.wrap(t));
  class IYe extends QUn {
    dispatch() {
      throw new Error("not implemented");
    }
    close() {
      throw new Error("not implemented");
    }
    destroy() {
      throw new Error("not implemented");
    }
    compose(...e) {
      let n = Array.isArray(e[0]) ? e[0] : e;
      let t = this.dispatch.bind(this);
      for (let a of n) {
        if (a == null) {
          continue;
        }
        if (typeof a !== "function") {
          throw new TypeError(`invalid interceptor, expected function received ${typeof a}`);
        }
        t = a(t);
        t = xUn(t);
        if (t == null || typeof t !== "function" || t.length !== 2) {
          throw new TypeError("invalid interceptor");
        }
      }
      return new Proxy(this, {
        get: (a, r) => r === "dispatch" ? t : a[r]
      });
    }
  }
  xYe.exports = IYe;
});
