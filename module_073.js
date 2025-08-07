var Tje = he(Kje => {
  Object.defineProperty(Kje, "__esModule", {
    value: true
  });
  Kje.ConfigurationRequest = undefined;
  var Zje = Jr();
  var Jje;
  (function (e) {
    e.method = "workspace/configuration";
    e.messageDirection = Zje.MessageDirection.serverToClient;
    e.type = new Zje.ProtocolRequestType(e.method);
  })(Jje || (Kje.ConfigurationRequest = Jje = {}));
});
