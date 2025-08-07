var gxe = he((xzt, SKe) => {
  var {
    promisify: _Yn
  } = wn("node:util");
  var CYn = O2();
  var {
    buildMockDispatch: kYn
  } = Yie();
  var {
    kDispatches: $Ke,
    kMockAgent: NKe,
    kClose: GKe,
    kOriginalClose: LKe,
    kOrigin: MKe,
    kOriginalDispatch: EYn,
    kConnected: dxe,
    kIgnoreTrailingSlash: qKe
  } = T2();
  var {
    MockInterceptor: QYn
  } = uxe();
  var jKe = yr();
  var {
    InvalidArgumentError: IYn
  } = hi();
  class UKe extends CYn {
    constructor(e, n) {
      if (!n || !n.agent || typeof n.agent.dispatch !== "function") {
        throw new IYn("Argument opts.agent must implement Agent");
      }
      super(e, n);
      this[NKe] = n.agent;
      this[MKe] = e;
      this[qKe] = n.ignoreTrailingSlash ?? false;
      this[$Ke] = [];
      this[dxe] = 1;
      this[EYn] = this.dispatch;
      this[LKe] = this.close.bind(this);
      this.dispatch = kYn.call(this);
      this.close = this[GKe];
    }
    get [jKe.kConnected]() {
      return this[dxe];
    }
    intercept(e) {
      return new QYn(e && {
        ignoreTrailingSlash: this[qKe],
        ...e
      }, this[$Ke]);
    }
    async [GKe]() {
      await _Yn(this[LKe])();
      this[dxe] = 0;
      this[NKe][jKe.kClients].delete(this[MKe]);
    }
  }
  SKe.exports = UKe;
});
