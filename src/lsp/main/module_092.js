var u7e = he(p7e => {
  Object.defineProperty(p7e, "__esModule", {
    value: true
  });
  p7e.createProtocolConnection = undefined;
  var l7e = qw();
  function ALn(e, n, t, a) {
    if (l7e.ConnectionStrategy.is(a)) {
      a = {
        connectionStrategy: a
      };
    }
    return l7e.createMessageConnection(e, n, t, a);
  }
  p7e.createProtocolConnection = ALn;
});
