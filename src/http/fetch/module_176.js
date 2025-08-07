var _Te = he((Pzt, BTe) => {
  var {
    kConnected: fTe,
    kSize: hTe
  } = yr();
  class yTe {
    constructor(e) {
      this.value = e;
    }
    deref() {
      if (this.value[fTe] === 0 && this.value[hTe] === 0) {
        return undefined;
      } else {
        return this.value;
      }
    }
  }
  class wTe {
    constructor(e) {
      this.finalizer = e;
    }
    register(e, n) {
      if (e.on) {
        e.on("disconnect", () => {
          if (e[fTe] === 0 && e[hTe] === 0) {
            this.finalizer(n);
          }
        });
      }
    }
    unregister(e) {}
  }
  BTe.exports = function () {
    if (process.env.NODE_V8_COVERAGE && process.version.startsWith("v18")) {
      process._rawDebug("Using compatibility WeakRef and FinalizationRegistry");
      return {
        WeakRef: yTe,
        FinalizationRegistry: wTe
      };
    }
    return {
      WeakRef,
      FinalizationRegistry
    };
  };
});
