var gEe = he(nqe => {
  Object.defineProperty(nqe, "__esModule", {
    value: true
  });
  nqe.Message = nqe.NotificationType9 = nqe.NotificationType8 = nqe.NotificationType7 = nqe.NotificationType6 = nqe.NotificationType5 = nqe.NotificationType4 = nqe.NotificationType3 = nqe.NotificationType2 = nqe.NotificationType1 = nqe.NotificationType0 = nqe.NotificationType = nqe.RequestType9 = nqe.RequestType8 = nqe.RequestType7 = nqe.RequestType6 = nqe.RequestType5 = nqe.RequestType4 = nqe.RequestType3 = nqe.RequestType2 = nqe.RequestType1 = nqe.RequestType = nqe.RequestType0 = nqe.AbstractMessageSignature = nqe.ParameterStructures = nqe.ResponseError = nqe.ErrorCodes = undefined;
  var Ok = uL();
  var uEe;
  (function (e) {
    e.ParseError = -32700;
    e.InvalidRequest = -32600;
    e.MethodNotFound = -32601;
    e.InvalidParams = -32602;
    e.InternalError = -32603;
    e.jsonrpcReservedErrorRangeStart = -32099;
    e.serverErrorStart = -32099;
    e.MessageWriteError = -32099;
    e.MessageReadError = -32098;
    e.PendingResponseRejected = -32097;
    e.ConnectionInactive = -32096;
    e.ServerNotInitialized = -32002;
    e.UnknownErrorCode = -32001;
    e.jsonrpcReservedErrorRangeEnd = -32000;
    e.serverErrorEnd = -32000;
  })(uEe || (nqe.ErrorCodes = uEe = {}));
  class dEe extends Error {
    constructor(e, n, t) {
      super(n);
      this.code = Ok.number(e) ? e : uEe.UnknownErrorCode;
      this.data = t;
      Object.setPrototypeOf(this, dEe.prototype);
    }
    toJson() {
      let e = {
        code: this.code,
        message: this.message
      };
      if (this.data !== undefined) {
        e.data = this.data;
      }
      return e;
    }
  }
  nqe.ResponseError = dEe;
  class zs {
    constructor(e) {
      this.kind = e;
    }
    static is(e) {
      return e === zs.auto || e === zs.byName || e === zs.byPosition;
    }
    toString() {
      return this.kind;
    }
  }
  nqe.ParameterStructures = zs;
  zs.auto = new zs("auto");
  zs.byPosition = new zs("byPosition");
  zs.byName = new zs("byName");
  class Zr {
    constructor(e, n) {
      this.method = e;
      this.numberOfParams = n;
    }
    get parameterStructures() {
      return zs.auto;
    }
  }
  nqe.AbstractMessageSignature = Zr;
  class NMe extends Zr {
    constructor(e) {
      super(e, 0);
    }
  }
  nqe.RequestType0 = NMe;
  class GMe extends Zr {
    constructor(e, n = zs.auto) {
      super(e, 1);
      this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  }
  nqe.RequestType = GMe;
  class LMe extends Zr {
    constructor(e, n = zs.auto) {
      super(e, 1);
      this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  }
  nqe.RequestType1 = LMe;
  class MMe extends Zr {
    constructor(e) {
      super(e, 2);
    }
  }
  nqe.RequestType2 = MMe;
  class qMe extends Zr {
    constructor(e) {
      super(e, 3);
    }
  }
  nqe.RequestType3 = qMe;
  class jMe extends Zr {
    constructor(e) {
      super(e, 4);
    }
  }
  nqe.RequestType4 = jMe;
  class UMe extends Zr {
    constructor(e) {
      super(e, 5);
    }
  }
  nqe.RequestType5 = UMe;
  class SMe extends Zr {
    constructor(e) {
      super(e, 6);
    }
  }
  nqe.RequestType6 = SMe;
  class zMe extends Zr {
    constructor(e) {
      super(e, 7);
    }
  }
  nqe.RequestType7 = zMe;
  class RMe extends Zr {
    constructor(e) {
      super(e, 8);
    }
  }
  nqe.RequestType8 = RMe;
  class HMe extends Zr {
    constructor(e) {
      super(e, 9);
    }
  }
  nqe.RequestType9 = HMe;
  class YMe extends Zr {
    constructor(e, n = zs.auto) {
      super(e, 1);
      this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  }
  nqe.NotificationType = YMe;
  class OMe extends Zr {
    constructor(e) {
      super(e, 0);
    }
  }
  nqe.NotificationType0 = OMe;
  class ZMe extends Zr {
    constructor(e, n = zs.auto) {
      super(e, 1);
      this._parameterStructures = n;
    }
    get parameterStructures() {
      return this._parameterStructures;
    }
  }
  nqe.NotificationType1 = ZMe;
  class JMe extends Zr {
    constructor(e) {
      super(e, 2);
    }
  }
  nqe.NotificationType2 = JMe;
  class KMe extends Zr {
    constructor(e) {
      super(e, 3);
    }
  }
  nqe.NotificationType3 = KMe;
  class PMe extends Zr {
    constructor(e) {
      super(e, 4);
    }
  }
  nqe.NotificationType4 = PMe;
  class TMe extends Zr {
    constructor(e) {
      super(e, 5);
    }
  }
  nqe.NotificationType5 = TMe;
  class WMe extends Zr {
    constructor(e) {
      super(e, 6);
    }
  }
  nqe.NotificationType6 = WMe;
  class XMe extends Zr {
    constructor(e) {
      super(e, 7);
    }
  }
  nqe.NotificationType7 = XMe;
  class VMe extends Zr {
    constructor(e) {
      super(e, 8);
    }
  }
  nqe.NotificationType8 = VMe;
  class eqe extends Zr {
    constructor(e) {
      super(e, 9);
    }
  }
  nqe.NotificationType9 = eqe;
  var $Me;
  (function (e) {
    function n(r) {
      let o = r;
      return o && Ok.string(o.method) && (Ok.string(o.id) || Ok.number(o.id));
    }
    e.isRequest = n;
    function t(r) {
      let o = r;
      return o && Ok.string(o.method) && r.id === undefined;
    }
    e.isNotification = t;
    function a(r) {
      let o = r;
      return o && (o.result !== undefined || !!o.error) && (Ok.string(o.id) || Ok.number(o.id) || o.id === null);
    }
    e.isResponse = a;
  })($Me || (nqe.Message = $Me = {}));
});
