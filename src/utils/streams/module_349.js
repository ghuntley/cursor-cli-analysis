var Mdn = he(h9e => {
  Object.defineProperty(h9e, "__esModule", {
    value: true
  });
  h9e.fromBuffer = h9e.fromStream = h9e.EndOfStreamError = undefined;
  var _bt = Ddn();
  var Cbt = Gdn();
  var kbt = hAe();
  Object.defineProperty(h9e, "EndOfStreamError", {
    enumerable: true,
    get: function () {
      return kbt.EndOfStreamError;
    }
  });
  function Ebt(e, n) {
    n = n ? n : {};
    return new _bt.ReadStreamTokenizer(e, n);
  }
  h9e.fromStream = Ebt;
  function Qbt(e, n) {
    return new Cbt.BufferTokenizer(e, n);
  }
  h9e.fromBuffer = Qbt;
});
