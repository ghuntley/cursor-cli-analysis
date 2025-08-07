var wxe = he((vzt, TKe) => {
  var {
    promisify: GYn
  } = wn("node:util");
  var LYn = L5();
  var {
    buildMockDispatch: MYn
  } = Yie();
  var {
    kDispatches: RKe,
    kMockAgent: HKe,
    kClose: YKe,
    kOriginalClose: OKe,
    kOrigin: ZKe,
    kOriginalDispatch: qYn,
    kConnected: yxe,
    kIgnoreTrailingSlash: JKe
  } = T2();
  var {
    MockInterceptor: jYn
  } = uxe();
  var KKe = yr();
  var {
    InvalidArgumentError: UYn
  } = hi();
  class PKe extends LYn {
    constructor(e, n) {
      if (!n || !n.agent || typeof n.agent.dispatch !== "function") {
        throw new UYn("Argument opts.agent must implement Agent");
      }
      super(e, n);
      this[HKe] = n.agent;
      this[ZKe] = e;
      this[JKe] = n.ignoreTrailingSlash ?? false;
      this[RKe] = [];
      this[yxe] = 1;
      this[qYn] = this.dispatch;
      this[OKe] = this.close.bind(this);
      this.dispatch = MYn.call(this);
      this.close = this[YKe];
    }
    get [KKe.kConnected]() {
      return this[yxe];
    }
    intercept(e) {
      return new jYn(e && {
        ignoreTrailingSlash: this[JKe],
        ...e
      }, this[RKe]);
    }
    async [YKe]() {
      await GYn(this[OKe])();
      this[yxe] = 0;
      this[HKe][KKe.kClients].delete(this[ZKe]);
    }
  }
  TKe.exports = PKe;
});
