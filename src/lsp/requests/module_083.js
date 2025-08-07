var tSe = he(eSe => {
  Object.defineProperty(eSe, "__esModule", {
    value: true
  });
  eSe.WillDeleteFilesRequest = eSe.DidDeleteFilesNotification = eSe.DidRenameFilesNotification = eSe.WillRenameFilesRequest = eSe.DidCreateFilesNotification = eSe.WillCreateFilesRequest = eSe.FileOperationPatternKind = undefined;
  var Hp = Jr();
  var JUe;
  (function (e) {
    e.file = "file";
    e.folder = "folder";
  })(JUe || (eSe.FileOperationPatternKind = JUe = {}));
  var KUe;
  (function (e) {
    e.method = "workspace/willCreateFiles";
    e.messageDirection = Hp.MessageDirection.clientToServer;
    e.type = new Hp.ProtocolRequestType(e.method);
  })(KUe || (eSe.WillCreateFilesRequest = KUe = {}));
  var PUe;
  (function (e) {
    e.method = "workspace/didCreateFiles";
    e.messageDirection = Hp.MessageDirection.clientToServer;
    e.type = new Hp.ProtocolNotificationType(e.method);
  })(PUe || (eSe.DidCreateFilesNotification = PUe = {}));
  var TUe;
  (function (e) {
    e.method = "workspace/willRenameFiles";
    e.messageDirection = Hp.MessageDirection.clientToServer;
    e.type = new Hp.ProtocolRequestType(e.method);
  })(TUe || (eSe.WillRenameFilesRequest = TUe = {}));
  var WUe;
  (function (e) {
    e.method = "workspace/didRenameFiles";
    e.messageDirection = Hp.MessageDirection.clientToServer;
    e.type = new Hp.ProtocolNotificationType(e.method);
  })(WUe || (eSe.DidRenameFilesNotification = WUe = {}));
  var XUe;
  (function (e) {
    e.method = "workspace/didDeleteFiles";
    e.messageDirection = Hp.MessageDirection.clientToServer;
    e.type = new Hp.ProtocolNotificationType(e.method);
  })(XUe || (eSe.DidDeleteFilesNotification = XUe = {}));
  var VUe;
  (function (e) {
    e.method = "workspace/willDeleteFiles";
    e.messageDirection = Hp.MessageDirection.clientToServer;
    e.type = new Hp.ProtocolRequestType(e.method);
  })(VUe || (eSe.WillDeleteFilesRequest = VUe = {}));
});
