var wSe = he(hSe => {
  Object.defineProperty(hSe, "__esModule", {
    value: true
  });
  hSe.InlineValueRefreshRequest = hSe.InlineValueRequest = undefined;
  var eue = Jr();
  var bSe;
  (function (e) {
    e.method = "textDocument/inlineValue";
    e.messageDirection = eue.MessageDirection.clientToServer;
    e.type = new eue.ProtocolRequestType(e.method);
  })(bSe || (hSe.InlineValueRequest = bSe = {}));
  var fSe;
  (function (e) {
    e.method = "workspace/inlineValue/refresh";
    e.messageDirection = eue.MessageDirection.serverToClient;
    e.type = new eue.ProtocolRequestType0(e.method);
  })(fSe || (hSe.InlineValueRefreshRequest = fSe = {}));
});
