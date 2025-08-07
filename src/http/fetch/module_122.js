var iIe = he((XSt, iOe) => {
  var aIe = Symbol.for("undici.globalOrigin.1");
  function _Sn() {
    return globalThis[aIe];
  }
  function CSn(e) {
    if (e === undefined) {
      Object.defineProperty(globalThis, aIe, {
        value: undefined,
        writable: true,
        enumerable: false,
        configurable: false
      });
      return;
    }
    let n = new URL(e);
    if (n.protocol !== "http:" && n.protocol !== "https:") {
      throw new TypeError(`Only http & https urls are allowed, received ${n.protocol}`);
    }
    Object.defineProperty(globalThis, aIe, {
      value: n,
      writable: true,
      enumerable: false,
      configurable: false
    });
  }
  iOe.exports = {
    getGlobalOrigin: _Sn,
    setGlobalOrigin: CSn
  };
});
