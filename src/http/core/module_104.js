var j0e = he((GSt, u5e) => {
  var y5 = 0;
  var F0e = 1000;
  var $0e = (F0e >> 1) - 1;
  var zh;
  var N0e = Symbol("kFastTimer");
  var Rh = [];
  var G0e = -2;
  var L0e = -1;
  var p5e = 0;
  var l5e = 1;
  function M0e() {
    y5 += $0e;
    let e = 0;
    let n = Rh.length;
    while (e < n) {
      let t = Rh[e];
      if (t._state === p5e) {
        t._idleStart = y5 - $0e;
        t._state = l5e;
      } else if (t._state === l5e && y5 >= t._idleStart + t._idleTimeout) {
        t._state = L0e;
        t._idleStart = -1;
        t._onTimeout(t._timerArg);
      }
      if (t._state === L0e) {
        t._state = G0e;
        if (--n !== 0) {
          Rh[e] = Rh[n];
        }
      } else {
        ++e;
      }
    }
    Rh.length = n;
    if (Rh.length !== 0) {
      m5e();
    }
  }
  function m5e() {
    if (zh) {
      zh.refresh();
    } else {
      clearTimeout(zh);
      zh = setTimeout(M0e, $0e);
      if (zh.unref) {
        zh.unref();
      }
    }
  }
  class q0e {
    [N0e] = true;
    _state = G0e;
    _idleTimeout = -1;
    _idleStart = -1;
    _onTimeout;
    _timerArg;
    constructor(e, n, t) {
      this._onTimeout = e;
      this._idleTimeout = n;
      this._timerArg = t;
      this.refresh();
    }
    refresh() {
      if (this._state === G0e) {
        Rh.push(this);
      }
      if (!zh || Rh.length === 1) {
        m5e();
      }
      this._state = p5e;
    }
    clear() {
      this._state = L0e;
      this._idleStart = -1;
    }
  }
  u5e.exports = {
    setTimeout(e, n, t) {
      if (n <= F0e) {
        return setTimeout(e, n, t);
      } else {
        return new q0e(e, n, t);
      }
    },
    clearTimeout(e) {
      if (e[N0e]) {
        e.clear();
      } else {
        clearTimeout(e);
      }
    },
    setFastTimeout(e, n, t) {
      return new q0e(e, n, t);
    },
    clearFastTimeout(e) {
      e.clear();
    },
    now() {
      return y5;
    },
    tick(e = 0) {
      y5 += e - F0e + 1;
      M0e();
      M0e();
    },
    reset() {
      y5 = 0;
      Rh.length = 0;
      clearTimeout(zh);
      zh = null;
    },
    kFastTimer: N0e
  };
});
