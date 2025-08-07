var gSe = he(uSe => {
  Object.defineProperty(uSe, "__esModule", {
    value: true
  });
  uSe.TypeHierarchySubtypesRequest = uSe.TypeHierarchySupertypesRequest = uSe.TypeHierarchyPrepareRequest = undefined;
  var _L = Jr();
  var lSe;
  (function (e) {
    e.method = "textDocument/prepareTypeHierarchy";
    e.messageDirection = _L.MessageDirection.clientToServer;
    e.type = new _L.ProtocolRequestType(e.method);
  })(lSe || (uSe.TypeHierarchyPrepareRequest = lSe = {}));
  var pSe;
  (function (e) {
    e.method = "typeHierarchy/supertypes";
    e.messageDirection = _L.MessageDirection.clientToServer;
    e.type = new _L.ProtocolRequestType(e.method);
  })(pSe || (uSe.TypeHierarchySupertypesRequest = pSe = {}));
  var mSe;
  (function (e) {
    e.method = "typeHierarchy/subtypes";
    e.messageDirection = _L.MessageDirection.clientToServer;
    e.type = new _L.ProtocolRequestType(e.method);
  })(mSe || (uSe.TypeHierarchySubtypesRequest = mSe = {}));
});
