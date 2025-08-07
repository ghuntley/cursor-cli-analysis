var xUe = he(QUe => {
  Object.defineProperty(QUe, "__esModule", {
    value: true
  });
  QUe.CallHierarchyOutgoingCallsRequest = QUe.CallHierarchyIncomingCallsRequest = QUe.CallHierarchyPrepareRequest = undefined;
  var BL = Jr();
  var CUe;
  (function (e) {
    e.method = "textDocument/prepareCallHierarchy";
    e.messageDirection = BL.MessageDirection.clientToServer;
    e.type = new BL.ProtocolRequestType(e.method);
  })(CUe || (QUe.CallHierarchyPrepareRequest = CUe = {}));
  var kUe;
  (function (e) {
    e.method = "callHierarchy/incomingCalls";
    e.messageDirection = BL.MessageDirection.clientToServer;
    e.type = new BL.ProtocolRequestType(e.method);
  })(kUe || (QUe.CallHierarchyIncomingCallsRequest = kUe = {}));
  var EUe;
  (function (e) {
    e.method = "callHierarchy/outgoingCalls";
    e.messageDirection = BL.MessageDirection.clientToServer;
    e.type = new BL.ProtocolRequestType(e.method);
  })(EUe || (QUe.CallHierarchyOutgoingCallsRequest = EUe = {}));
});
