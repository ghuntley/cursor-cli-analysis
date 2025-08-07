var LSe = he(NSe => {
  Object.defineProperty(NSe, "__esModule", {
    value: true
  });
  NSe.DiagnosticRefreshRequest = NSe.WorkspaceDiagnosticRequest = NSe.DocumentDiagnosticRequest = NSe.DocumentDiagnosticReportKind = NSe.DiagnosticServerCancellationData = undefined;
  var $Se = qw();
  var v6n = Pme();
  var kL = Jr();
  var ISe;
  (function (e) {
    function n(t) {
      let a = t;
      return a && v6n.boolean(a.retriggerRequest);
    }
    e.is = n;
  })(ISe || (NSe.DiagnosticServerCancellationData = ISe = {}));
  var xSe;
  (function (e) {
    e.Full = "full";
    e.Unchanged = "unchanged";
  })(xSe || (NSe.DocumentDiagnosticReportKind = xSe = {}));
  var vSe;
  (function (e) {
    e.method = "textDocument/diagnostic";
    e.messageDirection = kL.MessageDirection.clientToServer;
    e.type = new kL.ProtocolRequestType(e.method);
    e.partialResult = new $Se.ProgressType();
  })(vSe || (NSe.DocumentDiagnosticRequest = vSe = {}));
  var DSe;
  (function (e) {
    e.method = "workspace/diagnostic";
    e.messageDirection = kL.MessageDirection.clientToServer;
    e.type = new kL.ProtocolRequestType(e.method);
    e.partialResult = new $Se.ProgressType();
  })(DSe || (NSe.WorkspaceDiagnosticRequest = DSe = {}));
  var FSe;
  (function (e) {
    e.method = "workspace/diagnostic/refresh";
    e.messageDirection = kL.MessageDirection.serverToClient;
    e.type = new kL.ProtocolRequestType0(e.method);
  })(FSe || (NSe.DiagnosticRefreshRequest = FSe = {}));
});
