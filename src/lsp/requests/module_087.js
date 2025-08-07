var QSe = he(kSe => {
  Object.defineProperty(kSe, "__esModule", {
    value: true
  });
  kSe.InlayHintRefreshRequest = kSe.InlayHintResolveRequest = kSe.InlayHintRequest = undefined;
  var CL = Jr();
  var BSe;
  (function (e) {
    e.method = "textDocument/inlayHint";
    e.messageDirection = CL.MessageDirection.clientToServer;
    e.type = new CL.ProtocolRequestType(e.method);
  })(BSe || (kSe.InlayHintRequest = BSe = {}));
  var _Se;
  (function (e) {
    e.method = "inlayHint/resolve";
    e.messageDirection = CL.MessageDirection.clientToServer;
    e.type = new CL.ProtocolRequestType(e.method);
  })(_Se || (kSe.InlayHintResolveRequest = _Se = {}));
  var CSe;
  (function (e) {
    e.method = "workspace/inlayHint/refresh";
    e.messageDirection = CL.MessageDirection.serverToClient;
    e.type = new CL.ProtocolRequestType0(e.method);
  })(CSe || (kSe.InlayHintRefreshRequest = CSe = {}));
});
