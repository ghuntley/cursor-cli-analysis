var fPe = he((Lzt, bPe) => {
  var sOn = Ixe();
  function AOn({
    maxRedirections: e
  } = {}) {
    return n => {
      return function t(a, r) {
        let {
          maxRedirections: o = e,
          ...c
        } = a;
        if (o == null || o === 0) {
          return n(a, r);
        }
        let s = {
          ...c,
          maxRedirections: 0
        };
        let A = new sOn(n, o, s, r);
        return n(s, A);
      };
    };
  }
  bPe.exports = AOn;
});
