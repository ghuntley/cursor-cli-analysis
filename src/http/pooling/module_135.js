var HZe = he((pzt, RZe) => {
  var {
    BalancedPoolMissingUpstreamError: kHn,
    InvalidArgumentError: EHn
  } = hi();
  var {
    PoolBase: QHn,
    kClients: Ws,
    kNeedDrain: qie,
    kAddClient: IHn,
    kRemoveClient: xHn,
    kGetDispatcher: vHn
  } = qIe();
  var DHn = L5();
  var {
    kUrl: SIe
  } = yr();
  var {
    parseOrigin: jZe
  } = za();
  var UZe = Symbol("factory");
  var Pde = Symbol("options");
  var SZe = Symbol("kGreatestCommonDivisor");
  var Z2 = Symbol("kCurrentWeight");
  var J2 = Symbol("kIndex");
  var hm = Symbol("kWeight");
  var Tde = Symbol("kMaxWeightPerServer");
  var Wde = Symbol("kErrorPenalty");
  function FHn(e, n) {
    if (e === 0) {
      return n;
    }
    while (n !== 0) {
      let t = n;
      n = e % n;
      e = t;
    }
    return e;
  }
  function $Hn(e, n) {
    return new DHn(e, n);
  }
  class zZe extends QHn {
    constructor(e = [], {
      factory: n = $Hn,
      ...t
    } = {}) {
      if (typeof n !== "function") {
        throw new EHn("factory must be a function.");
      }
      super();
      this[Pde] = t;
      this[J2] = -1;
      this[Z2] = 0;
      this[Tde] = this[Pde].maxWeightPerServer || 100;
      this[Wde] = this[Pde].errorPenalty || 15;
      if (!Array.isArray(e)) {
        e = [e];
      }
      this[UZe] = n;
      for (let a of e) {
        this.addUpstream(a);
      }
      this._updateBalancedPoolStats();
    }
    addUpstream(e) {
      let n = jZe(e).origin;
      if (this[Ws].find(a => a[SIe].origin === n && a.closed !== true && a.destroyed !== true)) {
        return this;
      }
      let t = this[UZe](n, Object.assign({}, this[Pde]));
      this[IHn](t);
      t.on("connect", () => {
        t[hm] = Math.min(this[Tde], t[hm] + this[Wde]);
      });
      t.on("connectionError", () => {
        t[hm] = Math.max(1, t[hm] - this[Wde]);
        this._updateBalancedPoolStats();
      });
      t.on("disconnect", (...a) => {
        let r = a[2];
        if (r && r.code === "UND_ERR_SOCKET") {
          t[hm] = Math.max(1, t[hm] - this[Wde]);
          this._updateBalancedPoolStats();
        }
      });
      for (let a of this[Ws]) {
        a[hm] = this[Tde];
      }
      this._updateBalancedPoolStats();
      return this;
    }
    _updateBalancedPoolStats() {
      let e = 0;
      for (let n = 0; n < this[Ws].length; n++) {
        e = FHn(this[Ws][n][hm], e);
      }
      this[SZe] = e;
    }
    removeUpstream(e) {
      let n = jZe(e).origin;
      let t = this[Ws].find(a => a[SIe].origin === n && a.closed !== true && a.destroyed !== true);
      if (t) {
        this[xHn](t);
      }
      return this;
    }
    get upstreams() {
      return this[Ws].filter(e => e.closed !== true && e.destroyed !== true).map(e => e[SIe].origin);
    }
    [vHn]() {
      if (this[Ws].length === 0) {
        throw new kHn();
      }
      if (!this[Ws].find(r => !r[qie] && r.closed !== true && r.destroyed !== true)) {
        return;
      }
      if (this[Ws].map(r => r[qie]).reduce((r, o) => r && o, true)) {
        return;
      }
      let t = 0;
      let a = this[Ws].findIndex(r => !r[qie]);
      while (t++ < this[Ws].length) {
        this[J2] = (this[J2] + 1) % this[Ws].length;
        let r = this[Ws][this[J2]];
        if (r[hm] > this[Ws][a][hm] && !r[qie]) {
          a = this[J2];
        }
        if (this[J2] === 0) {
          this[Z2] = this[Z2] - this[SZe];
          if (this[Z2] <= 0) {
            this[Z2] = this[Tde];
          }
        }
        if (r[hm] >= this[Z2] && !r[qie]) {
          return r;
        }
      }
      this[Z2] = this[Ws][a][hm];
      this[J2] = a;
      return this[Ws][a];
    }
  }
  RZe.exports = zZe;
});
