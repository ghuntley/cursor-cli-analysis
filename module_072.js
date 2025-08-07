var Oje = he(Hje => {
  Object.defineProperty(Hje, "__esModule", {
    value: true
  });
  Hje.DidChangeWorkspaceFoldersNotification = Hje.WorkspaceFoldersRequest = undefined;
  var Tme = Jr();
  var zje;
  (function (e) {
    e.method = "workspace/workspaceFolders";
    e.messageDirection = Tme.MessageDirection.serverToClient;
    e.type = new Tme.ProtocolRequestType0(e.method);
  })(zje || (Hje.WorkspaceFoldersRequest = zje = {}));
  var Rje;
  (function (e) {
    e.method = "workspace/didChangeWorkspaceFolders";
    e.messageDirection = Tme.MessageDirection.clientToServer;
    e.type = new Tme.ProtocolNotificationType(e.method);
  })(Rje || (Hje.DidChangeWorkspaceFoldersNotification = Rje = {}));
});
