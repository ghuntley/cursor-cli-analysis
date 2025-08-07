var Mw = he(pqe => {
  Object.defineProperty(pqe, "__esModule", {
    value: true
  });
  var hEe;
  function yEe() {
    if (hEe === undefined) {
      throw new Error("No runtime abstraction layer installed");
    }
    return hEe;
  }
  (function (e) {
    function n(t) {
      if (t === undefined) {
        throw new Error("No runtime abstraction layer provided");
      }
      hEe = t;
    }
    e.install = n;
  })(yEe ||= {});
  pqe.default = yEe;
});
