var tje = he(Wqe => {
  Object.defineProperty(Wqe, "__esModule", {
    value: true
  });
  Wqe.createMessageConnection = Wqe.ConnectionOptions = Wqe.MessageStrategy = Wqe.CancellationStrategy = Wqe.CancellationSenderStrategy = Wqe.CancellationReceiverStrategy = Wqe.RequestCancellationReceiverStrategy = Wqe.IdCancellationReceiverStrategy = Wqe.ConnectionStrategy = Wqe.ConnectionError = Wqe.ConnectionErrors = Wqe.LogTraceNotification = Wqe.SetTraceNotification = Wqe.TraceFormat = Wqe.TraceValues = Wqe.Trace = Wqe.NullLogger = Wqe.ProgressType = Wqe.ProgressToken = undefined;
  var Zqe = Mw();
  var go = uL();
  var Ca = gEe();
  var Jqe = fEe();
  var UV = dL();
  var vEe = qme();
  var RV;
  (function (e) {
    e.type = new Ca.NotificationType("$/cancelRequest");
  })(RV ||= {});
  var DEe;
  (function (e) {
    function n(t) {
      return typeof t === "string" || typeof t === "number";
    }
    e.is = n;
  })(DEe || (Wqe.ProgressToken = DEe = {}));
  var SV;
  (function (e) {
    e.type = new Ca.NotificationType("$/progress");
  })(SV ||= {});
  class Tqe {
    constructor() {}
  }
  Wqe.ProgressType = Tqe;
  var FEe;
  (function (e) {
    function n(t) {
      return go.func(t);
    }
    e.is = n;
  })(FEe ||= {});
  Wqe.NullLogger = Object.freeze({
    error: () => {},
    warn: () => {},
    info: () => {},
    log: () => {}
  });
  var Ti;
  (function (e) {
    e[e.Off = 0] = "Off";
    e[e.Messages = 1] = "Messages";
    e[e.Compact = 2] = "Compact";
    e[e.Verbose = 3] = "Verbose";
  })(Ti || (Wqe.Trace = Ti = {}));
  var Kqe;
  (function (e) {
    e.Off = "off";
    e.Messages = "messages";
    e.Compact = "compact";
    e.Verbose = "verbose";
  })(Kqe || (Wqe.TraceValues = Kqe = {}));
  (function (e) {
    function n(a) {
      if (!go.string(a)) {
        return e.Off;
      }
      a = a.toLowerCase();
      switch (a) {
        case "off":
          return e.Off;
        case "messages":
          return e.Messages;
        case "compact":
          return e.Compact;
        case "verbose":
          return e.Verbose;
        default:
          return e.Off;
      }
    }
    e.fromString = n;
    function t(a) {
      switch (a) {
        case e.Off:
          return "off";
        case e.Messages:
          return "messages";
        case e.Compact:
          return "compact";
        case e.Verbose:
          return "verbose";
        default:
          return "off";
      }
    }
    e.toString = t;
  })(Ti || (Wqe.Trace = Ti = {}));
  var ql;
  (function (e) {
    e.Text = "text";
    e.JSON = "json";
  })(ql || (Wqe.TraceFormat = ql = {}));
  (function (e) {
    function n(t) {
      if (!go.string(t)) {
        return e.Text;
      }
      t = t.toLowerCase();
      if (t === "json") {
        return e.JSON;
      } else {
        return e.Text;
      }
    }
    e.fromString = n;
  })(ql || (Wqe.TraceFormat = ql = {}));
  var $Ee;
  (function (e) {
    e.type = new Ca.NotificationType("$/setTrace");
  })($Ee || (Wqe.SetTraceNotification = $Ee = {}));
  var jme;
  (function (e) {
    e.type = new Ca.NotificationType("$/logTrace");
  })(jme || (Wqe.LogTraceNotification = jme = {}));
  var zV;
  (function (e) {
    e[e.Closed = 1] = "Closed";
    e[e.Disposed = 2] = "Disposed";
    e[e.AlreadyListening = 3] = "AlreadyListening";
  })(zV || (Wqe.ConnectionErrors = zV = {}));
  class bL extends Error {
    constructor(e, n) {
      super(n);
      this.code = e;
      Object.setPrototypeOf(this, bL.prototype);
    }
  }
  Wqe.ConnectionError = bL;
  var NEe;
  (function (e) {
    function n(t) {
      let a = t;
      return a && go.func(a.cancelUndispatched);
    }
    e.is = n;
  })(NEe || (Wqe.ConnectionStrategy = NEe = {}));
  var Ume;
  (function (e) {
    function n(t) {
      let a = t;
      return a && (a.kind === undefined || a.kind === "id") && go.func(a.createCancellationTokenSource) && (a.dispose === undefined || go.func(a.dispose));
    }
    e.is = n;
  })(Ume || (Wqe.IdCancellationReceiverStrategy = Ume = {}));
  var GEe;
  (function (e) {
    function n(t) {
      let a = t;
      return a && a.kind === "request" && go.func(a.createCancellationTokenSource) && (a.dispose === undefined || go.func(a.dispose));
    }
    e.is = n;
  })(GEe || (Wqe.RequestCancellationReceiverStrategy = GEe = {}));
  var Sme;
  (function (e) {
    e.Message = Object.freeze({
      createCancellationTokenSource(t) {
        return new vEe.CancellationTokenSource();
      }
    });
    function n(t) {
      return Ume.is(t) || GEe.is(t);
    }
    e.is = n;
  })(Sme || (Wqe.CancellationReceiverStrategy = Sme = {}));
  var zme;
  (function (e) {
    e.Message = Object.freeze({
      sendCancellation(t, a) {
        return t.sendNotification(RV.type, {
          id: a
        });
      },
      cleanup(t) {}
    });
    function n(t) {
      let a = t;
      return a && go.func(a.sendCancellation) && go.func(a.cleanup);
    }
    e.is = n;
  })(zme || (Wqe.CancellationSenderStrategy = zme = {}));
  var Rme;
  (function (e) {
    e.Message = Object.freeze({
      receiver: Sme.Message,
      sender: zme.Message
    });
    function n(t) {
      let a = t;
      return a && Sme.is(a.receiver) && zme.is(a.sender);
    }
    e.is = n;
  })(Rme || (Wqe.CancellationStrategy = Rme = {}));
  var Hme;
  (function (e) {
    function n(t) {
      let a = t;
      return a && go.func(a.handleMessage);
    }
    e.is = n;
  })(Hme || (Wqe.MessageStrategy = Hme = {}));
  var Pqe;
  (function (e) {
    function n(t) {
      let a = t;
      return a && (Rme.is(a.cancellationStrategy) || NEe.is(a.connectionStrategy) || Hme.is(a.messageStrategy));
    }
    e.is = n;
  })(Pqe || (Wqe.ConnectionOptions = Pqe = {}));
  var Bu;
  (function (e) {
    e[e.New = 1] = "New";
    e[e.Listening = 2] = "Listening";
    e[e.Closed = 3] = "Closed";
    e[e.Disposed = 4] = "Disposed";
  })(Bu ||= {});
  function n3n(e, n, t, a) {
    let r = t !== undefined ? t : Wqe.NullLogger;
    let o = 0;
    let c = 0;
    let s = 0;
    let A = "2.0";
    let l = undefined;
    let p = new Map();
    let g = undefined;
    let b = new Map();
    let f = new Map();
    let h;
    let y = new Jqe.LinkedMap();
    let w = new Map();
    let C = new Set();
    let Q = new Map();
    let I = Ti.Off;
    let M = ql.Text;
    let v;
    let F = Bu.New;
    let E = new UV.Emitter();
    let z = new UV.Emitter();
    let U = new UV.Emitter();
    let Z = new UV.Emitter();
    let Y = new UV.Emitter();
    let O = a && a.cancellationStrategy ? a.cancellationStrategy : Rme.Message;
    function H(se) {
      if (se === null) {
        throw new Error("Can't send requests with id null since the response can't be correlated.");
      }
      return "req-" + se.toString();
    }
    function j(se) {
      if (se === null) {
        return "res-unknown-" + (++s).toString();
      } else {
        return "res-" + se.toString();
      }
    }
    function R() {
      return "not-" + (++c).toString();
    }
    function V(se, Me) {
      if (Ca.Message.isRequest(Me)) {
        se.set(H(Me.id), Me);
      } else if (Ca.Message.isResponse(Me)) {
        se.set(j(Me.id), Me);
      } else {
        se.set(R(), Me);
      }
    }
    function oe(se) {
      return;
    }
    function te() {
      return F === Bu.Listening;
    }
    function de() {
      return F === Bu.Closed;
    }
    function Ne() {
      return F === Bu.Disposed;
    }
    function me() {
      if (F === Bu.New || F === Bu.Listening) {
        F = Bu.Closed;
        z.fire(undefined);
      }
    }
    function be(se) {
      E.fire([se, undefined, undefined]);
    }
    function ne(se) {
      E.fire(se);
    }
    e.onClose(me);
    e.onError(be);
    n.onClose(me);
    n.onError(ne);
    function T() {
      if (h || y.size === 0) {
        return;
      }
      h = Zqe.default().timer.setImmediate(() => {
        h = undefined;
        Ge();
      });
    }
    function ee(se) {
      if (Ca.Message.isRequest(se)) {
        qe(se);
      } else if (Ca.Message.isNotification(se)) {
        we(se);
      } else if (Ca.Message.isResponse(se)) {
        _e(se);
      } else {
        ge(se);
      }
    }
    function Ge() {
      if (y.size === 0) {
        return;
      }
      let se = y.shift();
      try {
        let Me = a?.messageStrategy;
        if (Hme.is(Me)) {
          Me.handleMessage(se, ee);
        } else {
          ee(se);
        }
      } finally {
        T();
      }
    }
    let Le = se => {
      try {
        if (Ca.Message.isNotification(se) && se.method === RV.type.method) {
          let Me = se.params.id;
          let Ye = H(Me);
          let Ze = y.get(Ye);
          if (Ca.Message.isRequest(Ze)) {
            let In = a?.connectionStrategy;
            let nn = In && In.cancelUndispatched ? In.cancelUndispatched(Ze, oe) : oe(Ze);
            if (nn && (nn.error !== undefined || nn.result !== undefined)) {
              y.delete(Ye);
              Q.delete(Me);
              nn.id = Ze.id;
              K(nn, se.method, Date.now());
              n.write(nn).catch(() => r.error("Sending response for canceled message failed."));
              return;
            }
          }
          let yn = Q.get(Me);
          if (yn !== undefined) {
            yn.cancel();
            Ke(se);
            return;
          } else {
            C.add(Me);
          }
        }
        V(y, se);
      } finally {
        T();
      }
    };
    function qe(se) {
      if (Ne()) {
        return;
      }
      function Me(Mn, $n, Ln) {
        let fn = {
          jsonrpc: A,
          id: se.id
        };
        if (Mn instanceof Ca.ResponseError) {
          fn.error = Mn.toJson();
        } else {
          fn.result = Mn === undefined ? null : Mn;
        }
        K(fn, $n, Ln);
        n.write(fn).catch(() => r.error("Sending response failed."));
      }
      function Ye(Mn, $n, Ln) {
        let fn = {
          jsonrpc: A,
          id: se.id,
          error: Mn.toJson()
        };
        K(fn, $n, Ln);
        n.write(fn).catch(() => r.error("Sending response failed."));
      }
      function Ze(Mn = null, $n, Ln) {
        let fn = {
          jsonrpc: A,
          id: se.id,
          result: Mn
        };
        K(fn, $n, Ln);
        n.write(fn).catch(() => r.error("Sending response failed."));
      }
      Ee(se);
      let yn = p.get(se.method);
      let In;
      let nn;
      if (yn) {
        In = yn.type;
        nn = yn.handler;
      }
      let tn = Date.now();
      if (nn || l) {
        let Mn = se.id ?? String(Date.now());
        let $n = Ume.is(O.receiver) ? O.receiver.createCancellationTokenSource(Mn) : O.receiver.createCancellationTokenSource(se);
        if (se.id !== null && C.has(se.id)) {
          $n.cancel();
        }
        if (se.id !== null) {
          Q.set(Mn, $n);
        }
        try {
          let Ln;
          if (nn) {
            if (se.params === undefined) {
              if (In !== undefined && In.numberOfParams !== 0) {
                Ye(new Ca.ResponseError(Ca.ErrorCodes.InvalidParams, `Request ${se.method} defines ${In.numberOfParams} params but received none.`), se.method, tn);
                return;
              }
              Ln = nn($n.token);
            } else if (Array.isArray(se.params)) {
              if (In !== undefined && In.parameterStructures === Ca.ParameterStructures.byName) {
                Ye(new Ca.ResponseError(Ca.ErrorCodes.InvalidParams, `Request ${se.method} defines parameters by name but received parameters by position`), se.method, tn);
                return;
              }
              Ln = nn(...se.params, $n.token);
            } else {
              if (In !== undefined && In.parameterStructures === Ca.ParameterStructures.byPosition) {
                Ye(new Ca.ResponseError(Ca.ErrorCodes.InvalidParams, `Request ${se.method} defines parameters by position but received parameters by name`), se.method, tn);
                return;
              }
              Ln = nn(se.params, $n.token);
            }
          } else if (l) {
            Ln = l(se.method, se.params, $n.token);
          }
          let fn = Ln;
          if (!Ln) {
            Q.delete(Mn);
            Ze(Ln, se.method, tn);
          } else if (fn.then) {
            fn.then(gn => {
              Q.delete(Mn);
              Me(gn, se.method, tn);
            }, gn => {
              Q.delete(Mn);
              if (gn instanceof Ca.ResponseError) {
                Ye(gn, se.method, tn);
              } else if (gn && go.string(gn.message)) {
                Ye(new Ca.ResponseError(Ca.ErrorCodes.InternalError, `Request ${se.method} failed with message: ${gn.message}`), se.method, tn);
              } else {
                Ye(new Ca.ResponseError(Ca.ErrorCodes.InternalError, `Request ${se.method} failed unexpectedly without providing any details.`), se.method, tn);
              }
            });
          } else {
            Q.delete(Mn);
            Me(Ln, se.method, tn);
          }
        } catch (Ln) {
          Q.delete(Mn);
          if (Ln instanceof Ca.ResponseError) {
            Me(Ln, se.method, tn);
          } else if (Ln && go.string(Ln.message)) {
            Ye(new Ca.ResponseError(Ca.ErrorCodes.InternalError, `Request ${se.method} failed with message: ${Ln.message}`), se.method, tn);
          } else {
            Ye(new Ca.ResponseError(Ca.ErrorCodes.InternalError, `Request ${se.method} failed unexpectedly without providing any details.`), se.method, tn);
          }
        }
      } else {
        Ye(new Ca.ResponseError(Ca.ErrorCodes.MethodNotFound, `Unhandled method ${se.method}`), se.method, tn);
      }
    }
    function _e(se) {
      if (Ne()) {
        return;
      }
      if (se.id === null) {
        if (se.error) {
          r.error(`Received response message without id: Error is: 
${JSON.stringify(se.error, undefined, 4)}`);
        } else {
          r.error("Received response message without id. No further error information provided.");
        }
      } else {
        let Me = se.id;
        let Ye = w.get(Me);
        De(se, Ye);
        if (Ye !== undefined) {
          w.delete(Me);
          try {
            if (se.error) {
              let Ze = se.error;
              Ye.reject(new Ca.ResponseError(Ze.code, Ze.message, Ze.data));
            } else if (se.result !== undefined) {
              Ye.resolve(se.result);
            } else {
              throw new Error("Should never happen.");
            }
          } catch (Ze) {
            if (Ze.message) {
              r.error(`Response handler '${Ye.method}' failed with message: ${Ze.message}`);
            } else {
              r.error(`Response handler '${Ye.method}' failed unexpectedly.`);
            }
          }
        }
      }
    }
    function we(se) {
      if (Ne()) {
        return;
      }
      let Me = undefined;
      let Ye;
      if (se.method === RV.type.method) {
        let Ze = se.params.id;
        C.delete(Ze);
        Ke(se);
        return;
      } else {
        let Ze = b.get(se.method);
        if (Ze) {
          Ye = Ze.handler;
          Me = Ze.type;
        }
      }
      if (Ye || g) {
        try {
          Ke(se);
          if (Ye) {
            if (se.params === undefined) {
              if (Me !== undefined) {
                if (Me.numberOfParams !== 0 && Me.parameterStructures !== Ca.ParameterStructures.byName) {
                  r.error(`Notification ${se.method} defines ${Me.numberOfParams} params but received none.`);
                }
              }
              Ye();
            } else if (Array.isArray(se.params)) {
              let Ze = se.params;
              if (se.method === SV.type.method && Ze.length === 2 && DEe.is(Ze[0])) {
                Ye({
                  token: Ze[0],
                  value: Ze[1]
                });
              } else {
                if (Me !== undefined) {
                  if (Me.parameterStructures === Ca.ParameterStructures.byName) {
                    r.error(`Notification ${se.method} defines parameters by name but received parameters by position`);
                  }
                  if (Me.numberOfParams !== se.params.length) {
                    r.error(`Notification ${se.method} defines ${Me.numberOfParams} params but received ${Ze.length} arguments`);
                  }
                }
                Ye(...Ze);
              }
            } else {
              if (Me !== undefined && Me.parameterStructures === Ca.ParameterStructures.byPosition) {
                r.error(`Notification ${se.method} defines parameters by position but received parameters by name`);
              }
              Ye(se.params);
            }
          } else if (g) {
            g(se.method, se.params);
          }
        } catch (Ze) {
          if (Ze.message) {
            r.error(`Notification handler '${se.method}' failed with message: ${Ze.message}`);
          } else {
            r.error(`Notification handler '${se.method}' failed unexpectedly.`);
          }
        }
      } else {
        U.fire(se);
      }
    }
    function ge(se) {
      if (!se) {
        r.error("Received empty message.");
        return;
      }
      r.error(`Received message which is neither a response nor a notification message:
${JSON.stringify(se, null, 4)}`);
      let Me = se;
      if (go.string(Me.id) || go.number(Me.id)) {
        let Ye = Me.id;
        let Ze = w.get(Ye);
        if (Ze) {
          Ze.reject(new Error("The received response has neither a result nor an error property."));
        }
      }
    }
    function le(se) {
      if (se === undefined || se === null) {
        return;
      }
      switch (I) {
        case Ti.Verbose:
          return JSON.stringify(se, null, 4);
        case Ti.Compact:
          return JSON.stringify(se);
        default:
          return;
      }
    }
    function ve(se) {
      if (I === Ti.Off || !v) {
        return;
      }
      if (M === ql.Text) {
        let Me = undefined;
        if ((I === Ti.Verbose || I === Ti.Compact) && se.params) {
          Me = `Params: ${le(se.params)}

`;
        }
        v.log(`Sending request '${se.method} - (${se.id})'.`, Me);
      } else {
        ze("send-request", se);
      }
    }
    function Be(se) {
      if (I === Ti.Off || !v) {
        return;
      }
      if (M === ql.Text) {
        let Me = undefined;
        if (I === Ti.Verbose || I === Ti.Compact) {
          if (se.params) {
            Me = `Params: ${le(se.params)}

`;
          } else {
            Me = `No parameters provided.

`;
          }
        }
        v.log(`Sending notification '${se.method}'.`, Me);
      } else {
        ze("send-notification", se);
      }
    }
    function K(se, Me, Ye) {
      if (I === Ti.Off || !v) {
        return;
      }
      if (M === ql.Text) {
        let Ze = undefined;
        if (I === Ti.Verbose || I === Ti.Compact) {
          if (se.error && se.error.data) {
            Ze = `Error data: ${le(se.error.data)}

`;
          } else if (se.result) {
            Ze = `Result: ${le(se.result)}

`;
          } else if (se.error === undefined) {
            Ze = `No result returned.

`;
          }
        }
        v.log(`Sending response '${Me} - (${se.id})'. Processing request took ${Date.now() - Ye}ms`, Ze);
      } else {
        ze("send-response", se);
      }
    }
    function Ee(se) {
      if (I === Ti.Off || !v) {
        return;
      }
      if (M === ql.Text) {
        let Me = undefined;
        if ((I === Ti.Verbose || I === Ti.Compact) && se.params) {
          Me = `Params: ${le(se.params)}

`;
        }
        v.log(`Received request '${se.method} - (${se.id})'.`, Me);
      } else {
        ze("receive-request", se);
      }
    }
    function Ke(se) {
      if (I === Ti.Off || !v || se.method === jme.type.method) {
        return;
      }
      if (M === ql.Text) {
        let Me = undefined;
        if (I === Ti.Verbose || I === Ti.Compact) {
          if (se.params) {
            Me = `Params: ${le(se.params)}

`;
          } else {
            Me = `No parameters provided.

`;
          }
        }
        v.log(`Received notification '${se.method}'.`, Me);
      } else {
        ze("receive-notification", se);
      }
    }
    function De(se, Me) {
      if (I === Ti.Off || !v) {
        return;
      }
      if (M === ql.Text) {
        let Ye = undefined;
        if (I === Ti.Verbose || I === Ti.Compact) {
          if (se.error && se.error.data) {
            Ye = `Error data: ${le(se.error.data)}

`;
          } else if (se.result) {
            Ye = `Result: ${le(se.result)}

`;
          } else if (se.error === undefined) {
            Ye = `No result returned.

`;
          }
        }
        if (Me) {
          let Ze = se.error ? ` Request failed: ${se.error.message} (${se.error.code}).` : "";
          v.log(`Received response '${Me.method} - (${se.id})' in ${Date.now() - Me.timerStart}ms.${Ze}`, Ye);
        } else {
          v.log(`Received response ${se.id} without active response promise.`, Ye);
        }
      } else {
        ze("receive-response", se);
      }
    }
    function ze(se, Me) {
      if (!v || I === Ti.Off) {
        return;
      }
      let Ye = {
        isLSPMessage: true,
        type: se,
        message: Me,
        timestamp: Date.now()
      };
      v.log(Ye);
    }
    function je() {
      if (de()) {
        throw new bL(zV.Closed, "Connection is closed.");
      }
      if (Ne()) {
        throw new bL(zV.Disposed, "Connection is disposed.");
      }
    }
    function Je() {
      if (te()) {
        throw new bL(zV.AlreadyListening, "Connection is already listening");
      }
    }
    function pn() {
      if (!te()) {
        throw new Error("Call listen() first.");
      }
    }
    function sn(se) {
      if (se === undefined) {
        return null;
      } else {
        return se;
      }
    }
    function Qn(se) {
      if (se === null) {
        return;
      } else {
        return se;
      }
    }
    function Gn(se) {
      return se !== undefined && se !== null && !Array.isArray(se) && typeof se === "object";
    }
    function On(se, Me) {
      switch (se) {
        case Ca.ParameterStructures.auto:
          if (Gn(Me)) {
            return Qn(Me);
          } else {
            return [sn(Me)];
          }
        case Ca.ParameterStructures.byName:
          if (!Gn(Me)) {
            throw new Error("Received parameters by name but param is not an object literal.");
          }
          return Qn(Me);
        case Ca.ParameterStructures.byPosition:
          return [sn(Me)];
        default:
          throw new Error(`Unknown parameter structure ${se.toString()}`);
      }
    }
    function Pn(se, Me) {
      let Ye;
      let Ze = se.numberOfParams;
      switch (Ze) {
        case 0:
          Ye = undefined;
          break;
        case 1:
          Ye = On(se.parameterStructures, Me[0]);
          break;
        default:
          Ye = [];
          for (let yn = 0; yn < Me.length && yn < Ze; yn++) {
            Ye.push(sn(Me[yn]));
          }
          if (Me.length < Ze) {
            for (let yn = Me.length; yn < Ze; yn++) {
              Ye.push(null);
            }
          }
          break;
      }
      return Ye;
    }
    let Bn = {
      sendNotification: (se, ...Me) => {
        je();
        let Ye;
        let Ze;
        if (go.string(se)) {
          Ye = se;
          let In = Me[0];
          let nn = 0;
          let tn = Ca.ParameterStructures.auto;
          if (Ca.ParameterStructures.is(In)) {
            nn = 1;
            tn = In;
          }
          let Mn = Me.length;
          let $n = Mn - nn;
          switch ($n) {
            case 0:
              Ze = undefined;
              break;
            case 1:
              Ze = On(tn, Me[nn]);
              break;
            default:
              if (tn === Ca.ParameterStructures.byName) {
                throw new Error(`Received ${$n} parameters for 'by Name' notification parameter structure.`);
              }
              Ze = Me.slice(nn, Mn).map(Ln => sn(Ln));
              break;
          }
        } else {
          let In = Me;
          Ye = se.method;
          Ze = Pn(se, In);
        }
        let yn = {
          jsonrpc: A,
          method: Ye,
          params: Ze
        };
        Be(yn);
        return n.write(yn).catch(In => {
          r.error("Sending notification failed.");
          throw In;
        });
      },
      onNotification: (se, Me) => {
        je();
        let Ye;
        if (go.func(se)) {
          g = se;
        } else if (Me) {
          if (go.string(se)) {
            Ye = se;
            b.set(se, {
              type: undefined,
              handler: Me
            });
          } else {
            Ye = se.method;
            b.set(se.method, {
              type: se,
              handler: Me
            });
          }
        }
        return {
          dispose: () => {
            if (Ye !== undefined) {
              b.delete(Ye);
            } else {
              g = undefined;
            }
          }
        };
      },
      onProgress: (se, Me, Ye) => {
        if (f.has(Me)) {
          throw new Error(`Progress handler for token ${Me} already registered`);
        }
        f.set(Me, Ye);
        return {
          dispose: () => {
            f.delete(Me);
          }
        };
      },
      sendProgress: (se, Me, Ye) => {
        return Bn.sendNotification(SV.type, {
          token: Me,
          value: Ye
        });
      },
      onUnhandledProgress: Z.event,
      sendRequest: (se, ...Me) => {
        je();
        pn();
        let Ye;
        let Ze;
        let yn = undefined;
        if (go.string(se)) {
          Ye = se;
          let Mn = Me[0];
          let $n = Me[Me.length - 1];
          let Ln = 0;
          let fn = Ca.ParameterStructures.auto;
          if (Ca.ParameterStructures.is(Mn)) {
            Ln = 1;
            fn = Mn;
          }
          let gn = Me.length;
          if (vEe.CancellationToken.is($n)) {
            gn = gn - 1;
            yn = $n;
          }
          let Cn = gn - Ln;
          switch (Cn) {
            case 0:
              Ze = undefined;
              break;
            case 1:
              Ze = On(fn, Me[Ln]);
              break;
            default:
              if (fn === Ca.ParameterStructures.byName) {
                throw new Error(`Received ${Cn} parameters for 'by Name' request parameter structure.`);
              }
              Ze = Me.slice(Ln, gn).map(jn => sn(jn));
              break;
          }
        } else {
          let Mn = Me;
          Ye = se.method;
          Ze = Pn(se, Mn);
          let $n = se.numberOfParams;
          yn = vEe.CancellationToken.is(Mn[$n]) ? Mn[$n] : undefined;
        }
        let In = o++;
        let nn;
        if (yn) {
          nn = yn.onCancellationRequested(() => {
            let Mn = O.sender.sendCancellation(Bn, In);
            if (Mn === undefined) {
              r.log(`Received no promise from cancellation strategy when cancelling id ${In}`);
              return Promise.resolve();
            } else {
              return Mn.catch(() => {
                r.log(`Sending cancellation messages for id ${In} failed`);
              });
            }
          });
        }
        let tn = {
          jsonrpc: A,
          id: In,
          method: Ye,
          params: Ze
        };
        ve(tn);
        if (typeof O.sender.enableCancellation === "function") {
          O.sender.enableCancellation(tn);
        }
        return new Promise(async (Mn, $n) => {
          let Ln = Cn => {
            Mn(Cn);
            O.sender.cleanup(In);
            nn?.dispose();
          };
          let fn = Cn => {
            $n(Cn);
            O.sender.cleanup(In);
            nn?.dispose();
          };
          let gn = {
            method: Ye,
            timerStart: Date.now(),
            resolve: Ln,
            reject: fn
          };
          try {
            await n.write(tn);
            w.set(In, gn);
          } catch (Cn) {
            r.error("Sending request failed.");
            gn.reject(new Ca.ResponseError(Ca.ErrorCodes.MessageWriteError, Cn.message ? Cn.message : "Unknown reason"));
            throw Cn;
          }
        });
      },
      onRequest: (se, Me) => {
        je();
        let Ye = null;
        if (FEe.is(se)) {
          Ye = undefined;
          l = se;
        } else if (go.string(se)) {
          Ye = null;
          if (Me !== undefined) {
            Ye = se;
            p.set(se, {
              handler: Me,
              type: undefined
            });
          }
        } else if (Me !== undefined) {
          Ye = se.method;
          p.set(se.method, {
            type: se,
            handler: Me
          });
        }
        return {
          dispose: () => {
            if (Ye === null) {
              return;
            }
            if (Ye !== undefined) {
              p.delete(Ye);
            } else {
              l = undefined;
            }
          }
        };
      },
      hasPendingResponse: () => {
        return w.size > 0;
      },
      trace: async (se, Me, Ye) => {
        let Ze = false;
        let yn = ql.Text;
        if (Ye !== undefined) {
          if (go.boolean(Ye)) {
            Ze = Ye;
          } else {
            Ze = Ye.sendNotification || false;
            yn = Ye.traceFormat || ql.Text;
          }
        }
        I = se;
        M = yn;
        if (I === Ti.Off) {
          v = undefined;
        } else {
          v = Me;
        }
        if (Ze && !de() && !Ne()) {
          await Bn.sendNotification($Ee.type, {
            value: Ti.toString(se)
          });
        }
      },
      onError: E.event,
      onClose: z.event,
      onUnhandledNotification: U.event,
      onDispose: Y.event,
      end: () => {
        n.end();
      },
      dispose: () => {
        if (Ne()) {
          return;
        }
        F = Bu.Disposed;
        Y.fire(undefined);
        let se = new Ca.ResponseError(Ca.ErrorCodes.PendingResponseRejected, "Pending response rejected since connection got disposed");
        for (let Me of w.values()) {
          Me.reject(se);
        }
        w = new Map();
        Q = new Map();
        C = new Set();
        y = new Jqe.LinkedMap();
        if (go.func(n.dispose)) {
          n.dispose();
        }
        if (go.func(e.dispose)) {
          e.dispose();
        }
      },
      listen: () => {
        je();
        Je();
        F = Bu.Listening;
        e.listen(Le);
      },
      inspect: () => {
        Zqe.default().console.log("inspect");
      }
    };
    Bn.onNotification(jme.type, se => {
      if (I === Ti.Off || !v) {
        return;
      }
      let Me = I === Ti.Verbose || I === Ti.Compact;
      v.log(se.message, Me ? se.verbose : undefined);
    });
    Bn.onNotification(SV.type, se => {
      let Me = f.get(se.token);
      if (Me) {
        Me(se.value);
      } else {
        Z.fire(se);
      }
    });
    return Bn;
  }
  Wqe.createMessageConnection = n3n;
});
