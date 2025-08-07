var rPe = he((Fzt, iPe) => {
  var {
    kClients: X2
  } = yr();
  var YYn = M5();
  var {
    kAgent: Bxe,
    kMockAgentSet: Age,
    kMockAgentGet: VKe,
    kDispatches: _xe,
    kIsMockActive: lge,
    kNetConnect: V2,
    kGetNetConnect: OYn,
    kOptions: pge,
    kFactory: mge,
    kMockAgentRegisterCallHistory: Cxe,
    kMockAgentIsCallHistoryEnabled: Zie,
    kMockAgentAddCallHistoryLog: ePe,
    kMockAgentMockCallHistoryInstance: Y5,
    kMockAgentAcceptsNonStandardSearchParameters: nPe,
    kMockCallHistoryAddLog: ZYn
  } = T2();
  var JYn = gxe();
  var KYn = wxe();
  var {
    matchValue: PYn,
    normalizeSearchParams: TYn,
    buildAndValidateMockOptions: WYn
  } = Yie();
  var {
    InvalidArgumentError: tPe,
    UndiciError: XYn
  } = hi();
  var VYn = bie();
  var eOn = XKe();
  var {
    MockCallHistory: nOn
  } = hxe();
  class aPe extends VYn {
    constructor(e) {
      super(e);
      let n = WYn(e);
      this[V2] = true;
      this[lge] = true;
      this[Zie] = n?.enableCallHistory ?? false;
      this[nPe] = n?.acceptNonStandardSearchParameters ?? false;
      if (e?.agent && typeof e.agent.dispatch !== "function") {
        throw new tPe("Argument opts.agent must implement Agent");
      }
      let t = e?.agent ? e.agent : new YYn(e);
      this[Bxe] = t;
      this[X2] = t[X2];
      this[pge] = n;
      if (this[Zie]) {
        this[Cxe]();
      }
    }
    get(e) {
      let n = this[VKe](e);
      if (!n) {
        n = this[mge](e);
        this[Age](e, n);
      }
      return n;
    }
    dispatch(e, n) {
      this.get(e.origin);
      this[ePe](e);
      let t = this[nPe];
      let a = {
        ...e
      };
      if (t && a.path) {
        let [r, o] = a.path.split("?");
        let c = TYn(o, t);
        a.path = `${r}?${c}`;
      }
      return this[Bxe].dispatch(a, n);
    }
    async close() {
      this.clearCallHistory();
      await this[Bxe].close();
      this[X2].clear();
    }
    deactivate() {
      this[lge] = false;
    }
    activate() {
      this[lge] = true;
    }
    enableNetConnect(e) {
      if (typeof e === "string" || typeof e === "function" || e instanceof RegExp) {
        if (Array.isArray(this[V2])) {
          this[V2].push(e);
        } else {
          this[V2] = [e];
        }
      } else if (typeof e === "undefined") {
        this[V2] = true;
      } else {
        throw new tPe("Unsupported matcher. Must be one of String|Function|RegExp.");
      }
    }
    disableNetConnect() {
      this[V2] = false;
    }
    enableCallHistory() {
      this[Zie] = true;
      return this;
    }
    disableCallHistory() {
      this[Zie] = false;
      return this;
    }
    getCallHistory() {
      return this[Y5];
    }
    clearCallHistory() {
      if (this[Y5] !== undefined) {
        this[Y5].clear();
      }
    }
    get isMockActive() {
      return this[lge];
    }
    [Cxe]() {
      if (this[Y5] === undefined) {
        this[Y5] = new nOn();
      }
    }
    [ePe](e) {
      if (this[Zie]) {
        this[Cxe]();
        this[Y5][ZYn](e);
      }
    }
    [Age](e, n) {
      this[X2].set(e, {
        count: 0,
        dispatcher: n
      });
    }
    [mge](e) {
      let n = Object.assign({
        agent: this
      }, this[pge]);
      if (this[pge] && this[pge].connections === 1) {
        return new JYn(e, n);
      } else {
        return new KYn(e, n);
      }
    }
    [VKe](e) {
      let n = this[X2].get(e);
      if (n?.dispatcher) {
        return n.dispatcher;
      }
      if (typeof e !== "string") {
        let t = this[mge]("http://localhost:9999");
        this[Age](e, t);
        return t;
      }
      for (let [t, a] of Array.from(this[X2])) {
        if (a && typeof t !== "string" && PYn(t, e)) {
          let r = this[mge](e);
          this[Age](e, r);
          r[_xe] = a.dispatcher[_xe];
          return r;
        }
      }
    }
    [OYn]() {
      return this[V2];
    }
    pendingInterceptors() {
      let e = this[X2];
      return Array.from(e.entries()).flatMap(([n, t]) => t.dispatcher[_xe].map(a => ({
        ...a,
        origin: n
      }))).filter(({
        pending: n
      }) => n);
    }
    assertNoPendingInterceptors({
      pendingInterceptorsFormatter: e = new eOn()
    } = {}) {
      let n = this.pendingInterceptors();
      if (n.length === 0) {
        return;
      }
      throw new XYn(n.length === 1 ? `1 interceptor is pending:

${e.format(n)}`.trim() : `${n.length} interceptors are pending:

${e.format(n)}`.trim());
    }
  }
  iPe.exports = aPe;
});
