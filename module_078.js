var _Ue = he(wUe => {
  Object.defineProperty(wUe, "__esModule", {
    value: true
  });
  wUe.WorkDoneProgressCancelNotification = wUe.WorkDoneProgressCreateRequest = wUe.WorkDoneProgress = undefined;
  var o6n = qw();
  var Vme = Jr();
  var fUe;
  (function (e) {
    e.type = new o6n.ProgressType();
    function n(t) {
      return t === e.type;
    }
    e.is = n;
  })(fUe || (wUe.WorkDoneProgress = fUe = {}));
  var hUe;
  (function (e) {
    e.method = "window/workDoneProgress/create";
    e.messageDirection = Vme.MessageDirection.serverToClient;
    e.type = new Vme.ProtocolRequestType(e.method);
  })(hUe || (wUe.WorkDoneProgressCreateRequest = hUe = {}));
  var yUe;
  (function (e) {
    e.method = "window/workDoneProgress/cancel";
    e.messageDirection = Vme.MessageDirection.clientToServer;
    e.type = new Vme.ProtocolNotificationType(e.method);
  })(yUe || (wUe.WorkDoneProgressCancelNotification = yUe = {}));
});
