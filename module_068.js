var Jr = he(Eje => {
  Object.defineProperty(Eje, "__esModule", {
    value: true
  });
  Eje.ProtocolNotificationType = Eje.ProtocolNotificationType0 = Eje.ProtocolRequestType = Eje.ProtocolRequestType0 = Eje.RegistrationType = Eje.MessageDirection = undefined;
  var wL = qw();
  var yje;
  (function (e) {
    e.clientToServer = "clientToServer";
    e.serverToClient = "serverToClient";
    e.both = "both";
  })(yje || (Eje.MessageDirection = yje = {}));
  class wje {
    constructor(e) {
      this.method = e;
    }
  }
  Eje.RegistrationType = wje;
  class Bje extends wL.RequestType0 {
    constructor(e) {
      super(e);
    }
  }
  Eje.ProtocolRequestType0 = Bje;
  class _je extends wL.RequestType {
    constructor(e) {
      super(e, wL.ParameterStructures.byName);
    }
  }
  Eje.ProtocolRequestType = _je;
  class Cje extends wL.NotificationType0 {
    constructor(e) {
      super(e);
    }
  }
  Eje.ProtocolNotificationType0 = Cje;
  class kje extends wL.NotificationType {
    constructor(e) {
      super(e, wL.ParameterStructures.byName);
    }
  }
  Eje.ProtocolNotificationType = kje;
});
