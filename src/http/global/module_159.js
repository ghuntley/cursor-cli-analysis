var uge = he(($zt, APe) => {
  var oPe = Symbol.for("undici.globalDispatcher.1");
  var {
    InvalidArgumentError: tOn
  } = hi();
  var aOn = M5();
  if (sPe() === undefined) {
    cPe(new aOn());
  }
  function cPe(e) {
    if (!e || typeof e.dispatch !== "function") {
      throw new tOn("Argument agent must implement Agent");
    }
    Object.defineProperty(globalThis, oPe, {
      value: e,
      writable: true,
      enumerable: false,
      configurable: false
    });
  }
  function sPe() {
    return globalThis[oPe];
  }
  APe.exports = {
    setGlobalDispatcher: cPe,
    getGlobalDispatcher: sPe
  };
});
