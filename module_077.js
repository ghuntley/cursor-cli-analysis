var bUe = he(dUe => {
  Object.defineProperty(dUe, "__esModule", {
    value: true
  });
  dUe.SelectionRangeRequest = undefined;
  var mUe = Jr();
  var uUe;
  (function (e) {
    e.method = "textDocument/selectionRange";
    e.messageDirection = mUe.MessageDirection.clientToServer;
    e.type = new mUe.ProtocolRequestType(e.method);
  })(uUe || (dUe.SelectionRangeRequest = uUe = {}));
});
