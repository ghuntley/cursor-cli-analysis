var Y0e = he((USt, dYe) => {
  var {
    kConnected: sYe,
    kPending: AYe,
    kRunning: lYe,
    kSize: pYe,
    kFree: sUn,
    kQueued: AUn
  } = yr();
  class mYe {
    constructor(e) {
      this.connected = e[sYe];
      this.pending = e[AYe];
      this.running = e[lYe];
      this.size = e[pYe];
    }
  }
  class uYe {
    constructor(e) {
      this.connected = e[sYe];
      this.free = e[sUn];
      this.pending = e[AYe];
      this.queued = e[AUn];
      this.running = e[lYe];
      this.size = e[pYe];
    }
  }
  dYe.exports = {
    ClientStats: mYe,
    PoolStats: uYe
  };
});
