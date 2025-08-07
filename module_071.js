var Sje = he(jje => {
  Object.defineProperty(jje, "__esModule", {
    value: true
  });
  jje.TypeDefinitionRequest = undefined;
  var Mje = Jr();
  var qje;
  (function (e) {
    e.method = "textDocument/typeDefinition";
    e.messageDirection = Mje.MessageDirection.clientToServer;
    e.type = new Mje.ProtocolRequestType(e.method);
  })(qje || (jje.TypeDefinitionRequest = qje = {}));
});
