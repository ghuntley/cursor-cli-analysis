var PSe = he(JSe => {
  Object.defineProperty(JSe, "__esModule", {
    value: true
  });
  JSe.InlineCompletionRequest = undefined;
  var OSe = Jr();
  var ZSe;
  (function (e) {
    e.method = "textDocument/inlineCompletion";
    e.messageDirection = OSe.MessageDirection.clientToServer;
    e.type = new OSe.ProtocolRequestType(e.method);
  })(ZSe || (JSe.InlineCompletionRequest = ZSe = {}));
});
