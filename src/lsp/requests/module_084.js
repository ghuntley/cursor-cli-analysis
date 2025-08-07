var ASe = he(cSe => {
  Object.defineProperty(cSe, "__esModule", {
    value: true
  });
  cSe.MonikerRequest = cSe.MonikerKind = cSe.UniquenessLevel = undefined;
  var aSe = Jr();
  var iSe;
  (function (e) {
    e.document = "document";
    e.project = "project";
    e.group = "group";
    e.scheme = "scheme";
    e.global = "global";
  })(iSe || (cSe.UniquenessLevel = iSe = {}));
  var rSe;
  (function (e) {
    e.$import = "import";
    e.$export = "export";
    e.local = "local";
  })(rSe || (cSe.MonikerKind = rSe = {}));
  var oSe;
  (function (e) {
    e.method = "textDocument/moniker";
    e.messageDirection = aSe.MessageDirection.clientToServer;
    e.type = new aSe.ProtocolRequestType(e.method);
  })(oSe || (cSe.MonikerRequest = oSe = {}));
});
