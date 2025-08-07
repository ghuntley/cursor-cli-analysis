var g7e = he(XA => {
  var lLn = XA && XA.__createBinding || (Object.create ? function (e, n, t, a = t) {
    var r = Object.getOwnPropertyDescriptor(n, t);
    if (!r || ("get" in r ? !n.__esModule : r.writable || r.configurable)) {
      r = {
        enumerable: true,
        get: function () {
          return n[t];
        }
      };
    }
    Object.defineProperty(e, a, r);
  } : function (e, n, t, a = t) {
    e[a] = n[t];
  });
  var tue = XA && XA.__exportStar || function (e, n) {
    for (var t in e) {
      if (t !== "default" && !Object.prototype.hasOwnProperty.call(n, t)) {
        lLn(n, e, t);
      }
    }
  };
  Object.defineProperty(XA, "__esModule", {
    value: true
  });
  XA.LSPErrorCodes = XA.createProtocolConnection = undefined;
  tue(qw(), XA);
  tue(Kme(), XA);
  tue(Jr(), XA);
  tue(A7e(), XA);
  var pLn = u7e();
  Object.defineProperty(XA, "createProtocolConnection", {
    enumerable: true,
    get: function () {
      return pLn.createProtocolConnection;
    }
  });
  var d7e;
  (function (e) {
    e.lspReservedErrorRangeStart = -32899;
    e.RequestFailed = -32803;
    e.ServerCancelled = -32802;
    e.ContentModified = -32801;
    e.RequestCancelled = -32800;
    e.lspReservedErrorRangeEnd = -32800;
  })(d7e || (XA.LSPErrorCodes = d7e = {}));
});
