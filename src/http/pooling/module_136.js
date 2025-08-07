var M5 = he((mzt, XZe) => {
  var {
    InvalidArgumentError: zIe
  } = hi();
  var {
    kClients: ym,
    kRunning: YZe,
    kClose: NHn,
    kDestroy: GHn,
    kDispatch: LHn,
    kUrl: MHn
  } = yr();
  var qHn = L2();
  var jHn = L5();
  var UHn = O2();
  var SHn = za();
  var OZe = Symbol("onConnect");
  var ZZe = Symbol("onDisconnect");
  var JZe = Symbol("onConnectionError");
  var KZe = Symbol("onDrain");
  var PZe = Symbol("factory");
  var TZe = Symbol("options");
  function zHn(e, n) {
    if (n && n.connections === 1) {
      return new UHn(e, n);
    } else {
      return new jHn(e, n);
    }
  }
  class WZe extends qHn {
    constructor({
      factory: e = zHn,
      connect: n,
      ...t
    } = {}) {
      if (typeof e !== "function") {
        throw new zIe("factory must be a function.");
      }
      if (n != null && typeof n !== "function" && typeof n !== "object") {
        throw new zIe("connect must be a function or an object");
      }
      super();
      if (n && typeof n !== "function") {
        n = {
          ...n
        };
      }
      this[TZe] = {
        ...SHn.deepClone(t),
        connect: n
      };
      this[PZe] = e;
      this[ym] = new Map();
      this[KZe] = (a, r) => {
        this.emit("drain", a, [this, ...r]);
      };
      this[OZe] = (a, r) => {
        let o = this[ym].get(a);
        if (o) {
          o.count += 1;
        }
        this.emit("connect", a, [this, ...r]);
      };
      this[ZZe] = (a, r, o) => {
        let c = this[ym].get(a);
        if (c) {
          c.count -= 1;
          if (c.count <= 0) {
            this[ym].delete(a);
            c.dispatcher.destroy();
          }
        }
        this.emit("disconnect", a, [this, ...r], o);
      };
      this[JZe] = (a, r, o) => {
        this.emit("connectionError", a, [this, ...r], o);
      };
    }
    get [YZe]() {
      let e = 0;
      for (let {
        dispatcher: n
      } of this[ym].values()) {
        e += n[YZe];
      }
      return e;
    }
    [LHn](e, n) {
      let t;
      if (e.origin && (typeof e.origin === "string" || e.origin instanceof URL)) {
        t = String(e.origin);
      } else {
        throw new zIe("opts.origin must be a non-empty string or URL.");
      }
      let a = this[ym].get(t);
      let r = a && a.dispatcher;
      if (!r) {
        r = this[PZe](e.origin, this[TZe]).on("drain", this[KZe]).on("connect", this[OZe]).on("disconnect", this[ZZe]).on("connectionError", this[JZe]);
        this[ym].set(t, {
          count: 0,
          dispatcher: r
        });
      }
      return r.dispatch(e, n);
    }
    async [NHn]() {
      let e = [];
      for (let {
        dispatcher: n
      } of this[ym].values()) {
        e.push(n.close());
      }
      this[ym].clear();
      await Promise.all(e);
    }
    async [GHn](e) {
      let n = [];
      for (let {
        dispatcher: t
      } of this[ym].values()) {
        n.push(t.destroy(e));
      }
      this[ym].clear();
      await Promise.all(n);
    }
    get stats() {
      let e = {};
      for (let {
        dispatcher: n
      } of this[ym].values()) {
        if (n.stats) {
          e[n[MHn].origin] = n.stats;
        }
      }
      return e;
    }
  }
  XZe.exports = WZe;
});
