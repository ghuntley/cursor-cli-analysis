var pUe = he(AUe => {
  Object.defineProperty(AUe, "__esModule", {
    value: true
  });
  AUe.DeclarationRequest = undefined;
  var cUe = Jr();
  var sUe;
  (function (e) {
    e.method = "textDocument/declaration";
    e.messageDirection = cUe.MessageDirection.clientToServer;
    e.type = new cUe.ProtocolRequestType(e.method);
  })(sUe || (AUe.DeclarationRequest = sUe = {}));
});
