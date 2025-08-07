var Xpn = he(mmt => {
  var lmt = Jpn();
  var pmt = Wpn();
  mmt.read = function (e, n) {
    return lmt(e, n || {});
  };
  mmt.write = function (e, n) {
    return pmt(e, n);
  };
});
