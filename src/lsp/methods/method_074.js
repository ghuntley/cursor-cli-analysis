var nUe = he(Vje => {
  Object.defineProperty(Vje, "__esModule", {
    value: true
  });
  Vje.ColorPresentationRequest = Vje.DocumentColorRequest = undefined;
  var Wme = Jr();
  var Wje;
  (function (e) {
    e.method = "textDocument/documentColor";
    e.messageDirection = Wme.MessageDirection.clientToServer;
    e.type = new Wme.ProtocolRequestType(e.method);
  })(Wje || (Vje.DocumentColorRequest = Wje = {}));
  var Xje;
  (function (e) {
    e.method = "textDocument/colorPresentation";
    e.messageDirection = Wme.MessageDirection.clientToServer;
    e.type = new Wme.ProtocolRequestType(e.method);
  })(Xje || (Vje.ColorPresentationRequest = Xje = {}));
});
