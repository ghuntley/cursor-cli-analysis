var MUe = he(GUe => {
  Object.defineProperty(GUe, "__esModule", {
    value: true
  });
  GUe.SemanticTokensRefreshRequest = GUe.SemanticTokensRangeRequest = GUe.SemanticTokensDeltaRequest = GUe.SemanticTokensRequest = GUe.SemanticTokensRegistrationType = GUe.TokenFormat = undefined;
  var uf = Jr();
  var vUe;
  (function (e) {
    e.Relative = "relative";
  })(vUe || (GUe.TokenFormat = vUe = {}));
  var HV;
  (function (e) {
    e.method = "textDocument/semanticTokens";
    e.type = new uf.RegistrationType(e.method);
  })(HV || (GUe.SemanticTokensRegistrationType = HV = {}));
  var DUe;
  (function (e) {
    e.method = "textDocument/semanticTokens/full";
    e.messageDirection = uf.MessageDirection.clientToServer;
    e.type = new uf.ProtocolRequestType(e.method);
    e.registrationMethod = HV.method;
  })(DUe || (GUe.SemanticTokensRequest = DUe = {}));
  var FUe;
  (function (e) {
    e.method = "textDocument/semanticTokens/full/delta";
    e.messageDirection = uf.MessageDirection.clientToServer;
    e.type = new uf.ProtocolRequestType(e.method);
    e.registrationMethod = HV.method;
  })(FUe || (GUe.SemanticTokensDeltaRequest = FUe = {}));
  var $Ue;
  (function (e) {
    e.method = "textDocument/semanticTokens/range";
    e.messageDirection = uf.MessageDirection.clientToServer;
    e.type = new uf.ProtocolRequestType(e.method);
    e.registrationMethod = HV.method;
  })($Ue || (GUe.SemanticTokensRangeRequest = $Ue = {}));
  var NUe;
  (function (e) {
    e.method = "workspace/semanticTokens/refresh";
    e.messageDirection = uf.MessageDirection.serverToClient;
    e.type = new uf.ProtocolRequestType0(e.method);
  })(NUe || (GUe.SemanticTokensRefreshRequest = NUe = {}));
});
