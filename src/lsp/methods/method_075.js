var oUe = he(iUe => {
  Object.defineProperty(iUe, "__esModule", {
    value: true
  });
  iUe.FoldingRangeRefreshRequest = iUe.FoldingRangeRequest = undefined;
  var Xme = Jr();
  var tUe;
  (function (e) {
    e.method = "textDocument/foldingRange";
    e.messageDirection = Xme.MessageDirection.clientToServer;
    e.type = new Xme.ProtocolRequestType(e.method);
  })(tUe || (iUe.FoldingRangeRequest = tUe = {}));
  var aUe;
  (function (e) {
    e.method = "workspace/foldingRange/refresh";
    e.messageDirection = Xme.MessageDirection.serverToClient;
    e.type = new Xme.ProtocolRequestType0(e.method);
  })(aUe || (iUe.FoldingRangeRefreshRequest = aUe = {}));
});
