var qIe = he((Azt, $Ze) => {
  var {
    PoolStats: cHn
  } = Y0e();
  var sHn = L2();
  var AHn = $Ie();
  var {
    kConnected: NIe,
    kSize: CZe,
    kRunning: kZe,
    kPending: EZe,
    kQueued: Lie,
    kBusy: lHn,
    kFree: pHn,
    kUrl: mHn,
    kClose: uHn,
    kDestroy: dHn,
    kDispatch: gHn
  } = yr();
  var ml = Symbol("clients");
  var kA = Symbol("needDrain");
  var Mie = Symbol("queue");
  var GIe = Symbol("closed resolve");
  var LIe = Symbol("onDrain");
  var QZe = Symbol("onConnect");
  var IZe = Symbol("onDisconnect");
  var xZe = Symbol("onConnectionError");
  var MIe = Symbol("get dispatcher");
  var vZe = Symbol("add client");
  var DZe = Symbol("remove client");
  class FZe extends sHn {
    constructor() {
      super();
      this[Mie] = new AHn();
      this[ml] = [];
      this[Lie] = 0;
      let e = this;
      this[LIe] = function n(t, a) {
        let r = e[Mie];
        let o = false;
        while (!o) {
          let c = r.shift();
          if (!c) {
            break;
          }
          e[Lie]--;
          o = !this.dispatch(c.opts, c.handler);
        }
        this[kA] = o;
        if (!this[kA] && e[kA]) {
          e[kA] = false;
          e.emit("drain", t, [e, ...a]);
        }
        if (e[GIe] && r.isEmpty()) {
          Promise.all(e[ml].map(c => c.close())).then(e[GIe]);
        }
      };
      this[QZe] = (n, t) => {
        e.emit("connect", n, [e, ...t]);
      };
      this[IZe] = (n, t, a) => {
        e.emit("disconnect", n, [e, ...t], a);
      };
      this[xZe] = (n, t, a) => {
        e.emit("connectionError", n, [e, ...t], a);
      };
    }
    get [lHn]() {
      return this[kA];
    }
    get [NIe]() {
      return this[ml].filter(e => e[NIe]).length;
    }
    get [pHn]() {
      return this[ml].filter(e => e[NIe] && !e[kA]).length;
    }
    get [EZe]() {
      let e = this[Lie];
      for (let {
        [EZe]: n
      } of this[ml]) {
        e += n;
      }
      return e;
    }
    get [kZe]() {
      let e = 0;
      for (let {
        [kZe]: n
      } of this[ml]) {
        e += n;
      }
      return e;
    }
    get [CZe]() {
      let e = this[Lie];
      for (let {
        [CZe]: n
      } of this[ml]) {
        e += n;
      }
      return e;
    }
    get stats() {
      return new cHn(this);
    }
    async [uHn]() {
      if (this[Mie].isEmpty()) {
        await Promise.all(this[ml].map(e => e.close()));
      } else {
        await new Promise(e => {
          this[GIe] = e;
        });
      }
    }
    async [dHn](e) {
      while (true) {
        let n = this[Mie].shift();
        if (!n) {
          break;
        }
        n.handler.onError(e);
      }
      await Promise.all(this[ml].map(n => n.destroy(e)));
    }
    [gHn](e, n) {
      let t = this[MIe]();
      if (!t) {
        this[kA] = true;
        this[Mie].push({
          opts: e,
          handler: n
        });
        this[Lie]++;
      } else if (!t.dispatch(e, n)) {
        t[kA] = true;
        this[kA] = !this[MIe]();
      }
      return !this[kA];
    }
    [vZe](e) {
      e.on("drain", this[LIe]).on("connect", this[QZe]).on("disconnect", this[IZe]).on("connectionError", this[xZe]);
      this[ml].push(e);
      if (this[kA]) {
        queueMicrotask(() => {
          if (this[kA]) {
            this[LIe](e[mHn], [this, e]);
          }
        });
      }
      return this;
    }
    [DZe](e) {
      e.close(() => {
        let n = this[ml].indexOf(e);
        if (n !== -1) {
          this[ml].splice(n, 1);
        }
      });
      this[kA] = this[ml].some(n => !n[kA] && n.closed !== true && n.destroyed !== true);
    }
  }
  $Ze.exports = {
    PoolBase: FZe,
    kClients: ml,
    kNeedDrain: kA,
    kAddClient: vZe,
    kRemoveClient: DZe,
    kGetDispatcher: MIe
  };
});
