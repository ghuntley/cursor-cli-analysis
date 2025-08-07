var CXe = he((h7t, _Xe) => {
  var {
    pipeline: _Tn
  } = wn("node:stream");
  var {
    fetching: CTn
  } = ere();
  var {
    makeRequest: kTn
  } = P5();
  var {
    webidl: ny
  } = ys();
  var {
    EventSourceStream: ETn
  } = gXe();
  var {
    parseMIMEType: QTn
  } = np();
  var {
    createFastMessageEvent: ITn
  } = qge();
  var {
    isNetworkError: bXe
  } = Xie();
  var {
    delay: xTn
  } = lve();
  var {
    kEnumerableProperty: s8
  } = za();
  var {
    environmentSettingsObject: fXe
  } = CA();
  var hXe = false;
  var yXe = 3000;
  var sre = 0;
  var wXe = 1;
  var Are = 2;
  var vTn = "anonymous";
  var DTn = "use-credentials";
  class iY extends EventTarget {
    #e = {
      open: null,
      error: null,
      message: null
    };
    #n;
    #t = false;
    #a = sre;
    #r = null;
    #i = null;
    #A;
    #o;
    constructor(e, n = {}) {
      super();
      ny.util.markAsUncloneable(this);
      let t = "EventSource constructor";
      ny.argumentLengthCheck(arguments, 1, t);
      if (!hXe) {
        hXe = true;
        process.emitWarning("EventSource is experimental, expect them to change at any time.", {
          code: "UNDICI-ES"
        });
      }
      e = ny.converters.USVString(e);
      n = ny.converters.EventSourceInitDict(n, t, "eventSourceInitDict");
      this.#A = n.dispatcher;
      this.#o = {
        lastEventId: "",
        reconnectionTime: yXe
      };
      let a = fXe;
      let r;
      try {
        r = new URL(e, a.settingsObject.baseUrl);
        this.#o.origin = r.origin;
      } catch (s) {
        throw new DOMException(s, "SyntaxError");
      }
      this.#n = r.href;
      let o = vTn;
      if (n.withCredentials === true) {
        o = DTn;
        this.#t = true;
      }
      let c = {
        redirect: "follow",
        keepalive: true,
        mode: "cors",
        credentials: o === "anonymous" ? "same-origin" : "omit",
        referrer: "no-referrer"
      };
      c.client = fXe.settingsObject;
      c.headersList = [["accept", {
        name: "accept",
        value: "text/event-stream"
      }]];
      c.cache = "no-store";
      c.initiator = "other";
      c.urlList = [new URL(this.#n)];
      this.#r = kTn(c);
      this.#c();
    }
    get readyState() {
      return this.#a;
    }
    get url() {
      return this.#n;
    }
    get withCredentials() {
      return this.#t;
    }
    #c() {
      if (this.#a === Are) {
        return;
      }
      this.#a = sre;
      let e = {
        request: this.#r,
        dispatcher: this.#A
      };
      let n = t => {
        if (bXe(t)) {
          this.dispatchEvent(new Event("error"));
          this.close();
        }
        this.#p();
      };
      e.processResponseEndOfBody = n;
      e.processResponse = t => {
        if (bXe(t)) {
          if (t.aborted) {
            this.close();
            this.dispatchEvent(new Event("error"));
            return;
          } else {
            this.#p();
            return;
          }
        }
        let a = t.headersList.get("content-type", true);
        let r = a !== null ? QTn(a) : "failure";
        let o = r !== "failure" && r.essence === "text/event-stream";
        if (t.status !== 200 || o === false) {
          this.close();
          this.dispatchEvent(new Event("error"));
          return;
        }
        this.#a = wXe;
        this.dispatchEvent(new Event("open"));
        this.#o.origin = t.urlList[t.urlList.length - 1].origin;
        let c = new ETn({
          eventSourceSettings: this.#o,
          push: s => {
            this.dispatchEvent(ITn(s.type, s.options));
          }
        });
        _Tn(t.body.stream, c, s => {
          if (s?.aborted === false) {
            this.close();
            this.dispatchEvent(new Event("error"));
          }
        });
      };
      this.#i = CTn(e);
    }
    async #p() {
      if (this.#a === Are) {
        return;
      }
      this.#a = sre;
      this.dispatchEvent(new Event("error"));
      await xTn(this.#o.reconnectionTime);
      if (this.#a !== sre) {
        return;
      }
      if (this.#o.lastEventId.length) {
        this.#r.headersList.set("last-event-id", this.#o.lastEventId, true);
      }
      this.#c();
    }
    close() {
      ny.brandCheck(this, iY);
      if (this.#a === Are) {
        return;
      }
      this.#a = Are;
      this.#i.abort();
      this.#r = null;
    }
    get onopen() {
      return this.#e.open;
    }
    set onopen(e) {
      if (this.#e.open) {
        this.removeEventListener("open", this.#e.open);
      }
      if (typeof e === "function") {
        this.#e.open = e;
        this.addEventListener("open", e);
      } else {
        this.#e.open = null;
      }
    }
    get onmessage() {
      return this.#e.message;
    }
    set onmessage(e) {
      if (this.#e.message) {
        this.removeEventListener("message", this.#e.message);
      }
      if (typeof e === "function") {
        this.#e.message = e;
        this.addEventListener("message", e);
      } else {
        this.#e.message = null;
      }
    }
    get onerror() {
      return this.#e.error;
    }
    set onerror(e) {
      if (this.#e.error) {
        this.removeEventListener("error", this.#e.error);
      }
      if (typeof e === "function") {
        this.#e.error = e;
        this.addEventListener("error", e);
      } else {
        this.#e.error = null;
      }
    }
  }
  var BXe = {
    CONNECTING: {
      __proto__: null,
      configurable: false,
      enumerable: true,
      value: sre,
      writable: false
    },
    OPEN: {
      __proto__: null,
      configurable: false,
      enumerable: true,
      value: wXe,
      writable: false
    },
    CLOSED: {
      __proto__: null,
      configurable: false,
      enumerable: true,
      value: Are,
      writable: false
    }
  };
  Object.defineProperties(iY, BXe);
  Object.defineProperties(iY.prototype, BXe);
  Object.defineProperties(iY.prototype, {
    close: s8,
    onerror: s8,
    onmessage: s8,
    onopen: s8,
    readyState: s8,
    url: s8,
    withCredentials: s8
  });
  ny.converters.EventSourceInitDict = ny.dictionaryConverter([{
    key: "withCredentials",
    converter: ny.converters.boolean,
    defaultValue: () => false
  }, {
    key: "dispatcher",
    converter: ny.converters.any
  }]);
  _Xe.exports = {
    EventSource: iY,
    defaultReconnectionTime: yXe
  };
});
function lre(e) {
  return (n, t, a) => {
    if (typeof t === "function") {
      a = t;
      t = null;
    }
    if (!n || typeof n !== "string" && typeof n !== "object" && !(n instanceof URL)) {
      throw new Pge("invalid url");
    }
    if (t != null && typeof t !== "object") {
      throw new Pge("invalid opts");
    }
    if (t && t.path != null) {
      if (typeof t.path !== "string") {
        throw new Pge("invalid opts.path");
      }
      let c = t.path;
      if (!t.path.startsWith("/")) {
        c = `/${c}`;
      }
      n = new URL(Tge.parseOrigin(n).origin + c);
    } else {
      if (!t) {
        t = typeof n === "object" ? n : {};
      }
      n = Tge.parseURL(n);
    }
    let {
      agent: r,
      dispatcher: o = NTn()
    } = t;
    if (r) {
      throw new Pge("unsupported opts.agent. Did you mean opts.client?");
    }
    return e.call(o, {
      ...t,
      origin: n.origin,
      path: n.search ? `${n.pathname}${n.search}` : n.pathname,
      method: t.method || (t.body ? "PUT" : "GET")
    }, a);
  };
}
var y7t;
var FTn;
var w7t;
var B7t;
var _7t;
var C7t;
var k7t;
var E7t;
var Q7t;
var $Tn;
var Tge;
var Pge;
var rY;
var I7t;
var x7t;
var v7t;
var D7t;
var F7t;
var $7t;
var N7t;
var G7t;
var NTn;
var L7t;
var M7t;
var q7t;
var qTn;
var kXe;
var GTn;
var jTn;
var j7t;
var pve;
var UTn;
var STn;
var zTn;
var U7t;
var S7t;
var LTn;
var MTn;
var RTn;
var z7t;
var R7t;
var H7t;
var Y7t;
var O7t;
var Z7t;
var J7t;
var K7t;
var P7t;
var T7t;
var HTn;
var YTn;
var OTn;
var ZTn;
var JTn;
var KTn;
var PTn;
var TTn;
var W7t;
var EXe = G(() => {
  y7t = O2();
  FTn = bie();
  w7t = L5();
  B7t = HZe();
  _7t = M5();
  C7t = YIe();
  k7t = bJe();
  E7t = CJe();
  Q7t = IJe();
  $Tn = hi();
  Tge = za();
  ({
    InvalidArgumentError: Pge
  } = $Tn);
  rY = gKe();
  I7t = hie();
  x7t = gxe();
  ({
    MockCallHistory: v7t,
    MockCallHistoryLog: D7t
  } = hxe());
  F7t = rPe();
  $7t = wxe();
  N7t = axe();
  G7t = ege();
  ({
    getGlobalDispatcher: NTn,
    setGlobalDispatcher: L7t
  } = uge());
  M7t = Jie();
  q7t = Ixe();
  Object.assign(FTn.prototype, rY);
  qTn = {
    redirect: fPe(),
    responseError: wPe(),
    retry: _Pe(),
    dump: EPe(),
    dns: vPe(),
    cache: TPe()
  };
  kXe = {
    MemoryCacheStore: Dxe()
  };
  GTn = XPe();
  kXe.SqliteCacheStore = GTn;
  jTn = {
    parseHeaders: Tge.parseHeaders,
    headerNameToString: Tge.headerNameToString
  };
  j7t = ere().fetch;
  pve = e8().Headers;
  UTn = Xie().Response;
  STn = P5().Request;
  zTn = Fde().FormData;
  ({
    setGlobalOrigin: U7t,
    getGlobalOrigin: S7t
  } = iIe());
  ({
    CacheStorage: LTn
  } = iWe());
  ({
    kConstruct: MTn
  } = yr());
  RTn = new LTn(MTn);
  ({
    deleteCookie: z7t,
    getCookies: R7t,
    getSetCookies: H7t,
    setCookie: Y7t,
    parseCookie: O7t
  } = fWe());
  ({
    parseMIMEType: Z7t,
    serializeAMimeType: J7t
  } = np());
  ({
    CloseEvent: K7t,
    ErrorEvent: P7t,
    MessageEvent: T7t
  } = qge());
  HTn = nXe().WebSocket;
  YTn = AXe().WebSocketStream;
  OTn = rve().WebSocketError;
  ZTn = lre(rY.request);
  JTn = lre(rY.stream);
  KTn = lre(rY.pipeline);
  PTn = lre(rY.connect);
  TTn = lre(rY.upgrade);
  ({
    EventSource: W7t
  } = CXe());
});
var WTn;
var QXe = G(() => {
  EXe();
  [WTn] = process.versions.node.split(".").map(e => parseInt(e, 10));
  if (WTn < 18) {
    if (typeof globalThis.Headers === "undefined") {
      globalThis.Headers = pve;
    }
  }
});
var pre = G(() => {
  v0e();
  Aie();
  cde();
  h0e();
});
function ty(e) {
  let n = bt.Internal;
  let t = Wge(e).map(oY);
  if (t.some(r => r.code == "ERR_STREAM_WRITE_AFTER_END")) {
    n = bt.Aborted;
  } else if (t.some(r => r.code == "ERR_STREAM_DESTROYED" || r.code == "ERR_HTTP2_INVALID_STREAM" || r.code == "ECONNRESET")) {
    n = bt.Aborted;
  } else if (t.some(r => r.code == "ETIMEDOUT" || r.code == "ENOTFOUND" || r.code == "EAI_AGAIN" || r.code == "ECONNREFUSED")) {
    n = bt.Unavailable;
  }
  let a = Nt.from(e, n);
  if (a !== e) {
    a.cause = e;
  }
  return a;
}
function Wge(e) {
  let n = [];
  while (true) {
    if (!(e instanceof Error)) {
      break;
    }
    if (n.includes(e)) {
      break;
    }
    n.push(e);
    if (!("cause" in e)) {
      break;
    }
    e = e.cause;
  }
  return n;
}
function oY(e) {
  let n = {};
  if (e instanceof Error) {
    if ("code" in e && typeof e.code == "string") {
      n.code = e.code;
    }
    if ("syscall" in e && typeof e.syscall == "string") {
      n.syscall = e.syscall;
    }
  }
  return n;
}
function mve(e) {
  switch (e) {
    case Wr.PROTOCOL_ERROR:
    case Wr.INTERNAL_ERROR:
    case Wr.FLOW_CONTROL_ERROR:
    case Wr.SETTINGS_TIMEOUT:
    case Wr.FRAME_SIZE_ERROR:
    case Wr.COMPRESSION_ERROR:
    case Wr.CONNECT_ERROR:
      return new Nt(`http/2 stream closed with error code ${Wr[e]} (0x${e.toString(16)})`, bt.Internal);
    case Wr.REFUSED_STREAM:
      return new Nt(`http/2 stream closed with error code ${Wr[e]} (0x${e.toString(16)})`, bt.Unavailable);
    case Wr.CANCEL:
      return new Nt(`http/2 stream closed with error code ${Wr[e]} (0x${e.toString(16)})`, bt.Canceled);
    case Wr.ENHANCE_YOUR_CALM:
      return new Nt(`http/2 stream closed with error code ${Wr[e]} (0x${e.toString(16)})`, bt.ResourceExhausted);
    case Wr.INADEQUATE_SECURITY:
      return new Nt(`http/2 stream closed with error code ${Wr[e]} (0x${e.toString(16)})`, bt.PermissionDenied);
    case Wr.HTTP_1_1_REQUIRED:
      return new Nt(`http/2 stream closed with error code ${Wr[e]} (0x${e.toString(16)})`, bt.PermissionDenied);
    case Wr.STREAM_CLOSED:
    default:
      break;
  }
  return;
}
var Wr;
var mre = G(() => {
  Ru();
  (function (e) {
    e[e.PROTOCOL_ERROR = 1] = "PROTOCOL_ERROR";
    e[e.INTERNAL_ERROR = 2] = "INTERNAL_ERROR";
    e[e.FLOW_CONTROL_ERROR = 3] = "FLOW_CONTROL_ERROR";
    e[e.SETTINGS_TIMEOUT = 4] = "SETTINGS_TIMEOUT";
    e[e.STREAM_CLOSED = 5] = "STREAM_CLOSED";
    e[e.FRAME_SIZE_ERROR = 6] = "FRAME_SIZE_ERROR";
    e[e.REFUSED_STREAM = 7] = "REFUSED_STREAM";
    e[e.CANCEL = 8] = "CANCEL";
    e[e.COMPRESSION_ERROR = 9] = "COMPRESSION_ERROR";
    e[e.CONNECT_ERROR = 10] = "CONNECT_ERROR";
    e[e.ENHANCE_YOUR_CALM = 11] = "ENHANCE_YOUR_CALM";
    e[e.INADEQUATE_SECURITY = 12] = "INADEQUATE_SECURITY";
    e[e.HTTP_1_1_REQUIRED = 13] = "HTTP_1_1_REQUIRED";
  })(Wr ||= {});
});
import * as S_ from "zlib";
import { promisify as Xge } from "util";
function IXe(e, n) {
  return e.catch(t => {
    let a = oY(t);
    let r = bt.Internal;
    let o = "decompression failed";
    switch (a.code) {
      case "ERR_BUFFER_TOO_LARGE":
        r = bt.ResourceExhausted;
        o = `message is larger than configured readMaxBytes ${n} after decompression`;
        break;
      case "Z_DATA_ERROR":
      case "ERR_PADDING_2":
        r = bt.InvalidArgument;
        break;
      default:
        if (a.code !== undefined && a.code.startsWith("ERR__ERROR_FORMAT_")) {
          r = bt.InvalidArgument;
        }
        break;
    }
    return Promise.reject(new Nt(o, r, undefined, undefined, t));
  });
}
var XTn;
var VTn;
var eWn;
var nWn;
var Vge;
var ebe;
var nbe = G(() => {
  Ru();
  mre();
  XTn = Xge(S_.gzip);
  VTn = Xge(S_.gunzip);
  eWn = Xge(S_.brotliCompress);
  nWn = Xge(S_.brotliDecompress);
  Vge = {
    name: "gzip",
    compress(e) {
      return XTn(e, {});
    },
    decompress(e, n) {
      if (e.length == 0) {
        return Promise.resolve(new Uint8Array(0));
      }
      return IXe(VTn(e, {
        maxOutputLength: n
      }), n);
    }
  };
  ebe = {
    name: "br",
    compress(e) {
      return eWn(e, {});
    },
    decompress(e, n) {
      if (e.length == 0) {
        return Promise.resolve(new Uint8Array(0));
      }
      return IXe(nWn(e, {
        maxOutputLength: n
      }), n);
    }
  };
});
function cY(e) {
  let n = new Headers();
  for (let [t, a] of Object.entries(e)) {
    if (t.startsWith(":")) {
      continue;
    }
    if (a === undefined) {
      continue;
    }
    if (typeof a == "string") {
      n.append(t, a);
    } else if (typeof a == "number") {
      n.append(t, String(a));
    } else {
      for (let r of a) {
        n.append(t, r);
      }
    }
  }
  return n;
}
function tbe(e, n) {
  if (e === undefined && n === undefined) {
    return;
  }
  let t = Object.create(null);
  if (n !== undefined) {
    for (let [a, r] of Object.entries(n)) {
      if (Array.isArray(r)) {
        t[a] = r.concat();
      } else if (r !== undefined) {
        t[a] = r;
      }
    }
  }
  if (e !== undefined) {
    if (Array.isArray(e)) {
      for (let [a, r] of e) {
        uve(t, a, r);
      }
    } else if ("forEach" in e) {
      if (typeof e.forEach == "function") {
        e.forEach((a, r) => {
          uve(t, r, a);
        });
      }
    } else {
      for (let [a, r] of Object.entries(e)) {
        uve(t, a, r);
      }
    }
  }
  return t;
}
function uve(e, n, t) {
  n = n.toLowerCase();
  let a = e[n];
  if (Array.isArray(a)) {
    a.push(t);
  } else if (a === undefined) {
    e[n] = t;
  } else {
    e[n] = [a.toString(), t];
  }
}
import * as Pu from "http2";
class sY {
  state() {
    if (this.s.t == "ready") {
      if (this.verifying !== undefined) {
        return "verifying";
      }
      if (this.s.streamCount() > 0) {
        return "open";
      } else {
        return "idle";
      }
    }
    return this.s.t;
  }
  error() {
    if (this.s.t == "error") {
      return this.s.reason;
    }
    return;
  }
  constructor(e, n, t) {
    this.s = bve();
    this.shuttingDown = [];
    this.authority = new URL(e).origin;
    this.http2SessionOptions = t;
    this.options = {
      pingIntervalMs: n?.pingIntervalMs ?? Number.POSITIVE_INFINITY,
      pingTimeoutMs: n?.pingTimeoutMs ?? 15000,
      pingIdleConnection: n?.pingIdleConnection ?? false,
      idleConnectionTimeoutMs: n?.idleConnectionTimeoutMs ?? 900000
    };
  }
  async connect() {
    try {
      if ((await this.gotoReady()).streamCount() > 0) {
        return "open";
      } else {
        return "idle";
      }
    } catch (e) {
      return "error";
    }
  }
  async request(e, n, t, a) {
    while (true) {
      let r = await this.gotoReady();
      try {
        let o = r.conn.request(Object.assign(Object.assign({}, t), {
          ":method": e,
          ":path": n
        }), a);
        r.registerRequest(o);
        return o;
      } catch (o) {
        if (r.conn.closed || r.conn.destroyed) {
          continue;
        }
        throw o;
      }
    }
  }
  notifyResponseByteRead(e) {
    if (this.s.t == "ready") {
      this.s.responseByteRead(e);
    }
    for (let n of this.shuttingDown) {
      n.responseByteRead(e);
    }
  }
  abort(e) {
    var n;
    var t;
    var a;
    let r = e ?? new Nt("connection aborted", bt.Canceled);
    if ((t = (n = this.s).abort) !== null && t !== undefined) {
      t.call(n, r);
    }
    for (let o of this.shuttingDown) {
      if ((a = o.abort) !== null && a !== undefined) {
        a.call(o, r);
      }
    }
    this.setState(abe(r));
  }
  async gotoReady() {
    if (this.s.t == "ready") {
      if (this.s.isShuttingDown() || this.s.conn.closed || this.s.conn.destroyed) {
        this.setState(dve(this.authority, this.http2SessionOptions));
      } else if (this.s.requiresVerify()) {
        await this.verify(this.s);
      }
    } else if (this.s.t == "closed" || this.s.t == "error") {
      this.setState(dve(this.authority, this.http2SessionOptions));
    }
    while (this.s.t !== "ready") {
      if (this.s.t === "error") {
        throw this.s.reason;
      }
      if (this.s.t === "connecting") {
        await this.s.conn;
      }
    }
    return this.s;
  }
  setState(e) {
    var n;
    var t;
    if ((t = (n = this.s).onExitState) !== null && t !== undefined) {
      t.call(n);
    }
    if (this.s.t == "ready" && this.s.isShuttingDown()) {
      let a = this.s;
      this.shuttingDown.push(a);
      a.onClose = a.onError = () => {
        let r = this.shuttingDown.indexOf(a);
        if (r !== -1) {
          this.shuttingDown.splice(r, 1);
        }
      };
    }
    switch (e.t) {
      case "connecting":
        e.conn.then(a => {
          this.setState(aWn(a, this.options));
        }, a => {
          this.setState(abe(a));
        });
        break;
      case "ready":
        e.onClose = () => this.setState(bve());
        e.onError = a => this.setState(abe(a));
        break;
      case "closed":
        break;
      case "error":
        break;
    }
    this.s = e;
  }
  verify(e) {
    if (this.verifying !== undefined) {
      return this.verifying;
    }
    this.verifying = e.verify().then(n => {
      if (n) {
        return;
      }
      this.setState(dve(this.authority, this.http2SessionOptions));
    }, n => {
      this.setState(abe(n));
    }).finally(() => {
      this.verifying = undefined;
    });
    return this.verifying;
  }
}
function bve() {
  return {
    t: "closed"
  };
}
function tWn(e) {
  return {
    t: "error",
    reason: e
  };
}
function abe(e) {
  if (e instanceof Nt && Nt.from(e).code == bt.Canceled) {
    return bve();
  } else {
    return tWn(e);
  }
}
function dve(e, n) {
  let t;
  let a;
  let r = new Promise((l, p) => {
    t = l;
    a = p;
  });
  let o = Pu.connect(e, n);
  o.on("connect", c);
  o.on("error", s);
  function c() {
    if (t !== null && t !== undefined) {
      t(o);
    }
    A();
  }
  function s(l) {
    if (a !== null && a !== undefined) {
      a(ty(l));
    }
    A();
  }
  function A() {
    o.off("connect", c);
    o.off("error", s);
  }
  return {
    t: "connecting",
    conn: r,
    abort(l) {
      if (!o.destroyed) {
        o.destroy(undefined, Pu.constants.NGHTTP2_CANCEL);
      }
      if (a !== null && a !== undefined) {
        a(l);
      }
    },
    onExitState() {
      A();
    }
  };
}
function aWn(e, n) {
  iWn(e);
  e.unref();
  let t = Date.now();
  let a = 0;
  let r;
  let o;
  let c = false;
  let s = false;
  let A;
  y();
  let l = {
    t: "ready",
    conn: e,
    streamCount() {
      return a;
    },
    requiresVerify() {
      return Date.now() - t > n.pingIntervalMs;
    },
    isShuttingDown() {
      return c;
    },
    onClose: undefined,
    onError: undefined,
    registerRequest(v) {
      a++;
      if (a == 1) {
        e.ref();
        p();
        h();
      }
      v.once("response", () => {
        t = Date.now();
        p();
      });
      v.once("close", () => {
        a--;
        if (a == 0) {
          e.unref();
          p();
          y();
        }
      });
    },
    responseByteRead(v) {
      if (v.session !== e) {
        return;
      }
      if (e.closed || e.destroyed) {
        return;
      }
      if (a <= 0) {
        return;
      }
      t = Date.now();
      p();
    },
    verify() {
      e.ref();
      return new Promise(v => {
        f(() => {
          if (a == 0) {
            e.unref();
          }
          v(true);
        });
        e.once("error", () => v(false));
      });
    },
    abort(v) {
      if (!e.destroyed) {
        e.once("error", () => {});
        e.destroy(v, Pu.constants.NGHTTP2_CANCEL);
      }
    },
    onExitState() {
      if (l.isShuttingDown()) {
        return;
      }
      M();
      this.onError = undefined;
      this.onClose = undefined;
    }
  };
  function p() {
    g();
    if (a > 0 || n.pingIdleConnection) {
      r = gve(b, n.pingIntervalMs);
    }
  }
  function g() {
    clearTimeout(r);
    clearTimeout(o);
  }
  function b() {
    f(p);
  }
  function f(v) {
    clearTimeout(o);
    o = gve(() => {
      e.destroy(new Nt("PING timed out", bt.Unavailable), Pu.constants.NGHTTP2_CANCEL);
    }, n.pingTimeoutMs);
    e.ping((F, E) => {
      clearTimeout(o);
      if (F !== null) {
        return;
      }
      if (E > n.pingTimeoutMs) {
        e.destroy(new Nt("PING timed out", bt.Unavailable), Pu.constants.NGHTTP2_CANCEL);
        return;
      }
      t = Date.now();
      v();
    });
  }
  function h() {
    clearTimeout(A);
  }
  function y() {
    A = gve(w, n.idleConnectionTimeoutMs);
  }
  function w() {
    e.close();
    Q();
  }
  function C(v, F, E) {
    c = true;
    let z = Buffer.from("too_many_pings", "ascii");
    if (v === Pu.constants.NGHTTP2_ENHANCE_YOUR_CALM && E != null && E.equals(z)) {
      n.pingIntervalMs = n.pingIntervalMs * 2;
      s = true;
    }
    if (v === Pu.constants.NGHTTP2_NO_ERROR) {
      let U = parseInt(process.versions.node.split(".")[0], 10);
      if (a == 0 && U >= 18) {
        e.destroy(new Nt("received GOAWAY without any open streams", bt.Canceled), Pu.constants.NGHTTP2_NO_ERROR);
      }
    }
  }
  function Q() {
    var v;
    M();
    if ((v = l.onClose) !== null && v !== undefined) {
      v.call(l);
    }
  }
  function I(v) {
    var F;
    var E;
    M();
    if (s) {
      let z = new Nt(`http/2 connection closed with error code ENHANCE_YOUR_CALM (0x${Pu.constants.NGHTTP2_ENHANCE_YOUR_CALM.toString(16)}), too_many_pings, doubled the interval`, bt.ResourceExhausted);
      if ((F = l.onError) !== null && F !== undefined) {
        F.call(l, z);
      }
    } else if ((E = l.onError) !== null && E !== undefined) {
      E.call(l, ty(v));
    }
  }
  function M() {
    g();
    h();
    e.off("error", I);
    e.off("close", Q);
    e.off("goaway", C);
  }
  e.on("error", I);
  e.on("close", Q);
  e.on("goaway", C);
  return l;
}
function gve(e, n) {
  if (n > 2147483647) {
    return;
  }
  return setTimeout(e, n).unref();
}
function iWn(e) {
  if (e.connecting) {
    throw new Nt("expected open session, but it is connecting", bt.Internal);
  }
  if (e.destroyed) {
    throw new Nt("expected open session, but it is destroyed", bt.Internal);
  }
  if (e.closed) {
    throw new Nt("expected open session, but it is closed", bt.Internal);
  }
}
var ibe = G(() => {
  Ru();
  mre();
});
import * as xXe from "http";
import * as vXe from "https";
function rbe(e) {
  if (e.httpVersion == "1.1") {
    return rWn(e.nodeOptions);
  }
  let t = e.sessionProvider ?? (a => new sY(a));
  return oWn(t);
}
function rWn(e) {
  return async function n(t) {
    let a = FXe(t.signal);
    return new Promise((r, o) => {
      a.catch(c => {
        o(c);
      });
      cWn(a, t.url, Object.assign(Object.assign({}, e), {
        headers: tbe(t.header, e?.headers),
        method: t.method
      }), c => {
        DXe(t, c, a);
        c.on("response", s => {
          s.on("error", a.reject);
          a.catch(p => s.destroy(ty(p)));
          let l = new Headers();
          r({
            status: s.statusCode ?? 0,
            header: cY(s.headers),
            body: sWn(a, s, l),
            trailer: l
          });
        });
      });
    });
  };
}
function oWn(e) {
  return function n(t) {
    let a = FXe(t.signal);
    let r = e(t.url);
    return new Promise((o, c) => {
      a.catch(s => {
        c(s);
      });
      AWn(a, r, t.url, t.method, tbe(t.header), {}, s => {
        DXe(t, s, a);
        s.on("response", A => {
          let p = {
            status: A[":status"] ?? 0,
            header: cY(A),
            body: pWn(a, s, r),
            trailer: lWn(s)
          };
          o(p);
        });
      });
    });
  };
}
function cWn(e, n, t, a) {
  let r;
  if (new URL(n).protocol.startsWith("https")) {
    r = vXe.request(n, t);
  } else {
    r = xXe.request(n, t);
  }
  e.catch(o => r.destroy(ty(o)));
  r.flushHeaders();
  r.on("error", e.reject);
  r.on("socket", function o(c) {
    function s() {
      c.off("connect", s);
      a(r);
    }
    if (c.readyState === "open") {
      a(r);
    } else {
      c.on("connect", s);
    }
  });
}
function sWn(e, n, t) {
  let a = n[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]() {
      return {
        async next() {
          let r = await e.race(a.next());
          if (r.done === true) {
            cY(n.trailers).forEach((o, c) => {
              t.set(c, o);
            });
            e.resolve();
            await e;
          }
          return r;
        },
        throw(r) {
          e.reject(r);
          throw r;
        }
      };
    }
  };
}
function AWn(e, n, t, a, r, o, c) {
  let s = new URL(t);
  if (s.origin !== n.authority) {
    let A = `cannot make a request to ${s.origin}: the http2 session is connected to ${n.authority}`;
    e.reject(new Nt(A, bt.Internal));
    return;
  }
  n.request(a, s.pathname + s.search, r, {}).then(A => {
    e.catch(l => {
      if (A.closed) {
        return;
      }
      let p = l instanceof Nt && l.code == bt.Canceled ? Wr.CANCEL : Wr.INTERNAL_ERROR;
      return new Promise(g => A.close(p, g));
    });
    A.on("error", function l(p) {
      if (A.writableEnded && Wge(p).map(oY).some(g => g.code == "ERR_STREAM_WRITE_AFTER_END")) {
        return;
      }
      e.reject(p);
    });
    A.on("close", function l() {
      let p = mve(A.rstCode);
      if (p) {
        e.reject(p);
      }
    });
    c(A);
  }, A => {
    e.reject(A);
  });
}
function lWn(e) {
  let n = new Headers();
  e.on("trailers", t => {
    cY(t).forEach((a, r) => {
      n.set(r, a);
    });
  });
  return n;
}
function pWn(e, n, t) {
  let a = n[Symbol.asyncIterator]();
  return {
    [Symbol.asyncIterator]() {
      return {
        async next() {
          let r = await e.race(a.next());
          if (r.done === true) {
            e.resolve();
            await e;
          }
          if (t !== null && t !== undefined) {
            t.notifyResponseByteRead(n);
          }
          return r;
        },
        throw(r) {
          e.reject(r);
          throw r;
        }
      };
    }
  };
}
async function DXe(e, n, t) {
  if (e.body === undefined) {
    await new Promise(r => n.end(r));
    return;
  }
  let a = e.body[Symbol.asyncIterator]();
  return new Promise(r => {
    o();
    function o() {
      if (t.isRejected()) {
        return;
      }
      a.next().then(c => {
        if (c.done === true) {
          n.end(r);
          return;
        }
        n.write(c.value, "binary", function (s) {
          if (s === null || s === undefined) {
            o();
            return;
          }
          if (a.throw !== undefined) {
            a.throw(ty(s)).catch(() => {});
          }
          if (n.writableEnded && Wge(s).map(oY).some(A => A.code == "ERR_STREAM_WRITE_AFTER_END")) {
            return;
          }
          t.reject(s);
        });
      }, c => {
        t.reject(c);
      });
    }
  });
}
function FXe(e) {
  let n;
  let t;
  let a = false;
  let r = false;
  let o = new Promise((l, p) => {
    n = l;
    t = p;
  });
  let c = {
    resolve() {
      if (!a && !r) {
        a = true;
        if (n !== null && n !== undefined) {
          n();
        }
      }
    },
    isResolved() {
      return a;
    },
    reject(l) {
      if (!a && !r) {
        r = true;
        if (t !== null && t !== undefined) {
          t(ty(l));
        }
      }
    },
    isRejected() {
      return r;
    },
    async race(l) {
      let p = await Promise.race([l, o]);
      if (p === undefined && a) {
        throw new Nt("sentinel completed early", bt.Internal);
      }
      return p;
    }
  };
  let s = Object.assign(o, c);
  function A() {
    c.reject(F2(this));
  }
  if (e) {
    if (e.aborted) {
      c.reject(F2(e));
    } else {
      e.addEventListener("abort", A);
    }
    o.finally(() => e.removeEventListener("abort", A)).catch(() => {});
  }
  return s;
}
var fve = G(() => {
  Ru();
  mre();
  pre();
  ibe();
});
function obe(e) {
  let o;
  if (e.httpVersion == "2") {
    let c;
    if (e.sessionManager) {
      c = e.sessionManager;
    } else {
      c = new sY(e.baseUrl, {
        pingIntervalMs: e.pingIntervalMs,
        pingIdleConnection: e.pingIdleConnection,
        pingTimeoutMs: e.pingTimeoutMs,
        idleConnectionTimeoutMs: e.idleConnectionTimeoutMs
      }, e.nodeOptions);
    }
    o = rbe({
      httpVersion: "2",
      sessionProvider: () => c
    });
  } else {
    o = rbe({
      httpVersion: "1.1",
      nodeOptions: e.nodeOptions
    });
  }
  return Object.assign(Object.assign(Object.assign({}, e), {
    httpClient: o,
    useBinaryFormat: e.useBinaryFormat ?? true,
    interceptors: e.interceptors ?? [],
    sendCompression: e.sendCompression ?? null,
    acceptCompression: e.acceptCompression ?? [Vge, ebe]
  }), o0e(e.readMaxBytes, e.writeMaxBytes, e.compressMinBytes));
}
var cbe = G(() => {
  pre();
  nbe();
  fve();
  ibe();
});
var $Xe = G(() => {
  cbe();
});
var NXe = G(() => {
  cbe();
});
var GXe = G(() => {
  s5e();
});
function A8(e) {
  return D0e(obe(e));
}
var LXe = G(() => {
  GXe();
  cbe();
});
var hve = G(() => {
  mre();
});
var MXe = G(() => {
  hve();
  nbe();
});
var yve = G(() => {
  QXe();
  $Xe();
  NXe();
  LXe();
  nbe();
  MXe();
  hve();
  fve();
  ibe();
});
function dWn(e) {
  let n = new Headers();
  try {
    let a = AY.getSpan(e)?.spanContext?.();
    if (a?.traceId && a.spanId) {
      let r = a.traceFlags ?? 0;
      n.set("traceparent", `00-${a.traceId}-${a.spanId}-${r.toString(16).padStart(2, "0")}`);
      if (a.traceState) {
        let o = typeof a.traceState.serialize === "function" ? a.traceState.serialize() : String(a.traceState);
        n.set("tracestate", o);
      }
    }
  } catch (t) {}
  return n;
}
function qXe(...e) {
  let n = new Headers();
  for (let t of e) {
    if (!t) {
      continue;
    }
    if (t instanceof Headers) {
      t.forEach((a, r) => n.set(r, a));
    } else {
      Object.entries(t).forEach(([a, r]) => n.set(a, r));
    }
  }
  return n;
}
function gWn(e, n) {
  let {
    injectTraceHeaders: t = true,
    extractHeaders: a
  } = n;
  return new Proxy(e, {
    get(r, o) {
      let c = r[o];
      if (typeof c !== "function") {
        return c;
      }
      return function (s, A, l = {}) {
        let p = AY.withSpan(s.withName(`rpc.${String(o)}`), {
          kind: l8.SpanKind.CLIENT,
          attributes: {
            "rpc.method": String(o),
            "rpc.system": "connect"
          }
        });
        let g = AY.getSpan(p);
        try {
          let b;
          if (t) {
            b = dWn(p);
          }
          if (a) {
            let w = a(p);
            if (w) {
              b = qXe(b, w);
            }
          }
          let f = qXe(l.headers, b);
          let h = {
            ...l,
            headers: f
          };
          let y = c.call(r, A, h);
          if (y && typeof y.then === "function") {
            return y.then(w => {
              g?.setStatus({
                code: l8.SpanStatusCode.OK
              });
              return w;
            }).catch(w => {
              g?.recordException(w);
              g?.setStatus({
                code: l8.SpanStatusCode.ERROR,
                message: w?.message || "RPC call failed"
              });
              throw w;
            }).finally(() => {
              g?.end();
            });
          } else {
            g?.setStatus({
              code: l8.SpanStatusCode.OK
            });
            g?.end();
            return y;
          }
        } catch (b) {
          g?.recordException(b);
          g?.setStatus({
            code: l8.SpanStatusCode.ERROR,
            message: b?.message || "RPC call failed"
          });
          g?.end();
          throw b;
        }
      };
    }
  });
}
function jXe(e, n, t = {}) {
  let a = Sh(e, n);
  return gWn(a, t);
}
var AY;
var l8;
var UXe = G(() => {
  AY = nt(Lw(), 1);
  l8 = nt(oEe(), 1);
  Ru();
});
class Ko {
  exec;
  deserializeArgs;
  serializeResult;
  constructor(e, n, t) {
    this.exec = e;
    this.deserializeArgs = n;
    this.serializeResult = t;
  }
  handle(e, n) {
    let t = this.deserializeArgs(e);
    if (t === undefined) {
      return;
    }
    let {
      id: a,
      args: r
    } = t;
    return (async () => {
      let c = await this.exec.execute(r, n);
      return this.serializeResult(a, c);
    })();
  }
}
class ure {
  handlers = [];
  runningExecs = new Map();
  register(e) {
    this.handlers.push(e);
  }
  handle(e) {
    if (e.message?.case === "abortArgs") {
      for (let [a, r] of this.runningExecs.entries()) {
        r.abort();
      }
      this.runningExecs.clear();
      return Promise.resolve(new Pl({
        id: e.id
      }));
    }
    let n = new AbortController();
    this.runningExecs.set(e.id, n);
    let t = Promise.withResolvers();
    if (!bWn.includes(e.message?.case ?? "")) {
      if (n.signal.aborted) {
        t.resolve(new Pl({
          id: e.id,
          message: {
            case: "abortResult",
            value: new lh({})
          }
        }));
      } else {
        n.signal.addEventListener("abort", () => {
          t.resolve(new Pl({
            id: e.id,
            message: {
              case: "abortResult",
              value: new lh({})
            }
          }));
        }, {
          once: true
        });
      }
    }
    for (let a of this.handlers) {
      let r = a.handle(e, n.signal);
      if (r !== undefined) {
        r.then(t.resolve).catch(t.reject);
        return t.promise.finally(() => {
          this.runningExecs.delete(e.id);
        });
      }
    }
    this.runningExecs.delete(e.id);
    throw new Error("No handler found for server message");
  }
  static fromResources(e) {
    let n = new ure();
    for (let t of e.resources.values()) {
      t.resource.registerControlledImplementation(t.value, n);
    }
    return n;
  }
}
var bWn;
var Bm = G(() => {
  xee();
  bWn = ["shellArgs"];
});
class Po {
  execManager;
  serializeArgs;
  deserializeResult;
  constructor(e, n, t) {
    this.execManager = e;
    this.serializeArgs = n;
    this.deserializeResult = t;
  }
  async execute(e) {
    let n = await this.execManager.createExecInstance(a => this.serializeArgs(a, e));
    let t = this.deserializeResult(n);
    if (t === undefined) {
      throw new Error("No result value");
    }
    return t;
  }
}
var _m = G(() => {
  xee();
});
class SXe {
  symbol;
  remoteImplementation;
  registerControlledImplementation;
  constructor(e, n, t) {
    this.symbol = e;
    this.remoteImplementation = n;
    this.registerControlledImplementation = t;
  }
}
function dc(e, n) {
  return new SXe(Symbol("resource"), e, n);
}
class zXe {
  resource;
  value;
  constructor(e, n) {
    this.resource = e;
    this.value = n;
  }
}
class sbe {
  resources = new Map();
  register(e, n) {
    this.resources.set(e.symbol, new zXe(e, n));
  }
  get(e) {
    return this.resources.get(e.symbol)?.value;
  }
}
function gc(e) {
  function n(t, a) {
    return new Ng({
      id: t,
      message: {
        case: e,
        value: a
      }
    });
  }
  return n;
}
function bc(e) {
  function n(t) {
    if (t.message.case !== e) {
      return;
    }
    return t.message.value;
  }
  return n;
}
function fc(e) {
  function n(t, a) {
    return new Pl({
      id: t,
      message: {
        case: e,
        value: a
      }
    });
  }
  return n;
}
function hc(e) {
  function n(t) {
    if (t.message.case !== e) {
      return;
    }
    return {
      id: t.id,
      args: t.message.value
    };
  }
  return n;
}
var Tu = G(() => {
  xee();
});
var wve;
var RXe = G(() => {
  Bm();
  _m();
  Tu();
  wve = dc(e => new Po(e, gc("shellArgs"), bc("shellResult")), (e, n) => {
    n.register(new Ko(e, hc("shellArgs"), fc("shellResult")));
  });
});
var Bve;
var HXe = G(() => {
  Bm();
  _m();
  Tu();
  Bve = dc(e => new Po(e, gc("writeArgs"), bc("writeResult")), (e, n) => {
    n.register(new Ko(e, hc("writeArgs"), fc("writeResult")));
  });
});
var _ve;
var YXe = G(() => {
  Bm();
  _m();
  Tu();
  _ve = dc(e => new Po(e, gc("deleteArgs"), bc("deleteResult")), (e, n) => {
    n.register(new Ko(e, hc("deleteArgs"), fc("deleteResult")));
  });
});
var Cve;
var OXe = G(() => {
  Bm();
  _m();
  Tu();
  Cve = dc(e => new Po(e, gc("grepArgs"), bc("grepResult")), (e, n) => {
    n.register(new Ko(e, hc("grepArgs"), fc("grepResult")));
  });
});
var kve;
var ZXe = G(() => {
  Bm();
  _m();
  Tu();
  kve = dc(e => new Po(e, gc("httpArgs"), bc("httpResult")), (e, n) => {
    n.register(new Ko(e, hc("httpArgs"), fc("httpResult")));
  });
});
var Eve;
var JXe = G(() => {
  Bm();
  _m();
  Tu();
  Eve = dc(e => new Po(e, gc("readArgs"), bc("readResult")), (e, n) => {
    n.register(new Ko(e, hc("readArgs"), fc("readResult")));
  });
});
var Qve;
var KXe = G(() => {
  Bm();
  _m();
  Tu();
  Qve = dc(e => new Po(e, gc("lsArgs"), bc("lsResult")), (e, n) => {
    n.register(new Ko(e, hc("lsArgs"), fc("lsResult")));
  });
});
var dre;
var PXe = G(() => {
  Bm();
  _m();
  Tu();
  dre = dc(e => new Po(e, gc("requestContextArgs"), bc("requestContextResult")), (e, n) => {
    n.register(new Ko(e, hc("requestContextArgs"), fc("requestContextResult")));
  });
});
var Ive;
var TXe = G(() => {
  Bm();
  _m();
  Tu();
  Ive = dc(e => new Po(e, gc("diagnosticsArgs"), bc("diagnosticsResult")), (e, n) => {
    n.register(new Ko(e, hc("diagnosticsArgs"), fc("diagnosticsResult")));
  });
});
var xve;
var WXe = G(() => {
  Bm();
  _m();
  Tu();
  xve = dc(e => new Po(e, gc("mcpArgs"), bc("mcpResult")), (e, n) => {
    n.register(new Ko(e, hc("mcpArgs"), fc("mcpResult")));
  });
});
var Abe = G(() => {
  RXe();
  HXe();
  YXe();
  OXe();
  ZXe();
  JXe();
  KXe();
  PXe();
  TXe();
  WXe();
  Bm();
  _m();
});
class vve {
  serialize(e) {
    return hWn.encode(e);
  }
  deserialize(e) {
    return fWn.decode(e);
  }
}
class z_ {
  proto;
  constructor(e) {
    this.proto = e;
  }
  serialize(e) {
    return e.toBinary();
  }
  deserialize(e) {
    return this.proto.fromBinary(e);
  }
}
function Wu(e) {
  return Array.from(e, n => n.toString(16).padStart(2, "0")).join("");
}
function lY(e) {
  let n = e.trim().toLowerCase();
  if (n.length % 2 !== 0) {
    throw new Error("Invalid hex string length");
  }
  let t = new Uint8Array(n.length / 2);
  for (let a = 0; a < n.length; a += 2) {
    t[a / 2] = parseInt(n.slice(a, a + 2), 16);
  }
  return t;
}
var fWn;
var hWn;
var lbe;
var pbe = G(() => {
  fWn = new TextDecoder();
  hWn = new TextEncoder();
  lbe = new vve();
});
async function mbe(e) {
  let n = await crypto.subtle.digest("SHA-256", e);
  return new Uint8Array(n);
}
class pY {
  blobs = new Map();
  getBlob(e) {
    let n = this.blobs.get(Wu(e));
    return Promise.resolve(n);
  }
  setBlob(e, n) {
    this.blobs.set(Wu(e), n);
    return Promise.resolve();
  }
}
class mY {
  store = new Map();
  set(e, n) {
    this.store.set(e, n);
  }
  subscribe(e, n) {
    return () => {};
  }
  get(e) {
    let n = this.store.get(e);
    if (n === undefined) {
      throw new Error(`Key ${String(e)} not found in store`);
    }
    return n;
  }
}
var gre = G(() => {
  pbe();
});
var XXe = G(() => {
  gre();
});
var VXe = G(() => {
  gre();
  Oue();
});
class ube {
  serverStream;
  clientStream;
  blobStore;
  constructor(e, n, t) {
    this.serverStream = e;
    this.clientStream = n;
    this.blobStore = t;
  }
  async run() {
    for await (let e of this.serverStream) {
      try {
        switch (e.message.case) {
          case "getBlobArgs":
            {
              let n = await this.blobStore.getBlob(e.message.value.blobId);
              await this.clientStream.write(new im({
                id: e.id,
                message: {
                  case: "getBlobResult",
                  value: {
                    blobData: n ? new Uint8Array(n) : undefined
                  }
                }
              }));
              break;
            }
          case "setBlobArgs":
            {
              try {
                await this.blobStore.setBlob(e.message.value.blobId, e.message.value.blobData);
                await this.clientStream.write(new im({
                  id: e.id,
                  message: {
                    case: "setBlobResult",
                    value: {
                      error: undefined
                    }
                  }
                }));
              } catch (n) {
                await this.clientStream.write(new im({
                  id: e.id,
                  message: {
                    case: "setBlobResult",
                    value: {
                      error: {
                        message: n.message
                      }
                    }
                  }
                }));
              }
              break;
            }
        }
      } catch (n) {
        console.error("error", n);
      }
    }
  }
}
var eVe = G(() => {
  Oue();
});
class bre {
  writable;
  map;
  constructor(e, n) {
    this.writable = e;
    this.map = n;
  }
  async write(e) {
    let n = this.map(e);
    await this.writable.write(n);
  }
}
function uY() {
  let e = [];
  let n = [];
  let t = false;
  let a = undefined;
  let r;
  let o;
  let c = new Promise((l, p) => {
    r = l;
    o = p;
  });
  function s(l, p) {
    while (e.length > 0) {
      let g = e.shift();
      if (p) {
        g.reject(p);
      } else {
        g.resolve(l);
      }
    }
  }
  function A(l) {
    n.length = 0;
    o(l);
    c = Promise.reject(l);
    c.catch(() => {});
  }
  return {
    async write(l) {
      if (t) {
        throw a ?? new dbe("WritableIterable is closed");
      }
      let p = e.shift();
      if (p) {
        p.resolve({
          done: false,
          value: l
        });
        if (e.length > 0) {
          return;
        }
      } else {
        n.push(l);
      }
      let g = n.length + 1;
      for (let b = 0; b < g; b++) {
        await c;
      }
    },
    throw(l) {
      if (t) {
        return;
      }
      t = true;
      a = l;
      A(l);
      s({
        done: true,
        value: undefined
      }, l);
    },
    close() {
      if (t) {
        return;
      }
      t = true;
      n.length = 0;
      r();
      c = Promise.reject(new Error("WritableIterable is closed"));
      c.catch(() => {});
      s({
        done: true,
        value: undefined
      });
    },
    [Symbol.asyncIterator]() {
      return {
        next() {
          r();
          c = new Promise((p, g) => {
            r = p;
            o = g;
          });
          let l = n.shift();
          if (l !== undefined) {
            return Promise.resolve({
              done: false,
              value: l
            });
          }
          if (t) {
            if (a) {
              return Promise.reject(a);
            }
            return Promise.resolve({
              done: true,
              value: undefined
            });
          }
          return new Promise((p, g) => {
            e.push({
              resolve: p,
              reject: g
            });
          });
        },
        throw(l) {
          t = true;
          a = l;
          n.length = 0;
          A(l);
          s({
            done: true,
            value: undefined
          }, l);
          return Promise.resolve({
            done: true,
            value: undefined
          });
        },
        return() {
          t = true;
          n.length = 0;
          r();
          c = Promise.reject(new Error("Iterator was closed"));
          c.catch(() => {});
          s({
            done: true,
            value: undefined
          });
          return Promise.resolve({
            done: true,
            value: undefined
          });
        }
      };
    }
  };
}
class fre {
  constructor() {}
}
var dbe;
var R_ = G(() => {
  dbe = class dbe extends Error {
    constructor(e) {
      super(e);
      this.name = "WriteIterableClosedError";
    }
  };
});
class gbe {
  serialize(e) {
    let n = Wu(e.latestRootBlobId);
    let {
      errorDetails: t,
      ...a
    } = e;
    return lbe.serialize(JSON.stringify({
      ...a,
      latestRootBlobId: n
    }));
  }
  deserialize(e) {
    let n = JSON.parse(lbe.deserialize(e));
    let t = lY(n.latestRootBlobId);
    let a = dY(n.agentId);
    return yWn.parse({
      ...a,
      ...n,
      latestRootBlobId: t,
      errorDetails: undefined
    });
  }
}
class Xu {
  blobStore;
  metadataStore;
  conversationStateStructure;
  serde = new z_(om);
  constructor(e, n) {
    this.blobStore = e;
    this.metadataStore = n;
    this.conversationStateStructure = new om();
  }
  subscribeToMetadata(e, n) {
    return this.metadataStore.subscribe(e, () => {
      n(this.metadataStore.get(e));
    });
  }
  setMetadata(e, n) {
    this.metadataStore.set(e, n);
  }
  getMetadata(e) {
    return this.metadataStore.get(e);
  }
  getId() {
    return this.getMetadata("agentId");
  }
  getBlobStore() {
    return this.blobStore;
  }
  getConversationStateStructure() {
    return this.conversationStateStructure;
  }
  async getFullConversation() {
    let e = new pE();
    let n = [];
    for (let a of this.conversationStateStructure.turns) {
      let r = await this.blobStore.getBlob(a);
      if (!r) {
        continue;
      }
      let o = CWn.deserialize(r);
      let c = await this.blobStore.getBlob(o.userMessage);
      if (!c) {
        continue;
      }
      let s = BWn.deserialize(c);
      let A = [];
      for (let p of o.steps) {
        let g = await this.blobStore.getBlob(p);
        if (g) {
          let b = _Wn.deserialize(g);
          A.push(b);
        }
      }
      let l = new HB({
        userMessage: s,
        steps: A
      });
      n.push(l);
    }
    e.turns = n;
    let t = [];
    for (let a of this.conversationStateStructure.todos) {
      let r = await this.blobStore.getBlob(a);
      if (r) {
        let o = wWn.deserialize(r);
        t.push(o);
      }
    }
    e.todos = t;
    return e;
  }
  async handleCheckpoint(e) {
    this.conversationStateStructure = e;
    let n = this.serde.serialize(e);
    let t = await mbe(n);
    await this.blobStore.setBlob(t, n);
    this.setMetadata("latestRootBlobId", new Uint8Array(t));
  }
  async resetFromDb() {
    let e = this.getMetadata("latestRootBlobId");
    if (!e) {
      this.conversationStateStructure = new om();
      return;
    }
    let n = await this.blobStore.getBlob(e);
    if (!n) {
      this.conversationStateStructure = new om();
      return;
    }
    let t = this.serde.deserialize(n);
    this.conversationStateStructure = t;
  }
  async dispose() {
    if (this.blobStore instanceof fre) {
      await this.blobStore.dispose();
    }
  }
}
var yWn;
var dY = e => ({
  agentId: e ?? crypto.randomUUID(),
  latestRootBlobId: new Uint8Array(),
  name: "New Agent",
  mode: "default",
  createdAt: Date.now(),
  errorDetails: undefined,
  lastUsedModel: undefined
});
var wWn;
var BWn;
var _Wn;
var CWn;
var nVe = G(() => {
  tl();
  iM();
  R_();
  Kr();
  Yo();
  pbe();
  gre();
  yWn = $.object({
    agentId: $.string(),
    latestRootBlobId: $.instanceof(Uint8Array),
    name: $.string(),
    createdAt: $.number(),
    mode: $.enum(["default", "auto-run"]),
    errorDetails: $.instanceof(Wl).optional(),
    lastUsedModel: $.string().optional()
  });
  wWn = new z_(bs);
  BWn = new z_(rm);
  _Wn = new z_(UB);
  CWn = new z_(lE);
});
var H_ = G(() => {
  gre();
  pbe();
  XXe();
  VXe();
  eVe();
  nVe();
});
class Dve {
  checkpointStream;
  checkpointHandler;
  constructor(e, n) {
    this.checkpointStream = e;
    this.checkpointHandler = n;
  }
  async run() {
    for await (let e of this.checkpointStream) {
      await this.checkpointHandler.handleCheckpoint(e);
    }
  }
}
function tVe(e) {
  (a => {
    a.details = a.details.map(r => {
      let o = "value" in r && r.value instanceof Uint8Array;
      if ("value" in r && o === false) {
        let c = Object.values(r.value);
        r.value = Uint8Array.from(c);
      }
      return r;
    });
  })(e);
  let t = e.findDetails(Wl);
  if (!t) {
    return;
  }
  return t.at(0);
}
var aVe = async (e, n, t) => {
  let r = await t.get(dre).execute(new Dg(n));
  if (r.result.case !== "success" || r.result.value.requestContext === undefined) {
    throw new Error(`Failed to compute request context: ${r.result.case}`);
  }
  let o = r.result.value.requestContext;
  let c = new rm({
    text: e,
    messageId: crypto.randomUUID()
  });
  return new Tl({
    action: {
      case: "userMessageAction",
      value: new SB({
        userMessage: c,
        requestContext: o
      })
    }
  });
};
var Fve = G(() => {
  Abe();
  tl();
  cE();
  Yo();
});
class bY {
  heap;
  length;
  static #e = false;
  static create(e) {
    let n = cVe(e);
    if (!n) {
      return [];
    }
    bY.#e = true;
    let t = new bY(e, n);
    bY.#e = false;
    return t;
  }
  constructor(e, n) {
    if (!bY.#e) {
      throw new TypeError("instantiate Stack using Stack.create(n)");
    }
    this.heap = new n(e);
    this.length = 0;
  }
  push(e) {
    this.heap[this.length++] = e;
  }
  pop() {
    return this.heap[--this.length];
  }
}
var gY;
var rVe;
var $ve;
var oVe = (e, n, t, a) => {
  if (typeof $ve.emitWarning === "function") {
    $ve.emitWarning(e, n, t, a);
  } else {
    console.error(`[${t}] ${n}: ${e}`);
  }
};
var bbe;
var iVe;
var kWn = e => !rVe.has(e);
var pYt;
var Y_ = e => e && e === Math.floor(e) && e > 0 && isFinite(e);
var cVe = e => !Y_(e) ? null : e <= Math.pow(2, 8) ? Uint8Array : e <= Math.pow(2, 16) ? Uint16Array : e <= Math.pow(2, 32) ? Uint32Array : e <= Number.MAX_SAFE_INTEGER ? hre : null;
var hre;
var p8;
var Nve = G(() => {
  gY = typeof performance === "object" && performance && typeof performance.now === "function" ? performance : Date;
  rVe = new Set();
  $ve = typeof process === "object" && !!process ? process : {};
  bbe = globalThis.AbortController;
  iVe = globalThis.AbortSignal;
  if (typeof bbe === "undefined") {
    iVe = class t {
      onabort;
      _onabort = [];
      reason;
      aborted = false;
      addEventListener(a, r) {
        this._onabort.push(r);
      }
    };
    bbe = class t {
      constructor() {
        n();
      }
      signal = new iVe();
      abort(a) {
        if (this.signal.aborted) {
          return;
        }
        this.signal.reason = a;
        this.signal.aborted = true;
        for (let r of this.signal._onabort) {
          r(a);
        }
        this.signal.onabort?.(a);
      }
    };
    let e = $ve.env?.LRU_CACHE_IGNORE_AC_WARNING !== "1";
    let n = () => {
      if (!e) {
        return;
      }
      e = false;
      oVe("AbortController is not defined. If using lru-cache in node 14, load an AbortController polyfill from the `node-abort-controller` package. A minimal polyfill is provided for use by LRUCache.fetch(), but it should not be relied upon in other contexts (eg, passing it to other APIs that use AbortController/AbortSignal might have undesirable effects). You may disable this with LRU_CACHE_IGNORE_AC_WARNING=1 in the env.", "NO_ABORT_CONTROLLER", "ENOTSUP", n);
    };
  }
  pYt = Symbol("type");
  hre = class hre extends Array {
    constructor(e) {
      super(e);
      this.fill(0);
    }
  };
  p8 = class p8 {
    #e;
    #n;
    #t;
    #a;
    #r;
    #i;
    #A;
    ttl;
    ttlResolution;
    ttlAutopurge;
    updateAgeOnGet;
    updateAgeOnHas;
    allowStale;
    noDisposeOnSet;
    noUpdateTTL;
    maxEntrySize;
    sizeCalculation;
    noDeleteOnFetchRejection;
    noDeleteOnStaleGet;
    allowStaleOnFetchAbort;
    allowStaleOnFetchRejection;
    ignoreFetchAbort;
    #o;
    #c;
    #p;
    #m;
    #s;
    #u;
    #g;
    #b;
    #h;
    #I;
    #y;
    #x;
    #_;
    #B;
    #w;
    #E;
    #f;
    #D;
    static unsafeExposeInternals(e) {
      return {
        starts: e.#_,
        ttls: e.#B,
        sizes: e.#x,
        keyMap: e.#p,
        keyList: e.#m,
        valList: e.#s,
        next: e.#u,
        prev: e.#g,
        get head() {
          return e.#b;
        },
        get tail() {
          return e.#h;
        },
        free: e.#I,
        isBackgroundFetch: n => e.#d(n),
        backgroundFetch: (n, t, a, r) => e.#L(n, t, a, r),
        moveToTail: n => e.#j(n),
        indexes: n => e.#Q(n),
        rindexes: n => e.#v(n),
        isStale: n => e.#k(n)
      };
    }
    get max() {
      return this.#e;
    }
    get maxSize() {
      return this.#n;
    }
    get calculatedSize() {
      return this.#c;
    }
    get size() {
      return this.#o;
    }
    get fetchMethod() {
      return this.#i;
    }
    get memoMethod() {
      return this.#A;
    }
    get dispose() {
      return this.#t;
    }
    get onInsert() {
      return this.#a;
    }
    get disposeAfter() {
      return this.#r;
    }
    constructor(e) {
      let {
        max: n = 0,
        ttl: t,
        ttlResolution: a = 1,
        ttlAutopurge: r,
        updateAgeOnGet: o,
        updateAgeOnHas: c,
        allowStale: s,
        dispose: A,
        onInsert: l,
        disposeAfter: p,
        noDisposeOnSet: g,
        noUpdateTTL: b,
        maxSize: f = 0,
        maxEntrySize: h = 0,
        sizeCalculation: y,
        fetchMethod: w,
        memoMethod: C,
        noDeleteOnFetchRejection: Q,
        noDeleteOnStaleGet: I,
        allowStaleOnFetchRejection: M,
        allowStaleOnFetchAbort: v,
        ignoreFetchAbort: F
      } = e;
      if (n !== 0 && !Y_(n)) {
        throw new TypeError("max option must be a nonnegative integer");
      }
      let E = n ? cVe(n) : Array;
      if (!E) {
        throw new Error("invalid max value: " + n);
      }
      this.#e = n;
      this.#n = f;
      this.maxEntrySize = h || this.#n;
      this.sizeCalculation = y;
      if (this.sizeCalculation) {
        if (!this.#n && !this.maxEntrySize) {
          throw new TypeError("cannot set sizeCalculation without setting maxSize or maxEntrySize");
        }
        if (typeof this.sizeCalculation !== "function") {
          throw new TypeError("sizeCalculation set to non-function");
        }
      }
      if (C !== undefined && typeof C !== "function") {
        throw new TypeError("memoMethod must be a function if defined");
      }
      this.#A = C;
      if (w !== undefined && typeof w !== "function") {
        throw new TypeError("fetchMethod must be a function if specified");
      }
      this.#i = w;
      this.#E = !!w;
      this.#p = new Map();
      this.#m = new Array(n).fill(undefined);
      this.#s = new Array(n).fill(undefined);
      this.#u = new E(n);
      this.#g = new E(n);
      this.#b = 0;
      this.#h = 0;
      this.#I = bY.create(n);
      this.#o = 0;
      this.#c = 0;
      if (typeof A === "function") {
        this.#t = A;
      }
      if (typeof l === "function") {
        this.#a = l;
      }
      if (typeof p === "function") {
        this.#r = p;
        this.#y = [];
      } else {
        this.#r = undefined;
        this.#y = undefined;
      }
      this.#w = !!this.#t;
      this.#D = !!this.#a;
      this.#f = !!this.#r;
      this.noDisposeOnSet = !!g;
      this.noUpdateTTL = !!b;
      this.noDeleteOnFetchRejection = !!Q;
      this.allowStaleOnFetchRejection = !!M;
      this.allowStaleOnFetchAbort = !!v;
      this.ignoreFetchAbort = !!F;
      if (this.maxEntrySize !== 0) {
        if (this.#n !== 0) {
          if (!Y_(this.#n)) {
            throw new TypeError("maxSize must be a positive integer if specified");
          }
        }
        if (!Y_(this.maxEntrySize)) {
          throw new TypeError("maxEntrySize must be a positive integer if specified");
        }
        this.#S();
      }
      this.allowStale = !!s;
      this.noDeleteOnStaleGet = !!I;
      this.updateAgeOnGet = !!o;
      this.updateAgeOnHas = !!c;
      this.ttlResolution = Y_(a) || a === 0 ? a : 1;
      this.ttlAutopurge = !!r;
      this.ttl = t || 0;
      if (this.ttl) {
        if (!Y_(this.ttl)) {
          throw new TypeError("ttl must be a positive integer if specified");
        }
        this.#l();
      }
      if (this.#e === 0 && this.ttl === 0 && this.#n === 0) {
        throw new TypeError("At least one of max, maxSize, or ttl is required");
      }
      if (!this.ttlAutopurge && !this.#e && !this.#n) {
        if (kWn("LRU_CACHE_UNBOUNDED")) {
          rVe.add("LRU_CACHE_UNBOUNDED");
          oVe("TTL caching without ttlAutopurge, max, or maxSize can result in unbounded memory consumption.", "UnboundedCacheWarning", "LRU_CACHE_UNBOUNDED", p8);
        }
      }
    }
    getRemainingTTL(e) {
      if (this.#p.has(e)) {
        return Infinity;
      } else {
        return 0;
      }
    }
    #l() {
      let e = new hre(this.#e);
      let n = new hre(this.#e);
      this.#B = e;
      this.#_ = n;
      this.#F = (r, o, c = gY.now()) => {
        n[r] = o !== 0 ? c : 0;
        e[r] = o;
        if (o !== 0 && this.ttlAutopurge) {
          let s = setTimeout(() => {
            if (this.#k(r)) {
              this.#$(this.#m[r], "expire");
            }
          }, o + 1);
          if (s.unref) {
            s.unref();
          }
        }
      };
      this.#N = r => {
        n[r] = e[r] !== 0 ? gY.now() : 0;
      };
      this.#C = (r, o) => {
        if (e[o]) {
          let c = e[o];
          let s = n[o];
          if (!c || !s) {
            return;
          }
          r.ttl = c;
          r.start = s;
          r.now = t || a();
          let A = r.now - s;
          r.remainingTTL = c - A;
        }
      };
      let t = 0;
      let a = () => {
        let r = gY.now();
        if (this.ttlResolution > 0) {
          t = r;
          let o = setTimeout(() => t = 0, this.ttlResolution);
          if (o.unref) {
            o.unref();
          }
        }
        return r;
      };
      this.getRemainingTTL = r => {
        let o = this.#p.get(r);
        if (o === undefined) {
          return 0;
        }
        let c = e[o];
        let s = n[o];
        if (!c || !s) {
          return Infinity;
        }
        let A = (t || a()) - s;
        return c - A;
      };
      this.#k = r => {
        let o = n[r];
        let c = e[r];
        return !!c && !!o && (t || a()) - o > c;
      };
    }
    #N = () => {};
    #C = () => {};
    #F = () => {};
    #k = () => false;
    #S() {
      let e = new hre(this.#e);
      this.#c = 0;
      this.#x = e;
      this.#G = n => {
        this.#c -= e[n];
        e[n] = 0;
      };
      this.#z = (n, t, a, r) => {
        if (this.#d(t)) {
          return 0;
        }
        if (!Y_(a)) {
          if (r) {
            if (typeof r !== "function") {
              throw new TypeError("sizeCalculation must be a function");
            }
            a = r(t, n);
            if (!Y_(a)) {
              throw new TypeError("sizeCalculation return invalid (expect positive integer)");
            }
          } else {
            throw new TypeError("invalid size value (must be positive integer). When maxSize or maxEntrySize is used, sizeCalculation or size must be set.");
          }
        }
        return a;
      };
      this.#M = (n, t, a) => {
        e[n] = t;
        if (this.#n) {
          let r = this.#n - e[n];
          while (this.#c > r) {
            this.#q(true);
          }
        }
        this.#c += e[n];
        if (a) {
          a.entrySize = t;
          a.totalCalculatedSize = this.#c;
        }
      };
    }
    #G = e => {};
    #M = (e, n, t) => {};
    #z = (e, n, t, a) => {
      if (t || a) {
        throw new TypeError("cannot set size without setting maxSize or maxEntrySize on cache");
      }
      return 0;
    };
    *#Q({
      allowStale: e = this.allowStale
    } = {}) {
      if (this.#o) {
        for (let n = this.#h;;) {
          if (!this.#R(n)) {
            break;
          }
          if (e || !this.#k(n)) {
            yield n;
          }
          if (n === this.#b) {
            break;
          } else {
            n = this.#g[n];
          }
        }
      }
    }
    *#v({
      allowStale: e = this.allowStale
    } = {}) {
      if (this.#o) {
        for (let n = this.#b;;) {
          if (!this.#R(n)) {
            break;
          }
          if (e || !this.#k(n)) {
            yield n;
          }
          if (n === this.#h) {
            break;
          } else {
            n = this.#u[n];
          }
        }
      }
    }
    #R(e) {
      return e !== undefined && this.#p.get(this.#m[e]) === e;
    }
    *entries() {
      for (let e of this.#Q()) {
        if (this.#s[e] !== undefined && this.#m[e] !== undefined && !this.#d(this.#s[e])) {
          yield [this.#m[e], this.#s[e]];
        }
      }
    }
    *rentries() {
      for (let e of this.#v()) {
        if (this.#s[e] !== undefined && this.#m[e] !== undefined && !this.#d(this.#s[e])) {
          yield [this.#m[e], this.#s[e]];
        }
      }
    }
    *keys() {
      for (let e of this.#Q()) {
        let n = this.#m[e];
        if (n !== undefined && !this.#d(this.#s[e])) {
          yield n;
        }
      }
    }
    *rkeys() {
      for (let e of this.#v()) {
        let n = this.#m[e];
        if (n !== undefined && !this.#d(this.#s[e])) {
          yield n;
        }
      }
    }
    *values() {
      for (let e of this.#Q()) {
        if (this.#s[e] !== undefined && !this.#d(this.#s[e])) {
          yield this.#s[e];
        }
      }
    }
    *rvalues() {
      for (let e of this.#v()) {
        if (this.#s[e] !== undefined && !this.#d(this.#s[e])) {
          yield this.#s[e];
        }
      }
    }
    [Symbol.iterator]() {
      return this.entries();
    }
    [Symbol.toStringTag] = "LRUCache";
    find(e, n = {}) {
      for (let t of this.#Q()) {
        let a = this.#s[t];
        let r = this.#d(a) ? a.__staleWhileFetching : a;
        if (r === undefined) {
          continue;
        }
        if (e(r, this.#m[t], this)) {
          return this.get(this.#m[t], n);
        }
      }
    }
    forEach(e, n = this) {
      for (let t of this.#Q()) {
        let a = this.#s[t];
        let r = this.#d(a) ? a.__staleWhileFetching : a;
        if (r === undefined) {
          continue;
        }
        e.call(n, r, this.#m[t], this);
      }
    }
    rforEach(e, n = this) {
      for (let t of this.#v()) {
        let a = this.#s[t];
        let r = this.#d(a) ? a.__staleWhileFetching : a;
        if (r === undefined) {
          continue;
        }
        e.call(n, r, this.#m[t], this);
      }
    }
    purgeStale() {
      let e = false;
      for (let n of this.#v({
        allowStale: true
      })) {
        if (this.#k(n)) {
          this.#$(this.#m[n], "expire");
          e = true;
        }
      }
      return e;
    }
    info(e) {
      let n = this.#p.get(e);
      if (n === undefined) {
        return;
      }
      let t = this.#s[n];
      let a = this.#d(t) ? t.__staleWhileFetching : t;
      if (a === undefined) {
        return;
      }
      let r = {
        value: a
      };
      if (this.#B && this.#_) {
        let o = this.#B[n];
        let c = this.#_[n];
        if (o && c) {
          let s = o - (gY.now() - c);
          r.ttl = s;
          r.start = Date.now();
        }
      }
      if (this.#x) {
        r.size = this.#x[n];
      }
      return r;
    }
    dump() {
      let e = [];
      for (let n of this.#Q({
        allowStale: true
      })) {
        let t = this.#m[n];
        let a = this.#s[n];
        let r = this.#d(a) ? a.__staleWhileFetching : a;
        if (r === undefined || t === undefined) {
          continue;
        }
        let o = {
          value: r
        };
        if (this.#B && this.#_) {
          o.ttl = this.#B[n];
          let c = gY.now() - this.#_[n];
          o.start = Math.floor(Date.now() - c);
        }
        if (this.#x) {
          o.size = this.#x[n];
        }
        e.unshift([t, o]);
      }
      return e;
    }
    load(e) {
      this.clear();
      for (let [n, t] of e) {
        if (t.start) {
          let a = Date.now() - t.start;
          t.start = gY.now() - a;
        }
        this.set(n, t.value, t);
      }
    }
    set(e, n, t = {}) {
      if (n === undefined) {
        this.delete(e);
        return this;
      }
      let {
        ttl: a = this.ttl,
        start: r,
        noDisposeOnSet: o = this.noDisposeOnSet,
        sizeCalculation: c = this.sizeCalculation,
        status: s
      } = t;
      let {
        noUpdateTTL: A = this.noUpdateTTL
      } = t;
      let l = this.#z(e, n, t.size || 0, c);
      if (this.maxEntrySize && l > this.maxEntrySize) {
        if (s) {
          s.set = "miss";
          s.maxEntrySizeExceeded = true;
        }
        this.#$(e, "set");
        return this;
      }
      let p = this.#o === 0 ? undefined : this.#p.get(e);
      if (p === undefined) {
        p = this.#o === 0 ? this.#h : this.#I.length !== 0 ? this.#I.pop() : this.#o === this.#e ? this.#q(false) : this.#o;
        this.#m[p] = e;
        this.#s[p] = n;
        this.#p.set(e, p);
        this.#u[this.#h] = p;
        this.#g[p] = this.#h;
        this.#h = p;
        this.#o++;
        this.#M(p, l, s);
        if (s) {
          s.set = "add";
        }
        A = false;
        if (this.#D) {
          this.#a?.(n, e, "add");
        }
      } else {
        this.#j(p);
        let g = this.#s[p];
        if (n !== g) {
          if (this.#E && this.#d(g)) {
            g.__abortController.abort(new Error("replaced"));
            let {
              __staleWhileFetching: b
            } = g;
            if (b !== undefined && !o) {
              if (this.#w) {
                this.#t?.(b, e, "set");
              }
              if (this.#f) {
                this.#y?.push([b, e, "set"]);
              }
            }
          } else if (!o) {
            if (this.#w) {
              this.#t?.(g, e, "set");
            }
            if (this.#f) {
              this.#y?.push([g, e, "set"]);
            }
          }
          this.#G(p);
          this.#M(p, l, s);
          this.#s[p] = n;
          if (s) {
            s.set = "replace";
            let b = g && this.#d(g) ? g.__staleWhileFetching : g;
            if (b !== undefined) {
              s.oldValue = b;
            }
          }
        } else if (s) {
          s.set = "update";
        }
        if (this.#D) {
          this.onInsert?.(n, e, n === g ? "update" : "replace");
        }
      }
      if (a !== 0 && !this.#B) {
        this.#l();
      }
      if (this.#B) {
        if (!A) {
          this.#F(p, a, r);
        }
        if (s) {
          this.#C(s, p);
        }
      }
      if (!o && this.#f && this.#y) {
        let g = this.#y;
        let b;
        while (b = g?.shift()) {
          this.#r?.(...b);
        }
      }
      return this;
    }
    pop() {
      try {
        while (this.#o) {
          let e = this.#s[this.#b];
          this.#q(true);
          if (this.#d(e)) {
            if (e.__staleWhileFetching) {
              return e.__staleWhileFetching;
            }
          } else if (e !== undefined) {
            return e;
          }
        }
      } finally {
        if (this.#f && this.#y) {
          let e = this.#y;
          let n;
          while (n = e?.shift()) {
            this.#r?.(...n);
          }
        }
      }
    }
    #q(e) {
      let n = this.#b;
      let t = this.#m[n];
      let a = this.#s[n];
      if (this.#E && this.#d(a)) {
        a.__abortController.abort(new Error("evicted"));
      } else if (this.#w || this.#f) {
        if (this.#w) {
          this.#t?.(a, t, "evict");
        }
        if (this.#f) {
          this.#y?.push([a, t, "evict"]);
        }
      }
      this.#G(n);
      if (e) {
        this.#m[n] = undefined;
        this.#s[n] = undefined;
        this.#I.push(n);
      }
      if (this.#o === 1) {
        this.#b = this.#h = 0;
        this.#I.length = 0;
      } else {
        this.#b = this.#u[n];
      }
      this.#p.delete(t);
      this.#o--;
      return n;
    }
    has(e, n = {}) {
      let {
        updateAgeOnHas: t = this.updateAgeOnHas,
        status: a
      } = n;
      let r = this.#p.get(e);
      if (r !== undefined) {
        let o = this.#s[r];
        if (this.#d(o) && o.__staleWhileFetching === undefined) {
          return false;
        }
        if (!this.#k(r)) {
          if (t) {
            this.#N(r);
          }
          if (a) {
            a.has = "hit";
            this.#C(a, r);
          }
          return true;
        } else if (a) {
          a.has = "stale";
          this.#C(a, r);
        }
      } else if (a) {
        a.has = "miss";
      }
      return false;
    }
    peek(e, n = {}) {
      let {
        allowStale: t = this.allowStale
      } = n;
      let a = this.#p.get(e);
      if (a === undefined || !t && this.#k(a)) {
        return;
      }
      let r = this.#s[a];
      if (this.#d(r)) {
        return r.__staleWhileFetching;
      } else {
        return r;
      }
    }
    #L(e, n, t, a) {
      let r = n === undefined ? undefined : this.#s[n];
      if (this.#d(r)) {
        return r;
      }
      let o = new bbe();
      let {
        signal: c
      } = t;
      c?.addEventListener("abort", () => o.abort(c.reason), {
        signal: o.signal
      });
      let s = {
        signal: o.signal,
        options: t,
        context: a
      };
      let A = (h, y = false) => {
        let {
          aborted: w
        } = o.signal;
        let C = t.ignoreFetchAbort && h !== undefined;
        if (t.status) {
          if (w && !y) {
            t.status.fetchAborted = true;
            t.status.fetchError = o.signal.reason;
            if (C) {
              t.status.fetchAbortIgnored = true;
            }
          } else {
            t.status.fetchResolved = true;
          }
        }
        if (w && !C && !y) {
          return p(o.signal.reason);
        }
        let Q = b;
        if (this.#s[n] === b) {
          if (h === undefined) {
            if (Q.__staleWhileFetching) {
              this.#s[n] = Q.__staleWhileFetching;
            } else {
              this.#$(e, "fetch");
            }
          } else {
            if (t.status) {
              t.status.fetchUpdated = true;
            }
            this.set(e, h, s.options);
          }
        }
        return h;
      };
      let l = h => {
        if (t.status) {
          t.status.fetchRejected = true;
          t.status.fetchError = h;
        }
        return p(h);
      };
      let p = h => {
        let {
          aborted: y
        } = o.signal;
        let w = y && t.allowStaleOnFetchAbort;
        let C = w || t.allowStaleOnFetchRejection;
        let Q = C || t.noDeleteOnFetchRejection;
        let I = b;
        if (this.#s[n] === b) {
          if (!Q || I.__staleWhileFetching === undefined) {
            this.#$(e, "fetch");
          } else if (!w) {
            this.#s[n] = I.__staleWhileFetching;
          }
        }
        if (C) {
          if (t.status && I.__staleWhileFetching !== undefined) {
            t.status.returnedStale = true;
          }
          return I.__staleWhileFetching;
        } else if (I.__returned === I) {
          throw h;
        }
      };
      let g = (h, y) => {
        let w = this.#i?.(e, r, s);
        if (w && w instanceof Promise) {
          w.then(C => h(C === undefined ? undefined : C), y);
        }
        o.signal.addEventListener("abort", () => {
          if (!t.ignoreFetchAbort || t.allowStaleOnFetchAbort) {
            h(undefined);
            if (t.allowStaleOnFetchAbort) {
              h = C => A(C, true);
            }
          }
        });
      };
      if (t.status) {
        t.status.fetchDispatched = true;
      }
      let b = new Promise(g).then(A, l);
      let f = Object.assign(b, {
        __abortController: o,
        __staleWhileFetching: r,
        __returned: undefined
      });
      if (n === undefined) {
        this.set(e, f, {
          ...s.options,
          status: undefined
        });
        n = this.#p.get(e);
      } else {
        this.#s[n] = f;
      }
      return f;
    }
    #d(e) {
      if (!this.#E) {
        return false;
      }
      let n = e;
      return !!n && n instanceof Promise && n.hasOwnProperty("__staleWhileFetching") && n.__abortController instanceof bbe;
    }
    async fetch(e, n = {}) {
      let {
        allowStale: t = this.allowStale,
        updateAgeOnGet: a = this.updateAgeOnGet,
        noDeleteOnStaleGet: r = this.noDeleteOnStaleGet,
        ttl: o = this.ttl,
        noDisposeOnSet: c = this.noDisposeOnSet,
        size: s = 0,
        sizeCalculation: A = this.sizeCalculation,
        noUpdateTTL: l = this.noUpdateTTL,
        noDeleteOnFetchRejection: p = this.noDeleteOnFetchRejection,
        allowStaleOnFetchRejection: g = this.allowStaleOnFetchRejection,
        ignoreFetchAbort: b = this.ignoreFetchAbort,
        allowStaleOnFetchAbort: f = this.allowStaleOnFetchAbort,
        context: h,
        forceRefresh: y = false,
        status: w,
        signal: C
      } = n;
      if (!this.#E) {
        if (w) {
          w.fetch = "get";
        }
        return this.get(e, {
          allowStale: t,
          updateAgeOnGet: a,
          noDeleteOnStaleGet: r,
          status: w
        });
      }
      let Q = {
        allowStale: t,
        updateAgeOnGet: a,
        noDeleteOnStaleGet: r,
        ttl: o,
        noDisposeOnSet: c,
        size: s,
        sizeCalculation: A,
        noUpdateTTL: l,
        noDeleteOnFetchRejection: p,
        allowStaleOnFetchRejection: g,
        allowStaleOnFetchAbort: f,
        ignoreFetchAbort: b,
        status: w,
        signal: C
      };
      let I = this.#p.get(e);
      if (I === undefined) {
        if (w) {
          w.fetch = "miss";
        }
        let M = this.#L(e, I, Q, h);
        return M.__returned = M;
      } else {
        let M = this.#s[I];
        if (this.#d(M)) {
          let U = t && M.__staleWhileFetching !== undefined;
          if (w) {
            w.fetch = "inflight";
            if (U) {
              w.returnedStale = true;
            }
          }
          if (U) {
            return M.__staleWhileFetching;
          } else {
            return M.__returned = M;
          }
        }
        let v = this.#k(I);
        if (!y && !v) {
          if (w) {
            w.fetch = "hit";
          }
          this.#j(I);
          if (a) {
            this.#N(I);
          }
          if (w) {
            this.#C(w, I);
          }
          return M;
        }
        let F = this.#L(e, I, Q, h);
        let z = F.__staleWhileFetching !== undefined && t;
        if (w) {
          w.fetch = v ? "stale" : "refresh";
          if (z && v) {
            w.returnedStale = true;
          }
        }
        if (z) {
          return F.__staleWhileFetching;
        } else {
          return F.__returned = F;
        }
      }
    }
    async forceFetch(e, n = {}) {
      let t = await this.fetch(e, n);
      if (t === undefined) {
        throw new Error("fetch() returned undefined");
      }
      return t;
    }
    memo(e, n = {}) {
      let t = this.#A;
      if (!t) {
        throw new Error("no memoMethod provided to constructor");
      }
      let {
        context: a,
        forceRefresh: r,
        ...o
      } = n;
      let c = this.get(e, o);
      if (!r && c !== undefined) {
        return c;
      }
      let s = t(e, c, {
        options: o,
        context: a
      });
      this.set(e, s, o);
      return s;
    }
    get(e, n = {}) {
      let {
        allowStale: t = this.allowStale,
        updateAgeOnGet: a = this.updateAgeOnGet,
        noDeleteOnStaleGet: r = this.noDeleteOnStaleGet,
        status: o
      } = n;
      let c = this.#p.get(e);
      if (c !== undefined) {
        let s = this.#s[c];
        let A = this.#d(s);
        if (o) {
          this.#C(o, c);
        }
        if (this.#k(c)) {
          if (o) {
            o.get = "stale";
          }
          if (!A) {
            if (!r) {
              this.#$(e, "expire");
            }
            if (o && t) {
              o.returnedStale = true;
            }
            if (t) {
              return s;
            } else {
              return undefined;
            }
          } else {
            if (o && t && s.__staleWhileFetching !== undefined) {
              o.returnedStale = true;
            }
            if (t) {
              return s.__staleWhileFetching;
            } else {
              return undefined;
            }
          }
        } else {
          if (o) {
            o.get = "hit";
          }
          if (A) {
            return s.__staleWhileFetching;
          }
          this.#j(c);
          if (a) {
            this.#N(c);
          }
          return s;
        }
      } else if (o) {
        o.get = "miss";
      }
    }
    #H(e, n) {
      this.#g[n] = e;
      this.#u[e] = n;
    }
    #j(e) {
      if (e !== this.#h) {
        if (e === this.#b) {
          this.#b = this.#u[e];
        } else {
          this.#H(this.#g[e], this.#u[e]);
        }
        this.#H(this.#h, e);
        this.#h = e;
      }
    }
    delete(e) {
      return this.#$(e, "delete");
    }
    #$(e, n) {
      let t = false;
      if (this.#o !== 0) {
        let a = this.#p.get(e);
        if (a !== undefined) {
          t = true;
          if (this.#o === 1) {
            this.#U(n);
          } else {
            this.#G(a);
            let r = this.#s[a];
            if (this.#d(r)) {
              r.__abortController.abort(new Error("deleted"));
            } else if (this.#w || this.#f) {
              if (this.#w) {
                this.#t?.(r, e, n);
              }
              if (this.#f) {
                this.#y?.push([r, e, n]);
              }
            }
            this.#p.delete(e);
            this.#m[a] = undefined;
            this.#s[a] = undefined;
            if (a === this.#h) {
              this.#h = this.#g[a];
            } else if (a === this.#b) {
              this.#b = this.#u[a];
            } else {
              let o = this.#g[a];
              this.#u[o] = this.#u[a];
              let c = this.#u[a];
              this.#g[c] = this.#g[a];
            }
            this.#o--;
            this.#I.push(a);
          }
        }
      }
      if (this.#f && this.#y?.length) {
        let a = this.#y;
        let r;
        while (r = a?.shift()) {
          this.#r?.(...r);
        }
      }
      return t;
    }
    clear() {
      return this.#U("delete");
    }
    #U(e) {
      for (let n of this.#v({
        allowStale: true
      })) {
        let t = this.#s[n];
        if (this.#d(t)) {
          t.__abortController.abort(new Error("deleted"));
        } else {
          let a = this.#m[n];
          if (this.#w) {
            this.#t?.(t, a, e);
          }
          if (this.#f) {
            this.#y?.push([t, a, e]);
          }
        }
      }
      this.#p.clear();
      this.#s.fill(undefined);
      this.#m.fill(undefined);
      if (this.#B && this.#_) {
        this.#B.fill(0);
        this.#_.fill(0);
      }
      if (this.#x) {
        this.#x.fill(0);
      }
      this.#b = 0;
      this.#h = 0;
      this.#I.length = 0;
      this.#c = 0;
      this.#o = 0;
      if (this.#f && this.#y) {
        let n = this.#y;
        let t;
        while (t = n?.shift()) {
          this.#r?.(...t);
        }
      }
    }
  };
});
class Gve {
  serverStream;
  clientStream;
  controlledExecManager;
  signal;
  cache = new p8({
    max: 10
  });
  constructor(e, n, t, a, r) {
    this.serverStream = e;
    this.clientStream = n;
    this.controlledExecManager = t;
    this.signal = r;
    if (a) {
      this.cache = a;
    }
  }
  getCache() {
    return this.cache;
  }
  async run() {
    let e = [];
    try {
      for await (let t of this.serverStream) {
        let a;
        if (t.message.value !== undefined && "toolCallId" in t.message.value) {
          a = `${t.message.value.toolCallId}::${t.message.case}`;
          let c = this.cache.get(a);
          if (c) {
            await this.clientStream.write(c);
            continue;
          }
        }
        let r = new Promise(async (o, c) => {
          try {
            let s = await this.controlledExecManager.handle(t);
            if (a !== undefined) {
              this.cache.set(a, s);
            }
            await this.clientStream.write(s);
            o(s);
          } catch (s) {
            c(s);
          }
        });
        e.push(r);
      }
      let n = Promise.withResolvers();
      if (this.signal) {
        if (this.signal.aborted) {
          n.resolve();
        } else {
          this.signal.addEventListener("abort", () => {
            n.resolve();
          }, {
            once: true
          });
        }
      }
      Promise.all(e).then(() => n.resolve()).catch(n.reject);
      return n.promise;
    } catch (n) {
      if (n instanceof Nt && n.rawMessage === "protocol error: missing EndStreamResponse") {
        throw new m8(n.message);
      } else if (n instanceof Nt && n.code === bt.Aborted) {
        let t = n.cause;
        if (t instanceof Error && "code" in t && typeof t.code === "string" && t.code.includes("ERR_STREAM_WRITE_AFTER_END")) {
          throw new m8(n.message);
        }
      } else if (n instanceof dbe) {
        throw new m8(n.message);
      } else if (n instanceof Nt && n.code === bt.Internal) {
        let t = n.cause;
        if (t instanceof Error && t.message.includes("NGHTTP2_PROTOCOL_ERROR")) {
          throw new m8(n.message);
        }
      }
    }
  }
}
var m8;
var sVe = G(() => {
  R_();
  Nve();
  Ru();
  m8 = class m8 extends Error {
    constructor(e) {
      super(e);
      this.name = "LostConnection";
    }
  };
});
class Lve {
  interactionStream;
  interactionListener;
  constructor(e, n) {
    this.interactionStream = e;
    this.interactionListener = n;
  }
  async run() {
    for await (let e of this.interactionStream) {
      await this.handleInteractionUpdate(e);
    }
  }
  async handleInteractionUpdate(e) {
    if (e.message.case === "textDelta") {
      await this.interactionListener.sendUpdate({
        type: "text-delta",
        text: e.message.value.text
      });
    } else if (e.message.case === "toolCallStarted") {
      await this.interactionListener.sendUpdate({
        type: "tool-call-started",
        callId: e.message.value.callId,
        toolCall: e.message.value.toolCall
      });
    } else if (e.message.case === "toolCallCompleted") {
      let n = e.message.value.toolCall;
      if (n.tool.case === "editToolCall") {
        this.logEditToolFailure(n.tool.value);
      }
      await this.interactionListener.sendUpdate({
        type: "tool-call-completed",
        callId: e.message.value.callId,
        toolCall: n
      });
    } else if (e.message.case === "thinkingDelta") {
      await this.interactionListener.sendUpdate({
        type: "thinking-delta",
        text: e.message.value.text
      });
    } else if (e.message.case === "thinkingCompleted") {
      await this.interactionListener.sendUpdate({
        type: "thinking-completed",
        thinkingDurationMs: e.message.value.thinkingDurationMs
      });
    } else if (e.message.case === "userMessageAppended" && e.message.value.userMessage !== undefined) {
      await this.interactionListener.sendUpdate({
        type: "user-message-appended",
        userMessage: e.message.value.userMessage
      });
    }
  }
  logEditToolFailure(e) {
    if (!e.result || !e.result.result.case) {
      return;
    }
    let n = e.result.result.case;
    if (!new Set(["fileNotFound", "readPermissionDenied", "writePermissionDenied", "rejected", "error"]).has(n)) {
      return;
    }
    if (!Hd()) {
      return;
    }
    let a = new Jl({
      tool: {
        case: "editToolCall",
        value: e
      }
    });
    let r = {
      case: n,
      tool: a.toJson()
    };
    WA("editTool.failure", r, "ERROR");
  }
}
var AVe = G(() => {
  Hue();
  Fr();
});
function EWn(e) {
  let n = D2();
  let t = D2();
  let a = D2();
  let r = D2();
  async function o() {
    try {
      for await (let c of e) {
        if (c.message.case === "interactionUpdate") {
          await n.write(c.message.value);
        }
        if (c.message.case === "execServerMessage") {
          await t.write(c.message.value);
        }
        if (c.message.case === "conversationCheckpointUpdate") {
          await a.write(c.message.value);
        }
        if (c.message.case === "kvServerMessage") {
          await r.write(c.message.value);
        }
      }
    } finally {
      n.close();
      t.close();
      a.close();
      r.close();
    }
  }
  return {
    interactionStream: n,
    execStream: t,
    checkpointStream: a,
    kvStream: r,
    done: o()
  };
}
class Mve {
  client;
  constructor(e) {
    this.client = e;
  }
  async run(e, n, t, a, r, o, c, s, A, l) {
    let y = [];
    try {
      const p = rL(y, fbe.createSpan(e.withName("AgentConnectClient.run")), 0);
      let g = p.ctx;
      lVe.info(g, "Running agent", {
        action: t,
        modelDetails: a
      });
      let b;
      let f = new AbortController();
      let h = new AbortController();
      s.addAbortCallback(() => {
        h.abort();
      });
      try {
        let I = ure.fromResources(o);
        let M = D2();
        let v = A.map(de => ({
          name: de.name,
          description: de.description,
          inputSchema: de.inputSchema ? zo.fromJson(de.inputSchema) : undefined
        }));
        let F = M.write(new cm({
          message: {
            case: "runRequest",
            value: new OB({
              conversationState: n,
              action: t,
              modelDetails: a,
              mcpTools: new YB({
                mcpTools: v
              })
            })
          }
        }));
        let E = this.client.run(g, M, {
          signal: f.signal
        });
        await F;
        let {
          interactionStream: z,
          execStream: U,
          checkpointStream: Z,
          kvStream: Y,
          done: O
        } = EWn(E);
        let H = new Lve(z, r);
        b = new Gve(U, new bre(M, de => new cm({
          message: {
            case: "execClientMessage",
            value: de
          }
        })), I, l, h.signal);
        let j = new ube(Y, new bre(M, de => new cm({
          message: {
            case: "kvClientMessage",
            value: de
          }
        })), c.getBlobStore());
        let R = new Dve(Z, c);
        let V = await Promise.allSettled([O.finally(() => {
          s.close();
        }), b.run(), H.run(), R.run(), j.run(), s.run(new bre(M, de => new cm({
          message: {
            case: "conversationAction",
            value: de
          }
        })))]);
        let oe = V[1];
        if (oe.status === "rejected" && oe.reason instanceof m8 && f.signal.aborted !== true) {
          let de = c.getConversationStateStructure();
          let Ne = new RB({});
          let me = new Tl({
            action: {
              case: "resumeAction",
              value: Ne
            }
          });
          s.resetStream();
          await this.run(e, de, me, a, r, o, c, s, A, b?.getCache());
        }
        let te = V[0];
        if (te.status === "rejected" && te.reason instanceof Nt) {
          let de = tVe(te.reason);
          if (de) {
            c.setMetadata("errorDetails", de);
          }
        }
      } catch (I) {
        lVe.error(g, "Error running agent", {
          error: I
        });
      }
    } catch (w) {
      var C = w;
      var Q = 1;
    } finally {
      oL(y, C, Q);
    }
  }
  async getUsableModels(e, n) {
    return this.client.getUsableModels(e, n);
  }
  async getDefaultModelForCli(e, n) {
    return this.client.getDefaultModelForCli(e, n);
  }
  async nameAgent(e, n) {
    return n;
  }
}
var fbe;
var lVe;
var pVe = G(() => {
  Abe();
  H_();
  fbe = nt(Lw(), 1);
  tl();
  R_();
  qt();
  pre();
  Fve();
  Ru();
  sVe();
  AVe();
  lVe = fbe.createLogger("agent-cli/client/connect");
});
var lb = false;
var hbe = false;
var Bs = false;
var mVe = 0;
var uVe = 45;
var u8 = e => {
  let n = e.split(".").pop()?.toLowerCase();
  if (!n) {
    return "markdown";
  }
  let t = {
    ts: "ts",
    tsx: "tsx",
    js: "js",
    jsx: "jsx",
    mjs: "js",
    cjs: "js",
    json: "json",
    json5: "json5",
    jsonc: "jsonc",
    md: "markdown",
    mdx: "mdx",
    html: "html",
    htm: "html",
    css: "css",
    scss: "scss",
    sass: "sass",
    less: "less",
    vue: "vue",
    svelte: "svelte",
    astro: "astro",
    yaml: "yaml",
    yml: "yaml",
    toml: "toml",
    ini: "ini",
    env: "dotenv",
    sh: "bash",
    bash: "bash",
    zsh: "zsh",
    fish: "fish",
    py: "python",
    rb: "ruby",
    rs: "rust",
    go: "go",
    java: "java",
    kt: "kotlin",
    kts: "kotlin",
    php: "php",
    swift: "swift",
    sql: "sql",
    pl: "perl",
    c: "c",
    h: "c",
    cc: "cpp",
    cp: "cpp",
    cpp: "cpp",
    cxx: "cpp",
    hh: "cpp",
    hpp: "cpp",
    hxx: "cpp",
    cs: "csharp",
    diff: "diff",
    dockerfile: "docker",
    docker: "docker",
    makefile: "make",
    mk: "make",
    graphql: "graphql",
    gql: "gql",
    prisma: "prisma",
    proto: "proto",
    log: "log",
    txt: "markdown"
  };
  if (t[n]) {
    return t[n];
  }
  return n;
};
var yre = "[32m";
var wre = "[31m";
var Vu = "[0m";
var qve = "#d6ffb0";
var jve = "#ffb3b0";
var ybe = 194;
var wbe = 217;
var Bbe = 22;
var _be = 52;
var dVe = "#D99F26";
var gVe = "#F5D99F";
var bVe = "#FFE7B8";
var fVe = "#FFF3DF";
var hVe = 3000;
var yVe = 200;
var Uve = 3;
var Pa = 2;
var wVe = 50;
var BVe = 50;
var Cbe;
var _Ve = 8;
var Sve = false;
var kbe = 500000;
var _s;
var CVe;
var pb = 6;
var Ri = G(() => {
  Cbe = new Set(["readToolCall", "grepToolCall", "globToolCall", "lsToolCall"]);
  _s = " ".repeat(1);
  CVe = new Set([]);
});
function zve() {
  $t("Sentry disabled");
}
var kVe = G(() => {
  Fr();
});
function EVe(e) {
  if (!e || e === 0 || e === 1) {
    return false;
  }
  return true;
}
function QVe(e, n) {
  let t = process.env[e];
  if (!t) {
    return n;
  }
  let a = Number.parseInt(t, 10);
  if (Number.isFinite(a) && a > 0) {
    return a;
  } else {
    return n;
  }
}
function IWn(e) {
  $t("protoPrivacyToGhostMode", {
    privacyMode: e
  });
  return e === 0 || e === 1 || e === 2;
}
function xWn(e) {
  let t = e.get().privacyCache;
  if (!t) {
    return;
  }
  return {
    ghostMode: t.ghostMode,
    privacyMode: t.privacyMode,
    updatedAt: t.updatedAt
  };
}
function fY(e) {
  try {
    let n = Date.now();
    let t = QVe("CURSOR_PRIVACY_CACHE_MAX_AGE_MS", QWn);
    let a = QVe("CURSOR_PRIVACY_SAMPLE_RATE", 10);
    let r = xWn(e.configProvider);
    let o = !r || n - r.updatedAt > t;
    let c = Math.floor(Math.random() * a) === 0;
    if (!!r && !o && !c) {
      if (EVe(r?.privacyMode)) {
        zve();
      }
      return;
    }
    (async () => {
      try {
        $t("privacy.refresh.start", {
          isStale: o,
          sampleEvery: a
        });
        let A = h => async y => {
          let w = await e.credentialManager.getAccessToken();
          if (w) {
            y.header.set("authorization", `Bearer ${w}`);
          }
          return h(y);
        };
        let l = e.baseUrl.endsWith("cursor.sh") ? "https://api2.cursor.sh" : e.baseUrl;
        let p = A8({
          baseUrl: l,
          httpVersion: "1.1",
          interceptors: [A],
          nodeOptions: {
            rejectUnauthorized: !lb
          }
        });
        let b = await Sh(ade, p).getUserPrivacyMode({
          inferredPrivacyMode: 0
        });
        let f = IWn(b.privacyMode);
        await e.configProvider.transform(h => ({
          ...h,
          privacyCache: {
            ghostMode: f,
            privacyMode: b.privacyMode,
            updatedAt: Date.now()
          }
        }));
        if (EVe(b.privacyMode)) {
          zve();
        }
        $t("privacy.refresh.updated", {
          ghost: f
        });
      } catch (A) {
        $t("privacy.refresh.error", String(A), e.baseUrl);
      }
    })();
  } catch (n) {
    $t("privacy.refresh.setup_error", String(n));
  }
}
var QWn = 3600000;
var Ebe = G(() => {
  t0e();
  yve();
  Ru();
  Fr();
  Ri();
  kVe();
});
class Rve {
  options;
  constructor(e) {
    this.options = e;
  }
  get interceptors() {
    return this.options.interceptors || [];
  }
  get baseUrl() {
    return this.options.baseUrl;
  }
  async unary(e, n, t, a, r, o, c) {
    return await mie({
      interceptors: this.interceptors,
      signal: t,
      timeoutMs: a,
      req: {
        stream: false,
        service: e,
        method: n,
        url: `${this.baseUrl}/${e.typeName}/${n.name}`,
        init: {},
        header: new Headers(r),
        contextValues: c ?? $2(),
        message: o
      },
      next: async s => {
        let A = {
          "Content-Type": "application/json"
        };
        s.header.forEach((p, g) => {
          A[g] = p;
        });
        let l = await fetch(s.url, {
          method: "POST",
          body: JSON.stringify(s.message),
          headers: A,
          signal: s.signal
        });
        if (!l.ok) {
          throw new Error(`HTTP ${l.status}: ${l.statusText}`);
        }
        return {
          stream: false,
          service: e,
          method: n,
          header: l.headers,
          trailer: new Headers(),
          message: n.O.fromJson(await l.json())
        };
      }
    });
  }
  async stream(e, n, t, a, r, o, c) {
    return await uie({
      interceptors: this.interceptors,
      signal: t,
      timeoutMs: a,
      req: {
        stream: true,
        service: e,
        method: n,
        url: `${this.baseUrl}/${e.typeName}/${n.name}`,
        init: {
          method: "POST",
          redirect: "error",
          mode: "cors"
        },
        header: (() => {
          let s = new Headers({
            "Content-Type": "application/connect+json"
          });
          if (r) {
            new Headers(r).forEach((l, p) => {
              s.set(p, l);
            });
          }
          return s;
        })(),
        contextValues: c ?? $2(),
        message: o
      },
      next: async s => {
        let A = this.createConnectStreamingBody(s.message, n);
        let l = {};
        s.header.forEach((g, b) => {
          l[b] = g;
        });
        let p = await fetch(s.url, {
          method: "POST",
          body: A,
          headers: l,
          signal: s.signal
        });
        if (!p.ok) {
          throw new Error(`HTTP ${p.status}: ${p.statusText}`);
        }
        return {
          stream: true,
          service: e,
          method: n,
          header: p.headers,
          trailer: new Headers(),
          message: this.parseConnectStreamingResponse(p, n)
        };
      }
    });
  }
  createConnectStreamingBody(e, n) {
    let t = new TextEncoder();
    return new ReadableStream({
      async start(a) {
        try {
          for await (let r of e) {
            let c = new n.I(r).toJson();
            let s = t.encode(JSON.stringify(c));
            let A = new Uint8Array(5 + s.length);
            A[0] = 0;
            let l = s.length;
            A[1] = l >>> 24 & 255;
            A[2] = l >>> 16 & 255;
            A[3] = l >>> 8 & 255;
            A[4] = l & 255;
            A.set(s, 5);
            a.enqueue(A);
          }
          a.close();
        } catch (r) {
          a.error(r);
        }
      }
    });
  }
  parseConnectStreamingResponse(e, n) {
    let t = new TextDecoder();
    return {
      async *[Symbol.asyncIterator]() {
        if (!e.body) {
          throw new Error("No response body");
        }
        let a = e.body.getReader();
        let r = new Uint8Array(0);
        try {
          while (true) {
            let {
              done: o,
              value: c
            } = await a.read();
            if (o) {
              break;
            }
            let s = new Uint8Array(r.length + c.length);
            s.set(r);
            s.set(c, r.length);
            r = s;
            while (r.length >= 5) {
              let A = r[0];
              let l = r[1] << 24 | r[2] << 16 | r[3] << 8 | r[4];
              if (r.length < 5 + l) {
                break;
              }
              let p = r.slice(5, 5 + l);
              r = r.slice(5 + l);
              if (A & 2) {
                let g = JSON.parse(t.decode(p));
                if (g.error) {
                  let b = new Error(g.error.message || "Stream error");
                  b.code = g.error.code;
                  throw b;
                }
                return;
              } else {
                let g = JSON.parse(t.decode(p));
                yield n.O.fromJson(g);
              }
            }
          }
        } finally {
          a.releaseLock();
        }
      }
    };
  }
}
var IVe = G(() => {
  pre();
  Ru();
});
function vWn(e) {
  let n = e.split(".")[1];
  let t = Buffer.from(n, "base64");
  return JSON.parse(t.toString());
}
function Hve(e) {
  try {
    let n = vWn(e);
    let t = Math.floor(Date.now() / 1000);
    return n.exp - t < 300;
  } catch {
    return true;
  }
}
async function DWn(e, n) {
  let t = await e.getApiKey();
  if (!t) {
    return null;
  }
  let r = await new pg().loginWithApiKey(t, {
    endpoint: n
  });
  if (r && r.accessToken && r.refreshToken) {
    await e.setAuthentication(r.accessToken, r.refreshToken, t);
    return r.accessToken;
  }
  return null;
}
async function xVe(e, n) {
  let t = await e.getAccessToken();
  if (!t) {
    return null;
  }
  if (!Hve(t)) {
    return t;
  }
  if (await e.getApiKey()) {
    let r = await DWn(e, n);
    if (r) {
      return r;
    }
  }
  return t;
}
var Yve = G(() => {
  Bee();
});
var Ire;
var O_;
var mb;
var ay;
var iy;
var hY;
var yY;
var Bre;
var wY;
var _re;
var Cre;
var kre;
var Ere;
var Qre;
var Qbe = G(() => {
  qt();
  Yo();
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.CLICKED = 1] = "CLICKED";
    e[e.HANDLED_DIALOG_SHOWN = 2] = "HANDLED_DIALOG_SHOWN";
    e[e.HANDLED_CHAT_CREATED = 3] = "HANDLED_CHAT_CREATED";
    e[e.ERROR = 4] = "ERROR";
    e[e.HANDLED_FIX_IN_WEB = 5] = "HANDLED_FIX_IN_WEB";
  })(Ire ||= {});
  i.util.setEnumType(Ire, "aiserver.v1.BugbotDeeplinkEventKind", [{
    no: 0,
    name: "BUGBOT_DEEPLINK_EVENT_KIND_UNSPECIFIED"
  }, {
    no: 1,
    name: "BUGBOT_DEEPLINK_EVENT_KIND_CLICKED"
  }, {
    no: 2,
    name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_DIALOG_SHOWN"
  }, {
    no: 3,
    name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_CHAT_CREATED"
  }, {
    no: 4,
    name: "BUGBOT_DEEPLINK_EVENT_KIND_ERROR"
  }, {
    no: 5,
    name: "BUGBOT_DEEPLINK_EVENT_KIND_HANDLED_FIX_IN_WEB"
  }]);
  O_ = class O_ extends u {
    file = "";
    startLine = 0;
    endLine = 0;
    codeLines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugLocation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "code_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new O_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new O_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new O_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(O_, e, n);
    }
  };
  mb = class mb extends u {
    locations = [];
    id = "";
    description = "";
    confidence;
    category;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugReport";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "locations",
      kind: "message",
      T: O_,
      repeated: true
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "confidence",
      kind: "scalar",
      T: 2,
      opt: true
    }, {
      no: 5,
      name: "category",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new mb().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mb().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mb().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(mb, e, n);
    }
  };
  ay = class ay extends u {
    bugReports = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugReports";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_reports",
      kind: "message",
      T: mb,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new ay().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ay().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ay().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ay, e, n);
    }
  };
  iy = class iy extends u {
    gitDiff;
    contextFiles = [];
    modelDetails;
    userInstructions;
    bugDetectionGuidelines;
    iterations;
    unifiedContextLines;
    inBackgroundSubsidized = false;
    sessionId;
    priceId;
    hasTelemetry = false;
    constrainToFile;
    constrainToRange;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBugBotRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "git_diff",
      kind: "message",
      T: Ho
    }, {
      no: 13,
      name: "context_files",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 3,
      name: "user_instructions",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "bug_detection_guidelines",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "iterations",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 12,
      name: "unified_context_lines",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 6,
      name: "in_background_subsidized",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "session_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 8,
      name: "price_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "has_telemetry",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "constrain_to_file",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 11,
      name: "constrain_to_range",
      kind: "message",
      T: hY,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new iy().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new iy().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new iy().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(iy, e, n);
    }
  };
  hY = class hY extends u {
    startLine = 0;
    endLineInclusive = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBugBotRequest.Range";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new hY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hY, e, n);
    }
  };
  yY = class yY extends u {
    file;
    outline;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FileAndOutline";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file",
      kind: "message",
      T: ui
    }, {
      no: 2,
      name: "outline",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new yY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yY, e, n);
    }
  };
  Bre = class Bre extends u {
    req;
    seed = "";
    date = "";
    contextFiles = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RunBugBotPromptProps";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "req",
      kind: "message",
      T: iy
    }, {
      no: 2,
      name: "seed",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "date",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "context_files",
      kind: "message",
      T: yY,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Bre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Bre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Bre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Bre, e, n);
    }
  };
  wY = class wY extends u {
    req;
    bug;
    date = "";
    seed = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotDiscriminatorPromptProps";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "req",
      kind: "message",
      T: iy
    }, {
      no: 2,
      name: "bug",
      kind: "message",
      T: mb
    }, {
      no: 3,
      name: "date",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "seed",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new wY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new wY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new wY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(wY, e, n);
    }
  };
  _re = class _re extends u {
    props;
    isRealBug = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotDiscriminatorTrainingPromptProps";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "props",
      kind: "message",
      T: wY
    }, {
      no: 2,
      name: "is_real_bug",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new _re().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _re().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _re().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_re, e, n);
    }
  };
  Cre = class Cre extends u {
    userId = 0;
    bugId = "";
    commentId;
    event = Ire.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LogDeeplinkEventRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "bug_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "comment_id",
      kind: "scalar",
      T: 3,
      opt: true
    }, {
      no: 4,
      name: "event",
      kind: "enum",
      T: i.getEnumType(Ire)
    }]);
    static fromBinary(e, n) {
      return new Cre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Cre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Cre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Cre, e, n);
    }
  };
  kre = class kre extends u {
    success = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LogDeeplinkEventResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new kre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kre, e, n);
    }
  };
  Ere = class Ere extends u {
    redisKey = "";
    encryptionKey = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetEncryptedBugDataRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "redis_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "encryption_key",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Ere().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ere().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ere().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Ere, e, n);
    }
  };
  Qre = class Qre extends u {
    bugReport;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetEncryptedBugDataResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report",
      kind: "message",
      T: mb
    }]);
    static fromBinary(e, n) {
      return new Qre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Qre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Qre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Qre, e, n);
    }
  };
});
var BY;
var _Y;
var CY;
var ed;
var Ibe = G(() => {
  qt();
  BY = class BY extends u {
    line = 0;
    character = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LspSubgraphPosition";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "character",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new BY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new BY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new BY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(BY, e, n);
    }
  };
  _Y = class _Y extends u {
    startLine = 0;
    startCharacter = 0;
    endLine = 0;
    endCharacter = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LspSubgraphRange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "start_character",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "end_character",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new _Y().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _Y().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _Y().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_Y, e, n);
    }
  };
  CY = class CY extends u {
    uri;
    type = "";
    content = "";
    range;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LspSubgraphContextItem";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "range",
      kind: "message",
      T: _Y,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new CY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new CY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new CY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(CY, e, n);
    }
  };
  ed = class ed extends u {
    uri = "";
    symbolName = "";
    positions = [];
    contextItems = [];
    score = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LspSubgraphFullContext";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "uri",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "symbol_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "positions",
      kind: "message",
      T: BY,
      repeated: true
    }, {
      no: 4,
      name: "context_items",
      kind: "message",
      T: CY,
      repeated: true
    }, {
      no: 5,
      name: "score",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new ed().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ed().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ed().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ed, e, n);
    }
  };
});
var Rre;
var Hre;
var xre;
var vre;
var Cm;
var kY;
var Dre;
var Fre;
var $re;
var Nre;
var Gre;
var Lre;
var EY;
var Mre;
var QY;
var qre;
var jre;
var Ure;
var Sre;
var zre;
var Ove = G(() => {
  qt();
  Yo();
  (function (e) {
    e[e.FS_UPLOAD_ERROR_TYPE_UNSPECIFIED = 0] = "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED";
    e[e.FS_UPLOAD_ERROR_TYPE_NON_EXISTANT = 1] = "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT";
    e[e.FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH = 2] = "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH";
  })(Rre ||= {});
  i.util.setEnumType(Rre, "aiserver.v1.FSUploadErrorType", [{
    no: 0,
    name: "FS_UPLOAD_ERROR_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FS_UPLOAD_ERROR_TYPE_NON_EXISTANT"
  }, {
    no: 2,
    name: "FS_UPLOAD_ERROR_TYPE_HASH_MISMATCH"
  }]);
  (function (e) {
    e[e.FS_SYNC_ERROR_TYPE_UNSPECIFIED = 0] = "FS_SYNC_ERROR_TYPE_UNSPECIFIED";
    e[e.FS_SYNC_ERROR_TYPE_NON_EXISTANT = 1] = "FS_SYNC_ERROR_TYPE_NON_EXISTANT";
    e[e.FS_SYNC_ERROR_TYPE_HASH_MISMATCH = 2] = "FS_SYNC_ERROR_TYPE_HASH_MISMATCH";
  })(Hre ||= {});
  i.util.setEnumType(Hre, "aiserver.v1.FSSyncErrorType", [{
    no: 0,
    name: "FS_SYNC_ERROR_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FS_SYNC_ERROR_TYPE_NON_EXISTANT"
  }, {
    no: 2,
    name: "FS_SYNC_ERROR_TYPE_HASH_MISMATCH"
  }]);
  xre = class xre extends u {
    uuid = "";
    relativeWorkspacePath = "";
    contents = "";
    modelVersion = 0;
    sha256Hash;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSUploadFileRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "model_version",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "sha256_hash",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new xre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xre, e, n);
    }
  };
  vre = class vre extends u {
    error = Rre.FS_UPLOAD_ERROR_TYPE_UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSUploadFileResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "error",
      kind: "enum",
      T: i.getEnumType(Rre)
    }]);
    static fromBinary(e, n) {
      return new vre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vre, e, n);
    }
  };
  Cm = class Cm extends u {
    modelVersion = 0;
    relativeWorkspacePath = "";
    updates = [];
    expectedFileLength = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FilesyncUpdateWithModelVersion";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_version",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "updates",
      kind: "message",
      T: kY,
      repeated: true
    }, {
      no: 4,
      name: "expected_file_length",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new Cm().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Cm().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Cm().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Cm, e, n);
    }
  };
  kY = class kY extends u {
    startPosition = 0;
    endPosition = 0;
    changeLength = 0;
    replacedString = "";
    range;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SingleUpdateRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_position",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_position",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "change_length",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "replaced_string",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "range",
      kind: "message",
      T: tr
    }]);
    static fromBinary(e, n) {
      return new kY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kY, e, n);
    }
  };
  Dre = class Dre extends u {
    uuid = "";
    relativeWorkspacePath = "";
    modelVersion = 0;
    filesyncUpdates = [];
    sha256Hash = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSSyncFileRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "model_version",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "filesync_updates",
      kind: "message",
      T: Cm,
      repeated: true
    }, {
      no: 5,
      name: "sha256_hash",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Dre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Dre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Dre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Dre, e, n);
    }
  };
  Fre = class Fre extends u {
    error = Hre.FS_SYNC_ERROR_TYPE_UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSSyncFileResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "error",
      kind: "enum",
      T: i.getEnumType(Hre)
    }]);
    static fromBinary(e, n) {
      return new Fre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Fre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Fre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Fre, e, n);
    }
  };
  $re = class $re extends u {
    uuid = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSIsEnabledForUserRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new $re().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $re().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $re().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($re, e, n);
    }
  };
  Nre = class Nre extends u {
    enabled = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSIsEnabledForUserResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new Nre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Nre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Nre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Nre, e, n);
    }
  };
  Gre = class Gre extends u {
    uuid = "";
    authId = "";
    relativeWorkspacePath = "";
    modelVersion = 0;
    filesyncUpdates = [];
    sha256Hash;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSGetFileContentsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "model_version",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "filesync_updates",
      kind: "message",
      T: Cm,
      repeated: true
    }, {
      no: 6,
      name: "sha256_hash",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Gre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Gre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Gre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Gre, e, n);
    }
  };
  Lre = class Lre extends u {
    contents = "";
    sha256Hash;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSGetFileContentsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "sha256_hash",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Lre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Lre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Lre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Lre, e, n);
    }
  };
  EY = class EY extends u {
    relativeWorkspacePath = "";
    requestedVersion;
    sha256Hash;
    required = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FileRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "requested_version",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "sha256_hash",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "required",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new EY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new EY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new EY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(EY, e, n);
    }
  };
  Mre = class Mre extends u {
    authId = "";
    filesyncUpdates = [];
    fileRequests = [];
    getAllRecentFiles = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSGetMultiFileContentsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "filesync_updates",
      kind: "message",
      T: Cm,
      repeated: true
    }, {
      no: 3,
      name: "file_requests",
      kind: "message",
      T: EY,
      repeated: true
    }, {
      no: 4,
      name: "get_all_recent_files",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new Mre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Mre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Mre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Mre, e, n);
    }
  };
  QY = class QY extends u {
    relativeWorkspacePath = "";
    contents = "";
    modelVersion = 0;
    lastModified;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FileRetrieved";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "model_version",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "last_modified",
      kind: "message",
      T: ho
    }]);
    static fromBinary(e, n) {
      return new QY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new QY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new QY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(QY, e, n);
    }
  };
  qre = class qre extends u {
    files = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSGetMultiFileContentsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "files",
      kind: "message",
      T: QY,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new qre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qre, e, n);
    }
  };
  jre = class jre extends u {
    fromServer;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSInternalHealthCheckRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "from_server",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new jre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new jre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new jre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(jre, e, n);
    }
  };
  Ure = class Ure extends u {
    success = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSInternalHealthCheckResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new Ure().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ure().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ure().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Ure, e, n);
    }
  };
  Sre = class Sre extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSConfigRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Sre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Sre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Sre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Sre, e, n);
    }
  };
  zre = class zre extends u {
    checkFilesyncHashPercent = 0;
    rateLimiterBreakerResetTimeMs;
    rateLimiterRps;
    rateLimiterBurstCapacity;
    maxRecentUpdatesStored;
    maxModelVersionCacheSize;
    maxFileSizeToSyncBytes;
    syncRetryMaxAttempts;
    syncRetryInitialDelayMs;
    syncRetryTimeMultiplier;
    fileSyncStatusMaxCacheSize;
    successiveSyncsRequiredForReliance;
    extraSuccessfulSyncsNeededAfterErrors;
    bigChangeStrippingThresholdBytes;
    lastNUpdatesToSend;
    fileSyncStatusTtlMs;
    syncDebounceMs;
    syncUpdateThreshold;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FSConfigResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "check_filesync_hash_percent",
      kind: "scalar",
      T: 2
    }, {
      no: 2,
      name: "rate_limiter_breaker_reset_time_ms",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "rate_limiter_rps",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "rate_limiter_burst_capacity",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 5,
      name: "max_recent_updates_stored",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 6,
      name: "max_model_version_cache_size",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 7,
      name: "max_file_size_to_sync_bytes",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 8,
      name: "sync_retry_max_attempts",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 9,
      name: "sync_retry_initial_delay_ms",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 10,
      name: "sync_retry_time_multiplier",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 11,
      name: "file_sync_status_max_cache_size",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 12,
      name: "successive_syncs_required_for_reliance",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 13,
      name: "extra_successful_syncs_needed_after_errors",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 14,
      name: "big_change_stripping_threshold_bytes",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 15,
      name: "last_n_updates_to_send",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 16,
      name: "file_sync_status_ttl_ms",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 17,
      name: "sync_debounce_ms",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 18,
      name: "sync_update_threshold",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new zre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zre, e, n);
    }
  };
});
var aoe;
var ioe;
var Z_;
var IY;
var xY;
var d8;
var g8;
var J_;
var xbe;
var b8;
var vY;
var DY;
var f8;
var h8;
var vbe;
var FY;
var $Y;
var NY;
var GY;
var y8;
var w8;
var B8;
var LY;
var K_;
var _8;
var Yre;
var Ore;
var Zre;
var Jre;
var Kre;
var Pre;
var Fo;
var C8;
var k8;
var MY;
var Tre;
var ry;
var Wre;
var Xre;
var Vre;
var roe;
var qY;
var P_;
var eoe;
var Wc;
var oy;
var jY;
var nd;
var cy;
var UY;
var E8;
var SY;
var zY;
var RY;
var HY;
var YY;
var OY;
var T_;
var ooe;
var ZY;
var JY;
var KY;
var W_;
var Er;
var PY;
var TY;
var coe;
var WY;
var XY;
var VY;
var eO;
var Q8;
var sy;
var nO;
var tO;
var aO;
var iO;
var rO;
var oO;
var cO;
var sO;
var AO;
var lO;
var pO;
var mO;
var uO;
var dO;
var gO;
var bO;
var fO;
var hO;
var yO;
var wO;
var BO;
var _O;
var CO;
var kO;
var soe;
var EO;
var Aoe;
var QO;
var IO;
var xO;
var vO;
var DO;
var FO;
var $O;
var NO;
var GO;
var LO;
var MO;
var qO;
var jO;
var loe;
var poe;
var UO;
var SO;
var zO;
var RO;
var HO;
var YO;
var OO;
var ZO;
var JO;
var KO;
var PO;
var I8;
var TO;
var x8;
var v8;
var D8;
var moe;
var F8;
var $8;
var N8;
var WO;
var Ay;
var XO;
var VO;
var eZ;
var nZ;
var tZ;
var aZ;
var G8;
var noe;
var toe;
var iZ;
var uoe;
var rZ;
var oZ;
var doe;
var cZ;
var goe;
var sZ;
var boe = G(() => {
  qt();
  Yo();
  Ibe();
  Ove();
  i_();
  Qbe();
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.ACCEPT = 1] = "ACCEPT";
    e[e.REJECT = 2] = "REJECT";
    e[e.PARTIAL_ACCEPT = 3] = "PARTIAL_ACCEPT";
  })(aoe ||= {});
  i.util.setEnumType(aoe, "aiserver.v1.CppFate", [{
    no: 0,
    name: "CPP_FATE_UNSPECIFIED"
  }, {
    no: 1,
    name: "CPP_FATE_ACCEPT"
  }, {
    no: 2,
    name: "CPP_FATE_REJECT"
  }, {
    no: 3,
    name: "CPP_FATE_PARTIAL_ACCEPT"
  }]);
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.LINE_CHANGE = 1] = "LINE_CHANGE";
    e[e.TYPING = 2] = "TYPING";
    e[e.OPTION_HOLD = 3] = "OPTION_HOLD";
    e[e.LINTER_ERRORS = 4] = "LINTER_ERRORS";
    e[e.PARAMETER_HINTS = 5] = "PARAMETER_HINTS";
    e[e.CURSOR_PREDICTION = 6] = "CURSOR_PREDICTION";
    e[e.MANUAL_TRIGGER = 7] = "MANUAL_TRIGGER";
    e[e.EDITOR_CHANGE = 8] = "EDITOR_CHANGE";
    e[e.LSP_SUGGESTIONS = 9] = "LSP_SUGGESTIONS";
  })(ioe ||= {});
  i.util.setEnumType(ioe, "aiserver.v1.CppSource", [{
    no: 0,
    name: "CPP_SOURCE_UNSPECIFIED"
  }, {
    no: 1,
    name: "CPP_SOURCE_LINE_CHANGE"
  }, {
    no: 2,
    name: "CPP_SOURCE_TYPING"
  }, {
    no: 3,
    name: "CPP_SOURCE_OPTION_HOLD"
  }, {
    no: 4,
    name: "CPP_SOURCE_LINTER_ERRORS"
  }, {
    no: 5,
    name: "CPP_SOURCE_PARAMETER_HINTS"
  }, {
    no: 6,
    name: "CPP_SOURCE_CURSOR_PREDICTION"
  }, {
    no: 7,
    name: "CPP_SOURCE_MANUAL_TRIGGER"
  }, {
    no: 8,
    name: "CPP_SOURCE_EDITOR_CHANGE"
  }, {
    no: 9,
    name: "CPP_SOURCE_LSP_SUGGESTIONS"
  }]);
  Z_ = class Z_ extends u {
    source = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppIntentInfo";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "source",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Z_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Z_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Z_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Z_, e, n);
    }
  };
  IY = class IY extends u {
    label = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LspSuggestion";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new IY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new IY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new IY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(IY, e, n);
    }
  };
  xY = class xY extends u {
    suggestions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LspSuggestedItems";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "suggestions",
      kind: "message",
      T: IY,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new xY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xY, e, n);
    }
  };
  d8 = class d8 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ShouldTurnOnCppOnboardingRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new d8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new d8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new d8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(d8, e, n);
    }
  };
  g8 = class g8 extends u {
    shouldTurnOnCppOnboarding = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ShouldTurnOnCppOnboardingResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "should_turn_on_cpp_onboarding",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new g8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new g8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new g8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(g8, e, n);
    }
  };
  J_ = class J_ extends u {
    currentFile;
    diffHistory = [];
    modelName;
    linterErrors;
    contextItems = [];
    diffHistoryKeys = [];
    giveDebugOutput;
    fileDiffHistories = [];
    mergedDiffHistories = [];
    blockDiffPatches = [];
    isNightly;
    isDebug;
    immediatelyAck;
    enableMoreContext;
    parameterHints = [];
    lspContexts = [];
    cppIntentInfo;
    workspaceId;
    additionalFiles = [];
    controlToken;
    clientTime;
    filesyncUpdates = [];
    timeSinceRequestStart = 0;
    timeAtRequestSend = 0;
    clientTimezoneOffset;
    lspSuggestedItems;
    supportsCpt;
    supportsCrlfCpt;
    codeResults = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCppRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "diff_history",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "linter_errors",
      kind: "message",
      T: Si,
      opt: true
    }, {
      no: 13,
      name: "context_items",
      kind: "message",
      T: ry,
      repeated: true
    }, {
      no: 5,
      name: "diff_history_keys",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 6,
      name: "give_debug_output",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 7,
      name: "file_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 8,
      name: "merged_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 9,
      name: "block_diff_patches",
      kind: "message",
      T: Ay,
      repeated: true
    }, {
      no: 10,
      name: "is_nightly",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 11,
      name: "is_debug",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 12,
      name: "immediately_ack",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 17,
      name: "enable_more_context",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 14,
      name: "parameter_hints",
      kind: "message",
      T: P_,
      repeated: true
    }, {
      no: 15,
      name: "lsp_contexts",
      kind: "message",
      T: ed,
      repeated: true
    }, {
      no: 16,
      name: "cpp_intent_info",
      kind: "message",
      T: Z_,
      opt: true
    }, {
      no: 18,
      name: "workspace_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 19,
      name: "additional_files",
      kind: "message",
      T: _8,
      repeated: true
    }, {
      no: 20,
      name: "control_token",
      kind: "enum",
      T: i.getEnumType(xbe),
      opt: true
    }, {
      no: 21,
      name: "client_time",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 22,
      name: "filesync_updates",
      kind: "message",
      T: Cm,
      repeated: true
    }, {
      no: 23,
      name: "time_since_request_start",
      kind: "scalar",
      T: 1
    }, {
      no: 24,
      name: "time_at_request_send",
      kind: "scalar",
      T: 1
    }, {
      no: 25,
      name: "client_timezone_offset",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 26,
      name: "lsp_suggested_items",
      kind: "message",
      T: xY,
      opt: true
    }, {
      no: 27,
      name: "supports_cpt",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 28,
      name: "supports_crlf_cpt",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 29,
      name: "code_results",
      kind: "message",
      T: Nr,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new J_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new J_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new J_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(J_, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.QUIET = 1] = "QUIET";
    e[e.LOUD = 2] = "LOUD";
    e[e.OP = 3] = "OP";
  })(xbe ||= {});
  i.util.setEnumType(xbe, "aiserver.v1.StreamCppRequest.ControlToken", [{
    no: 0,
    name: "CONTROL_TOKEN_UNSPECIFIED"
  }, {
    no: 1,
    name: "CONTROL_TOKEN_QUIET"
  }, {
    no: 2,
    name: "CONTROL_TOKEN_LOUD"
  }, {
    no: 3,
    name: "CONTROL_TOKEN_OP"
  }]);
  b8 = class b8 extends u {
    text = "";
    suggestionStartLine;
    suggestionConfidence;
    doneStream;
    debugModelOutput;
    debugModelInput;
    debugStreamTime;
    debugTotalTime;
    debugTtftTime;
    debugServerTiming;
    rangeToReplace;
    cursorPredictionTarget;
    doneEdit;
    modelInfo;
    beginEdit;
    shouldRemoveLeadingEol;
    bindingId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCppResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "suggestion_start_line",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "suggestion_confidence",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "done_stream",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 5,
      name: "debug_model_output",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "debug_model_input",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 7,
      name: "debug_stream_time",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 8,
      name: "debug_total_time",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "debug_ttft_time",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "debug_server_timing",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 11,
      name: "range_to_replace",
      kind: "message",
      T: ar,
      opt: true
    }, {
      no: 12,
      name: "cursor_prediction_target",
      kind: "message",
      T: vY,
      opt: true
    }, {
      no: 13,
      name: "done_edit",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 14,
      name: "model_info",
      kind: "message",
      T: DY,
      opt: true
    }, {
      no: 15,
      name: "begin_edit",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 16,
      name: "should_remove_leading_eol",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 17,
      name: "binding_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new b8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new b8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new b8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(b8, e, n);
    }
  };
  vY = class vY extends u {
    relativePath = "";
    lineNumberOneIndexed = 0;
    expectedContent = "";
    shouldRetriggerCpp = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCppResponse.CursorPredictionTarget";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "expected_content",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "should_retrigger_cpp",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new vY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vY, e, n);
    }
  };
  DY = class DY extends u {
    isFusedCursorPredictionModel = false;
    isMultidiffModel = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCppResponse.ModelInfo";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "is_fused_cursor_prediction_model",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "is_multidiff_model",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new DY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new DY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new DY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(DY, e, n);
    }
  };
  f8 = class f8 extends u {
    isNightly;
    model = "";
    supportsCpt;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppConfigRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "is_nightly",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 2,
      name: "model",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "supports_cpt",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new f8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new f8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new f8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(f8, e, n);
    }
  };
  h8 = class h8 extends u {
    aboveRadius;
    belowRadius;
    mergeBehavior;
    isOn;
    isGhostText;
    shouldLetUserEnableCppEvenIfNotPro;
    heuristics = [];
    excludeRecentlyViewedFilesPatterns = [];
    enableRvfTracking = false;
    globalDebounceDurationMillis = 0;
    clientDebounceDurationMillis = 0;
    cppUrl = "";
    useWhitespaceDiffHistory = false;
    importPredictionConfig;
    enableFilesyncDebounceSkipping = false;
    checkFilesyncHashPercent = 0;
    geoCppBackendUrl = "";
    recentlyRejectedEditThresholds;
    isFusedCursorPredictionModel = false;
    includeUnchangedLines = false;
    shouldFetchRvfText = false;
    maxNumberOfClearedSuggestionsSinceLastAccept;
    suggestionHintConfig;
    allowsTabChunks = false;
    tabContextRefreshDebounceMs;
    tabContextRefreshEditorChangeDebounceMs;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppConfigResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "above_radius",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "below_radius",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "merge_behavior",
      kind: "message",
      T: $Y,
      opt: true
    }, {
      no: 5,
      name: "is_on",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 6,
      name: "is_ghost_text",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 7,
      name: "should_let_user_enable_cpp_even_if_not_pro",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 8,
      name: "heuristics",
      kind: "enum",
      T: i.getEnumType(vbe),
      repeated: true
    }, {
      no: 9,
      name: "exclude_recently_viewed_files_patterns",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 10,
      name: "enable_rvf_tracking",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "global_debounce_duration_millis",
      kind: "scalar",
      T: 5
    }, {
      no: 12,
      name: "client_debounce_duration_millis",
      kind: "scalar",
      T: 5
    }, {
      no: 13,
      name: "cpp_url",
      kind: "scalar",
      T: 9
    }, {
      no: 14,
      name: "use_whitespace_diff_history",
      kind: "scalar",
      T: 8
    }, {
      no: 15,
      name: "import_prediction_config",
      kind: "message",
      T: FY
    }, {
      no: 16,
      name: "enable_filesync_debounce_skipping",
      kind: "scalar",
      T: 8
    }, {
      no: 17,
      name: "check_filesync_hash_percent",
      kind: "scalar",
      T: 2
    }, {
      no: 18,
      name: "geo_cpp_backend_url",
      kind: "scalar",
      T: 9
    }, {
      no: 19,
      name: "recently_rejected_edit_thresholds",
      kind: "message",
      T: NY,
      opt: true
    }, {
      no: 20,
      name: "is_fused_cursor_prediction_model",
      kind: "scalar",
      T: 8
    }, {
      no: 21,
      name: "include_unchanged_lines",
      kind: "scalar",
      T: 8
    }, {
      no: 22,
      name: "should_fetch_rvf_text",
      kind: "scalar",
      T: 8
    }, {
      no: 23,
      name: "max_number_of_cleared_suggestions_since_last_accept",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 24,
      name: "suggestion_hint_config",
      kind: "message",
      T: GY,
      opt: true
    }, {
      no: 25,
      name: "allows_tab_chunks",
      kind: "scalar",
      T: 8
    }, {
      no: 26,
      name: "tab_context_refresh_debounce_ms",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 27,
      name: "tab_context_refresh_editor_change_debounce_ms",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new h8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new h8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new h8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(h8, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.LOTS_OF_ADDED_TEXT = 1] = "LOTS_OF_ADDED_TEXT";
    e[e.DUPLICATING_LINE_AFTER_SUGGESTION = 2] = "DUPLICATING_LINE_AFTER_SUGGESTION";
    e[e.DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION = 3] = "DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION";
    e[e.REVERTING_USER_CHANGE = 4] = "REVERTING_USER_CHANGE";
    e[e.OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED = 5] = "OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED";
    e[e.SUGGESTING_RECENTLY_REJECTED_EDIT = 6] = "SUGGESTING_RECENTLY_REJECTED_EDIT";
  })(vbe ||= {});
  i.util.setEnumType(vbe, "aiserver.v1.CppConfigResponse.Heuristic", [{
    no: 0,
    name: "HEURISTIC_UNSPECIFIED"
  }, {
    no: 1,
    name: "HEURISTIC_LOTS_OF_ADDED_TEXT"
  }, {
    no: 2,
    name: "HEURISTIC_DUPLICATING_LINE_AFTER_SUGGESTION"
  }, {
    no: 3,
    name: "HEURISTIC_DUPLICATING_MULTIPLE_LINES_AFTER_SUGGESTION"
  }, {
    no: 4,
    name: "HEURISTIC_REVERTING_USER_CHANGE"
  }, {
    no: 5,
    name: "HEURISTIC_OUTPUT_EXTENDS_BEYOND_RANGE_AND_IS_REPEATED"
  }, {
    no: 6,
    name: "HEURISTIC_SUGGESTING_RECENTLY_REJECTED_EDIT"
  }]);
  FY = class FY extends u {
    isDisabledByBackend = false;
    shouldTurnOnAutomatically = false;
    pythonEnabled = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppConfigResponse.ImportPredictionConfig";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "is_disabled_by_backend",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "should_turn_on_automatically",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "python_enabled",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new FY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new FY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new FY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(FY, e, n);
    }
  };
  $Y = class $Y extends u {
    type = "";
    limit;
    radius;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppConfigResponse.MergeBehavior";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "type",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "radius",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new $Y().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $Y().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $Y().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($Y, e, n);
    }
  };
  NY = class NY extends u {
    hardRejectThreshold = 0;
    softRejectThreshold = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppConfigResponse.RecentlyRejectedEditThresholds";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "hard_reject_threshold",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "soft_reject_threshold",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new NY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new NY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new NY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(NY, e, n);
    }
  };
  GY = class GY extends u {
    importantLspExtensions = [];
    enabledForPathExtensions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppConfigResponse.SuggestionHintConfig";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "important_lsp_extensions",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "enabled_for_path_extensions",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new GY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new GY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new GY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(GY, e, n);
    }
  };
  y8 = class y8 extends u {
    editRange;
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SuggestedEdit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "edit_range",
      kind: "message",
      T: tr
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new y8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new y8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new y8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(y8, e, n);
    }
  };
  w8 = class w8 extends u {
    cppRequest;
    suggestedEdits = [];
    markerTouchesGreen = false;
    currentFileContentsForLinterErrors = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetCppEditClassificationRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cpp_request",
      kind: "message",
      T: J_
    }, {
      no: 25,
      name: "suggested_edits",
      kind: "message",
      T: y8,
      repeated: true
    }, {
      no: 26,
      name: "marker_touches_green",
      kind: "scalar",
      T: 8
    }, {
      no: 27,
      name: "current_file_contents_for_linter_errors",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new w8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new w8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new w8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(w8, e, n);
    }
  };
  B8 = class B8 extends u {
    scoredEdits = [];
    noopEdit;
    shouldNoop;
    generationEdit;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetCppEditClassificationResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "scored_edits",
      kind: "message",
      T: K_,
      repeated: true
    }, {
      no: 2,
      name: "noop_edit",
      kind: "message",
      T: K_
    }, {
      no: 3,
      name: "should_noop",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 4,
      name: "generation_edit",
      kind: "message",
      T: K_
    }]);
    static fromBinary(e, n) {
      return new B8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new B8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new B8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(B8, e, n);
    }
  };
  LY = class LY extends u {
    tokens = [];
    tokenLogprobs = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetCppEditClassificationResponse.LogProbs";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "tokens",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "token_logprobs",
      kind: "scalar",
      T: 1,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new LY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new LY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new LY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(LY, e, n);
    }
  };
  K_ = class K_ extends u {
    edit;
    logProbs;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetCppEditClassificationResponse.ScoredEdit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "edit",
      kind: "message",
      T: y8
    }, {
      no: 2,
      name: "log_probs",
      kind: "message",
      T: LY
    }]);
    static fromBinary(e, n) {
      return new K_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new K_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new K_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(K_, e, n);
    }
  };
  _8 = class _8 extends u {
    relativeWorkspacePath = "";
    isOpen = false;
    visibleRangeContent = [];
    lastViewedAt;
    startLineNumberOneIndexed = [];
    visibleRanges = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AdditionalFile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "is_open",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "visible_range_content",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "last_viewed_at",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 5,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5,
      repeated: true
    }, {
      no: 6,
      name: "visible_ranges",
      kind: "message",
      T: ar,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new _8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_8, e, n);
    }
  };
  Yre = class Yre extends u {
    requestId = "";
    performanceNowTime = 0;
    fate = aoe.UNSPECIFIED;
    extension = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RecordCppFateRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "performance_now_time",
      kind: "scalar",
      T: 2
    }, {
      no: 3,
      name: "fate",
      kind: "enum",
      T: i.getEnumType(aoe)
    }, {
      no: 4,
      name: "extension",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Yre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Yre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Yre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Yre, e, n);
    }
  };
  Ore = class Ore extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RecordCppFateResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Ore().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ore().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ore().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Ore, e, n);
    }
  };
  Zre = class Zre extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AvailableCppModelsRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Zre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Zre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Zre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Zre, e, n);
    }
  };
  Jre = class Jre extends u {
    models = [];
    defaultModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AvailableCppModelsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "models",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "default_model",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Jre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Jre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Jre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Jre, e, n);
    }
  };
  Kre = class Kre extends u {
    currentFile;
    linterErrors;
    contextItems = [];
    fileDiffHistories = [];
    mergedDiffHistories = [];
    blockDiffPatches = [];
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamHoldCppRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 4,
      name: "linter_errors",
      kind: "message",
      T: Si,
      opt: true
    }, {
      no: 13,
      name: "context_items",
      kind: "message",
      T: ry,
      repeated: true
    }, {
      no: 7,
      name: "file_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 8,
      name: "merged_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 9,
      name: "block_diff_patches",
      kind: "message",
      T: Ay,
      repeated: true
    }, {
      no: 10,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new Kre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Kre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Kre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Kre, e, n);
    }
  };
  Pre = class Pre extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamHoldCppResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Pre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Pre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Pre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Pre, e, n);
    }
  };
  Fo = class Fo extends u {
    fileName = "";
    diffHistory = [];
    diffHistoryTimestamps = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppFileDiffHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diff_history",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "diff_history_timestamps",
      kind: "scalar",
      T: 1,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Fo().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Fo().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Fo().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Fo, e, n);
    }
  };
  C8 = class C8 extends u {
    currentFile;
    modelName;
    linterErrors;
    fileDiffHistories = [];
    additionalFiles = [];
    clientTime;
    timeSinceRequestStart = 0;
    timeAtRequestSend = 0;
    isDebug;
    workspaceId;
    supportsCpt;
    supportsCrlfCpt;
    repositoryInfo;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RefreshTabContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "model_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "linter_errors",
      kind: "message",
      T: Si,
      opt: true
    }, {
      no: 4,
      name: "file_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 5,
      name: "additional_files",
      kind: "message",
      T: _8,
      repeated: true
    }, {
      no: 6,
      name: "client_time",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 7,
      name: "time_since_request_start",
      kind: "scalar",
      T: 1
    }, {
      no: 8,
      name: "time_at_request_send",
      kind: "scalar",
      T: 1
    }, {
      no: 9,
      name: "is_debug",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 10,
      name: "workspace_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 11,
      name: "supports_cpt",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 12,
      name: "supports_crlf_cpt",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 13,
      name: "repository_info",
      kind: "message",
      T: ea
    }]);
    static fromBinary(e, n) {
      return new C8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new C8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new C8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(C8, e, n);
    }
  };
  k8 = class k8 extends u {
    codeResults = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RefreshTabContextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: Nr,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new k8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new k8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new k8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(k8, e, n);
    }
  };
  MY = class MY extends u {
    relativePath = "";
    lineNumber = 0;
    deletedLines = [];
    insertedLines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.EditPatch";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 13
    }, {
      no: 3,
      name: "deleted_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "inserted_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new MY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new MY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new MY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(MY, e, n);
    }
  };
  Tre = class Tre extends u {
    fileName = "";
    editPatches = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CptFileDiffHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "edit_patches",
      kind: "message",
      T: MY,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Tre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Tre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Tre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Tre, e, n);
    }
  };
  ry = class ry extends u {
    contents = "";
    symbol;
    relativeWorkspacePath = "";
    score = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppContextItem";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "symbol",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new ry().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ry().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ry().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ry, e, n);
    }
  };
  Wre = class Wre extends u {
    requestId = "";
    expectedBehavior = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AddTabRequestToEvalRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "expected_behavior",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Wre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Wre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Wre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Wre, e, n);
    }
  };
  Xre = class Xre extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AddTabRequestToEvalResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Xre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Xre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Xre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Xre, e, n);
    }
  };
  Vre = class Vre extends u {
    requestId = "";
    sessionId = "";
    responseType = roe.UNSPECIFIED;
    desiredCompletion;
    rangeTransformation;
    modelCodeName = "";
    modelOpenaiName = "";
    currentPerformanceNowTime = 0;
    sessionPerformanceOriginTime = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.MarkCppRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "response_type",
      kind: "enum",
      T: i.getEnumType(roe)
    }, {
      no: 4,
      name: "desired_completion",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "range_transformation",
      kind: "message",
      T: qY
    }, {
      no: 10,
      name: "model_code_name",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "model_openai_name",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "current_performance_now_time",
      kind: "scalar",
      T: 1
    }, {
      no: 13,
      name: "session_performance_origin_time",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new Vre().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Vre().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Vre().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Vre, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.GOOD = 1] = "GOOD";
    e[e.BAD = 2] = "BAD";
    e[e.BAD_CONTEXT = 3] = "BAD_CONTEXT";
    e[e.BAD_REASONING = 4] = "BAD_REASONING";
    e[e.BAD_STUPID_MISTAKE = 5] = "BAD_STUPID_MISTAKE";
    e[e.BAD_FORMATTING = 6] = "BAD_FORMATTING";
    e[e.BAD_RANGE = 7] = "BAD_RANGE";
    e[e.GOOD_PREDICTION = 8] = "GOOD_PREDICTION";
    e[e.BAD_FALSE_POSITIVE_TRIGGER = 9] = "BAD_FALSE_POSITIVE_TRIGGER";
    e[e.BAD_FALSE_NEGATIVE_TRIGGER = 10] = "BAD_FALSE_NEGATIVE_TRIGGER";
  })(roe ||= {});
  i.util.setEnumType(roe, "aiserver.v1.MarkCppRequest.CppResponseTypes", [{
    no: 0,
    name: "CPP_RESPONSE_TYPES_UNSPECIFIED"
  }, {
    no: 1,
    name: "CPP_RESPONSE_TYPES_GOOD"
  }, {
    no: 2,
    name: "CPP_RESPONSE_TYPES_BAD"
  }, {
    no: 3,
    name: "CPP_RESPONSE_TYPES_BAD_CONTEXT"
  }, {
    no: 4,
    name: "CPP_RESPONSE_TYPES_BAD_REASONING"
  }, {
    no: 5,
    name: "CPP_RESPONSE_TYPES_BAD_STUPID_MISTAKE"
  }, {
    no: 6,
    name: "CPP_RESPONSE_TYPES_BAD_FORMATTING"
  }, {
    no: 7,
    name: "CPP_RESPONSE_TYPES_BAD_RANGE"
  }, {
    no: 8,
    name: "CPP_RESPONSE_TYPES_GOOD_PREDICTION"
  }, {
    no: 9,
    name: "CPP_RESPONSE_TYPES_BAD_FALSE_POSITIVE_TRIGGER"
  }, {
    no: 10,
    name: "CPP_RESPONSE_TYPES_BAD_FALSE_NEGATIVE_TRIGGER"
  }]);
  qY = class qY extends u {
    startLineNumber = 0;
    endLineNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.MarkCppRequest.RangeTransformation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new qY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qY, e, n);
    }
  };
  P_ = class P_ extends u {
    label = "";
    documentation;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppParameterHint";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "documentation",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new P_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new P_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new P_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(P_, e, n);
    }
  };
  eoe = class eoe extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.MarkCppResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new eoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new eoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new eoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(eoe, e, n);
    }
  };
  Wc = class Wc extends u {
    startLineNumber = 0;
    startColumn = 0;
    endLineNumber = 0;
    endColumn = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IRange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "start_column",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "end_column",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new Wc().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Wc().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Wc().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Wc, e, n);
    }
  };
  oy = class oy extends u {
    lineNumberOneIndexed = 0;
    columnOneIndexed = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.OneIndexedPosition";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "column_one_indexed",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new oy().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new oy().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new oy().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(oy, e, n);
    }
  };
  jY = class jY extends u {
    selectionStartLineNumber = 0;
    selectionStartColumn = 0;
    positionLineNumber = 0;
    positionColumn = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CursorSelection";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "selection_start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "selection_start_column",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "position_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "position_column",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new jY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new jY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new jY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(jY, e, n);
    }
  };
  nd = class nd extends u {
    text = "";
    range;
    finalModelHash;
    modelVersionImmediatelyAfterThisChange;
    performanceNowTimestamp;
    isUndoing;
    isRedoing;
    modelIsAttachedToEditor = false;
    modelIsAttachedToTheActiveEditor = false;
    cursorSelections = [];
    modelVersionAtMetadataRetrievalTime = 0;
    globalIndex;
    performanceNowFlushTime;
    changeIndex;
    flushIndex;
    globalIndexV2;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelChange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Wc
    }, {
      no: 3,
      name: "final_model_hash",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "model_version_immediately_after_this_change",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 5,
      name: "performance_now_timestamp",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 7,
      name: "is_undoing",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 8,
      name: "is_redoing",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 9,
      name: "model_is_attached_to_editor",
      kind: "scalar",
      T: 8
    }, {
      no: 10,
      name: "model_is_attached_to_the_active_editor",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "cursor_selections",
      kind: "message",
      T: jY,
      repeated: true
    }, {
      no: 12,
      name: "model_version_at_metadata_retrieval_time",
      kind: "scalar",
      T: 5
    }, {
      no: 13,
      name: "global_index",
      kind: "scalar",
      T: 3,
      opt: true
    }, {
      no: 14,
      name: "performance_now_flush_time",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 15,
      name: "change_index",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 16,
      name: "flush_index",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 17,
      name: "global_index_v2",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new nd().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new nd().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new nd().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(nd, e, n);
    }
  };
  cy = class cy extends u {
    suggestionId = 0;
    suggestionText = "";
    modelVersionWhenTheChangeIsFirstIndicatedToTheUserButNotShownInTheModel = 0;
    rangeOfSuggestionInCurrentModel;
    originalText = "";
    bindingId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CurrentlyShownCppSuggestion";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "suggestion_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "suggestion_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "model_version_when_the_change_is_first_indicated_to_the_user_but_not_shown_in_the_model",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "range_of_suggestion_in_current_model",
      kind: "message",
      T: Wc,
      opt: true
    }, {
      no: 5,
      name: "original_text",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "binding_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new cy().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new cy().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new cy().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(cy, e, n);
    }
  };
  UY = class UY extends u {
    cppSuggestion;
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppAcceptEventNew";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: cy
    }, {
      no: 7,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }]);
    static fromBinary(e, n) {
      return new UY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new UY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new UY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(UY, e, n);
    }
  };
  E8 = class E8 extends u {
    requestId = "";
    suggestionText = "";
    suggestionRange;
    position;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RecoverableCppData";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "suggestion_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "suggestion_range",
      kind: "message",
      T: Wc
    }, {
      no: 4,
      name: "position",
      kind: "message",
      T: oy
    }]);
    static fromBinary(e, n) {
      return new E8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new E8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new E8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(E8, e, n);
    }
  };
  SY = class SY extends u {
    cppSuggestion;
    pointInTimeModel;
    recoverableCppData;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppSuggestEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: cy
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 3,
      name: "recoverable_cpp_data",
      kind: "message",
      T: E8
    }]);
    static fromBinary(e, n) {
      return new SY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new SY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new SY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(SY, e, n);
    }
  };
  zY = class zY extends u {
    generationUuid = "";
    modelVersion = 0;
    cursorPosition;
    pointInTimeModel;
    source = ioe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppTriggerEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "generation_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_version",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "cursor_position",
      kind: "message",
      T: oy
    }, {
      no: 4,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: i.getEnumType(ioe)
    }]);
    static fromBinary(e, n) {
      return new zY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zY, e, n);
    }
  };
  RY = class RY extends u {
    pointInTimeModel;
    recoverableCppData;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FinishedCppGenerationEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "recoverable_cpp_data",
      kind: "message",
      T: E8
    }]);
    static fromBinary(e, n) {
      return new RY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new RY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new RY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(RY, e, n);
    }
  };
  HY = class HY extends u {
    cppSuggestion;
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppRejectEventNew";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: cy
    }, {
      no: 7,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }]);
    static fromBinary(e, n) {
      return new HY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new HY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new HY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(HY, e, n);
    }
  };
  YY = class YY extends u {
    text = "";
    range;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.Edit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Wc
    }]);
    static fromBinary(e, n) {
      return new YY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new YY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new YY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(YY, e, n);
    }
  };
  OY = class OY extends u {
    cppSuggestion;
    edit;
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppPartialAcceptEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: cy
    }, {
      no: 2,
      name: "edit",
      kind: "message",
      T: YY
    }, {
      no: 3,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }]);
    static fromBinary(e, n) {
      return new OY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new OY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new OY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(OY, e, n);
    }
  };
  T_ = class T_ extends u {
    requestId = "";
    predictionId = 0;
    lineNumber = 0;
    source = ooe.UNSPECIFIED;
    bindingId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CursorPrediction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "prediction_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "source",
      kind: "enum",
      T: i.getEnumType(ooe)
    }, {
      no: 5,
      name: "binding_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new T_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new T_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new T_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(T_, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.ALWAYS_ON = 1] = "ALWAYS_ON";
    e[e.ACCEPT = 2] = "ACCEPT";
    e[e.UNDO = 3] = "UNDO";
    e[e.EDITOR_CHANGE = 4] = "EDITOR_CHANGE";
  })(ooe ||= {});
  i.util.setEnumType(ooe, "aiserver.v1.CursorPrediction.CursorPredictionSource", [{
    no: 0,
    name: "CURSOR_PREDICTION_SOURCE_UNSPECIFIED"
  }, {
    no: 1,
    name: "CURSOR_PREDICTION_SOURCE_ALWAYS_ON"
  }, {
    no: 2,
    name: "CURSOR_PREDICTION_SOURCE_ACCEPT"
  }, {
    no: 3,
    name: "CURSOR_PREDICTION_SOURCE_UNDO"
  }, {
    no: 4,
    name: "CURSOR_PREDICTION_SOURCE_EDITOR_CHANGE"
  }]);
  ZY = class ZY extends u {
    cursorPrediction;
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SuggestCursorPredictionEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cursor_prediction",
      kind: "message",
      T: T_
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }]);
    static fromBinary(e, n) {
      return new ZY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ZY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ZY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ZY, e, n);
    }
  };
  JY = class JY extends u {
    cursorPrediction;
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AcceptCursorPredictionEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cursor_prediction",
      kind: "message",
      T: T_
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }]);
    static fromBinary(e, n) {
      return new JY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new JY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new JY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(JY, e, n);
    }
  };
  KY = class KY extends u {
    cursorPrediction;
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RejectCursorPredictionEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cursor_prediction",
      kind: "message",
      T: T_
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }]);
    static fromBinary(e, n) {
      return new KY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new KY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new KY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(KY, e, n);
    }
  };
  W_ = class W_ extends u {
    modelUuid;
    modelVersion = 0;
    relativePath = "";
    modelId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.MaybeDefinedPointInTimeModel";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_uuid",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "model_version",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "model_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new W_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new W_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new W_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(W_, e, n);
    }
  };
  Er = class Er extends u {
    modelUuid = "";
    modelVersion = 0;
    relativePath = "";
    modelId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PointInTimeModel";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_version",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "model_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Er().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Er().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Er().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Er, e, n);
    }
  };
  PY = class PY extends u {
    lineNumberOneIndexed = 0;
    columnNumberOneIndexed = 0;
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppManualTriggerEventNew";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "column_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }]);
    static fromBinary(e, n) {
      return new PY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new PY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new PY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(PY, e, n);
    }
  };
  TY = class TY extends u {
    modelUuid = "";
    relativePath = "";
    reason = coe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppStoppedTrackingModelEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "reason",
      kind: "enum",
      T: i.getEnumType(coe)
    }]);
    static fromBinary(e, n) {
      return new TY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new TY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new TY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(TY, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.FILE_TOO_BIG = 1] = "FILE_TOO_BIG";
    e[e.FILE_DISPOSED = 2] = "FILE_DISPOSED";
    e[e.CHANGE_TOO_BIG = 3] = "CHANGE_TOO_BIG";
  })(coe ||= {});
  i.util.setEnumType(coe, "aiserver.v1.CppStoppedTrackingModelEvent.StoppedTrackingModelReason", [{
    no: 0,
    name: "STOPPED_TRACKING_MODEL_REASON_UNSPECIFIED"
  }, {
    no: 1,
    name: "STOPPED_TRACKING_MODEL_REASON_FILE_TOO_BIG"
  }, {
    no: 2,
    name: "STOPPED_TRACKING_MODEL_REASON_FILE_DISPOSED"
  }, {
    no: 3,
    name: "STOPPED_TRACKING_MODEL_REASON_CHANGE_TOO_BIG"
  }]);
  WY = class WY extends u {
    pointInTimeModel;
    addedErrors = [];
    removedErrors = [];
    errors = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppLinterErrorEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "added_errors",
      kind: "message",
      T: Dc,
      repeated: true
    }, {
      no: 3,
      name: "removed_errors",
      kind: "message",
      T: Dc,
      repeated: true
    }, {
      no: 4,
      name: "errors",
      kind: "message",
      T: Dc,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new WY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new WY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new WY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(WY, e, n);
    }
  };
  XY = class XY extends u {
    pointInTimeModel;
    cursorPosition;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppDebouncedCursorMovementEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: oy
    }]);
    static fromBinary(e, n) {
      return new XY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new XY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new XY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(XY, e, n);
    }
  };
  VY = class VY extends u {
    pointInTimeModel;
    cursorPosition;
    visibleRanges = [];
    editorId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppEditorChangedEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: oy
    }, {
      no: 3,
      name: "visible_ranges",
      kind: "message",
      T: Wc,
      repeated: true
    }, {
      no: 4,
      name: "editor_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new VY().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new VY().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new VY().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(VY, e, n);
    }
  };
  eO = class eO extends u {
    clipboardContents = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppCopyEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "clipboard_contents",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new eO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new eO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new eO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(eO, e, n);
    }
  };
  Q8 = class Q8 extends u {
    title = "";
    id = "";
    arguments = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppQuickActionCommand";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "arguments",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Q8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Q8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Q8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Q8, e, n);
    }
  };
  sy = class sy extends u {
    title = "";
    edits = [];
    isPreferred;
    command;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppQuickAction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "edits",
      kind: "message",
      T: nO,
      repeated: true
    }, {
      no: 3,
      name: "is_preferred",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 4,
      name: "command",
      kind: "message",
      T: Q8
    }]);
    static fromBinary(e, n) {
      return new sy().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new sy().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new sy().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(sy, e, n);
    }
  };
  nO = class nO extends u {
    text = "";
    range;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppQuickAction.Edit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Wc
    }]);
    static fromBinary(e, n) {
      return new nO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new nO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new nO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(nO, e, n);
    }
  };
  tO = class tO extends u {
    pointInTimeModel;
    added = [];
    removed = [];
    actions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppChangeQuickActionEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "added",
      kind: "message",
      T: sy,
      repeated: true
    }, {
      no: 3,
      name: "removed",
      kind: "message",
      T: sy,
      repeated: true
    }, {
      no: 4,
      name: "actions",
      kind: "message",
      T: sy,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new tO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new tO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new tO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(tO, e, n);
    }
  };
  aO = class aO extends u {
    pointInTimeModel;
    actionIdentifier = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppQuickActionFireEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "quick_action_command",
      kind: "message",
      T: Q8,
      oneof: "action_identifier"
    }, {
      no: 3,
      name: "quick_action_event",
      kind: "message",
      T: sy,
      oneof: "action_identifier"
    }]);
    static fromBinary(e, n) {
      return new aO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new aO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new aO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(aO, e, n);
    }
  };
  iO = class iO extends u {
    pointInTimeModel;
    requestId = "";
    promptBarId;
    eventType = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 20,
      name: "prompt_bar_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "submit_prompt",
      kind: "message",
      T: rO,
      oneof: "event_type"
    }, {
      no: 4,
      name: "end_of_generation",
      kind: "message",
      T: oO,
      oneof: "event_type"
    }, {
      no: 5,
      name: "interrupt_generation",
      kind: "message",
      T: cO,
      oneof: "event_type"
    }, {
      no: 6,
      name: "accept_all",
      kind: "message",
      T: sO,
      oneof: "event_type"
    }, {
      no: 7,
      name: "reject_all",
      kind: "message",
      T: AO,
      oneof: "event_type"
    }, {
      no: 8,
      name: "reject_partial_diff",
      kind: "message",
      T: pO,
      oneof: "event_type"
    }, {
      no: 9,
      name: "accept_partial_diff",
      kind: "message",
      T: lO,
      oneof: "event_type"
    }, {
      no: 10,
      name: "after_reject",
      kind: "message",
      T: mO,
      oneof: "event_type"
    }]);
    static fromBinary(e, n) {
      return new iO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new iO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new iO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(iO, e, n);
    }
  };
  rO = class rO extends u {
    originalRange;
    originalText = "";
    prompt = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent.SubmitPrompt";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "original_range",
      kind: "message",
      T: Wc
    }, {
      no: 2,
      name: "original_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "prompt",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new rO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new rO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new rO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(rO, e, n);
    }
  };
  oO = class oO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent.EndOfGeneration";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new oO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new oO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new oO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(oO, e, n);
    }
  };
  cO = class cO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent.InterruptGeneration";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new cO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new cO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new cO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(cO, e, n);
    }
  };
  sO = class sO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent.AcceptDiffs";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new sO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new sO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new sO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(sO, e, n);
    }
  };
  AO = class AO extends u {
    actorRequestId;
    silent;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent.RejectDiffs";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "actor_request_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "silent",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new AO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new AO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new AO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(AO, e, n);
    }
  };
  lO = class lO extends u {
    greenRange;
    greenLines = [];
    redLines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent.AcceptPartialDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "green_range",
      kind: "message",
      T: Wc
    }, {
      no: 2,
      name: "green_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "red_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new lO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(lO, e, n);
    }
  };
  pO = class pO extends u {
    greenRange;
    greenLines = [];
    redLines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent.RejectPartialDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "green_range",
      kind: "message",
      T: Wc
    }, {
      no: 2,
      name: "green_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "red_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new pO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new pO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new pO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(pO, e, n);
    }
  };
  mO = class mO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKEvent.AfterReject";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new mO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(mO, e, n);
    }
  };
  uO = class uO extends u {
    requestId = "";
    eventType = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ChatEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "submit_prompt",
      kind: "message",
      T: dO,
      oneof: "event_type"
    }, {
      no: 3,
      name: "end_of_any_generation",
      kind: "message",
      T: gO,
      oneof: "event_type"
    }, {
      no: 4,
      name: "end_of_uninterrupted_generation",
      kind: "message",
      T: bO,
      oneof: "event_type"
    }]);
    static fromBinary(e, n) {
      return new uO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new uO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new uO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(uO, e, n);
    }
  };
  dO = class dO extends u {
    prompt = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ChatEvent.SubmitPrompt";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new dO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new dO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new dO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(dO, e, n);
    }
  };
  gO = class gO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ChatEvent.EndOfAnyGeneration";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new gO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gO, e, n);
    }
  };
  bO = class bO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ChatEvent.EndOfUninterruptedGeneration";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new bO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new bO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new bO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(bO, e, n);
    }
  };
  fO = class fO extends u {
    requestId = "";
    pointInTimeModel;
    eventType = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotLinterEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 3,
      name: "lint_generated",
      kind: "message",
      T: yO,
      oneof: "event_type"
    }, {
      no: 4,
      name: "lint_dismissed",
      kind: "message",
      T: wO,
      oneof: "event_type"
    }, {
      no: 5,
      name: "user_feedback",
      kind: "message",
      T: BO,
      oneof: "event_type"
    }, {
      no: 6,
      name: "viewed_report",
      kind: "message",
      T: _O,
      oneof: "event_type"
    }, {
      no: 7,
      name: "unviewed_report",
      kind: "message",
      T: CO,
      oneof: "event_type"
    }, {
      no: 8,
      name: "started",
      kind: "message",
      T: hO,
      oneof: "event_type"
    }, {
      no: 9,
      name: "not_shown_because_heuristic",
      kind: "message",
      T: kO,
      oneof: "event_type"
    }]);
    static fromBinary(e, n) {
      return new fO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new fO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new fO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(fO, e, n);
    }
  };
  hO = class hO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotLinterEvent.Started";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new hO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hO, e, n);
    }
  };
  yO = class yO extends u {
    bugReport;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotLinterEvent.LintGenerated";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report",
      kind: "message",
      T: mb
    }]);
    static fromBinary(e, n) {
      return new yO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yO, e, n);
    }
  };
  wO = class wO extends u {
    bugReportId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotLinterEvent.LintDismissed";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new wO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new wO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new wO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(wO, e, n);
    }
  };
  BO = class BO extends u {
    bugReportId = "";
    feedback = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotLinterEvent.UserFeedback";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "feedback",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new BO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new BO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new BO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(BO, e, n);
    }
  };
  _O = class _O extends u {
    bugReportId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotLinterEvent.ViewedReport";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new _O().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _O().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _O().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_O, e, n);
    }
  };
  CO = class CO extends u {
    bugReportId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotLinterEvent.UnviewedReport";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new CO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new CO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new CO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(CO, e, n);
    }
  };
  kO = class kO extends u {
    heuristic = soe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "heuristic",
      kind: "enum",
      T: i.getEnumType(soe)
    }]);
    static fromBinary(e, n) {
      return new kO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kO, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.LINT_OVERLAP = 1] = "LINT_OVERLAP";
    e[e.LINES_MISMATCH = 2] = "LINES_MISMATCH";
  })(soe ||= {});
  i.util.setEnumType(soe, "aiserver.v1.BugBotLinterEvent.NotShownBecauseHeuristic.Heuristic", [{
    no: 0,
    name: "HEURISTIC_UNSPECIFIED"
  }, {
    no: 1,
    name: "HEURISTIC_LINT_OVERLAP"
  }, {
    no: 2,
    name: "HEURISTIC_LINES_MISMATCH"
  }]);
  EO = class EO extends u {
    requestId = "";
    eventType = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "started",
      kind: "message",
      T: QO,
      oneof: "event_type"
    }, {
      no: 3,
      name: "reports_generated",
      kind: "message",
      T: IO,
      oneof: "event_type"
    }, {
      no: 4,
      name: "pressed_fix_in_composer",
      kind: "message",
      T: xO,
      oneof: "event_type"
    }, {
      no: 5,
      name: "pressed_open_in_editor",
      kind: "message",
      T: DO,
      oneof: "event_type"
    }, {
      no: 6,
      name: "viewed_report",
      kind: "message",
      T: FO,
      oneof: "event_type"
    }, {
      no: 7,
      name: "user_feedback",
      kind: "message",
      T: NO,
      oneof: "event_type"
    }, {
      no: 8,
      name: "pressed_add_to_chat",
      kind: "message",
      T: vO,
      oneof: "event_type"
    }, {
      no: 9,
      name: "background_interval_started",
      kind: "message",
      T: GO,
      oneof: "event_type"
    }, {
      no: 10,
      name: "background_interval_ended",
      kind: "message",
      T: LO,
      oneof: "event_type"
    }, {
      no: 11,
      name: "background_interval_interrupted",
      kind: "message",
      T: MO,
      oneof: "event_type"
    }, {
      no: 12,
      name: "background_interval_errored",
      kind: "message",
      T: qO,
      oneof: "event_type"
    }]);
    static fromBinary(e, n) {
      return new EO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new EO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new EO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(EO, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.DISABLED = 1] = "DISABLED";
    e[e.TOO_RECENT = 2] = "TOO_RECENT";
    e[e.UNVIEWED_BUG_REPORTS = 3] = "UNVIEWED_BUG_REPORTS";
    e[e.NOT_IN_GIT_REPO = 4] = "NOT_IN_GIT_REPO";
    e[e.DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH = 5] = "DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH";
    e[e.NO_GIT_USER = 6] = "NO_GIT_USER";
    e[e.NO_LAST_COMMIT = 7] = "NO_LAST_COMMIT";
    e[e.LAST_COMMIT_NOT_MADE_BY_USER = 8] = "LAST_COMMIT_NOT_MADE_BY_USER";
    e[e.LAST_COMMIT_TOO_OLD = 9] = "LAST_COMMIT_TOO_OLD";
    e[e.DIFF_TOO_LONG = 10] = "DIFF_TOO_LONG";
    e[e.DIFF_TOO_SHORT = 11] = "DIFF_TOO_SHORT";
    e[e.TELEMETRY_UNHEALTHY = 12] = "TELEMETRY_UNHEALTHY";
  })(Aoe ||= {});
  i.util.setEnumType(Aoe, "aiserver.v1.BugBotEvent.BackgroundIntervalInterruptedReason", [{
    no: 0,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_UNSPECIFIED"
  }, {
    no: 1,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DISABLED"
  }, {
    no: 2,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_TOO_RECENT"
  }, {
    no: 3,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_UNVIEWED_BUG_REPORTS"
  }, {
    no: 4,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NOT_IN_GIT_REPO"
  }, {
    no: 5,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DEFAULT_BRANCH_IS_NOT_CURRENT_BRANCH"
  }, {
    no: 6,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NO_GIT_USER"
  }, {
    no: 7,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_NO_LAST_COMMIT"
  }, {
    no: 8,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_LAST_COMMIT_NOT_MADE_BY_USER"
  }, {
    no: 9,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_LAST_COMMIT_TOO_OLD"
  }, {
    no: 10,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DIFF_TOO_LONG"
  }, {
    no: 11,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_DIFF_TOO_SHORT"
  }, {
    no: 12,
    name: "BACKGROUND_INTERVAL_INTERRUPTED_REASON_TELEMETRY_UNHEALTHY"
  }]);
  QO = class QO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.Started";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new QO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new QO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new QO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(QO, e, n);
    }
  };
  IO = class IO extends u {
    bugReports;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.ReportsGenerated";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_reports",
      kind: "message",
      T: ay
    }]);
    static fromBinary(e, n) {
      return new IO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new IO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new IO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(IO, e, n);
    }
  };
  xO = class xO extends u {
    bugReportId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.PressedFixInComposer";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new xO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xO, e, n);
    }
  };
  vO = class vO extends u {
    bugReportId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.PressedAddToChat";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new vO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vO, e, n);
    }
  };
  DO = class DO extends u {
    bugLocation;
    bugReportId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.PressedOpenInEditor";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_location",
      kind: "message",
      T: O_
    }, {
      no: 2,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new DO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new DO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new DO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(DO, e, n);
    }
  };
  FO = class FO extends u {
    secondsViewed = 0;
    reportViews = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.ViewedReport";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "seconds_viewed",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "report_views",
      kind: "message",
      T: $O,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new FO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new FO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new FO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(FO, e, n);
    }
  };
  $O = class $O extends u {
    bugReportId = "";
    viewPercentage = 0;
    textPercentage = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.ViewedReport.ReportView";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "view_percentage",
      kind: "scalar",
      T: 1
    }, {
      no: 3,
      name: "text_percentage",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new $O().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $O().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $O().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($O, e, n);
    }
  };
  NO = class NO extends u {
    bugReportId = "";
    feedback = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.UserFeedback";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_report_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "feedback",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new NO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new NO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new NO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(NO, e, n);
    }
  };
  GO = class GO extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.BackgroundIntervalStarted";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new GO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new GO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new GO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(GO, e, n);
    }
  };
  LO = class LO extends u {
    success = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.BackgroundIntervalEnded";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new LO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new LO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new LO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(LO, e, n);
    }
  };
  MO = class MO extends u {
    reason = Aoe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.BackgroundIntervalInterrupted";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "reason",
      kind: "enum",
      T: i.getEnumType(Aoe)
    }]);
    static fromBinary(e, n) {
      return new MO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new MO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new MO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(MO, e, n);
    }
  };
  qO = class qO extends u {
    errorMessage = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotEvent.BackgroundIntervalErrored";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "error_message",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new qO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qO, e, n);
    }
  };
  jO = class jO extends u {
    requestType = loe.UNSPECIFIED;
    requestId = "";
    source = poe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiRequestEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_type",
      kind: "enum",
      T: i.getEnumType(loe)
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "source",
      kind: "enum",
      T: i.getEnumType(poe)
    }]);
    static fromBinary(e, n) {
      return new jO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new jO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new jO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(jO, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.START = 1] = "START";
    e[e.END = 2] = "END";
  })(loe ||= {});
  i.util.setEnumType(loe, "aiserver.v1.AiRequestEvent.RequestType", [{
    no: 0,
    name: "REQUEST_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "REQUEST_TYPE_START"
  }, {
    no: 2,
    name: "REQUEST_TYPE_END"
  }]);
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.CHAT = 1] = "CHAT";
    e[e.CMDK = 2] = "CMDK";
    e[e.APPLY = 3] = "APPLY";
    e[e.COMPOSER = 4] = "COMPOSER";
    e[e.TASK = 5] = "TASK";
    e[e.CODE_INTERPRETER = 6] = "CODE_INTERPRETER";
    e[e.INTERPRETER_EXECUTION = 7] = "INTERPRETER_EXECUTION";
  })(poe ||= {});
  i.util.setEnumType(poe, "aiserver.v1.AiRequestEvent.Source", [{
    no: 0,
    name: "SOURCE_UNSPECIFIED"
  }, {
    no: 1,
    name: "SOURCE_CHAT"
  }, {
    no: 2,
    name: "SOURCE_CMDK"
  }, {
    no: 3,
    name: "SOURCE_APPLY"
  }, {
    no: 4,
    name: "SOURCE_COMPOSER"
  }, {
    no: 5,
    name: "SOURCE_TASK"
  }, {
    no: 6,
    name: "SOURCE_CODE_INTERPRETER"
  }, {
    no: 7,
    name: "SOURCE_INTERPRETER_EXECUTION"
  }]);
  UO = class UO extends u {
    pointInTimeModel;
    maybeDefinedPointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelOpenedEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "maybe_defined_point_in_time_model",
      kind: "message",
      T: W_
    }]);
    static fromBinary(e, n) {
      return new UO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new UO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new UO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(UO, e, n);
    }
  };
  SO = class SO extends u {
    files = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundFilesEvent";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "files",
      kind: "message",
      T: zO,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new SO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new SO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new SO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(SO, e, n);
    }
  };
  zO = class zO extends u {
    relativeWorkspacePath = "";
    contents = "";
    hash = "";
    fullPath = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundFilesEvent.BackgroundFile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "hash",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "full_path",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new zO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zO, e, n);
    }
  };
  RO = class RO extends u {
    pointInTimeModel;
    visibleRanges = [];
    editorId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ScrollEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }, {
      no: 2,
      name: "visible_ranges",
      kind: "message",
      T: Wc,
      repeated: true
    }, {
      no: 3,
      name: "editor_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new RO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new RO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new RO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(RO, e, n);
    }
  };
  HO = class HO extends u {
    editorId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.EditorCloseEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "editor_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new HO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new HO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new HO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(HO, e, n);
    }
  };
  YO = class YO extends u {
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TabCloseEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: W_
    }]);
    static fromBinary(e, n) {
      return new YO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new YO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new YO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(YO, e, n);
    }
  };
  OO = class OO extends u {
    pointInTimeModel;
    fullUri = "";
    modelId = "";
    uriScheme = "";
    isTooLargeForSyncing = false;
    isTooLargeForTokenization = false;
    isTooLargeForHeapOperation = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelAddedEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: W_
    }, {
      no: 2,
      name: "full_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "model_id",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "uri_scheme",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "is_too_large_for_syncing",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "is_too_large_for_tokenization",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "is_too_large_for_heap_operation",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new OO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new OO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new OO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(OO, e, n);
    }
  };
  ZO = class ZO extends u {
    item = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AnythingQuickAccessItem";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "resource",
      kind: "message",
      T: JO,
      oneof: "item"
    }, {
      no: 2,
      name: "separator",
      kind: "scalar",
      T: 9,
      oneof: "item"
    }, {
      no: 3,
      name: "section",
      kind: "scalar",
      T: 9,
      oneof: "item"
    }]);
    static fromBinary(e, n) {
      return new ZO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ZO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ZO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ZO, e, n);
    }
  };
  JO = class JO extends u {
    model;
    range;
    uri;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AnythingQuickAccessItem.Resource";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model",
      kind: "message",
      T: Er,
      opt: true
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Wc,
      opt: true
    }, {
      no: 3,
      name: "uri",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new JO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new JO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new JO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(JO, e, n);
    }
  };
  KO = class KO extends u {
    query = "";
    items = [];
    selectedIndices = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AnythingQuickAccessSelectionEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "items",
      kind: "message",
      T: ZO,
      repeated: true
    }, {
      no: 3,
      name: "selected_indices",
      kind: "scalar",
      T: 5,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new KO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new KO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new KO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(KO, e, n);
    }
  };
  PO = class PO extends u {
    suggestions = [];
    requestId;
    editorId;
    pointInTimeModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LspSuggestionEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "suggestions",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "editor_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "point_in_time_model",
      kind: "message",
      T: Er
    }]);
    static fromBinary(e, n) {
      return new PO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new PO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new PO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(PO, e, n);
    }
  };
  I8 = class I8 extends u {
    event = {
      case: undefined
    };
    performanceNowTimestamp = 0;
    performanceTimeOrigin;
    globalIndex;
    performanceNowFlushTime;
    eventIndex;
    flushIndex;
    globalIndexV2;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppSessionEvent";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "accept_event",
      kind: "message",
      T: UY,
      oneof: "event"
    }, {
      no: 3,
      name: "reject_event",
      kind: "message",
      T: HY,
      oneof: "event"
    }, {
      no: 4,
      name: "manual_trigger_event",
      kind: "message",
      T: PY,
      oneof: "event"
    }, {
      no: 6,
      name: "stopped_tracking_model_event",
      kind: "message",
      T: TY,
      oneof: "event"
    }, {
      no: 7,
      name: "suggest_event",
      kind: "message",
      T: SY,
      oneof: "event"
    }, {
      no: 8,
      name: "linter_error_event",
      kind: "message",
      T: WY,
      oneof: "event"
    }, {
      no: 9,
      name: "debounced_cursor_movement_event",
      kind: "message",
      T: XY,
      oneof: "event"
    }, {
      no: 10,
      name: "editor_changed_event",
      kind: "message",
      T: VY,
      oneof: "event"
    }, {
      no: 11,
      name: "copy_event",
      kind: "message",
      T: eO,
      oneof: "event"
    }, {
      no: 13,
      name: "quick_action_event",
      kind: "message",
      T: tO,
      oneof: "event"
    }, {
      no: 14,
      name: "quick_action_fire_event",
      kind: "message",
      T: aO,
      oneof: "event"
    }, {
      no: 15,
      name: "model_opened_event",
      kind: "message",
      T: UO,
      oneof: "event"
    }, {
      no: 17,
      name: "cmd_k_event",
      kind: "message",
      T: iO,
      oneof: "event"
    }, {
      no: 18,
      name: "chat_event",
      kind: "message",
      T: uO,
      oneof: "event"
    }, {
      no: 19,
      name: "ai_event",
      kind: "message",
      T: jO,
      oneof: "event"
    }, {
      no: 21,
      name: "scroll_event",
      kind: "message",
      T: RO,
      oneof: "event"
    }, {
      no: 22,
      name: "editor_close_event",
      kind: "message",
      T: HO,
      oneof: "event"
    }, {
      no: 23,
      name: "tab_close_event",
      kind: "message",
      T: YO,
      oneof: "event"
    }, {
      no: 33,
      name: "model_added_event",
      kind: "message",
      T: OO,
      oneof: "event"
    }, {
      no: 26,
      name: "partial_accept_event",
      kind: "message",
      T: OY,
      oneof: "event"
    }, {
      no: 27,
      name: "accept_cursor_prediction_event",
      kind: "message",
      T: JY,
      oneof: "event"
    }, {
      no: 28,
      name: "reject_cursor_prediction_event",
      kind: "message",
      T: KY,
      oneof: "event"
    }, {
      no: 29,
      name: "suggest_cursor_prediction_event",
      kind: "message",
      T: ZY,
      oneof: "event"
    }, {
      no: 30,
      name: "cpp_trigger_event",
      kind: "message",
      T: zY,
      oneof: "event"
    }, {
      no: 31,
      name: "finished_cpp_generation_event",
      kind: "message",
      T: RY,
      oneof: "event"
    }, {
      no: 32,
      name: "bug_bot_event",
      kind: "message",
      T: EO,
      oneof: "event"
    }, {
      no: 34,
      name: "bug_bot_linter_event",
      kind: "message",
      T: fO,
      oneof: "event"
    }, {
      no: 35,
      name: "anything_quick_access_selection_event",
      kind: "message",
      T: KO,
      oneof: "event"
    }, {
      no: 36,
      name: "lsp_suggestion_event",
      kind: "message",
      T: PO,
      oneof: "event"
    }, {
      no: 37,
      name: "ntp_event",
      kind: "message",
      T: rZ,
      oneof: "event"
    }, {
      no: 38,
      name: "repo_event",
      kind: "message",
      T: oZ,
      oneof: "event"
    }, {
      no: 39,
      name: "git_event",
      kind: "message",
      T: cZ,
      oneof: "event"
    }, {
      no: 40,
      name: "tool_call_event",
      kind: "message",
      T: sZ,
      oneof: "event"
    }, {
      no: 46,
      name: "before_ai_edit_event",
      kind: "message",
      T: TO,
      oneof: "event"
    }, {
      no: 16,
      name: "background_files_event",
      kind: "message",
      T: SO,
      oneof: "event"
    }, {
      no: 5,
      name: "performance_now_timestamp",
      kind: "scalar",
      T: 1
    }, {
      no: 25,
      name: "performance_time_origin",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 41,
      name: "global_index",
      kind: "scalar",
      T: 3,
      opt: true
    }, {
      no: 42,
      name: "performance_now_flush_time",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 43,
      name: "event_index",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 44,
      name: "flush_index",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 45,
      name: "global_index_v2",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new I8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new I8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new I8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(I8, e, n);
    }
  };
  TO = class TO extends u {
    model = {
      case: undefined
    };
    toolCallId = "";
    requestId;
    toolName;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BeforeAiEditEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "point_in_time_model",
      kind: "message",
      T: Er,
      oneof: "model"
    }, {
      no: 5,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9,
      oneof: "model"
    }, {
      no: 2,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "request_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "tool_name",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new TO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new TO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new TO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(TO, e, n);
    }
  };
  x8 = class x8 extends u {
    changes = new Uint8Array(0);
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppAppendRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "changes",
      kind: "scalar",
      T: 12
    }]);
    static fromBinary(e, n) {
      return new x8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new x8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new x8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(x8, e, n);
    }
  };
  v8 = class v8 extends u {
    success = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppAppendResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new v8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new v8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new v8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(v8, e, n);
    }
  };
  D8 = class D8 extends u {
    sessionId = "";
    modelUuid = "";
    startingModelValue;
    startingModelVersion;
    relativePath = "";
    uri = "";
    clientVersion = "";
    clientCommit;
    changes = [];
    sessionEvents = [];
    modelChangesMayBeOutOfOrder = false;
    privacyModeStatus = moe.UNSPECIFIED;
    events = [];
    timeOrigin = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.EditHistoryAppendChangesRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "starting_model_value",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "starting_model_version",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 5,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 14,
      name: "uri",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "client_version",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "client_commit",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "changes",
      kind: "message",
      T: nd,
      repeated: true
    }, {
      no: 9,
      name: "session_events",
      kind: "message",
      T: I8,
      repeated: true
    }, {
      no: 11,
      name: "model_changes_may_be_out_of_order",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "privacy_mode_status",
      kind: "enum",
      T: i.getEnumType(moe)
    }, {
      no: 7,
      name: "events",
      kind: "message",
      T: eZ,
      repeated: true
    }, {
      no: 13,
      name: "time_origin",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new D8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new D8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new D8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(D8, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.PRIVACY_ENABLED = 1] = "PRIVACY_ENABLED";
    e[e.IMPLICIT_NO_PRIVACY = 2] = "IMPLICIT_NO_PRIVACY";
    e[e.EXPLICIT_NO_PRIVACY = 3] = "EXPLICIT_NO_PRIVACY";
  })(moe ||= {});
  i.util.setEnumType(moe, "aiserver.v1.EditHistoryAppendChangesRequest.PrivacyModeStatus", [{
    no: 0,
    name: "PRIVACY_MODE_STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "PRIVACY_MODE_STATUS_PRIVACY_ENABLED"
  }, {
    no: 2,
    name: "PRIVACY_MODE_STATUS_IMPLICIT_NO_PRIVACY"
  }, {
    no: 3,
    name: "PRIVACY_MODE_STATUS_EXPLICIT_NO_PRIVACY"
  }]);
  F8 = class F8 extends u {
    success = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.EditHistoryAppendChangesResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new F8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new F8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new F8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(F8, e, n);
    }
  };
  $8 = class $8 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppEditHistoryStatusRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new $8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($8, e, n);
    }
  };
  N8 = class N8 extends u {
    on = false;
    onlyIfExplicit = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppEditHistoryStatusResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "on",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "only_if_explicit",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new N8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new N8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new N8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(N8, e, n);
    }
  };
  WO = class WO extends u {
    relativePath = "";
    startingContents = "";
    startingModelVersion;
    beforeStartModelChanges = [];
    clientVersion = "";
    clientCommit;
    modelUuid = "";
    sessionId = "";
    uri = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StartingModel";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "starting_contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "starting_model_version",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "before_start_model_changes",
      kind: "message",
      T: nd,
      repeated: true
    }, {
      no: 5,
      name: "client_version",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "client_commit",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 7,
      name: "model_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "uri",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new WO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new WO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new WO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(WO, e, n);
    }
  };
  Ay = class Ay extends u {
    startModelWindow;
    changes = [];
    relativePath = "";
    modelUuid = "";
    startFromChangeIndex = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BlockDiffPatch";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_model_window",
      kind: "message",
      T: VO
    }, {
      no: 3,
      name: "changes",
      kind: "message",
      T: XO,
      repeated: true
    }, {
      no: 4,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "model_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "start_from_change_index",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new Ay().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ay().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ay().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Ay, e, n);
    }
  };
  XO = class XO extends u {
    text = "";
    range;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BlockDiffPatch.Change";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Wc
    }]);
    static fromBinary(e, n) {
      return new XO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new XO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new XO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(XO, e, n);
    }
  };
  VO = class VO extends u {
    lines = [];
    startLineNumber = 0;
    endLineNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BlockDiffPatch.ModelWindow";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new VO().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new VO().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new VO().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(VO, e, n);
    }
  };
  eZ = class eZ extends u {
    event = {
      case: undefined
    };
    finalModelHash;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppHistoryAppendEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_change",
      kind: "message",
      T: nd,
      oneof: "event"
    }, {
      no: 2,
      name: "accept_event",
      kind: "message",
      T: tZ,
      oneof: "event"
    }, {
      no: 3,
      name: "reject_event",
      kind: "message",
      T: aZ,
      oneof: "event"
    }, {
      no: 4,
      name: "manual_trigger_event",
      kind: "message",
      T: nZ,
      oneof: "event"
    }, {
      no: 10,
      name: "final_model_hash",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new eZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new eZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new eZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(eZ, e, n);
    }
  };
  nZ = class nZ extends u {
    position;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppManualTriggerEvent";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "position",
      kind: "message",
      T: al
    }]);
    static fromBinary(e, n) {
      return new nZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new nZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new nZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(nZ, e, n);
    }
  };
  tZ = class tZ extends u {
    cppSuggestion;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppAcceptEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: G8
    }]);
    static fromBinary(e, n) {
      return new tZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new tZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new tZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(tZ, e, n);
    }
  };
  aZ = class aZ extends u {
    cppSuggestion;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppRejectEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cpp_suggestion",
      kind: "message",
      T: G8
    }]);
    static fromBinary(e, n) {
      return new aZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new aZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new aZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(aZ, e, n);
    }
  };
  G8 = class G8 extends u {
    suggestionText = "";
    range;
    seen = false;
    editorSelectionBeforePeek;
    bindingId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppSuggestion";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "suggestion_text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: Wc
    }, {
      no: 5,
      name: "seen",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "editor_selection_before_peek",
      kind: "message",
      T: gE
    }, {
      no: 7,
      name: "binding_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new G8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new G8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new G8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(G8, e, n);
    }
  };
  noe = class noe extends u {
    changes = [];
    modelUuid = "";
    startingModel;
    numCorrectChanges = 0;
    numUnvalidatedChanges = 0;
    numIncorrectChanges = 0;
    beforeStartModelChanges = [];
    startingPerformanceNowTimestamp;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelWithHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "changes",
      kind: "message",
      T: nd,
      repeated: true
    }, {
      no: 2,
      name: "model_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "starting_model",
      kind: "message",
      T: WO
    }, {
      no: 4,
      name: "num_correct_changes",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "num_unvalidated_changes",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "num_incorrect_changes",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "before_start_model_changes",
      kind: "message",
      T: nd,
      repeated: true
    }, {
      no: 8,
      name: "starting_performance_now_timestamp",
      kind: "scalar",
      T: 1,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new noe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new noe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new noe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(noe, e, n);
    }
  };
  toe = class toe extends u {
    timestamp = 0;
    v = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppTimelineEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "timestamp",
      kind: "scalar",
      T: 1
    }, {
      no: 2,
      name: "event",
      kind: "message",
      T: I8,
      oneof: "v"
    }, {
      no: 3,
      name: "change",
      kind: "message",
      T: iZ,
      oneof: "v"
    }]);
    static fromBinary(e, n) {
      return new toe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new toe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new toe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(toe, e, n);
    }
  };
  iZ = class iZ extends u {
    modelUuid = "";
    changeIndex = 0;
    change;
    status = uoe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CppTimelineEvent.Change";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "change_index",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "change",
      kind: "message",
      T: nd
    }, {
      no: 4,
      name: "status",
      kind: "enum",
      T: i.getEnumType(uoe)
    }]);
    static fromBinary(e, n) {
      return new iZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new iZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new iZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(iZ, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.CORRECT = 1] = "CORRECT";
    e[e.UNVALIDATED = 2] = "UNVALIDATED";
    e[e.INCORRECT = 3] = "INCORRECT";
  })(uoe ||= {});
  i.util.setEnumType(uoe, "aiserver.v1.CppTimelineEvent.Change.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_CORRECT"
  }, {
    no: 2,
    name: "STATUS_UNVALIDATED"
  }, {
    no: 3,
    name: "STATUS_INCORRECT"
  }]);
  rZ = class rZ extends u {
    originateTimestamp = 0;
    receiveTimestamp = 0;
    transmitTimestamp = 0;
    destinationTimestamp = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.NtpEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "originate_timestamp",
      kind: "scalar",
      T: 1
    }, {
      no: 2,
      name: "receive_timestamp",
      kind: "scalar",
      T: 1
    }, {
      no: 3,
      name: "transmit_timestamp",
      kind: "scalar",
      T: 1
    }, {
      no: 4,
      name: "destination_timestamp",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new rZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new rZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new rZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(rZ, e, n);
    }
  };
  oZ = class oZ extends u {
    repoOwner = "";
    repoName = "";
    eventType = doe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RepoEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "repo_owner",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repo_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "event_type",
      kind: "enum",
      T: i.getEnumType(doe)
    }]);
    static fromBinary(e, n) {
      return new oZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new oZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new oZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(oZ, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.SYNCED = 1] = "SYNCED";
    e[e.LOADING = 2] = "LOADING";
    e[e.INDEXING_SETUP = 3] = "INDEXING_SETUP";
    e[e.INDEXING_INIT_FROM_SIMILAR_CODEBASE = 4] = "INDEXING_INIT_FROM_SIMILAR_CODEBASE";
    e[e.PAUSED = 5] = "PAUSED";
    e[e.INDEXING = 6] = "INDEXING";
    e[e.ERROR = 7] = "ERROR";
    e[e.NOT_AUTO_INDEXING = 8] = "NOT_AUTO_INDEXING";
    e[e.NOT_INDEXED = 9] = "NOT_INDEXED";
  })(doe ||= {});
  i.util.setEnumType(doe, "aiserver.v1.RepoEvent.Type", [{
    no: 0,
    name: "TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "TYPE_SYNCED"
  }, {
    no: 2,
    name: "TYPE_LOADING"
  }, {
    no: 3,
    name: "TYPE_INDEXING_SETUP"
  }, {
    no: 4,
    name: "TYPE_INDEXING_INIT_FROM_SIMILAR_CODEBASE"
  }, {
    no: 5,
    name: "TYPE_PAUSED"
  }, {
    no: 6,
    name: "TYPE_INDEXING"
  }, {
    no: 7,
    name: "TYPE_ERROR"
  }, {
    no: 8,
    name: "TYPE_NOT_AUTO_INDEXING"
  }, {
    no: 9,
    name: "TYPE_NOT_INDEXED"
  }]);
  cZ = class cZ extends u {
    operationType = goe.UNSPECIFIED;
    repositoryPath = "";
    operationSuccess = false;
    branchName;
    errorMessage;
    isDefaultBranch;
    defaultBranchName;
    commitHash;
    previousCommitHash;
    remoteUrl;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GitEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "operation_type",
      kind: "enum",
      T: i.getEnumType(goe)
    }, {
      no: 2,
      name: "repository_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "operation_success",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "branch_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "is_default_branch",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 7,
      name: "default_branch_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 8,
      name: "commit_hash",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "previous_commit_hash",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "remote_url",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new cZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new cZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new cZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(cZ, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.COMMIT = 1] = "COMMIT";
    e[e.CHECKOUT = 2] = "CHECKOUT";
    e[e.PULL = 3] = "PULL";
    e[e.FETCH = 4] = "FETCH";
    e[e.MERGE = 5] = "MERGE";
    e[e.REBASE = 6] = "REBASE";
    e[e.STASH = 7] = "STASH";
    e[e.BRANCH = 8] = "BRANCH";
    e[e.TAG = 9] = "TAG";
  })(goe ||= {});
  i.util.setEnumType(goe, "aiserver.v1.GitEvent.OperationType", [{
    no: 0,
    name: "OPERATION_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "OPERATION_TYPE_COMMIT"
  }, {
    no: 2,
    name: "OPERATION_TYPE_CHECKOUT"
  }, {
    no: 3,
    name: "OPERATION_TYPE_PULL"
  }, {
    no: 4,
    name: "OPERATION_TYPE_FETCH"
  }, {
    no: 5,
    name: "OPERATION_TYPE_MERGE"
  }, {
    no: 6,
    name: "OPERATION_TYPE_REBASE"
  }, {
    no: 7,
    name: "OPERATION_TYPE_STASH"
  }, {
    no: 8,
    name: "OPERATION_TYPE_BRANCH"
  }, {
    no: 9,
    name: "OPERATION_TYPE_TAG"
  }]);
  sZ = class sZ extends u {
    toolCallId = "";
    requestId = "";
    toolName = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ToolCallEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "tool_call_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "tool_name",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new sZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new sZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new sZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(sZ, e, n);
    }
  };
});
var km;
var ub;
var db;
var AZ;
var yoe;
var X_;
var j8;
var lZ;
var pZ;
var mZ;
var U8;
var uZ;
var S8;
var dZ;
var V_;
var z8;
var L8;
var M8;
var gZ;
var bZ;
var q8;
var fZ;
var hZ;
var yZ;
var wZ;
var BZ;
var _Z;
var CZ;
var kZ;
var EZ;
var QZ;
var woe;
var IZ;
var xZ;
var Boe;
var vZ;
var foe;
var DZ;
var FZ;
var $Z;
var NZ;
var GZ;
var LZ;
var MZ;
var hoe;
var qZ;
var jZ;
var UZ;
var SZ;
var zZ;
var RZ;
var HZ;
var YZ;
var OZ;
var Zve = G(() => {
  qt();
  Yo();
  boe();
  Ibe();
  km = class km extends u {
    item = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentiallyCachedContextItem";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_item",
      kind: "message",
      T: X_,
      oneof: "item"
    }, {
      no: 2,
      name: "context_item_hash",
      kind: "scalar",
      T: 9,
      oneof: "item"
    }]);
    static fromBinary(e, n) {
      return new km().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new km().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new km().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(km, e, n);
    }
  };
  ub = class ub extends u {
    contextItemStatuses = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextStatusUpdate";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_item_statuses",
      kind: "message",
      T: AZ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new ub().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ub().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ub().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ub, e, n);
    }
  };
  db = class db extends u {
    missingContextItemHashes = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.MissingContextItems";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "missing_context_item_hashes",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new db().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new db().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new db().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(db, e, n);
    }
  };
  AZ = class AZ extends u {
    contextItemHash = "";
    shownToTheModel = false;
    score = 0;
    percentageOfAvailableSpace = 0;
    postGenerationEvaluation = yoe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItemStatus";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_item_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "shown_to_the_model",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 2
    }, {
      no: 4,
      name: "percentage_of_available_space",
      kind: "scalar",
      T: 2
    }, {
      no: 5,
      name: "post_generation_evaluation",
      kind: "enum",
      T: i.getEnumType(yoe)
    }]);
    static fromBinary(e, n) {
      return new AZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new AZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new AZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(AZ, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.USEFUL = 1] = "USEFUL";
    e[e.USELESS = 2] = "USELESS";
  })(yoe ||= {});
  i.util.setEnumType(yoe, "aiserver.v1.ContextItemStatus.PostGenerationEvaluation", [{
    no: 0,
    name: "POST_GENERATION_EVALUATION_UNSPECIFIED"
  }, {
    no: 1,
    name: "POST_GENERATION_EVALUATION_USEFUL"
  }, {
    no: 2,
    name: "POST_GENERATION_EVALUATION_USELESS"
  }]);
  X_ = class X_ extends u {
    intent;
    item = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "intent",
      kind: "message",
      T: QZ
    }, {
      no: 2,
      name: "file_chunk",
      kind: "message",
      T: j8,
      oneof: "item"
    }, {
      no: 3,
      name: "outline_chunk",
      kind: "message",
      T: mZ,
      oneof: "item"
    }, {
      no: 4,
      name: "cmd_k_selection",
      kind: "message",
      T: U8,
      oneof: "item"
    }, {
      no: 5,
      name: "cmd_k_immediate_context",
      kind: "message",
      T: S8,
      oneof: "item"
    }, {
      no: 6,
      name: "cmd_k_query",
      kind: "message",
      T: V_,
      oneof: "item"
    }, {
      no: 7,
      name: "cmd_k_query_history",
      kind: "message",
      T: M8,
      oneof: "item"
    }, {
      no: 8,
      name: "custom_instructions",
      kind: "message",
      T: hZ,
      oneof: "item"
    }, {
      no: 9,
      name: "go_to_definition_result",
      kind: "message",
      T: yZ,
      oneof: "item"
    }, {
      no: 10,
      name: "documentation_chunk",
      kind: "message",
      T: wZ,
      oneof: "item"
    }, {
      no: 11,
      name: "lints",
      kind: "message",
      T: BZ,
      oneof: "item"
    }, {
      no: 12,
      name: "chat_history",
      kind: "message",
      T: q8,
      oneof: "item"
    }, {
      no: 13,
      name: "notebook_cell_output",
      kind: "message",
      T: CZ,
      oneof: "item"
    }, {
      no: 14,
      name: "terminal_history",
      kind: "message",
      T: fZ,
      oneof: "item"
    }, {
      no: 15,
      name: "terminal_cmd_k_query",
      kind: "message",
      T: z8,
      oneof: "item"
    }, {
      no: 16,
      name: "terminal_cmd_k_query_history",
      kind: "message",
      T: L8,
      oneof: "item"
    }, {
      no: 17,
      name: "sparse_file_chunk",
      kind: "message",
      T: lZ,
      oneof: "item"
    }, {
      no: 18,
      name: "lsp_subgraph_chunk",
      kind: "message",
      T: kZ,
      oneof: "item"
    }, {
      no: 19,
      name: "commit_note_chunk",
      kind: "message",
      T: EZ,
      oneof: "item"
    }, {
      no: 20,
      name: "file_diff_history",
      kind: "message",
      T: uZ,
      oneof: "item"
    }, {
      no: 21,
      name: "cmd_k_query_history_in_diff_session",
      kind: "message",
      T: gZ,
      oneof: "item"
    }, {
      no: 22,
      name: "project_rule",
      kind: "message",
      T: Pc,
      oneof: "item"
    }]);
    static fromBinary(e, n) {
      return new X_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new X_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new X_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(X_, e, n);
    }
  };
  j8 = class j8 extends u {
    relativeWorkspacePath = "";
    chunkContents = "";
    startLineNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.FileChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "chunk_contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new j8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new j8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new j8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(j8, e, n);
    }
  };
  lZ = class lZ extends u {
    relativeWorkspacePath = "";
    lines = [];
    totalNumberOfLinesInFile = 0;
    cellNumber;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.SparseFileChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "lines",
      kind: "message",
      T: pZ,
      repeated: true
    }, {
      no: 3,
      name: "total_number_of_lines_in_file",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "cell_number",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new lZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(lZ, e, n);
    }
  };
  pZ = class pZ extends u {
    line = "";
    lineNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.SparseFileChunk.Line";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new pZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new pZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new pZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(pZ, e, n);
    }
  };
  mZ = class mZ extends u {
    relativeWorkspacePath = "";
    contents = "";
    fullRange;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.OutlineChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "full_range",
      kind: "message",
      T: ar
    }]);
    static fromBinary(e, n) {
      return new mZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(mZ, e, n);
    }
  };
  U8 = class U8 extends u {
    lines = [];
    startLineNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CmdKSelection";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new U8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new U8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new U8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(U8, e, n);
    }
  };
  uZ = class uZ extends u {
    cppFileDiffHistory;
    howManyDiffsAgo = 0;
    isVeryRecent = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.FileDiffHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cpp_file_diff_history",
      kind: "message",
      T: Fo
    }, {
      no: 2,
      name: "how_many_diffs_ago",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "is_very_recent",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new uZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new uZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new uZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(uZ, e, n);
    }
  };
  S8 = class S8 extends u {
    relativeWorkspacePath = "";
    lines = [];
    totalNumberOfLinesInFile = 0;
    cellNumber;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CmdKImmediateContext";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "lines",
      kind: "message",
      T: dZ,
      repeated: true
    }, {
      no: 3,
      name: "total_number_of_lines_in_file",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "cell_number",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new S8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new S8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new S8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(S8, e, n);
    }
  };
  dZ = class dZ extends u {
    line = "";
    lineNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CmdKImmediateContext.Line";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new dZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new dZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new dZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(dZ, e, n);
    }
  };
  V_ = class V_ extends u {
    query = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CmdKQuery";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new V_().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new V_().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new V_().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(V_, e, n);
    }
  };
  z8 = class z8 extends u {
    query = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.TerminalCmdKQuery";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new z8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new z8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new z8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(z8, e, n);
    }
  };
  L8 = class L8 extends u {
    query;
    queryHistory;
    contextItemHashes = [];
    suggestedCommand = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.TerminalCmdKQueryHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "message",
      T: z8
    }, {
      no: 2,
      name: "query_history",
      kind: "message",
      T: L8
    }, {
      no: 5,
      name: "context_item_hashes",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 6,
      name: "suggested_command",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new L8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new L8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new L8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(L8, e, n);
    }
  };
  M8 = class M8 extends u {
    query;
    immediateContext;
    selection;
    queryHistory;
    contextItemHashes = [];
    timestamp;
    timestampDouble;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CmdKQueryHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "message",
      T: V_
    }, {
      no: 2,
      name: "immediate_context",
      kind: "message",
      T: S8
    }, {
      no: 3,
      name: "selection",
      kind: "message",
      T: U8
    }, {
      no: 4,
      name: "query_history",
      kind: "message",
      T: M8
    }, {
      no: 5,
      name: "context_item_hashes",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 6,
      name: "timestamp",
      kind: "scalar",
      T: 3,
      opt: true
    }, {
      no: 7,
      name: "timestamp_double",
      kind: "scalar",
      T: 1,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new M8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new M8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new M8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(M8, e, n);
    }
  };
  gZ = class gZ extends u {
    pastCmdkQueries = [];
    currTimestampDouble = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "past_cmdk_queries",
      kind: "message",
      T: bZ,
      repeated: true
    }, {
      no: 3,
      name: "curr_timestamp_double",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new gZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gZ, e, n);
    }
  };
  bZ = class bZ extends u {
    query;
    relativeWorkspacePath = "";
    cmdkWasAccepted;
    timestampDouble = 0;
    timestampForDiffInterleaving;
    requestId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CmdKQueryHistoryInDiffSession.PastCmdKQueryInDiffSession";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "message",
      T: V_
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "cmdk_was_accepted",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 6,
      name: "timestamp_double",
      kind: "scalar",
      T: 1
    }, {
      no: 7,
      name: "timestamp_for_diff_interleaving",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 8,
      name: "request_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new bZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new bZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new bZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(bZ, e, n);
    }
  };
  q8 = class q8 extends u {
    userMessage = "";
    assistantResponse = "";
    chatHistory;
    activeForCmdK = false;
    timestamp;
    timestampDouble;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.ChatHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "user_message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "assistant_response",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "chat_history",
      kind: "message",
      T: q8
    }, {
      no: 4,
      name: "active_for_cmd_k",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "timestamp",
      kind: "scalar",
      T: 3,
      opt: true
    }, {
      no: 6,
      name: "timestamp_double",
      kind: "scalar",
      T: 1,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new q8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new q8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new q8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(q8, e, n);
    }
  };
  fZ = class fZ extends u {
    history = "";
    cwdFull = "";
    cwdRelativeWorkspacePath = "";
    activeForCmdK = false;
    timestamp;
    timestampDouble;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.TerminalHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "history",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "cwd_full",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "cwd_relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "active_for_cmd_k",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "timestamp",
      kind: "scalar",
      T: 3,
      opt: true
    }, {
      no: 8,
      name: "timestamp_double",
      kind: "scalar",
      T: 1,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new fZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new fZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new fZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(fZ, e, n);
    }
  };
  hZ = class hZ extends u {
    instructions = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CustomInstructions";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "instructions",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new hZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hZ, e, n);
    }
  };
  yZ = class yZ extends u {
    relativeWorkspacePath = "";
    line = "";
    lineNumber = 0;
    columnNumber = 0;
    definitionChunk;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.GoToDefinitionResult";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "column_number",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "definition_chunk",
      kind: "message",
      T: j8
    }]);
    static fromBinary(e, n) {
      return new yZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yZ, e, n);
    }
  };
  wZ = class wZ extends u {
    docName = "";
    pageUrl = "";
    documentationChunk = "";
    score = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.DocumentationChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "doc_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "page_url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "documentation_chunk",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new wZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new wZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new wZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(wZ, e, n);
    }
  };
  BZ = class BZ extends u {
    relativeWorkspacePath = "";
    lints = [];
    contextLines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.Lints";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "lints",
      kind: "message",
      T: fE,
      repeated: true
    }, {
      no: 3,
      name: "context_lines",
      kind: "message",
      T: _Z,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new BZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new BZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new BZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(BZ, e, n);
    }
  };
  _Z = class _Z extends u {
    line = "";
    lineNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.Lints.Line";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new _Z().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _Z().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _Z().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_Z, e, n);
    }
  };
  CZ = class CZ extends u {
    relativeWorkspacePath = "";
    cellOutput = "";
    cellNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.NotebookCellOutput";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cell_output",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "cell_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new CZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new CZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new CZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(CZ, e, n);
    }
  };
  kZ = class kZ extends u {
    lspSubgraphFullContext;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.LspSubgraphChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "lsp_subgraph_full_context",
      kind: "message",
      T: ed
    }]);
    static fromBinary(e, n) {
      return new kZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kZ, e, n);
    }
  };
  EZ = class EZ extends u {
    note = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItem.CommitNoteChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "note",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new EZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new EZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new EZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(EZ, e, n);
    }
  };
  QZ = class QZ extends u {
    type = woe.UNSPECIFIED;
    uuid = "";
    intent = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: i.getEnumType(woe)
    }, {
      no: 15,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file",
      kind: "message",
      T: xZ,
      oneof: "intent"
    }, {
      no: 3,
      name: "code_selection",
      kind: "message",
      T: vZ,
      oneof: "intent"
    }, {
      no: 5,
      name: "lints",
      kind: "message",
      T: FZ,
      oneof: "intent"
    }, {
      no: 6,
      name: "recent_locations",
      kind: "message",
      T: GZ,
      oneof: "intent"
    }, {
      no: 8,
      name: "cmd_k_current_file",
      kind: "message",
      T: qZ,
      oneof: "intent"
    }, {
      no: 9,
      name: "cmd_k_query_etc",
      kind: "message",
      T: jZ,
      oneof: "intent"
    }, {
      no: 14,
      name: "terminal_cmd_k_defaults",
      kind: "message",
      T: HZ,
      oneof: "intent"
    }, {
      no: 10,
      name: "cmd_k_definitions",
      kind: "message",
      T: SZ,
      oneof: "intent"
    }, {
      no: 11,
      name: "documentation",
      kind: "message",
      T: IZ,
      oneof: "intent"
    }, {
      no: 12,
      name: "custom_instructions",
      kind: "message",
      T: UZ,
      oneof: "intent"
    }, {
      no: 13,
      name: "chat_history",
      kind: "message",
      T: zZ,
      oneof: "intent"
    }, {
      no: 16,
      name: "terminal_history",
      kind: "message",
      T: YZ,
      oneof: "intent"
    }, {
      no: 17,
      name: "visible_tabs",
      kind: "message",
      T: MZ,
      oneof: "intent"
    }, {
      no: 18,
      name: "lsp_subgraph",
      kind: "message",
      T: OZ,
      oneof: "intent"
    }, {
      no: 19,
      name: "commit_notes",
      kind: "message",
      T: DZ,
      oneof: "intent"
    }, {
      no: 20,
      name: "diff_history",
      kind: "message",
      T: RZ,
      oneof: "intent"
    }, {
      no: 21,
      name: "past_cmdk_messages_in_diff_sessions",
      kind: "message",
      T: LZ,
      oneof: "intent"
    }]);
    static fromBinary(e, n) {
      return new QZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new QZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new QZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(QZ, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.USER_ADDED = 1] = "USER_ADDED";
    e[e.AUTOMATIC = 2] = "AUTOMATIC";
  })(woe ||= {});
  i.util.setEnumType(woe, "aiserver.v1.ContextIntent.Type", [{
    no: 0,
    name: "TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "TYPE_USER_ADDED"
  }, {
    no: 2,
    name: "TYPE_AUTOMATIC"
  }]);
  IZ = class IZ extends u {
    documentationIdentifier = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.Documentation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "documentation_identifier",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new IZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new IZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new IZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(IZ, e, n);
    }
  };
  xZ = class xZ extends u {
    relativeWorkspacePath = "";
    mode = Boe.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.File";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "mode",
      kind: "enum",
      T: i.getEnumType(Boe)
    }]);
    static fromBinary(e, n) {
      return new xZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xZ, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.FULL = 1] = "FULL";
    e[e.OUTLINE = 2] = "OUTLINE";
    e[e.CHUNKS = 3] = "CHUNKS";
  })(Boe ||= {});
  i.util.setEnumType(Boe, "aiserver.v1.ContextIntent.File.Mode", [{
    no: 0,
    name: "MODE_UNSPECIFIED"
  }, {
    no: 1,
    name: "MODE_FULL"
  }, {
    no: 2,
    name: "MODE_OUTLINE"
  }, {
    no: 3,
    name: "MODE_CHUNKS"
  }]);
  vZ = class vZ extends u {
    relativeWorkspacePath = "";
    potentiallyOutOfDateRange;
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.CodeSelection";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "potentially_out_of_date_range",
      kind: "message",
      T: tr
    }, {
      no: 3,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new vZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vZ, e, n);
    }
  };
  foe = class foe extends u {
    symbol;
    relativeWorkspacePath = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.Symbol";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "symbol",
      kind: "message",
      T: Uu
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new foe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new foe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new foe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(foe, e, n);
    }
  };
  DZ = class DZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.CommitNotes";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new DZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new DZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new DZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(DZ, e, n);
    }
  };
  FZ = class FZ extends u {
    scope = {
      case: undefined
    };
    filterToSeverities = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.Lints";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cmdk_scope",
      kind: "message",
      T: $Z,
      oneof: "scope"
    }, {
      no: 2,
      name: "file_scope",
      kind: "message",
      T: NZ,
      oneof: "scope"
    }, {
      no: 3,
      name: "filter_to_severities",
      kind: "enum",
      T: i.getEnumType(IE),
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new FZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new FZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new FZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(FZ, e, n);
    }
  };
  $Z = class $Z extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.Lints.CmdKScope";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new $Z().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $Z().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $Z().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($Z, e, n);
    }
  };
  NZ = class NZ extends u {
    relativeWorkspacePath = "";
    filterRange;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.Lints.FileScope";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "filter_range",
      kind: "message",
      T: ar,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new NZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new NZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new NZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(NZ, e, n);
    }
  };
  GZ = class GZ extends u {
    timestamp;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.RecentLocations";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "timestamp",
      kind: "scalar",
      T: 1,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new GZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new GZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new GZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(GZ, e, n);
    }
  };
  LZ = class LZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.PastCmdkConversationsInDiffSessions";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new LZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new LZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new LZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(LZ, e, n);
    }
  };
  MZ = class MZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.VisibleTabs";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new MZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new MZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new MZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(MZ, e, n);
    }
  };
  hoe = class hoe extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.CodebaseChunks";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new hoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hoe, e, n);
    }
  };
  qZ = class qZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.CmdKCurrentFile";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new qZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qZ, e, n);
    }
  };
  jZ = class jZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.CmdKQueryEtc";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new jZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new jZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new jZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(jZ, e, n);
    }
  };
  UZ = class UZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.CustomInstructions";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new UZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new UZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new UZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(UZ, e, n);
    }
  };
  SZ = class SZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.CmdKDefinitions";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new SZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new SZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new SZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(SZ, e, n);
    }
  };
  zZ = class zZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.ChatHistory";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new zZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zZ, e, n);
    }
  };
  RZ = class RZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.DiffHistory";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new RZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new RZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new RZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(RZ, e, n);
    }
  };
  HZ = class HZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.TerminalCmdKDefaults";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new HZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new HZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new HZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(HZ, e, n);
    }
  };
  YZ = class YZ extends u {
    instanceId = 0;
    activeForCmdK = false;
    useActiveInstanceAsFallback;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.TerminalHistory";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "instance_id",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "active_for_cmd_k",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "use_active_instance_as_fallback",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new YZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new YZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new YZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(YZ, e, n);
    }
  };
  OZ = class OZ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextIntent.LspSubgraph";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new OZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new OZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new OZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(OZ, e, n);
    }
  };
});
var _oe;
var Coe;
var koe;
var Eoe;
var R8;
var ly;
var H8;
var py;
var Qoe;
var Ioe;
var ZZ;
var JZ;
var Y8;
var xoe;
var gb;
var voe;
var Doe;
var KZ;
var PZ;
var TZ;
var WZ;
var my;
var XZ;
var VZ;
var eJ;
var nJ;
var tJ;
var Foe;
var $oe;
var aJ;
var iJ;
var rJ;
var vVe = G(() => {
  qt();
  Zve();
  Yo();
  boe();
  oH();
  _oe = class _oe extends u {
    contextItems = [];
    legacyContext;
    cmdKOptions;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RerankCmdKContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_items",
      kind: "message",
      T: km,
      repeated: true
    }, {
      no: 3,
      name: "legacy_context",
      kind: "message",
      T: gb
    }, {
      no: 2,
      name: "cmd_k_options",
      kind: "message",
      T: ly
    }]);
    static fromBinary(e, n) {
      return new _oe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _oe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _oe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_oe, e, n);
    }
  };
  Coe = class Coe extends u {
    response = {
      case: undefined
    };
    didCall;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RerankCmdKContextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_status_update",
      kind: "message",
      T: ub,
      oneof: "response"
    }, {
      no: 2,
      name: "missing_context_items",
      kind: "message",
      T: db,
      oneof: "response"
    }, {
      no: 3,
      name: "did_call",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Coe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Coe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Coe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Coe, e, n);
    }
  };
  koe = class koe extends u {
    contextItems = [];
    cmdKOptions;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RerankTerminalCmdKContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_items",
      kind: "message",
      T: km,
      repeated: true
    }, {
      no: 2,
      name: "cmd_k_options",
      kind: "message",
      T: R8
    }]);
    static fromBinary(e, n) {
      return new koe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new koe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new koe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(koe, e, n);
    }
  };
  Eoe = class Eoe extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RerankTerminalCmdKContextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_status_update",
      kind: "message",
      T: ub,
      oneof: "response"
    }, {
      no: 2,
      name: "missing_context_items",
      kind: "message",
      T: db,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new Eoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Eoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Eoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Eoe, e, n);
    }
  };
  R8 = class R8 extends u {
    modelDetails;
    chatMode = false;
    adaCmdKContext = false;
    useWeb;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TerminalCmdKOptions";
    static fields = i.util.newFieldList(() => [{
      no: 3,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 1,
      name: "chat_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "ada_cmd_k_context",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "use_web",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new R8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new R8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new R8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(R8, e, n);
    }
  };
  ly = class ly extends u {
    modelDetails;
    chatMode = false;
    adaCmdKContext = false;
    useReranker;
    useWeb;
    requestIsForCaching;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKOptions";
    static fields = i.util.newFieldList(() => [{
      no: 3,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 1,
      name: "chat_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "ada_cmd_k_context",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "use_reranker",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 5,
      name: "use_web",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 6,
      name: "request_is_for_caching",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new ly().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ly().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ly().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ly, e, n);
    }
  };
  H8 = class H8 extends u {
    originalLines = [];
    relativePath = "";
    extraContextAbove = [];
    extraContextBelow = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKUpcomingEdit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "original_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "extra_context_above",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 5,
      name: "extra_context_below",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new H8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new H8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new H8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(H8, e, n);
    }
  };
  py = class py extends u {
    originalLines = [];
    newLines = [];
    relativePath = "";
    extraContextAbove = [];
    extraContextBelow = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKPreviousEdit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "original_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "new_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "extra_context_above",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 5,
      name: "extra_context_below",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new py().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new py().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new py().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(py, e, n);
    }
  };
  Qoe = class Qoe extends u {
    contextItems = [];
    cmdKOptions;
    cmdKDebugInfo;
    sessionId = "";
    legacyContext;
    previousEdit;
    previousEdits = [];
    upcomingEdits = [];
    useBigCmdkForMultiFileEdit;
    images = [];
    links = [];
    diffHistory = [];
    hyperModel;
    timingInfo;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamHypermodeRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_items",
      kind: "message",
      T: km,
      repeated: true
    }, {
      no: 2,
      name: "cmd_k_options",
      kind: "message",
      T: ly
    }, {
      no: 4,
      name: "cmd_k_debug_info",
      kind: "message",
      T: il
    }, {
      no: 6,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "legacy_context",
      kind: "message",
      T: gb
    }, {
      no: 7,
      name: "previous_edit",
      kind: "message",
      T: py,
      opt: true
    }, {
      no: 8,
      name: "previous_edits",
      kind: "message",
      T: py,
      repeated: true
    }, {
      no: 12,
      name: "upcoming_edits",
      kind: "message",
      T: H8,
      repeated: true
    }, {
      no: 9,
      name: "use_big_cmdk_for_multi_file_edit",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 10,
      name: "images",
      kind: "message",
      T: mc,
      repeated: true
    }, {
      no: 11,
      name: "links",
      kind: "message",
      T: jg,
      repeated: true
    }, {
      no: 13,
      name: "diff_history",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 14,
      name: "hyper_model",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 15,
      name: "timing_info",
      kind: "message",
      T: Y8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Qoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Qoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Qoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Qoe, e, n);
    }
  };
  Ioe = class Ioe extends u {
    contextItems = [];
    cmdKOptions;
    cmdKDebugInfo;
    sessionId = "";
    legacyContext;
    previousEdit;
    previousEdits = [];
    upcomingEdits = [];
    useBigCmdkForMultiFileEdit;
    images = [];
    links = [];
    diffHistory = [];
    diffToBaseBranch;
    timingInfo;
    rules = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_items",
      kind: "message",
      T: km,
      repeated: true
    }, {
      no: 2,
      name: "cmd_k_options",
      kind: "message",
      T: ly
    }, {
      no: 4,
      name: "cmd_k_debug_info",
      kind: "message",
      T: il
    }, {
      no: 6,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "legacy_context",
      kind: "message",
      T: gb
    }, {
      no: 7,
      name: "previous_edit",
      kind: "message",
      T: py,
      opt: true
    }, {
      no: 8,
      name: "previous_edits",
      kind: "message",
      T: py,
      repeated: true
    }, {
      no: 12,
      name: "upcoming_edits",
      kind: "message",
      T: H8,
      repeated: true
    }, {
      no: 9,
      name: "use_big_cmdk_for_multi_file_edit",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 10,
      name: "images",
      kind: "message",
      T: mc,
      repeated: true
    }, {
      no: 11,
      name: "links",
      kind: "message",
      T: jg,
      repeated: true
    }, {
      no: 13,
      name: "diff_history",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 14,
      name: "diff_to_base_branch",
      kind: "message",
      T: ZZ,
      opt: true
    }, {
      no: 15,
      name: "timing_info",
      kind: "message",
      T: Y8,
      opt: true
    }, {
      no: 16,
      name: "rules",
      kind: "message",
      T: Pc,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Ioe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ioe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ioe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Ioe, e, n);
    }
  };
  ZZ = class ZZ extends u {
    fileDiffs = [];
    commits = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKRequest.BranchDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_diffs",
      kind: "message",
      T: JZ,
      repeated: true
    }, {
      no: 2,
      name: "commits",
      kind: "message",
      T: pm,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new ZZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ZZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ZZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ZZ, e, n);
    }
  };
  JZ = class JZ extends u {
    fileName = "";
    diff = "";
    tooBig = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKRequest.BranchDiff.FileDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diff",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "too_big",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new JZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new JZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new JZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(JZ, e, n);
    }
  };
  Y8 = class Y8 extends u {
    userInputTime = 0;
    streamCmdkTime = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TimingInfo";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "user_input_time",
      kind: "scalar",
      T: 1
    }, {
      no: 2,
      name: "stream_cmdk_time",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new Y8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Y8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Y8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Y8, e, n);
    }
  };
  xoe = class xoe extends u {
    contextItems = [];
    cmdKOptions;
    sessionId = "";
    legacyContext;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamTerminalCmdKRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_items",
      kind: "message",
      T: km,
      repeated: true
    }, {
      no: 2,
      name: "cmd_k_options",
      kind: "message",
      T: R8
    }, {
      no: 6,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "legacy_context",
      kind: "message",
      T: gb
    }]);
    static fromBinary(e, n) {
      return new xoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xoe, e, n);
    }
  };
  gb = class gb extends u {
    explicitContext;
    promptCodeBlocks = [];
    documentationIdentifiers = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CmdKLegacyContext";
    static fields = i.util.newFieldList(() => [{
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 12,
      name: "prompt_code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new gb().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gb().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gb().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gb, e, n);
    }
  };
  voe = class voe extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKResponseContextWrapped";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: my,
      oneof: "response"
    }, {
      no: 2,
      name: "context_status_update",
      kind: "message",
      T: ub,
      oneof: "response"
    }, {
      no: 3,
      name: "missing_context_items",
      kind: "message",
      T: db,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new voe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new voe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new voe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(voe, e, n);
    }
  };
  Doe = class Doe extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamTerminalCmdKResponseContextWrapped";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: KZ,
      oneof: "response"
    }, {
      no: 2,
      name: "context_status_update",
      kind: "message",
      T: ub,
      oneof: "response"
    }, {
      no: 3,
      name: "missing_context_items",
      kind: "message",
      T: db,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new Doe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Doe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Doe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Doe, e, n);
    }
  };
  KZ = class KZ extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamTerminalCmdKResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "terminal_command",
      kind: "message",
      T: PZ,
      oneof: "response"
    }, {
      no: 4,
      name: "chat",
      kind: "message",
      T: TZ,
      oneof: "response"
    }, {
      no: 5,
      name: "status_update",
      kind: "message",
      T: WZ,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new KZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new KZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new KZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(KZ, e, n);
    }
  };
  PZ = class PZ extends u {
    partialCommand = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamTerminalCmdKResponse.TerminalCommand";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "partial_command",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new PZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new PZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new PZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(PZ, e, n);
    }
  };
  TZ = class TZ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamTerminalCmdKResponse.Chat";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new TZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new TZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new TZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(TZ, e, n);
    }
  };
  WZ = class WZ extends u {
    messages = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamTerminalCmdKResponse.StatusUpdate";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "messages",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new WZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new WZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new WZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(WZ, e, n);
    }
  };
  my = class my extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "edit_start",
      kind: "message",
      T: XZ,
      oneof: "response"
    }, {
      no: 2,
      name: "edit_stream",
      kind: "message",
      T: VZ,
      oneof: "response"
    }, {
      no: 3,
      name: "edit_end",
      kind: "message",
      T: eJ,
      oneof: "response"
    }, {
      no: 4,
      name: "chat",
      kind: "message",
      T: nJ,
      oneof: "response"
    }, {
      no: 5,
      name: "status_update",
      kind: "message",
      T: tJ,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new my().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new my().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new my().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(my, e, n);
    }
  };
  XZ = class XZ extends u {
    startLineNumber = 0;
    editId = 0;
    maxEndLineNumberExclusive;
    filePath;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKResponse.EditStart";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "edit_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "max_end_line_number_exclusive",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "file_path",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new XZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new XZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new XZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(XZ, e, n);
    }
  };
  VZ = class VZ extends u {
    text = "";
    editId = 0;
    filePath;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKResponse.EditStream";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "edit_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "file_path",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new VZ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new VZ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new VZ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(VZ, e, n);
    }
  };
  eJ = class eJ extends u {
    endLineNumberExclusive = 0;
    editId = 0;
    filePath;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKResponse.EditEnd";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "end_line_number_exclusive",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "edit_id",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "file_path",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new eJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new eJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new eJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(eJ, e, n);
    }
  };
  nJ = class nJ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKResponse.Chat";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new nJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new nJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new nJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(nJ, e, n);
    }
  };
  tJ = class tJ extends u {
    messages = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCmdKResponse.StatusUpdate";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "messages",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new tJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new tJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new tJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(tJ, e, n);
    }
  };
  Foe = class Foe extends u {
    codeBlocks = [];
    cmdKOptions;
    contextItems = [];
    sessionId = "";
    legacyContext;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetRelevantChunksRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 2,
      name: "cmd_k_options",
      kind: "message",
      T: ly
    }, {
      no: 3,
      name: "context_items",
      kind: "message",
      T: km,
      repeated: true
    }, {
      no: 4,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "legacy_context",
      kind: "message",
      T: gb
    }]);
    static fromBinary(e, n) {
      return new Foe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Foe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Foe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Foe, e, n);
    }
  };
  $oe = class $oe extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamGetRelevantChunksResponseContextWrapped";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: aJ,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new $oe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $oe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $oe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($oe, e, n);
    }
  };
  aJ = class aJ extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetRelevantChunksResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "code_blocks",
      kind: "message",
      T: rJ,
      oneof: "response"
    }, {
      no: 2,
      name: "chain_of_thought_stream",
      kind: "message",
      T: iJ,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new aJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new aJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new aJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(aJ, e, n);
    }
  };
  iJ = class iJ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetRelevantChunksResponse.ChainOfThoughtStream";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new iJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new iJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new iJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(iJ, e, n);
    }
  };
  rJ = class rJ extends u {
    codeBlocks = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetRelevantChunksResponse.CodeBlocks";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new rJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new rJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new rJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(rJ, e, n);
    }
  };
});
var Dbe;
var O8;
var Noe;
var Goe;
var Loe;
var Moe;
var DVe = G(() => {
  qt();
  Yo();
  oH();
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.ACCEPTED = 1] = "ACCEPTED";
    e[e.REJECTED = 2] = "REJECTED";
    e[e.PARTIALLY_ACCEPTED = 3] = "PARTIALLY_ACCEPTED";
  })(Dbe ||= {});
  i.util.setEnumType(Dbe, "aiserver.v1.EditFate", [{
    no: 0,
    name: "EDIT_FATE_UNSPECIFIED"
  }, {
    no: 1,
    name: "EDIT_FATE_ACCEPTED"
  }, {
    no: 2,
    name: "EDIT_FATE_REJECTED"
  }, {
    no: 3,
    name: "EDIT_FATE_PARTIALLY_ACCEPTED"
  }]);
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.COMPOSER = 1] = "COMPOSER";
    e[e.CLICKED_APPLY = 2] = "CLICKED_APPLY";
    e[e.CACHED_APPLY = 3] = "CACHED_APPLY";
    e[e.COMPOSER_AGENT = 4] = "COMPOSER_AGENT";
  })(O8 ||= {});
  i.util.setEnumType(O8, "aiserver.v1.FastApplySource", [{
    no: 0,
    name: "FAST_APPLY_SOURCE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FAST_APPLY_SOURCE_COMPOSER"
  }, {
    no: 2,
    name: "FAST_APPLY_SOURCE_CLICKED_APPLY"
  }, {
    no: 3,
    name: "FAST_APPLY_SOURCE_CACHED_APPLY"
  }, {
    no: 4,
    name: "FAST_APPLY_SOURCE_COMPOSER_AGENT"
  }]);
  Noe = class Noe extends u {
    requestId = "";
    fate;
    numAcceptedPartialDiffs;
    numRejectedPartialDiffs;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportEditFateRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "fate",
      kind: "enum",
      T: i.getEnumType(Dbe),
      opt: true
    }, {
      no: 3,
      name: "num_accepted_partial_diffs",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "num_rejected_partial_diffs",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Noe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Noe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Noe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Noe, e, n);
    }
  };
  Goe = class Goe extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportEditFateResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Goe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Goe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Goe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Goe, e, n);
    }
  };
  Loe = class Loe extends u {
    currentFile;
    conversation = [];
    explicitContext;
    source = O8.UNSPECIFIED;
    willingToPayExtraForSpeed = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.WarmApplyRequest";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 3,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "source",
      kind: "enum",
      T: i.getEnumType(O8)
    }, {
      no: 6,
      name: "willing_to_pay_extra_for_speed",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new Loe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Loe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Loe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Loe, e, n);
    }
  };
  Moe = class Moe extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.WarmApplyResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Moe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Moe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Moe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Moe, e, n);
    }
  };
});
var nC;
var tC;
var qoe;
var joe;
var Uoe;
var bb;
var Soe;
var zoe;
var Roe;
var Hoe;
var Yoe;
var oJ;
var eC;
var Ooe;
var cJ;
var fb;
var sJ;
var Zoe;
var Joe;
var Z8;
var FVe = G(() => {
  qt();
  Yo();
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.SPECIFIC_RULES = 1] = "SPECIFIC_RULES";
    e[e.COMPILE_ERRORS = 2] = "COMPILE_ERRORS";
    e[e.CHANGE_BEHAVIOR = 3] = "CHANGE_BEHAVIOR";
    e[e.RELEVANCE = 5] = "RELEVANCE";
    e[e.USER_AWARENESS = 6] = "USER_AWARENESS";
    e[e.CORRECTNESS = 7] = "CORRECTNESS";
    e[e.CHUNKING = 8] = "CHUNKING";
    e[e.TYPO = 9] = "TYPO";
    e[e.CONFIDENCE = 10] = "CONFIDENCE";
    e[e.DISMISSED_BUGS = 11] = "DISMISSED_BUGS";
  })(nC ||= {});
  i.util.setEnumType(nC, "aiserver.v1.LintDiscriminator", [{
    no: 0,
    name: "LINT_DISCRIMINATOR_UNSPECIFIED"
  }, {
    no: 1,
    name: "LINT_DISCRIMINATOR_SPECIFIC_RULES"
  }, {
    no: 2,
    name: "LINT_DISCRIMINATOR_COMPILE_ERRORS"
  }, {
    no: 3,
    name: "LINT_DISCRIMINATOR_CHANGE_BEHAVIOR"
  }, {
    no: 5,
    name: "LINT_DISCRIMINATOR_RELEVANCE"
  }, {
    no: 6,
    name: "LINT_DISCRIMINATOR_USER_AWARENESS"
  }, {
    no: 7,
    name: "LINT_DISCRIMINATOR_CORRECTNESS"
  }, {
    no: 8,
    name: "LINT_DISCRIMINATOR_CHUNKING"
  }, {
    no: 9,
    name: "LINT_DISCRIMINATOR_TYPO"
  }, {
    no: 10,
    name: "LINT_DISCRIMINATOR_CONFIDENCE"
  }, {
    no: 11,
    name: "LINT_DISCRIMINATOR_DISMISSED_BUGS"
  }]);
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.NAIVE = 1] = "NAIVE";
    e[e.COMMENT_PIPELINE = 2] = "COMMENT_PIPELINE";
    e[e.SIMPLE_BUG = 3] = "SIMPLE_BUG";
    e[e.SIMPLE_LINT_RULES = 4] = "SIMPLE_LINT_RULES";
  })(tC ||= {});
  i.util.setEnumType(tC, "aiserver.v1.LintGenerator", [{
    no: 0,
    name: "LINT_GENERATOR_UNSPECIFIED"
  }, {
    no: 1,
    name: "LINT_GENERATOR_NAIVE"
  }, {
    no: 2,
    name: "LINT_GENERATOR_COMMENT_PIPELINE"
  }, {
    no: 3,
    name: "LINT_GENERATOR_SIMPLE_BUG"
  }, {
    no: 4,
    name: "LINT_GENERATOR_SIMPLE_LINT_RULES"
  }]);
  qoe = class qoe extends u {
    relativeFilePath = "";
    chunk;
    lineSelection = "";
    tokenStartIndex = 0;
    tokenEndIndex = 0;
    likelyAlternateToken = "";
    lineChunkIndexZeroBased = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintExplanationRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_file_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "chunk",
      kind: "message",
      T: bb
    }, {
      no: 3,
      name: "line_selection",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "token_start_index",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "token_end_index",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "likely_alternate_token",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "line_chunk_index_zero_based",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new qoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qoe, e, n);
    }
  };
  joe = class joe extends u {
    explanation = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintExplanationResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "explanation",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new joe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new joe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new joe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(joe, e, n);
    }
  };
  Uoe = class Uoe extends u {
    origLine = "";
    newLine = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintExplanationResponse2";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "orig_line",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "new_line",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Uoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Uoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Uoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Uoe, e, n);
    }
  };
  bb = class bb extends u {
    chunkContents = "";
    startLineNumber = 0;
    numRemainingLines = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintChunk";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "chunk_contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "num_remaining_lines",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new bb().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new bb().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new bb().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(bb, e, n);
    }
  };
  Soe = class Soe extends u {
    relativeFilePath = "";
    chunk;
    useSpeculativeLinter;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintChunkRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_file_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "chunk",
      kind: "message",
      T: bb
    }, {
      no: 3,
      name: "use_speculative_linter",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Soe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Soe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Soe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Soe, e, n);
    }
  };
  zoe = class zoe extends u {
    chunkTokens = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintChunkResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chunk_tokens",
      kind: "message",
      T: eC,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new zoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zoe, e, n);
    }
  };
  Roe = class Roe extends u {
    relativeFilePath = "";
    prefix;
    suffix;
    middle;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintFimChunkRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_file_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "prefix",
      kind: "message",
      T: bb
    }, {
      no: 3,
      name: "suffix",
      kind: "message",
      T: bb
    }, {
      no: 4,
      name: "middle",
      kind: "message",
      T: bb
    }]);
    static fromBinary(e, n) {
      return new Roe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Roe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Roe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Roe, e, n);
    }
  };
  Hoe = class Hoe extends u {
    middleChunkTokens = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintFimChunkResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "middle_chunk_tokens",
      kind: "message",
      T: eC,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Hoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Hoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Hoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Hoe, e, n);
    }
  };
  Yoe = class Yoe extends u {
    relativeFilePath = "";
    fileContents = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintFileRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_file_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_contents",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Yoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Yoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Yoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Yoe, e, n);
    }
  };
  oJ = class oJ extends u {
    token = "";
    logProbability = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TokensWithLogprobs";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "token",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "log_probability",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new oJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new oJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new oJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(oJ, e, n);
    }
  };
  eC = class eC extends u {
    tokensWithLogprobs = [];
    actualToken = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TokenIndex";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "tokens_with_logprobs",
      kind: "message",
      T: oJ,
      repeated: true
    }, {
      no: 2,
      name: "actual_token",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new eC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new eC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new eC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(eC, e, n);
    }
  };
  Ooe = class Ooe extends u {
    tokens = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintFileResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "tokens",
      kind: "message",
      T: eC,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Ooe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ooe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ooe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Ooe, e, n);
    }
  };
  cJ = class cJ extends u {
    discriminator = nC.UNSPECIFIED;
    allow = false;
    reasoning = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LintDiscriminatorResult";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "discriminator",
      kind: "enum",
      T: i.getEnumType(nC)
    }, {
      no: 2,
      name: "allow",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "reasoning",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new cJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new cJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new cJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(cJ, e, n);
    }
  };
  fb = class fb extends u {
    relativeWorkspacePath = "";
    uuid = "";
    message = "";
    replaceRange;
    replaceText = "";
    replaceInitialText = "";
    reevaluateRange;
    reevaluateInitialText = "";
    generator = tC.UNSPECIFIED;
    discriminatorResults = [];
    logprobsPayload;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiLintBug";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "replace_range",
      kind: "message",
      T: tr
    }, {
      no: 4,
      name: "replace_text",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "replace_initial_text",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "reevaluate_range",
      kind: "message",
      T: tr
    }, {
      no: 7,
      name: "reevaluate_initial_text",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "generator",
      kind: "enum",
      T: i.getEnumType(tC)
    }, {
      no: 10,
      name: "discriminator_results",
      kind: "message",
      T: cJ,
      repeated: true
    }, {
      no: 11,
      name: "logprobs_payload",
      kind: "message",
      T: sJ
    }]);
    static fromBinary(e, n) {
      return new fb().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new fb().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new fb().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(fb, e, n);
    }
  };
  sJ = class sJ extends u {
    chunk = "";
    problematicLine = "";
    startCol = 0;
    endCol = 0;
    mostLikelyReplace = "";
    lineChunkIndexZeroBased = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LogprobsLintPayload";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chunk",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "problematic_line",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "start_col",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "end_col",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "most_likely_replace",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "line_chunk_index_zero_based",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new sJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new sJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new sJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(sJ, e, n);
    }
  };
  Zoe = class Zoe extends u {
    relativeWorkspacePath = "";
    uuid = "";
    message = "";
    lineNumber = 0;
    reevaluateRange;
    reevaluateInitialText = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiLintInlineSuggestion";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "reevaluate_range",
      kind: "message",
      T: tr
    }, {
      no: 5,
      name: "reevaluate_initial_text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Zoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Zoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Zoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Zoe, e, n);
    }
  };
  Joe = class Joe extends u {
    relativeWorkspacePath = "";
    uuid = "";
    message = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiLintOutOfFlowSuggestion";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Joe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Joe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Joe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Joe, e, n);
    }
  };
  Z8 = class Z8 extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiLintRule";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Z8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Z8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Z8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Z8, e, n);
    }
  };
});
var J8;
var AJ;
var K8;
var lJ;
var pJ;
var mJ;
var P8;
var $Ve = G(() => {
  qt();
  J8 = class J8 extends u {
    files = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextAST";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "files",
      kind: "message",
      T: AJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new J8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new J8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new J8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(J8, e, n);
    }
  };
  AJ = class AJ extends u {
    relativeWorkspacePath = "";
    nodes = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContainerTree";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "nodes",
      kind: "message",
      T: K8,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new AJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new AJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new AJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(AJ, e, n);
    }
  };
  K8 = class K8 extends u {
    node = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContainerTreeNode";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "container",
      kind: "message",
      T: pJ,
      oneof: "node"
    }, {
      no: 2,
      name: "blob",
      kind: "message",
      T: mJ,
      oneof: "node"
    }, {
      no: 3,
      name: "symbol",
      kind: "message",
      T: lJ,
      oneof: "node"
    }]);
    static fromBinary(e, n) {
      return new K8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new K8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new K8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(K8, e, n);
    }
  };
  lJ = class lJ extends u {
    docString = "";
    value = "";
    references = [];
    score = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContainerTreeNode.Symbol";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "doc_string",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "references",
      kind: "message",
      T: P8,
      repeated: true
    }, {
      no: 7,
      name: "score",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new lJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(lJ, e, n);
    }
  };
  pJ = class pJ extends u {
    docString = "";
    header = "";
    trailer = "";
    children = [];
    references = [];
    score = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContainerTreeNode.Container";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "doc_string",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "header",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "trailer",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "children",
      kind: "message",
      T: K8,
      repeated: true
    }, {
      no: 6,
      name: "references",
      kind: "message",
      T: P8,
      repeated: true
    }, {
      no: 7,
      name: "score",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new pJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new pJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new pJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(pJ, e, n);
    }
  };
  mJ = class mJ extends u {
    value;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContainerTreeNode.Blob";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new mJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(mJ, e, n);
    }
  };
  P8 = class P8 extends u {
    value = "";
    relativeWorkspacePath = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContainerTreeNode.Reference";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new P8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new P8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new P8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(P8, e, n);
    }
  };
});
var aC;
var iC;
var $c;
var NVe = G(() => {
  qt();
  aC = class aC extends u {
    interfaceRelativeWorkspacePath = "";
    interfaceLines = [];
    testRelativeWorkspacePath;
    testLines = [];
    implementationRelativeWorkspacePath;
    implementationLines = [];
    language = "";
    testingFramework = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InterfaceAgentClientState";
    static fields = i.util.newFieldList(() => [{
      no: 3,
      name: "interface_relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "interface_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 5,
      name: "test_relative_workspace_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "test_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 6,
      name: "implementation_relative_workspace_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 7,
      name: "implementation_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 8,
      name: "language",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "testing_framework",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new aC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new aC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new aC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(aC, e, n);
    }
  };
  iC = class iC extends u {
    validateConfiguration = $c.UNSPECIFIED;
    stubNewFunction = $c.UNSPECIFIED;
    verifySpec = $c.UNSPECIFIED;
    writeTestPlan = $c.UNSPECIFIED;
    writeTests = $c.UNSPECIFIED;
    writeImplementation = $c.UNSPECIFIED;
    implementNewFunction = $c.UNSPECIFIED;
    runTests = $c.UNSPECIFIED;
    validateConfigurationMessage = "";
    stubNewFunctionMessage = "";
    verifySpecMessage = "";
    writeTestPlanMessage = "";
    writeTestsMessage = "";
    writeImplementationMessage = "";
    implementNewFunctionMessage = "";
    runTestsMessage = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InterfaceAgentStatus";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "validate_configuration",
      kind: "enum",
      T: i.getEnumType($c)
    }, {
      no: 2,
      name: "stub_new_function",
      kind: "enum",
      T: i.getEnumType($c)
    }, {
      no: 3,
      name: "verify_spec",
      kind: "enum",
      T: i.getEnumType($c)
    }, {
      no: 15,
      name: "write_test_plan",
      kind: "enum",
      T: i.getEnumType($c)
    }, {
      no: 4,
      name: "write_tests",
      kind: "enum",
      T: i.getEnumType($c)
    }, {
      no: 5,
      name: "write_implementation",
      kind: "enum",
      T: i.getEnumType($c)
    }, {
      no: 6,
      name: "implement_new_function",
      kind: "enum",
      T: i.getEnumType($c)
    }, {
      no: 7,
      name: "run_tests",
      kind: "enum",
      T: i.getEnumType($c)
    }, {
      no: 8,
      name: "validate_configuration_message",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "stub_new_function_message",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "verify_spec_message",
      kind: "scalar",
      T: 9
    }, {
      no: 16,
      name: "write_test_plan_message",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "write_tests_message",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "write_implementation_message",
      kind: "scalar",
      T: 9
    }, {
      no: 13,
      name: "implement_new_function_message",
      kind: "scalar",
      T: 9
    }, {
      no: 14,
      name: "run_tests_message",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new iC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new iC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new iC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(iC, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.WAITING = 1] = "WAITING";
    e[e.RUNNING = 2] = "RUNNING";
    e[e.SUCCESS = 3] = "SUCCESS";
    e[e.FAILURE = 4] = "FAILURE";
  })($c ||= {});
  i.util.setEnumType($c, "aiserver.v1.InterfaceAgentStatus.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_WAITING"
  }, {
    no: 2,
    name: "STATUS_RUNNING"
  }, {
    no: 3,
    name: "STATUS_SUCCESS"
  }, {
    no: 4,
    name: "STATUS_FAILURE"
  }]);
});
var jP;
var T8;
var W8;
var X8;
var V8;
var uJ;
var e9;
var dJ;
var n9;
var t9;
var a9;
var i9;
var r9;
var o9;
var c9;
var gJ;
var ice;
var s9;
var A9;
var l9;
var p9;
var m9;
var u9;
var d9;
var g9;
var b9;
var f9;
var bJ;
var h9;
var Koe;
var Poe;
var y9;
var w9;
var B9;
var fJ;
var hJ;
var _9;
var C9;
var yJ;
var k9;
var E9;
var wJ;
var rce;
var Q9;
var BJ;
var _J;
var I9;
var x9;
var v9;
var D9;
var oce;
var F9;
var CJ;
var kJ;
var EJ;
var QJ;
var IJ;
var xJ;
var vJ;
var $9;
var N9;
var cce;
var DJ;
var FJ;
var $J;
var NJ;
var G9;
var L9;
var M9;
var q9;
var j9;
var GJ;
var U9;
var S9;
var LJ;
var z9;
var R9;
var H9;
var MJ;
var Y9;
var O9;
var qJ;
var Z9;
var jJ;
var UJ;
var SJ;
var J9;
var zJ;
var K9;
var P9;
var T9;
var W9;
var RJ;
var HJ;
var X9;
var V9;
var e$;
var n$;
var t$;
var a$;
var sce;
var i$;
var r$;
var o$;
var c$;
var s$;
var A$;
var l$;
var p$;
var m$;
var oC;
var u$;
var d$;
var YJ;
var g$;
var b$;
var cC;
var sC;
var AC;
var f$;
var h$;
var OJ;
var y$;
var w$;
var ZJ;
var JJ;
var KJ;
var PJ;
var TJ;
var WJ;
var XJ;
var VJ;
var eK;
var nK;
var B$;
var _$;
var lC;
var Ace;
var C$;
var tK;
var k$;
var aK;
var iK;
var dy;
var hb;
var E$;
var Q$;
var I$;
var x$;
var v$;
var rK;
var oK;
var cK;
var sK;
var AK;
var lK;
var pK;
var mK;
var uK;
var D$;
var pC;
var dK;
var mC;
var gK;
var bK;
var fK;
var F$;
var $$;
var hK;
var N$;
var G$;
var L$;
var M$;
var q$;
var j$;
var Fbe;
var U$;
var yK;
var S$;
var z$;
var uC;
var R$;
var lce;
var H$;
var Y$;
var O$;
var rC;
var Z$;
var wK;
var pce;
var J$;
var K$;
var BK;
var P$;
var T$;
var mce;
var W$;
var X$;
var V$;
var eN;
var _K;
var CK;
var nN;
var tN;
var uy;
var aN;
var iN;
var rN;
var oN;
var kK;
var EK;
var cN;
var sN;
var AN;
var lN;
var uce;
var pN;
var mN;
var uN;
var QK;
var dN;
var gN;
var bN;
var fN;
var hN;
var yN;
var wN;
var BN;
var _N;
var CN;
var IK;
var xK;
var vK;
var DK;
var FK;
var gl;
var kN;
var EN;
var QN;
var IN;
var xN;
var vN;
var DN;
var yb;
var $K;
var NK;
var GK;
var LK;
var Toe;
var MK;
var FN;
var $N;
var NN;
var GN;
var qK;
var jK;
var LN;
var MN;
var qN;
var UK;
var jN;
var UN;
var SN;
var zN;
var RN;
var HN;
var dce;
var gce;
var YN;
var ON;
var ZN;
var JN;
var KN;
var PN;
var Woe;
var SK;
var Xc;
var zK;
var RK;
var TN;
var WN;
var XN;
var HK;
var VN;
var e4;
var n4;
var YK;
var t4;
var OK;
var a4;
var ZK;
var i4;
var r4;
var o4;
var c4;
var dC;
var JK;
var KK;
var PK;
var TK;
var s4;
var WK;
var XK;
var A4;
var l4;
var gC;
var VK;
var eP;
var nP;
var p4;
var tP;
var m4;
var aP;
var u4;
var iP;
var rP;
var d4;
var g4;
var b4;
var f4;
var h4;
var y4;
var w4;
var B4;
var oP;
var _4;
var C4;
var k4;
var E4;
var cP;
var sP;
var AP;
var lP;
var pP;
var Q4;
var I4;
var x4;
var bC;
var v4;
var mP;
var D4;
var F4;
var $4;
var N4;
var G4;
var bce;
var L4;
var uP;
var dP;
var M4;
var fce;
var q4;
var j4;
var gP;
var bP;
var fP;
var hP;
var yP;
var wP;
var BP;
var _P;
var CP;
var kP;
var EP;
var U4;
var QP;
var S4;
var z4;
var R4;
var H4;
var hce;
var Y4;
var Xoe;
var O4;
var Z4;
var J4;
var K4;
var IP;
var P4;
var T4;
var W4;
var X4;
var V4;
var xP;
var vP;
var e3;
var n3;
var DP;
var t3;
var a3;
var i3;
var FP;
var r3;
var o3;
var c3;
var s3;
var A3;
var l3;
var p3;
var m3;
var Voe;
var ece;
var u3;
var d3;
var g3;
var $P;
var b3;
var f3;
var h3;
var y3;
var w3;
var B3;
var _3;
var C3;
var k3;
var E3;
var Q3;
var NP;
var nce;
var tce;
var GP;
var I3;
var x3;
var v3;
var D3;
var F3;
var LP;
var $3;
var MP;
var N3;
var G3;
var ace;
var qP;
var GVe = G(() => {
  qt();
  dae();
  Yo();
  Qbe();
  oH();
  boe();
  Ibe();
  Ove();
  vVe();
  i_();
  Vue();
  DVe();
  FVe();
  $Ve();
  n0e();
  NVe();
  Zve();
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.RUNNING = 1] = "RUNNING";
    e[e.PAUSED = 2] = "PAUSED";
    e[e.DONE = 3] = "DONE";
    e[e.NOT_STARTED = 4] = "NOT_STARTED";
  })(jP ||= {});
  i.util.setEnumType(jP, "aiserver.v1.TaskStatus", [{
    no: 0,
    name: "TASK_STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "TASK_STATUS_RUNNING"
  }, {
    no: 2,
    name: "TASK_STATUS_PAUSED"
  }, {
    no: 3,
    name: "TASK_STATUS_DONE"
  }, {
    no: 4,
    name: "TASK_STATUS_NOT_STARTED"
  }]);
  T8 = class T8 extends u {
    terminalContent = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IsTerminalFinishedRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "terminal_content",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new T8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new T8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new T8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(T8, e, n);
    }
  };
  W8 = class W8 extends u {
    isFinished = false;
    endedReason;
    exitCode;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IsTerminalFinishedResponseV2";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "is_finished",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "ended_reason",
      kind: "enum",
      T: i.getEnumType(QQ),
      opt: true
    }, {
      no: 3,
      name: "exit_code",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new W8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new W8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new W8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(W8, e, n);
    }
  };
  X8 = class X8 extends u {
    message = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TestBidiRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new X8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new X8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new X8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(X8, e, n);
    }
  };
  V8 = class V8 extends u {
    message = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TestBidiResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new V8().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new V8().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new V8().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(V8, e, n);
    }
  };
  uJ = class uJ extends u {
    relativeWorkspacePath = "";
    fileContent = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AutoContextFile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_content",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new uJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new uJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new uJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(uJ, e, n);
    }
  };
  e9 = class e9 extends u {
    text = "";
    candidateFiles = [];
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AutoContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "candidate_files",
      kind: "message",
      T: uJ,
      repeated: true
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new e9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new e9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new e9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(e9, e, n);
    }
  };
  dJ = class dJ extends u {
    relativeWorkspacePath = "";
    rerankingScore = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AutoContextRankedFile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "reranking_score",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new dJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new dJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new dJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(dJ, e, n);
    }
  };
  n9 = class n9 extends u {
    rankedFiles = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AutoContextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "ranked_files",
      kind: "message",
      T: dJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new n9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new n9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new n9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(n9, e, n);
    }
  };
  t9 = class t9 extends u {
    diffCharLen = 0;
    iterations = 0;
    modelDetails;
    sessionId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckBugBotPriceRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "diff_char_len",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "iterations",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 4,
      name: "session_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new t9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new t9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new t9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(t9, e, n);
    }
  };
  a9 = class a9 extends u {
    cost = 0;
    priceId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckBugBotPriceResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cost",
      kind: "scalar",
      T: 1
    }, {
      no: 2,
      name: "price_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new a9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new a9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new a9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(a9, e, n);
    }
  };
  i9 = class i9 extends u {
    sessionId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckBugBotTelemetryHealthyRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "session_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new i9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new i9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new i9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(i9, e, n);
    }
  };
  r9 = class r9 extends u {
    isHealthy = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckBugBotTelemetryHealthyResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "is_healthy",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new r9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new r9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new r9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(r9, e, n);
    }
  };
  o9 = class o9 extends u {
    diffCharLen = 0;
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetSuggestedBugBotIterationsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "diff_char_len",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new o9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new o9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new o9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(o9, e, n);
    }
  };
  c9 = class c9 extends u {
    iterations = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetSuggestedBugBotIterationsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "iterations",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new c9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new c9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new c9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(c9, e, n);
    }
  };
  gJ = class gJ extends u {
    status = ice.UNSPECIFIED;
    message = "";
    iterationsCompleted;
    totalIterations;
    totalTokens;
    processedTokens;
    processedCost;
    thinkingTokens;
    thinkingCost;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugBotStatus";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: i.getEnumType(ice)
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "iterations_completed",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "total_iterations",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 5,
      name: "total_tokens",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 6,
      name: "processed_tokens",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 7,
      name: "processed_cost",
      kind: "scalar",
      T: 2,
      opt: true
    }, {
      no: 8,
      name: "thinking_tokens",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 9,
      name: "thinking_cost",
      kind: "scalar",
      T: 2,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new gJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gJ, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.IN_PROGRESS = 1] = "IN_PROGRESS";
    e[e.IN_PROGRESS_ITERATIONS = 2] = "IN_PROGRESS_ITERATIONS";
    e[e.DONE = 3] = "DONE";
  })(ice ||= {});
  i.util.setEnumType(ice, "aiserver.v1.BugBotStatus.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_IN_PROGRESS"
  }, {
    no: 2,
    name: "STATUS_IN_PROGRESS_ITERATIONS"
  }, {
    no: 3,
    name: "STATUS_DONE"
  }]);
  s9 = class s9 extends u {
    bugReports;
    status;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBugBotResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug_reports",
      kind: "message",
      T: ay,
      opt: true
    }, {
      no: 2,
      name: "status",
      kind: "message",
      T: gJ
    }]);
    static fromBinary(e, n) {
      return new s9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new s9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new s9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(s9, e, n);
    }
  };
  A9 = class A9 extends u {
    currentFile;
    chatConversationHistory = [];
    cppDiffTrajectories = [];
    candidateFiles = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextRerankingRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa,
      opt: true
    }, {
      no: 2,
      name: "chat_conversation_history",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "cpp_diff_trajectories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 4,
      name: "candidate_files",
      kind: "message",
      T: zQ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new A9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new A9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new A9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(A9, e, n);
    }
  };
  l9 = class l9 extends u {
    rerankingScores = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextRerankingResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "reranking_scores",
      kind: "scalar",
      T: 2,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new l9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new l9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new l9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(l9, e, n);
    }
  };
  p9 = class p9 extends u {
    messages = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.NameTabRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "messages",
      kind: "message",
      T: qa,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new p9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new p9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new p9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(p9, e, n);
    }
  };
  m9 = class m9 extends u {
    name = "";
    reason = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.NameTabResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "reason",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new m9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new m9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new m9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(m9, e, n);
    }
  };
  u9 = class u9 extends u {
    modelName = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TestModelStatusRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_name",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new u9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new u9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new u9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(u9, e, n);
    }
  };
  d9 = class d9 extends u {
    text = "";
    latency = 0;
    ttft = 0;
    maxTimeBetweenChunks = 0;
    serverTiming = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TestModelStatusResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "latency",
      kind: "scalar",
      T: 2
    }, {
      no: 3,
      name: "ttft",
      kind: "scalar",
      T: 2
    }, {
      no: 4,
      name: "max_time_between_chunks",
      kind: "scalar",
      T: 2
    }, {
      no: 5,
      name: "server_timing",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new d9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new d9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new d9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(d9, e, n);
    }
  };
  g9 = class g9 extends u {
    workspaceRelativePath = "";
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TryParseTypeScriptTreeSitterRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "workspace_relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new g9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new g9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new g9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(g9, e, n);
    }
  };
  b9 = class b9 extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TryParseTypeScriptTreeSitterResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new b9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new b9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new b9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(b9, e, n);
    }
  };
  f9 = class f9 extends u {
    count;
    page;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DevOnlyGetPastRequestIdsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "count",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "page",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new f9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new f9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new f9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(f9, e, n);
    }
  };
  bJ = class bJ extends u {
    requestId = "";
    dateTime = "";
    modelName = "";
    featureName = "";
    s3Uri = "";
    status = "";
    numPromptTokens = 0;
    numCompletionTokens = 0;
    apiCallMethod = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DevOnlyPastRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "date_time",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "feature_name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "s3_uri",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "status",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "num_prompt_tokens",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "num_completion_tokens",
      kind: "scalar",
      T: 5
    }, {
      no: 9,
      name: "api_call_method",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new bJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new bJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new bJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(bJ, e, n);
    }
  };
  h9 = class h9 extends u {
    pastRequests = [];
    totalCount = 0;
    hasMore = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DevOnlyGetPastRequestIdsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "past_requests",
      kind: "message",
      T: bJ,
      repeated: true
    }, {
      no: 10,
      name: "total_count",
      kind: "scalar",
      T: 5
    }, {
      no: 11,
      name: "has_more",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new h9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new h9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new h9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(h9, e, n);
    }
  };
  Koe = class Koe extends u {
    relativeWorkspacePath = "";
    fileContent = "";
    query = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetContextBankContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_content",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Koe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Koe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Koe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Koe, e, n);
    }
  };
  Poe = class Poe extends u {
    context = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetContextBankContextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Poe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Poe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Poe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Poe, e, n);
    }
  };
  y9 = class y9 extends u {
    composerRequest;
    contextToRank = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetRankedContextFromContextBankRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "composer_request",
      kind: "message",
      T: yb
    }, {
      no: 2,
      name: "context_to_rank",
      kind: "message",
      T: A_,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new y9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new y9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new y9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(y9, e, n);
    }
  };
  w9 = class w9 extends u {
    rankedContext = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetRankedContextFromContextBankResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "ranked_context",
      kind: "message",
      T: vh,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new w9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new w9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new w9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(w9, e, n);
    }
  };
  B9 = class B9 extends u {
    questions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetCodebaseQuestionsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "questions",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new B9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new B9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new B9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(B9, e, n);
    }
  };
  fJ = class fJ extends u {
    index = 0;
    text = "";
    type = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AtSymbolOption";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "index",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "type",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new fJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new fJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new fJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(fJ, e, n);
    }
  };
  hJ = class hJ extends u {
    name = "";
    fromFile = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AtSymbolDependencyInformation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "from_file",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new hJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hJ, e, n);
    }
  };
  _9 = class _9 extends u {
    currentFileInfo;
    atSymbolDependencies = [];
    atSymbolOptions = [];
    userQuery = "";
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetAtSymbolSuggestionsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file_info",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "at_symbol_dependencies",
      kind: "message",
      T: hJ,
      repeated: true
    }, {
      no: 3,
      name: "at_symbol_options",
      kind: "message",
      T: fJ,
      repeated: true
    }, {
      no: 4,
      name: "user_query",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new _9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_9, e, n);
    }
  };
  C9 = class C9 extends u {
    indices = [];
    explanation = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetAtSymbolSuggestionsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "indices",
      kind: "scalar",
      T: 5,
      repeated: true
    }, {
      no: 2,
      name: "explanation",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new C9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new C9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new C9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(C9, e, n);
    }
  };
  yJ = class yJ extends u {
    name = "";
    isFolder = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CurrentFolderFileOrFolder";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "is_folder",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new yJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yJ, e, n);
    }
  };
  k9 = class k9 extends u {
    currentCommand = "";
    commandHistory = [];
    modelName;
    fileDiffHistories = [];
    gitDiff;
    commitHistory = [];
    pastResults = [];
    modelDetails;
    userPlatform = "";
    currentFolder = "";
    currentFolderStructure = [];
    relevantFiles = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetTerminalCompletionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_command",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "command_history",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "file_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 5,
      name: "git_diff",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "commit_history",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 7,
      name: "past_results",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 8,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 9,
      name: "user_platform",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "current_folder",
      kind: "scalar",
      T: 9
    }, {
      no: 11,
      name: "current_folder_structure",
      kind: "message",
      T: yJ,
      repeated: true
    }, {
      no: 12,
      name: "relevant_files",
      kind: "message",
      T: pc,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new k9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new k9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new k9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(k9, e, n);
    }
  };
  E9 = class E9 extends u {
    command = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetTerminalCompletionResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new E9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new E9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new E9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(E9, e, n);
    }
  };
  wJ = class wJ extends u {
    type = rce.UNSPECIFIED;
    startLine = 0;
    endLine = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.HeuristicsSelection";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "type",
      kind: "enum",
      T: i.getEnumType(rce)
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new wJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new wJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new wJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(wJ, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.GROUP = 1] = "GROUP";
    e[e.LINE = 2] = "LINE";
    e[e.FOLDING = 3] = "FOLDING";
  })(rce ||= {});
  i.util.setEnumType(rce, "aiserver.v1.HeuristicsSelection.HeuristicsSelectionType", [{
    no: 0,
    name: "HEURISTICS_SELECTION_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "HEURISTICS_SELECTION_TYPE_GROUP"
  }, {
    no: 2,
    name: "HEURISTICS_SELECTION_TYPE_LINE"
  }, {
    no: 3,
    name: "HEURISTICS_SELECTION_TYPE_FOLDING"
  }]);
  Q9 = class Q9 extends u {
    currentFileInfo;
    cursorPosition;
    selectionRange;
    modelDetails;
    heuristicsSelections = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CalculateAutoSelectionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file_info",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: al
    }, {
      no: 3,
      name: "selection_range",
      kind: "message",
      T: tr
    }, {
      no: 4,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 5,
      name: "heuristics_selections",
      kind: "message",
      T: wJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Q9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Q9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Q9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Q9, e, n);
    }
  };
  BJ = class BJ extends u {
    text = "";
    startLine = 0;
    endLine = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AutoSelectionInstructions";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new BJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new BJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new BJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(BJ, e, n);
    }
  };
  _J = class _J extends u {
    startLine = 0;
    endLine = 0;
    instructions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AutoSelectionResult";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "instructions",
      kind: "message",
      T: BJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new _J().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _J().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _J().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_J, e, n);
    }
  };
  I9 = class I9 extends u {
    results = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CalculateAutoSelectionResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "results",
      kind: "message",
      T: _J,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new I9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new I9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new I9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(I9, e, n);
    }
  };
  x9 = class x9 extends u {
    currentFileInfo;
    selectionRange;
    instruction = "";
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCursorMotionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file_info",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "selection_range",
      kind: "message",
      T: tr
    }, {
      no: 3,
      name: "instruction",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new x9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new x9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new x9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(x9, e, n);
    }
  };
  v9 = class v9 extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCursorMotionResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new v9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new v9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new v9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(v9, e, n);
    }
  };
  D9 = class D9 extends u {
    instruction = "";
    currentFile;
    selectionRange;
    type = oce.UNSPECIFIED;
    proposedChangeHistory = [];
    relatedCodeBlocks = [];
    diffHistory = [];
    linterErrors = [];
    usefulTypes = [];
    recentlyViewedFiles = [];
    recentDiffs = [];
    multipleCompletions;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "instruction",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 3,
      name: "selection_range",
      kind: "message",
      T: tr
    }, {
      no: 4,
      name: "type",
      kind: "enum",
      T: i.getEnumType(oce)
    }, {
      no: 5,
      name: "proposed_change_history",
      kind: "message",
      T: EJ,
      repeated: true
    }, {
      no: 6,
      name: "related_code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 7,
      name: "diff_history",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 8,
      name: "linter_errors",
      kind: "message",
      T: F9,
      repeated: true
    }, {
      no: 9,
      name: "useful_types",
      kind: "message",
      T: QJ,
      repeated: true
    }, {
      no: 10,
      name: "recently_viewed_files",
      kind: "message",
      T: IJ,
      repeated: true
    }, {
      no: 11,
      name: "recent_diffs",
      kind: "message",
      T: vJ,
      repeated: true
    }, {
      no: 12,
      name: "multiple_completions",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new D9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new D9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new D9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(D9, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.REFLECT = 1] = "REFLECT";
    e[e.LOOP_ON_LINTS = 2] = "LOOP_ON_LINTS";
    e[e.CHAT_AND_APPLY = 3] = "CHAT_AND_APPLY";
    e[e.COALESCE_GENERATIONS = 4] = "COALESCE_GENERATIONS";
    e[e.CODEBASE_CHUNKS = 5] = "CODEBASE_CHUNKS";
    e[e.SPEC_AND_APPLY = 6] = "SPEC_AND_APPLY";
    e[e.ASK_CODEBASE = 7] = "ASK_CODEBASE";
    e[e.FINETUNED_INSTRUCTIONS = 8] = "FINETUNED_INSTRUCTIONS";
    e[e.USEFUL_TYPES = 9] = "USEFUL_TYPES";
    e[e.CHAT_AND_APPLY_UNDERSPECIFIED = 10] = "CHAT_AND_APPLY_UNDERSPECIFIED";
  })(oce ||= {});
  i.util.setEnumType(oce, "aiserver.v1.BackgroundCmdKRequest.Type", [{
    no: 0,
    name: "TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "TYPE_REFLECT"
  }, {
    no: 2,
    name: "TYPE_LOOP_ON_LINTS"
  }, {
    no: 3,
    name: "TYPE_CHAT_AND_APPLY"
  }, {
    no: 4,
    name: "TYPE_COALESCE_GENERATIONS"
  }, {
    no: 5,
    name: "TYPE_CODEBASE_CHUNKS"
  }, {
    no: 6,
    name: "TYPE_SPEC_AND_APPLY"
  }, {
    no: 7,
    name: "TYPE_ASK_CODEBASE"
  }, {
    no: 8,
    name: "TYPE_FINETUNED_INSTRUCTIONS"
  }, {
    no: 9,
    name: "TYPE_USEFUL_TYPES"
  }, {
    no: 10,
    name: "TYPE_CHAT_AND_APPLY_UNDERSPECIFIED"
  }]);
  F9 = class F9 extends u {
    message = "";
    severity = "";
    relativeWorkspacePath = "";
    startLineNumberOneIndexed = 0;
    startColumnOneIndexed = 0;
    endLineNumberInclusiveOneIndexed = 0;
    endColumnOneIndexed = 0;
    quickFixes = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest.Lint";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "severity",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "start_column_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "end_line_number_inclusive_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "end_column_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 9,
      name: "quick_fixes",
      kind: "message",
      T: CJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new F9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new F9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new F9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(F9, e, n);
    }
  };
  CJ = class CJ extends u {
    message = "";
    kind = "";
    isPreferred = false;
    edits = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "is_preferred",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "edits",
      kind: "message",
      T: kJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new CJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new CJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new CJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(CJ, e, n);
    }
  };
  kJ = class kJ extends u {
    relativeWorkspacePath = "";
    text = "";
    startLineNumberOneIndexed = 0;
    startColumnOneIndexed = 0;
    endLineNumberInclusiveOneIndexed = 0;
    endColumnOneIndexed = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest.Lint.QuickFix.Edit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "start_column_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "end_line_number_inclusive_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "end_column_one_indexed",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new kJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kJ, e, n);
    }
  };
  EJ = class EJ extends u {
    change = "";
    linterErrors = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest.ProposedChange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "change",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: F9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new EJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new EJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new EJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(EJ, e, n);
    }
  };
  QJ = class QJ extends u {
    relativeWorkspacePath = "";
    startLine = 0;
    text = "";
    score;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest.UsefulType";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 1,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new QJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new QJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new QJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(QJ, e, n);
    }
  };
  IJ = class IJ extends u {
    relativeWorkspacePath = "";
    contents = "";
    visibleRanges = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "visible_ranges",
      kind: "message",
      T: xJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new IJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new IJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new IJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(IJ, e, n);
    }
  };
  xJ = class xJ extends u {
    startLineNumberInclusive = 0;
    endLineNumberExclusive = 0;
    viewedAt;
    globalOrderDescending;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest.RecentlyViewedFile.VisibleRange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line_number_inclusive",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line_number_exclusive",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "viewed_at",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "global_order_descending",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new xJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xJ, e, n);
    }
  };
  vJ = class vJ extends u {
    relativeWorkspacePath = "";
    diff = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKRequest.Diff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diff",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new vJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vJ, e, n);
    }
  };
  $9 = class $9 extends u {
    proposedChange = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "proposed_change",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new $9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($9, e, n);
    }
  };
  N9 = class N9 extends u {
    instruction = "";
    currentFile;
    selectionRange;
    groundTruth = "";
    experiment = cce.UNSPECIFIED;
    runAutomatedEval = false;
    proposedChangeHistory = [];
    commitNotes = [];
    relatedCodeBlocks = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKEvalRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "instruction",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 3,
      name: "selection_range",
      kind: "message",
      T: tr
    }, {
      no: 4,
      name: "ground_truth",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "experiment",
      kind: "enum",
      T: i.getEnumType(cce)
    }, {
      no: 6,
      name: "run_automated_eval",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "proposed_change_history",
      kind: "message",
      T: NJ,
      repeated: true
    }, {
      no: 8,
      name: "commit_notes",
      kind: "message",
      T: bh,
      repeated: true
    }, {
      no: 9,
      name: "related_code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new N9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new N9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new N9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(N9, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.REFLECT = 1] = "REFLECT";
    e[e.CMD_K_ORIGINAL_RADIUS = 2] = "CMD_K_ORIGINAL_RADIUS";
    e[e.LOOP_ON_LINTS = 3] = "LOOP_ON_LINTS";
    e[e.CHAT_AND_APPLY = 4] = "CHAT_AND_APPLY";
    e[e.COMMIT_NOTES = 5] = "COMMIT_NOTES";
    e[e.COALESCE_GENERATIONS = 6] = "COALESCE_GENERATIONS";
    e[e.REWORD_INSTRUCTIONS = 7] = "REWORD_INSTRUCTIONS";
    e[e.CODEBASE_CHUNKS = 8] = "CODEBASE_CHUNKS";
    e[e.SPEC_AND_APPLY = 9] = "SPEC_AND_APPLY";
    e[e.ASK_CODEBASE = 10] = "ASK_CODEBASE";
  })(cce ||= {});
  i.util.setEnumType(cce, "aiserver.v1.BackgroundCmdKEvalRequest.Experiment", [{
    no: 0,
    name: "EXPERIMENT_UNSPECIFIED"
  }, {
    no: 1,
    name: "EXPERIMENT_REFLECT"
  }, {
    no: 2,
    name: "EXPERIMENT_CMD_K_ORIGINAL_RADIUS"
  }, {
    no: 3,
    name: "EXPERIMENT_LOOP_ON_LINTS"
  }, {
    no: 4,
    name: "EXPERIMENT_CHAT_AND_APPLY"
  }, {
    no: 5,
    name: "EXPERIMENT_COMMIT_NOTES"
  }, {
    no: 6,
    name: "EXPERIMENT_COALESCE_GENERATIONS"
  }, {
    no: 7,
    name: "EXPERIMENT_REWORD_INSTRUCTIONS"
  }, {
    no: 8,
    name: "EXPERIMENT_CODEBASE_CHUNKS"
  }, {
    no: 9,
    name: "EXPERIMENT_SPEC_AND_APPLY"
  }, {
    no: 10,
    name: "EXPERIMENT_ASK_CODEBASE"
  }]);
  DJ = class DJ extends u {
    message = "";
    severity = "";
    relativeWorkspacePath = "";
    startLineNumberOneIndexed = 0;
    startColumnOneIndexed = 0;
    endLineNumberInclusiveOneIndexed = 0;
    endColumnOneIndexed = 0;
    quickFixes = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKEvalRequest.Lint";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "severity",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "start_column_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "end_line_number_inclusive_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "end_column_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 9,
      name: "quick_fixes",
      kind: "message",
      T: FJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new DJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new DJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new DJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(DJ, e, n);
    }
  };
  FJ = class FJ extends u {
    message = "";
    kind = "";
    isPreferred = false;
    edits = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "is_preferred",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "edits",
      kind: "message",
      T: $J,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new FJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new FJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new FJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(FJ, e, n);
    }
  };
  $J = class $J extends u {
    relativeWorkspacePath = "";
    text = "";
    startLineNumberOneIndexed = 0;
    startColumnOneIndexed = 0;
    endLineNumberInclusiveOneIndexed = 0;
    endColumnOneIndexed = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKEvalRequest.Lint.QuickFix.Edit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "start_line_number_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "start_column_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "end_line_number_inclusive_one_indexed",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "end_column_one_indexed",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new $J().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $J().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $J().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($J, e, n);
    }
  };
  NJ = class NJ extends u {
    change = "";
    linterErrors = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKEvalRequest.ProposedChange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "change",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "linter_errors",
      kind: "message",
      T: DJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new NJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new NJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new NJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(NJ, e, n);
    }
  };
  G9 = class G9 extends u {
    proposedChange = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BackgroundCmdKEvalResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "proposed_change",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new G9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new G9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new G9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(G9, e, n);
    }
  };
  L9 = class L9 extends u {
    requestId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetThoughtAnnotationRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new L9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new L9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new L9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(L9, e, n);
    }
  };
  M9 = class M9 extends u {
    machineId = "";
    workspaceExtensions = [];
    extensions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.UpdateVscodeProfileRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "machine_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "workspace_extensions",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "extensions",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new M9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new M9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new M9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(M9, e, n);
    }
  };
  q9 = class q9 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.UpdateVscodeProfileResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new q9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new q9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new q9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(q9, e, n);
    }
  };
  j9 = class j9 extends u {
    thoughtAnnotation;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetThoughtAnnotationResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "thought_annotation",
      kind: "message",
      T: GJ
    }]);
    static fromBinary(e, n) {
      return new j9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new j9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new j9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(j9, e, n);
    }
  };
  GJ = class GJ extends u {
    requestId = "";
    authId = "";
    debugInfo;
    thought = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiThoughtAnnotation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "auth_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "debug_info",
      kind: "message",
      T: il
    }, {
      no: 4,
      name: "thought",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new GJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new GJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new GJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(GJ, e, n);
    }
  };
  U9 = class U9 extends u {
    texts = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BulkEmbedRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "texts",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new U9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new U9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new U9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(U9, e, n);
    }
  };
  S9 = class S9 extends u {
    embeddings = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BulkEmbedResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "embeddings",
      kind: "message",
      T: LJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new S9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new S9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new S9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(S9, e, n);
    }
  };
  LJ = class LJ extends u {
    embedding = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.EmbeddingResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "embedding",
      kind: "scalar",
      T: 1,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new LJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new LJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new LJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(LJ, e, n);
    }
  };
  z9 = class z9 extends u {
    diff;
    commitHash = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TakeNotesOnCommitDiffRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "diff",
      kind: "message",
      T: EE
    }, {
      no: 2,
      name: "commit_hash",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new z9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new z9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new z9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(z9, e, n);
    }
  };
  R9 = class R9 extends u {
    notes = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TakeNotesOnCommitDiffResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "notes",
      kind: "message",
      T: kE,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new R9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new R9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new R9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(R9, e, n);
    }
  };
  H9 = class H9 extends u {
    sessionId = "";
    commits = [];
    requestId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContinueChatRequestWithCommitsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "commits",
      kind: "message",
      T: MJ,
      repeated: true
    }, {
      no: 3,
      name: "request_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new H9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new H9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new H9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(H9, e, n);
    }
  };
  MJ = class MJ extends u {
    commitHash = "";
    diff = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SimpleCommitWithDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "commit_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diff",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new MJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new MJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new MJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(MJ, e, n);
    }
  };
  Y9 = class Y9 extends u {
    aiResponse = "";
    overrideModel;
    overrideTokenLimit;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchFileSelectionsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "ai_response",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "override_model",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "override_token_limit",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Y9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Y9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Y9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Y9, e, n);
    }
  };
  O9 = class O9 extends u {
    fileInstructions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchFileSelectionsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_instructions",
      kind: "message",
      T: qJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new O9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new O9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new O9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(O9, e, n);
    }
  };
  qJ = class qJ extends u {
    relativeWorkspacePath = "";
    instruction = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchFileSelectionsResponse.FileInstruction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "instruction",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new qJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qJ, e, n);
    }
  };
  Z9 = class Z9 extends u {
    branchName = "";
    branchNotes = "";
    globalNotes = "";
    pastThoughts = [];
    diffToBaseBranch;
    potentiallyRelevantCommits = [];
    files = [];
    contextGraphFiles = [];
    crucialFiles = [];
    overrideModel;
    overrideTokenLimit;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchGeminiRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "branch_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "branch_notes",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "global_notes",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "past_thoughts",
      kind: "message",
      T: SJ,
      repeated: true
    }, {
      no: 5,
      name: "diff_to_base_branch",
      kind: "message",
      T: jJ
    }, {
      no: 6,
      name: "potentially_relevant_commits",
      kind: "message",
      T: pm,
      repeated: true
    }, {
      no: 7,
      name: "files",
      kind: "message",
      T: J9,
      repeated: true
    }, {
      no: 8,
      name: "context_graph_files",
      kind: "message",
      T: zJ,
      repeated: true
    }, {
      no: 12,
      name: "crucial_files",
      kind: "message",
      T: J9,
      repeated: true
    }, {
      no: 9,
      name: "override_model",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "override_token_limit",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Z9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Z9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Z9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Z9, e, n);
    }
  };
  jJ = class jJ extends u {
    fileDiffs = [];
    commits = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchGeminiRequest.BranchDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_diffs",
      kind: "message",
      T: UJ,
      repeated: true
    }, {
      no: 2,
      name: "commits",
      kind: "message",
      T: pm,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new jJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new jJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new jJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(jJ, e, n);
    }
  };
  UJ = class UJ extends u {
    fileName = "";
    diff = "";
    tooBig = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchGeminiRequest.BranchDiff.FileDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "diff",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "too_big",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new UJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new UJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new UJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(UJ, e, n);
    }
  };
  SJ = class SJ extends u {
    text = "";
    timeInUnixSeconds = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchGeminiRequest.PastThought";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "time_in_unix_seconds",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new SJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new SJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new SJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(SJ, e, n);
    }
  };
  J9 = class J9 extends u {
    relativeWorkspacePath = "";
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchGeminiRequest.File";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new J9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new J9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new J9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(J9, e, n);
    }
  };
  zJ = class zJ extends u {
    relativeWorkspacePath = "";
    text = "";
    priority = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchGeminiRequest.FileWithPriority";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "priority",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new zJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zJ, e, n);
    }
  };
  K9 = class K9 extends u {
    text = "";
    cachedPrompt;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBranchGeminiResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cached_prompt",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new K9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new K9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new K9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(K9, e, n);
    }
  };
  P9 = class P9 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IsCursorPredictionEnabledRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new P9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new P9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new P9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(P9, e, n);
    }
  };
  T9 = class T9 extends u {
    enabled = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IsCursorPredictionEnabledResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new T9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new T9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new T9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(T9, e, n);
    }
  };
  W9 = class W9 extends u {
    currentFile;
    diffHistory = [];
    modelName;
    linterErrors;
    contextItems = [];
    diffHistoryKeys = [];
    giveDebugOutput;
    fileDiffHistories = [];
    mergedDiffHistories = [];
    blockDiffPatches = [];
    isNightly;
    isDebug;
    immediatelyAck;
    enableMoreContext;
    parameterHints = [];
    lspContexts = [];
    cppIntentInfo;
    workspaceId;
    fileSyncUpdates = [];
    fileVisibleRanges = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamNextCursorPredictionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "diff_history",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "linter_errors",
      kind: "message",
      T: Si,
      opt: true
    }, {
      no: 13,
      name: "context_items",
      kind: "message",
      T: ry,
      repeated: true
    }, {
      no: 5,
      name: "diff_history_keys",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 6,
      name: "give_debug_output",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 7,
      name: "file_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 8,
      name: "merged_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 9,
      name: "block_diff_patches",
      kind: "message",
      T: Ay,
      repeated: true
    }, {
      no: 10,
      name: "is_nightly",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 11,
      name: "is_debug",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 12,
      name: "immediately_ack",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 17,
      name: "enable_more_context",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 14,
      name: "parameter_hints",
      kind: "message",
      T: P_,
      repeated: true
    }, {
      no: 15,
      name: "lsp_contexts",
      kind: "message",
      T: ed,
      repeated: true
    }, {
      no: 16,
      name: "cpp_intent_info",
      kind: "message",
      T: Z_,
      opt: true
    }, {
      no: 18,
      name: "workspace_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 19,
      name: "file_sync_updates",
      kind: "message",
      T: Cm,
      repeated: true
    }, {
      no: 20,
      name: "file_visible_ranges",
      kind: "message",
      T: HJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new W9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new W9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new W9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(W9, e, n);
    }
  };
  RJ = class RJ extends u {
    startLineNumberInclusive = 0;
    endLineNumberExclusive = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamNextCursorPredictionRequest.VisibleRange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line_number_inclusive",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line_number_exclusive",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new RJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new RJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new RJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(RJ, e, n);
    }
  };
  HJ = class HJ extends u {
    filename = "";
    visibleRanges = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamNextCursorPredictionRequest.FileVisibleRange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "filename",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "visible_ranges",
      kind: "message",
      T: RJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new HJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new HJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new HJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(HJ, e, n);
    }
  };
  X9 = class X9 extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamNextCursorPredictionResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9,
      oneof: "response"
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5,
      oneof: "response"
    }, {
      no: 3,
      name: "is_not_in_range",
      kind: "scalar",
      T: 8,
      oneof: "response"
    }, {
      no: 4,
      name: "file_name",
      kind: "scalar",
      T: 9,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new X9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new X9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new X9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(X9, e, n);
    }
  };
  V9 = class V9 extends u {
    relativeWorkspacePath = "";
    fileContents = "";
    prompt = "";
    selectionRange;
    modelDetails;
    images = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamWebCmdKV1Request";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "prompt",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "selection_range",
      kind: "message",
      T: ar
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 10,
      name: "images",
      kind: "message",
      T: mc,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new V9().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new V9().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new V9().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(V9, e, n);
    }
  };
  e$ = class e$ extends u {
    cmdKResponse;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamWebCmdKV1Response";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cmd_k_response",
      kind: "message",
      T: my
    }]);
    static fromBinary(e, n) {
      return new e$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new e$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new e$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(e$, e, n);
    }
  };
  n$ = class n$ extends u {
    sourceRange = "";
    methodSignatures = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextScoresRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "source_range",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "method_signatures",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new n$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new n$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new n$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(n$, e, n);
    }
  };
  t$ = class t$ extends u {
    scores = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextScoresResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "scores",
      kind: "scalar",
      T: 2,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new t$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new t$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new t$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(t$, e, n);
    }
  };
  a$ = class a$ extends u {
    feedbackType = sce.UNSPECIFIED;
    requestId = "";
    comment;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportGenerationFeedbackRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "feedback_type",
      kind: "enum",
      T: i.getEnumType(sce)
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "comment",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new a$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new a$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new a$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(a$, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.THUMBS_UP = 1] = "THUMBS_UP";
    e[e.THUMBS_DOWN = 2] = "THUMBS_DOWN";
    e[e.NEUTRAL = 3] = "NEUTRAL";
  })(sce ||= {});
  i.util.setEnumType(sce, "aiserver.v1.ReportGenerationFeedbackRequest.FeedbackType", [{
    no: 0,
    name: "FEEDBACK_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FEEDBACK_TYPE_THUMBS_UP"
  }, {
    no: 2,
    name: "FEEDBACK_TYPE_THUMBS_DOWN"
  }, {
    no: 3,
    name: "FEEDBACK_TYPE_NEUTRAL"
  }]);
  i$ = class i$ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportGenerationFeedbackResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new i$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new i$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new i$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(i$, e, n);
    }
  };
  r$ = class r$ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ShowWelcomeScreenRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new r$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new r$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new r$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(r$, e, n);
    }
  };
  o$ = class o$ extends u {
    enableCards = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ShowWelcomeScreenResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "enable_cards",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new o$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new o$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new o$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(o$, e, n);
    }
  };
  c$ = class c$ extends u {
    description = "";
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiProjectRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new c$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new c$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new c$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(c$, e, n);
    }
  };
  s$ = class s$ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiProjectResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new s$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new s$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new s$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(s$, e, n);
    }
  };
  A$ = class A$ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ToCamelCaseRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new A$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new A$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new A$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(A$, e, n);
    }
  };
  l$ = class l$ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ToCamelCaseResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new l$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new l$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new l$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(l$, e, n);
    }
  };
  p$ = class p$ extends u {
    promptProps = "";
    promptPropsTypeName = "";
    skipLoginCheck = false;
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamPriomptPromptRequest";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "prompt_props",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "prompt_props_type_name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "skip_login_check",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new p$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new p$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new p$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(p$, e, n);
    }
  };
  m$ = class m$ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamPriomptPromptResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new m$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new m$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new m$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(m$, e, n);
    }
  };
  oC = class oC extends u {
    featureName = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckFeatureStatusRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "feature_name",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new oC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new oC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new oC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(oC, e, n);
    }
  };
  u$ = class u$ extends u {
    featureNames = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckFeaturesStatusRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "feature_names",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new u$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new u$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new u$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(u$, e, n);
    }
  };
  d$ = class d$ extends u {
    featureStatuses = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckFeaturesStatusResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "feature_statuses",
      kind: "message",
      T: YJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new d$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new d$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new d$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(d$, e, n);
    }
  };
  YJ = class YJ extends u {
    featureName = "";
    enabled = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckFeaturesStatusResponse.FeatureStatus";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "feature_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new YJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new YJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new YJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(YJ, e, n);
    }
  };
  g$ = class g$ extends u {
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetEffectiveTokenLimitRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new g$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new g$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new g$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(g$, e, n);
    }
  };
  b$ = class b$ extends u {
    tokenLimit = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetEffectiveTokenLimitResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "token_limit",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new b$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new b$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new b$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(b$, e, n);
    }
  };
  cC = class cC extends u {
    enabled = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckFeatureStatusResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "enabled",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new cC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new cC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new cC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(cC, e, n);
    }
  };
  sC = class sC extends u {
    key = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckNumberConfigRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "key",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new sC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new sC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new sC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(sC, e, n);
    }
  };
  AC = class AC extends u {
    value = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckNumberConfigResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new AC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new AC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new AC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(AC, e, n);
    }
  };
  f$ = class f$ extends u {
    configNames = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckNumberConfigsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "config_names",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new f$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new f$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new f$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(f$, e, n);
    }
  };
  h$ = class h$ extends u {
    configs = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckNumberConfigsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "configs",
      kind: "message",
      T: OJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new h$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new h$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new h$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(h$, e, n);
    }
  };
  OJ = class OJ extends u {
    configName = "";
    value = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckNumberConfigsResponse.Config";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "config_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new OJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new OJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new OJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(OJ, e, n);
    }
  };
  y$ = class y$ extends u {
    messages = [];
    contextOptions;
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IntentPredictionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "messages",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 2,
      name: "context_options",
      kind: "message",
      T: PJ
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new y$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new y$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new y$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(y$, e, n);
    }
  };
  w$ = class w$ extends u {
    chosenDocumentation;
    chosenFileContents;
    chosenLinterDiagnostics;
    useGlobalContext = false;
    useWithFolderContext = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IntentPredictionResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chosen_documentation",
      kind: "message",
      T: ZJ
    }, {
      no: 2,
      name: "chosen_file_contents",
      kind: "message",
      T: JJ
    }, {
      no: 3,
      name: "chosen_linter_diagnostics",
      kind: "message",
      T: KJ
    }, {
      no: 4,
      name: "use_global_context",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "use_with_folder_context",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new w$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new w$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new w$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(w$, e, n);
    }
  };
  ZJ = class ZJ extends u {
    docIndices = [];
    docIdentifiers = [];
    docNames = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IntentPredictionResponse.ChosenDocumentation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "doc_indices",
      kind: "scalar",
      T: 5,
      repeated: true
    }, {
      no: 2,
      name: "doc_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "doc_names",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new ZJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ZJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ZJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ZJ, e, n);
    }
  };
  JJ = class JJ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IntentPredictionResponse.ChosenFileContents";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new JJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new JJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new JJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(JJ, e, n);
    }
  };
  KJ = class KJ extends u {
    diagnosticIndices = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IntentPredictionResponse.ChosenLinterDiagnostics";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "diagnostic_indices",
      kind: "scalar",
      T: 5,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new KJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new KJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new KJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(KJ, e, n);
    }
  };
  PJ = class PJ extends u {
    allDocumentation;
    currentFileContents;
    linterDiagnostics;
    globalContext;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextOptions";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "all_documentation",
      kind: "message",
      T: TJ
    }, {
      no: 2,
      name: "current_file_contents",
      kind: "message",
      T: XJ
    }, {
      no: 3,
      name: "linter_diagnostics",
      kind: "message",
      T: VJ
    }, {
      no: 4,
      name: "global_context",
      kind: "message",
      T: nK
    }]);
    static fromBinary(e, n) {
      return new PJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new PJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new PJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(PJ, e, n);
    }
  };
  TJ = class TJ extends u {
    availableDocs = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextOptions.AllDocumentation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "available_docs",
      kind: "message",
      T: WJ,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new TJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new TJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new TJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(TJ, e, n);
    }
  };
  WJ = class WJ extends u {
    name = "";
    url = "";
    identifier = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextOptions.AllDocumentation.Documentation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "url",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "identifier",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new WJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new WJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new WJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(WJ, e, n);
    }
  };
  XJ = class XJ extends u {
    relativeWorkspacePath = "";
    contents = "";
    cursorPosition;
    dataframes = [];
    languageId = "";
    selection;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextOptions.CurrentFileContents";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "cursor_position",
      kind: "message",
      T: al
    }, {
      no: 4,
      name: "dataframes",
      kind: "message",
      T: JB,
      repeated: true
    }, {
      no: 5,
      name: "language_id",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "selection",
      kind: "message",
      T: rl
    }]);
    static fromBinary(e, n) {
      return new XJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new XJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new XJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(XJ, e, n);
    }
  };
  VJ = class VJ extends u {
    relativeWorkspacePath = "";
    contents = "";
    diagnostics = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextOptions.LinterDiagnostics";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "diagnostics",
      kind: "message",
      T: eK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new VJ().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new VJ().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new VJ().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(VJ, e, n);
    }
  };
  eK = class eK extends u {
    message = "";
    source = "";
    range;
    relativeWorkspacePath = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextOptions.LinterDiagnostics.Diagnostic";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "range",
      kind: "message",
      T: rl
    }, {
      no: 4,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new eK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new eK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new eK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(eK, e, n);
    }
  };
  nK = class nK extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextOptions.GlobalContext";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new nK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new nK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new nK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(nK, e, n);
    }
  };
  B$ = class B$ extends u {
    conversation = [];
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCursorTutorRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new B$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new B$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new B$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(B$, e, n);
    }
  };
  _$ = class _$ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamCursorTutorResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new _$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_$, e, n);
    }
  };
  lC = class lC extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    codeBlocks = [];
    modelDetails;
    queryType = Ace.UNSPECIFIED;
    repositoryInfo;
    fasterAndStupider = false;
    useGlobs = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelQueryRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 8,
      name: "query_type",
      kind: "enum",
      T: i.getEnumType(Ace)
    }, {
      no: 9,
      name: "repository_info",
      kind: "message",
      T: ea
    }, {
      no: 10,
      name: "faster_and_stupider",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "use_globs",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new lC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(lC, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.KEYWORDS = 1] = "KEYWORDS";
    e[e.EMBEDDINGS = 2] = "EMBEDDINGS";
  })(Ace ||= {});
  i.util.setEnumType(Ace, "aiserver.v1.ModelQueryRequest.QueryType", [{
    no: 0,
    name: "QUERY_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "QUERY_TYPE_KEYWORDS"
  }, {
    no: 2,
    name: "QUERY_TYPE_EMBEDDINGS"
  }]);
  C$ = class C$ extends u {
    queries = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelQueryResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "queries",
      kind: "message",
      T: tK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new C$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new C$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new C$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(C$, e, n);
    }
  };
  tK = class tK extends u {
    query = "";
    successfulParse = false;
    goodFileExtensions = [];
    badFileExtensions = [];
    goodPaths = [];
    badPaths = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelQueryResponse.Query";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "successful_parse",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "good_file_extensions",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "bad_file_extensions",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 5,
      name: "good_paths",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 6,
      name: "bad_paths",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new tK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new tK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new tK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(tK, e, n);
    }
  };
  k$ = class k$ extends u {
    queryOrReasoning = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelQueryResponseV2";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "message",
      T: aK,
      oneof: "query_or_reasoning"
    }, {
      no: 2,
      name: "reasoning",
      kind: "scalar",
      T: 9,
      oneof: "query_or_reasoning"
    }]);
    static fromBinary(e, n) {
      return new k$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new k$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new k$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(k$, e, n);
    }
  };
  aK = class aK extends u {
    partialQuery = {
      case: undefined
    };
    index = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ModelQueryResponseV2.QueryItem";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9,
      oneof: "partial_query"
    }, {
      no: 2,
      name: "glob",
      kind: "scalar",
      T: 9,
      oneof: "partial_query"
    }, {
      no: 3,
      name: "index",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new aK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new aK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new aK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(aK, e, n);
    }
  };
  iK = class iK extends u {
    apiKey = "";
    enableGhostMode;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ApiDetails";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "api_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "enable_ghost_mode",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new iK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new iK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new iK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(iK, e, n);
    }
  };
  dy = class dy extends u {
    results = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FullFileSearchResult";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "results",
      kind: "message",
      T: VE,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new dy().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new dy().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new dy().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(dy, e, n);
    }
  };
  hb = class hb extends u {
    results = [];
    allFiles = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CodeSearchResult";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "results",
      kind: "message",
      T: Nr,
      repeated: true
    }, {
      no: 2,
      name: "all_files",
      kind: "message",
      T: pc,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new hb().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hb().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hb().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hb, e, n);
    }
  };
  E$ = class E$ extends u {
    codeResults = [];
    query = "";
    numBlocks = 0;
    currentFile;
    conversation = [];
    apiDetails;
    contextResults = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RerankerRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: Nr,
      repeated: true
    }, {
      no: 2,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "num_blocks",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 5,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 6,
      name: "api_details",
      kind: "message",
      T: iK
    }, {
      no: 7,
      name: "file_search_results",
      kind: "message",
      T: dy,
      oneof: "context_results"
    }, {
      no: 8,
      name: "code_search_results",
      kind: "message",
      T: hb,
      oneof: "context_results"
    }]);
    static fromBinary(e, n) {
      return new E$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new E$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new E$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(E$, e, n);
    }
  };
  Q$ = class Q$ extends u {
    results = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.RerankerResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "results",
      kind: "message",
      T: Nr,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Q$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Q$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Q$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Q$, e, n);
    }
  };
  I$ = class I$ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GenerateTldrRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new I$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new I$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new I$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(I$, e, n);
    }
  };
  x$ = class x$ extends u {
    summary = "";
    all = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GenerateTldrResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "summary",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "all",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new x$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new x$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new x$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(x$, e, n);
    }
  };
  v$ = class v$ extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    codeBlocks = [];
    modelDetails;
    documentationIdentifiers = [];
    linterErrors;
    advancedCodebaseContext;
    isEval;
    requestId = "";
    desiredTokenLimit;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 8,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 14,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 15,
      name: "advanced_codebase_context",
      kind: "message",
      T: rK
    }, {
      no: 16,
      name: "is_eval",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 17,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 18,
      name: "desired_token_limit",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new v$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new v$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new v$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(v$, e, n);
    }
  };
  rK = class rK extends u {
    numResultsPerSearch = 0;
    includePattern;
    excludePattern;
    reranker = Rj.UNSPECIFIED;
    indexId;
    reasoningStep = false;
    rechunker;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AdvancedCodebaseContextOptions";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "num_results_per_search",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "include_pattern",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "exclude_pattern",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "reranker",
      kind: "enum",
      T: i.getEnumType(Rj)
    }, {
      no: 5,
      name: "index_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "reasoning_step",
      kind: "scalar",
      T: 8
    }, {
      no: 7,
      name: "rechunker",
      kind: "enum",
      T: i.getEnumType(Ite),
      opt: true
    }]);
    static fromBinary(e, n) {
      return new rK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new rK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new rK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(rK, e, n);
    }
  };
  oK = class oK extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "output",
      kind: "message",
      T: cK,
      oneof: "response"
    }, {
      no: 2,
      name: "gathering_step",
      kind: "message",
      T: AK,
      oneof: "response"
    }, {
      no: 3,
      name: "gathering_file",
      kind: "message",
      T: sK,
      oneof: "response"
    }, {
      no: 4,
      name: "reranking_step",
      kind: "message",
      T: lK,
      oneof: "response"
    }, {
      no: 5,
      name: "reranking_file",
      kind: "message",
      T: pK,
      oneof: "response"
    }, {
      no: 6,
      name: "reasoning_step",
      kind: "message",
      T: mK,
      oneof: "response"
    }, {
      no: 7,
      name: "reasoning_substep",
      kind: "message",
      T: uK,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new oK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new oK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new oK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(oK, e, n);
    }
  };
  cK = class cK extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponse.Output";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new cK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new cK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new cK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(cK, e, n);
    }
  };
  sK = class sK extends u {
    relativeWorkspacePath = "";
    range;
    stepIndex = 0;
    score = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponse.GatheringFile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: tr
    }, {
      no: 3,
      name: "step_index",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "score",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new sK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new sK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new sK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(sK, e, n);
    }
  };
  AK = class AK extends u {
    title = "";
    index = 0;
    query = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponse.GatheringStep";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "index",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new AK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new AK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new AK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(AK, e, n);
    }
  };
  lK = class lK extends u {
    title = "";
    index = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponse.RerankingStep";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "index",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new lK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(lK, e, n);
    }
  };
  pK = class pK extends u {
    relativeWorkspacePath = "";
    range;
    reason = "";
    failed = false;
    score = 0;
    stepIndex = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponse.RerankingFile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "range",
      kind: "message",
      T: tr
    }, {
      no: 3,
      name: "reason",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "failed",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "score",
      kind: "scalar",
      T: 2
    }, {
      no: 6,
      name: "step_index",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new pK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new pK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new pK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(pK, e, n);
    }
  };
  mK = class mK extends u {
    title = "";
    index = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponse.ReasoningStep";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "index",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new mK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(mK, e, n);
    }
  };
  uK = class uK extends u {
    markdownExplanation = "";
    stepIndex = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponse.ReasoningSubstep";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "markdown_explanation",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "step_index",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new uK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new uK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new uK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(uK, e, n);
    }
  };
  D$ = class D$ extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamChatContextResponseWrapped";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: oK,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new D$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new D$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new D$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(D$, e, n);
    }
  };
  pC = class pC extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    codeBlocks = [];
    modelDetails;
    documentationIdentifiers = [];
    query = "";
    codeContext;
    rerankResults = false;
    contextResults = {
      case: undefined
    };
    linterErrors;
    isBash;
    rerankResultsV2 = false;
    conversationId = "";
    canHandleFilenamesAfterLanguageIds = false;
    longContextMode = false;
    isEval = false;
    requestId = "";
    desiredMaxTokens;
    runnableCodeBlocks;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 8,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 9,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "code_context",
      kind: "message",
      T: dK
    }, {
      no: 11,
      name: "rerank_results",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "file_search_results",
      kind: "message",
      T: dy,
      oneof: "context_results"
    }, {
      no: 13,
      name: "code_search_results",
      kind: "message",
      T: hb,
      oneof: "context_results"
    }, {
      no: 14,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 15,
      name: "is_bash",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 16,
      name: "rerank_results_v2",
      kind: "scalar",
      T: 8
    }, {
      no: 17,
      name: "conversation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 18,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8
    }, {
      no: 19,
      name: "long_context_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 20,
      name: "is_eval",
      kind: "scalar",
      T: 8
    }, {
      no: 21,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 22,
      name: "desired_max_tokens",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 23,
      name: "runnable_code_blocks",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new pC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new pC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new pC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(pC, e, n);
    }
  };
  dK = class dK extends u {
    chunks = [];
    scoredChunks = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatContextRequest.CodeContext";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chunks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 2,
      name: "scored_chunks",
      kind: "message",
      T: Nr,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new dK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new dK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new dK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(dK, e, n);
    }
  };
  mC = class mC extends u {
    text = "";
    debuggingOnlyChatPrompt;
    debuggingOnlyTokenCount;
    documentCitation;
    filledPrompt;
    usedCode;
    codeLink;
    chunkIdentity;
    docsReference;
    symbolLink;
    fileLink;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatContextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "debugging_only_chat_prompt",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "debugging_only_token_count",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "document_citation",
      kind: "message",
      T: Dh
    }, {
      no: 5,
      name: "filled_prompt",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "used_code",
      kind: "message",
      T: gK
    }, {
      no: 7,
      name: "code_link",
      kind: "message",
      T: bK
    }, {
      no: 8,
      name: "chunk_identity",
      kind: "message",
      T: fK,
      opt: true
    }, {
      no: 9,
      name: "docs_reference",
      kind: "message",
      T: Rg,
      opt: true
    }, {
      no: 10,
      name: "symbol_link",
      kind: "message",
      T: $h,
      opt: true
    }, {
      no: 11,
      name: "file_link",
      kind: "message",
      T: Nh,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new mC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(mC, e, n);
    }
  };
  gK = class gK extends u {
    codeResults = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatContextResponse.UsedCode";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: Nr,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new gK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gK, e, n);
    }
  };
  bK = class bK extends u {
    relativeWorkspacePath = "";
    startLineNumber = 0;
    endLineNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatContextResponse.CodeLink";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new bK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new bK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new bK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(bK, e, n);
    }
  };
  fK = class fK extends u {
    fileName = "";
    startLine = 0;
    endLine = 0;
    text = "";
    chunkType = Yg.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatContextResponse.ChunkIdentity";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "chunk_type",
      kind: "enum",
      T: i.getEnumType(Yg)
    }]);
    static fromBinary(e, n) {
      return new fK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new fK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new fK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(fK, e, n);
    }
  };
  F$ = class F$ extends u {
    conversation = [];
    explicitContext;
    modelDetails;
    contextResults;
    rerankResults = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatDeepContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 2,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 4,
      name: "context_results",
      kind: "message",
      T: tQ
    }, {
      no: 5,
      name: "rerank_results",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new F$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new F$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new F$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(F$, e, n);
    }
  };
  $$ = class $$ extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatDeepContextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new $$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($$, e, n);
    }
  };
  hK = class hK extends u {
    docIdentifier = "";
    metadata;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DocumentationInfo";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "doc_identifier",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "metadata",
      kind: "message",
      T: IQ
    }]);
    static fromBinary(e, n) {
      return new hK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hK, e, n);
    }
  };
  N$ = class N$ extends u {
    partialDoc = {
      case: undefined
    };
    additionalDocIdentifiers = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AvailableDocsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "partial_url",
      kind: "scalar",
      T: 9,
      oneof: "partial_doc"
    }, {
      no: 2,
      name: "partial_doc_name",
      kind: "scalar",
      T: 9,
      oneof: "partial_doc"
    }, {
      no: 3,
      name: "get_all",
      kind: "scalar",
      T: 8,
      oneof: "partial_doc"
    }, {
      no: 4,
      name: "additional_doc_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new N$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new N$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new N$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(N$, e, n);
    }
  };
  G$ = class G$ extends u {
    docs = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AvailableDocsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "docs",
      kind: "message",
      T: hK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new G$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new G$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new G$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(G$, e, n);
    }
  };
  L$ = class L$ extends u {
    error = fh.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ThrowErrorCheckRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "error",
      kind: "enum",
      T: i.getEnumType(fh)
    }]);
    static fromBinary(e, n) {
      return new L$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new L$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new L$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(L$, e, n);
    }
  };
  M$ = class M$ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ThrowErrorCheckResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new M$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new M$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new M$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(M$, e, n);
    }
  };
  q$ = class q$ extends u {
    isNightly = false;
    includeLongContextModels = false;
    excludeMaxNamedModels = false;
    additionalModelNames = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AvailableModelsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "is_nightly",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "include_long_context_models",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "exclude_max_named_models",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "additional_model_names",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new q$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new q$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new q$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(q$, e, n);
    }
  };
  j$ = class j$ extends u {
    models = [];
    modelNames = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AvailableModelsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "models",
      kind: "message",
      T: yK,
      repeated: true
    }, {
      no: 1,
      name: "model_names",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new j$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new j$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new j$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(j$, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.DEGRADED = 1] = "DEGRADED";
    e[e.DISABLED = 2] = "DISABLED";
  })(Fbe ||= {});
  i.util.setEnumType(Fbe, "aiserver.v1.AvailableModelsResponse.DegradationStatus", [{
    no: 0,
    name: "DEGRADATION_STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "DEGRADATION_STATUS_DEGRADED"
  }, {
    no: 2,
    name: "DEGRADATION_STATUS_DISABLED"
  }]);
  U$ = class U$ extends u {
    primaryText = "";
    secondaryText = "";
    secondaryWarningText = false;
    icon = "";
    tertiaryText = "";
    tertiaryTextUrl = "";
    markdownContent;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AvailableModelsResponse.TooltipData";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "primary_text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "secondary_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "secondary_warning_text",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "icon",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "tertiary_text",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "tertiary_text_url",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "markdown_content",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new U$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new U$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new U$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(U$, e, n);
    }
  };
  yK = class yK extends u {
    name = "";
    defaultOn = false;
    isLongContextOnly;
    isChatOnly;
    supportsAgent;
    degradationStatus;
    price;
    tooltipData;
    tooltipDataForMaxMode;
    supportsThinking;
    supportsImages;
    supportsAutoContext;
    autoContextMaxTokens;
    autoContextExtendedMaxTokens;
    supportsMaxMode;
    supportsNonMaxMode;
    contextTokenLimit;
    contextTokenLimitForMaxMode;
    clientDisplayName;
    serverModelName;
    isRecommendedForBackgroundComposer;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AvailableModelsResponse.AvailableModel";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "default_on",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "is_long_context_only",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 4,
      name: "is_chat_only",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 5,
      name: "supports_agent",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 6,
      name: "degradation_status",
      kind: "enum",
      T: i.getEnumType(Fbe),
      opt: true
    }, {
      no: 7,
      name: "price",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 8,
      name: "tooltip_data",
      kind: "message",
      T: U$,
      opt: true
    }, {
      no: 20,
      name: "tooltip_data_for_max_mode",
      kind: "message",
      T: U$,
      opt: true
    }, {
      no: 9,
      name: "supports_thinking",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 10,
      name: "supports_images",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 11,
      name: "supports_auto_context",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 12,
      name: "auto_context_max_tokens",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 13,
      name: "auto_context_extended_max_tokens",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 14,
      name: "supports_max_mode",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 19,
      name: "supports_non_max_mode",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 15,
      name: "context_token_limit",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 16,
      name: "context_token_limit_for_max_mode",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 17,
      name: "client_display_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 18,
      name: "server_model_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 21,
      name: "is_recommended_for_background_composer",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new yK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yK, e, n);
    }
  };
  S$ = class S$ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ServerTimeRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new S$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new S$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new S$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(S$, e, n);
    }
  };
  z$ = class z$ extends u {
    receiveTimestamp = 0;
    transmitTimestamp = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ServerTimeResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "receive_timestamp",
      kind: "scalar",
      T: 1
    }, {
      no: 2,
      name: "transmit_timestamp",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new z$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new z$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new z$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(z$, e, n);
    }
  };
  uC = class uC extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.HealthCheckRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new uC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new uC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new uC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(uC, e, n);
    }
  };
  R$ = class R$ extends u {
    status = lce.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.HealthCheckResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "status",
      kind: "enum",
      T: i.getEnumType(lce)
    }]);
    static fromBinary(e, n) {
      return new R$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new R$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new R$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(R$, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.HEALTHY = 1] = "HEALTHY";
  })(lce ||= {});
  i.util.setEnumType(lce, "aiserver.v1.HealthCheckResponse.Status", [{
    no: 0,
    name: "STATUS_UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_HEALTHY"
  }]);
  H$ = class H$ extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PrivacyCheckRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new H$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new H$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new H$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(H$, e, n);
    }
  };
  Y$ = class Y$ extends u {
    isOnPrivacyPod = false;
    isGhostModeOn = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PrivacyCheckResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "is_on_privacy_pod",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "is_ghost_mode_on",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new Y$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Y$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Y$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Y$, e, n);
    }
  };
  O$ = class O$ extends u {
    timeLeft = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TimeLeftHealthCheckResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "time_left",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new O$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new O$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new O$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(O$, e, n);
    }
  };
  rC = class rC extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    query = "";
    codeBlocks = [];
    modelDetails;
    documentationIdentifiers = [];
    linterErrors;
    promptCodeBlocks = [];
    sessionId = "";
    cmdKDebugInfo;
    fastMode = false;
    originalRequest;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamGenerateRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 11,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 12,
      name: "prompt_code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 14,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 13,
      name: "cmd_k_debug_info",
      kind: "message",
      T: il
    }, {
      no: 15,
      name: "fast_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 16,
      name: "original_request",
      kind: "message",
      T: rC
    }]);
    static fromBinary(e, n) {
      return new rC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new rC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new rC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(rC, e, n);
    }
  };
  Z$ = class Z$ extends u {
    chunk = "";
    fileContext = "";
    chunkRange;
    diffString;
    customInstructions;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReviewRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chunk",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_context",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "chunk_range",
      kind: "message",
      T: ar
    }, {
      no: 4,
      name: "diff_string",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "custom_instructions",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Z$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Z$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Z$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Z$, e, n);
    }
  };
  wK = class wK extends u {
    text = "";
    type = pce.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReviewChatMessage";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "type",
      kind: "enum",
      T: i.getEnumType(pce)
    }]);
    static fromBinary(e, n) {
      return new wK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new wK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new wK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(wK, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.HUMAN = 1] = "HUMAN";
    e[e.AI = 2] = "AI";
  })(pce ||= {});
  i.util.setEnumType(pce, "aiserver.v1.ReviewChatMessage.ReviewChatMessageType", [{
    no: 0,
    name: "REVIEW_CHAT_MESSAGE_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "REVIEW_CHAT_MESSAGE_TYPE_HUMAN"
  }, {
    no: 2,
    name: "REVIEW_CHAT_MESSAGE_TYPE_AI"
  }]);
  J$ = class J$ extends u {
    chunk = "";
    fileContext = "";
    chunkRange;
    messages = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReviewChatRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chunk",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_context",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "chunk_range",
      kind: "message",
      T: ar
    }, {
      no: 4,
      name: "messages",
      kind: "message",
      T: wK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new J$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new J$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new J$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(J$, e, n);
    }
  };
  K$ = class K$ extends u {
    text = "";
    shouldResolve;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReviewChatResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "should_resolve",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new K$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new K$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new K$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(K$, e, n);
    }
  };
  BK = class BK extends u {
    id = "";
    startLine;
    endLine;
    description;
    severity;
    tldr;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReviewBug";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "description",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "severity",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 6,
      name: "tldr",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new BK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new BK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new BK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(BK, e, n);
    }
  };
  P$ = class P$ extends u {
    text = "";
    prompt;
    tldr;
    isBug;
    bugs = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReviewResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "tldr",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "is_bug",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 5,
      name: "bugs",
      kind: "message",
      T: BK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new P$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new P$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new P$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(P$, e, n);
    }
  };
  T$ = class T$ extends u {
    currentFile;
    conversation = [];
    explicitContext;
    modelDetails;
    isCmdI = false;
    summary;
    summaryUpUntilIndex;
    shouldUseTurboDebugPrompt;
    editSelection;
    files = [];
    clickedCodeBlockContents;
    isAnOptimisticRequestForCachingAndLinting;
    specificInstructions;
    useFastApply = false;
    fastApplyModelType = mce.UNSPECIFIED;
    useChunkSpeculationForLongFiles;
    parentRequestId;
    source;
    isReapply;
    willingToPayExtraForSpeed;
    attemptNumber;
    shouldThrowTimeoutError;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SlashEditRequest";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 3,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 8,
      name: "is_cmd_i",
      kind: "scalar",
      T: 8
    }, {
      no: 11,
      name: "summary",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 12,
      name: "summary_up_until_index",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 13,
      name: "should_use_turbo_debug_prompt",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 14,
      name: "edit_selection",
      kind: "message",
      T: ar,
      opt: true
    }, {
      no: 15,
      name: "files",
      kind: "message",
      T: xa,
      repeated: true
    }, {
      no: 16,
      name: "clicked_code_block_contents",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 17,
      name: "is_an_optimistic_request_for_caching_and_linting",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 18,
      name: "specific_instructions",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 19,
      name: "use_fast_apply",
      kind: "scalar",
      T: 8
    }, {
      no: 20,
      name: "fast_apply_model_type",
      kind: "enum",
      T: i.getEnumType(mce)
    }, {
      no: 25,
      name: "use_chunk_speculation_for_long_files",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 26,
      name: "parent_request_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 27,
      name: "source",
      kind: "enum",
      T: i.getEnumType(O8),
      opt: true
    }, {
      no: 28,
      name: "is_reapply",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 29,
      name: "willing_to_pay_extra_for_speed",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 30,
      name: "attempt_number",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 31,
      name: "should_throw_timeout_error",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new T$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new T$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new T$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(T$, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.DEFAULT = 1] = "DEFAULT";
    e[e.DEEPSEEK = 2] = "DEEPSEEK";
    e[e.SONNET = 3] = "SONNET";
    e[e.OPUS_DIFF = 4] = "OPUS_DIFF";
    e[e.SMART_REWRITE = 5] = "SMART_REWRITE";
    e[e.GPT4 = 6] = "GPT4";
    e[e.GPT4_NOSPEC = 7] = "GPT4_NOSPEC";
    e[e.SMART_REWRITE_NOSPEC = 8] = "SMART_REWRITE_NOSPEC";
    e[e.OPUS = 9] = "OPUS";
    e[e.HAIKU = 10] = "HAIKU";
    e[e.GPT4O_NOSPEC = 11] = "GPT4O_NOSPEC";
    e[e.GPT4O_DIFF = 12] = "GPT4O_DIFF";
    e[e.CODESTRAL_REWRITE = 13] = "CODESTRAL_REWRITE";
    e[e.DEEPSEEK_33B = 14] = "DEEPSEEK_33B";
    e[e.SONNET_35_DIFF = 15] = "SONNET_35_DIFF";
    e[e.SONNET_35_REWRITE = 16] = "SONNET_35_REWRITE";
    e[e.PROMPTED_DEEPSEEK_V2 = 17] = "PROMPTED_DEEPSEEK_V2";
    e[e.CODESTRAL_REWRITE_OLD = 18] = "CODESTRAL_REWRITE_OLD";
    e[e.CODESTRAL_REWRITE_FP16 = 19] = "CODESTRAL_REWRITE_FP16";
    e[e.DEEPSEEK_33B_V2 = 20] = "DEEPSEEK_33B_V2";
    e[e.CODESTRAL_V4 = 21] = "CODESTRAL_V4";
    e[e.CODESTRAL_V5 = 22] = "CODESTRAL_V5";
    e[e.CODESTRAL_V6 = 23] = "CODESTRAL_V6";
    e[e.CODESTRAL_V7 = 24] = "CODESTRAL_V7";
  })(mce ||= {});
  i.util.setEnumType(mce, "aiserver.v1.SlashEditRequest.FastApplyModelType", [{
    no: 0,
    name: "FAST_APPLY_MODEL_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FAST_APPLY_MODEL_TYPE_DEFAULT"
  }, {
    no: 2,
    name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK"
  }, {
    no: 3,
    name: "FAST_APPLY_MODEL_TYPE_SONNET"
  }, {
    no: 4,
    name: "FAST_APPLY_MODEL_TYPE_OPUS_DIFF"
  }, {
    no: 5,
    name: "FAST_APPLY_MODEL_TYPE_SMART_REWRITE"
  }, {
    no: 6,
    name: "FAST_APPLY_MODEL_TYPE_GPT4"
  }, {
    no: 7,
    name: "FAST_APPLY_MODEL_TYPE_GPT4_NOSPEC"
  }, {
    no: 8,
    name: "FAST_APPLY_MODEL_TYPE_SMART_REWRITE_NOSPEC"
  }, {
    no: 9,
    name: "FAST_APPLY_MODEL_TYPE_OPUS"
  }, {
    no: 10,
    name: "FAST_APPLY_MODEL_TYPE_HAIKU"
  }, {
    no: 11,
    name: "FAST_APPLY_MODEL_TYPE_GPT4O_NOSPEC"
  }, {
    no: 12,
    name: "FAST_APPLY_MODEL_TYPE_GPT4O_DIFF"
  }, {
    no: 13,
    name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE"
  }, {
    no: 14,
    name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK_33B"
  }, {
    no: 15,
    name: "FAST_APPLY_MODEL_TYPE_SONNET_35_DIFF"
  }, {
    no: 16,
    name: "FAST_APPLY_MODEL_TYPE_SONNET_35_REWRITE"
  }, {
    no: 17,
    name: "FAST_APPLY_MODEL_TYPE_PROMPTED_DEEPSEEK_V2"
  }, {
    no: 18,
    name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE_OLD"
  }, {
    no: 19,
    name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_REWRITE_FP16"
  }, {
    no: 20,
    name: "FAST_APPLY_MODEL_TYPE_DEEPSEEK_33B_V2"
  }, {
    no: 21,
    name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V4"
  }, {
    no: 22,
    name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V5"
  }, {
    no: 23,
    name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V6"
  }, {
    no: 24,
    name: "FAST_APPLY_MODEL_TYPE_CODESTRAL_V7"
  }]);
  W$ = class W$ extends u {
    cmdKResponse;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SlashEditResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "cmd_k_response",
      kind: "message",
      T: my
    }]);
    static fromBinary(e, n) {
      return new W$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new W$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new W$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(W$, e, n);
    }
  };
  X$ = class X$ extends u {
    originalLines = [];
    newLines = [];
    relativeWorkspacePath = "";
    range;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SlashEditPreviousEdit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "original_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "new_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "range",
      kind: "message",
      T: ar
    }]);
    static fromBinary(e, n) {
      return new X$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new X$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new X$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(X$, e, n);
    }
  };
  V$ = class V$ extends u {
    conversation = [];
    modelDetails;
    previousEdits = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SlashEditFollowUpWithPreviousEditsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 3,
      name: "previous_edits",
      kind: "message",
      T: X$,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new V$().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new V$().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new V$().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(V$, e, n);
    }
  };
  eN = class eN extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chat",
      kind: "message",
      T: _K,
      oneof: "response"
    }, {
      no: 2,
      name: "edits_to_update",
      kind: "message",
      T: CK,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new eN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new eN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new eN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(eN, e, n);
    }
  };
  _K = class _K extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse.Chat";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new _K().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _K().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _K().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_K, e, n);
    }
  };
  CK = class CK extends u {
    previousEdits = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamSlashEditFollowUpWithPreviousEditsResponse.EditsToUpdate";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "previous_edits",
      kind: "message",
      T: X$,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new CK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new CK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new CK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(CK, e, n);
    }
  };
  nN = class nN extends u {
    currentFile;
    repositories = [];
    explicitContext;
    workspaceRootPath;
    query = "";
    codeBlocks = [];
    modelDetails;
    documentationIdentifiers = [];
    linterErrors;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamFastEditRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 11,
      name: "linter_errors",
      kind: "message",
      T: Si
    }]);
    static fromBinary(e, n) {
      return new nN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new nN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new nN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(nN, e, n);
    }
  };
  tN = class tN extends u {
    lineNumber = 0;
    replaceNumLines = 0;
    editUuid = "";
    done;
    newLine;
    resetNewLines = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamFastEditResponse";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "replace_num_lines",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "edit_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "done",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 6,
      name: "new_line",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 7,
      name: "reset_new_lines",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new tN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new tN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new tN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(tN, e, n);
    }
  };
  uy = class uy extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    query = "";
    codeBlocks = [];
    modelDetails;
    documentationIdentifiers = [];
    linterErrors;
    promptCodeBlocks = [];
    sessionId = "";
    cmdKDebugInfo;
    fastMode = false;
    originalRequest;
    images = [];
    links = [];
    rules = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamEditRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 11,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 12,
      name: "prompt_code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 14,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 13,
      name: "cmd_k_debug_info",
      kind: "message",
      T: il
    }, {
      no: 15,
      name: "fast_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 16,
      name: "original_request",
      kind: "message",
      T: uy
    }, {
      no: 17,
      name: "images",
      kind: "message",
      T: mc,
      repeated: true
    }, {
      no: 18,
      name: "links",
      kind: "message",
      T: jg,
      repeated: true
    }, {
      no: 19,
      name: "rules",
      kind: "message",
      T: Pc,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new uy().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new uy().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new uy().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(uy, e, n);
    }
  };
  aN = class aN extends u {
    req;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PreloadEditRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "req",
      kind: "message",
      T: uy
    }]);
    static fromBinary(e, n) {
      return new aN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new aN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new aN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(aN, e, n);
    }
  };
  iN = class iN extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PreloadEditResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new iN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new iN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new iN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(iN, e, n);
    }
  };
  rN = class rN extends u {
    chunksToAnalyze = [];
    explicitContext;
    workspaceRootPath;
    modelDetails;
    dismissedBugs = [];
    activeBugs = [];
    lintRules = [];
    clients = [];
    forceEnableDiscriminators = [];
    forceDisableDiscriminators = [];
    forceEnableGenerators = [];
    forceDisableGenerators = [];
    version = 0;
    discriminatorOptions;
    debugMode = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiLintBugRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chunks_to_analyze",
      kind: "message",
      T: oN,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 10,
      name: "dismissed_bugs",
      kind: "message",
      T: fb,
      repeated: true
    }, {
      no: 11,
      name: "active_bugs",
      kind: "message",
      T: fb,
      repeated: true
    }, {
      no: 12,
      name: "lint_rules",
      kind: "message",
      T: Z8,
      repeated: true
    }, {
      no: 14,
      name: "clients",
      kind: "message",
      T: kK,
      repeated: true
    }, {
      no: 17,
      name: "force_enable_discriminators",
      kind: "enum",
      T: i.getEnumType(nC),
      repeated: true
    }, {
      no: 18,
      name: "force_disable_discriminators",
      kind: "enum",
      T: i.getEnumType(nC),
      repeated: true
    }, {
      no: 19,
      name: "force_enable_generators",
      kind: "enum",
      T: i.getEnumType(tC),
      repeated: true
    }, {
      no: 20,
      name: "force_disable_generators",
      kind: "enum",
      T: i.getEnumType(tC),
      repeated: true
    }, {
      no: 21,
      name: "version",
      kind: "scalar",
      T: 5
    }, {
      no: 15,
      name: "discriminator_options",
      kind: "message",
      T: EK,
      opt: true
    }, {
      no: 16,
      name: "debug_mode",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new rN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new rN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new rN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(rN, e, n);
    }
  };
  oN = class oN extends u {
    relativeWorkspacePath = "";
    startLineNumber = 0;
    lines = [];
    contextLinesBefore = [];
    contextLinesAfter = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiLintBugRequest.CodeChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "context_lines_before",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 5,
      name: "context_lines_after",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new oN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new oN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new oN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(oN, e, n);
    }
  };
  kK = class kK extends u {
    chunks = [];
    referredStartLines = [];
    referredEndLines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiLintBugRequest.CodeChunkList";
    static fields = i.util.newFieldList(() => [{
      no: 13,
      name: "chunks",
      kind: "message",
      T: oN,
      repeated: true
    }, {
      no: 14,
      name: "referred_start_lines",
      kind: "scalar",
      T: 5,
      repeated: true
    }, {
      no: 15,
      name: "referred_end_lines",
      kind: "scalar",
      T: 5,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new kK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kK, e, n);
    }
  };
  EK = class EK extends u {
    specificRules = false;
    compileErrors = false;
    changeBehavior = false;
    matchCode = false;
    relevance = false;
    userAwareness = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiLintBugRequest.DiscriminatorOptions";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "specific_rules",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "compile_errors",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "change_behavior",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "match_code",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "relevance",
      kind: "scalar",
      T: 8
    }, {
      no: 6,
      name: "user_awareness",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new EK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new EK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new EK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(EK, e, n);
    }
  };
  cN = class cN extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiLintBugResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug",
      kind: "message",
      T: fb,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new cN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new cN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new cN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(cN, e, n);
    }
  };
  sN = class sN extends u {
    uuid = "";
    userAction = "";
    debugMode = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LogUserLintReplyRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_action",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "debug_mode",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new sN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new sN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new sN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(sN, e, n);
    }
  };
  AN = class AN extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LogUserLintReplyResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new AN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new AN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new AN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(AN, e, n);
    }
  };
  lN = class lN extends u {
    bug;
    userFeedback = uce.UNSPECIFIED;
    userFeedbackDetails = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LogLinterExplicitUserFeedbackRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug",
      kind: "message",
      T: fb
    }, {
      no: 3,
      name: "user_feedback",
      kind: "enum",
      T: i.getEnumType(uce)
    }, {
      no: 4,
      name: "user_feedback_details",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new lN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(lN, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.CORRECT = 1] = "CORRECT";
    e[e.INCORRECT = 2] = "INCORRECT";
    e[e.OTHER = 3] = "OTHER";
  })(uce ||= {});
  i.util.setEnumType(uce, "aiserver.v1.LogLinterExplicitUserFeedbackRequest.LinterUserFeedback", [{
    no: 0,
    name: "LINTER_USER_FEEDBACK_UNSPECIFIED"
  }, {
    no: 1,
    name: "LINTER_USER_FEEDBACK_CORRECT"
  }, {
    no: 2,
    name: "LINTER_USER_FEEDBACK_INCORRECT"
  }, {
    no: 3,
    name: "LINTER_USER_FEEDBACK_OTHER"
  }]);
  pN = class pN extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LogLinterExplicitUserFeedbackResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new pN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new pN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new pN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(pN, e, n);
    }
  };
  mN = class mN extends u {
    currentRules = "";
    dismissedBug = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamNewRuleRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_rules",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "dismissed_bug",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new mN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(mN, e, n);
    }
  };
  uN = class uN extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    query = "";
    codeBlocks = [];
    sessionId = "";
    modelDetails;
    documentationIdentifiers = [];
    linterErrors;
    promptCodeBlocks = [];
    fastMode = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamGPTFourEditRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 14,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 11,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 12,
      name: "prompt_code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 13,
      name: "fast_mode",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new uN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new uN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new uN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(uN, e, n);
    }
  };
  QK = class QK extends u {
    id = "";
    role = "";
    content = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CursorHelpConversationMessage";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "role",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "content",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new QK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new QK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new QK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(QK, e, n);
    }
  };
  dN = class dN extends u {
    messages = [];
    userOs = "";
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiCursorHelpRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "messages",
      kind: "message",
      T: QK,
      repeated: true
    }, {
      no: 2,
      name: "user_os",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new dN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new dN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new dN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(dN, e, n);
    }
  };
  gN = class gN extends u {
    text = "";
    actions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiCursorHelpResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "actions",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new gN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gN, e, n);
    }
  };
  bN = class bN extends u {
    currentCommand = "";
    commandHistory = [];
    modelName;
    fileDiffHistories = [];
    gitDiff;
    commitHistory = [];
    pastResults = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamTerminalAutocompleteRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_command",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "command_history",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "model_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "file_diff_histories",
      kind: "message",
      T: Fo,
      repeated: true
    }, {
      no: 5,
      name: "git_diff",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "commit_history",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 7,
      name: "past_results",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new bN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new bN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new bN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(bN, e, n);
    }
  };
  fN = class fN extends u {
    range;
    content = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PseudocodeTarget";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "range",
      kind: "message",
      T: tr
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new fN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new fN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new fN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(fN, e, n);
    }
  };
  hN = class hN extends u {
    currentFile;
    target;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamPseudocodeGeneratorRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "target",
      kind: "message",
      T: fN
    }]);
    static fromBinary(e, n) {
      return new hN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hN, e, n);
    }
  };
  yN = class yN extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamPseudocodeGeneratorResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new yN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yN, e, n);
    }
  };
  wN = class wN extends u {
    target;
    pseudocode = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamPseudocodeMapperRequest";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "target",
      kind: "message",
      T: fN
    }, {
      no: 1,
      name: "pseudocode",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new wN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new wN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new wN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(wN, e, n);
    }
  };
  BN = class BN extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamPseudocodeMapperResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new BN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new BN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new BN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(BN, e, n);
    }
  };
  _N = class _N extends u {
    text = "";
    doneStream;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamTerminalAutocompleteResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "done_stream",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new _N().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _N().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _N().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_N, e, n);
    }
  };
  CN = class CN extends u {
    currentFile;
    repositories = [];
    explicitContext;
    workspaceRootPath;
    gitDiff = "";
    conversation = [];
    query = "";
    modelDetails;
    stop = "";
    importLineInDiff = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamBackgroundEditRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 3,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 4,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "git_diff",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 7,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 9,
      name: "stop",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "import_line_in_diff",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new CN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new CN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new CN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(CN, e, n);
    }
  };
  IK = class IK extends u {
    breakpoint;
    callStack = [];
    history = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DebugInfo";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "breakpoint",
      kind: "message",
      T: FK
    }, {
      no: 2,
      name: "call_stack",
      kind: "message",
      T: DK,
      repeated: true
    }, {
      no: 3,
      name: "history",
      kind: "message",
      T: ui,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new IK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new IK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new IK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(IK, e, n);
    }
  };
  xK = class xK extends u {
    name = "";
    value = "";
    type;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DebugInfo.Variable";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "value",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "type",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new xK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xK, e, n);
    }
  };
  vK = class vK extends u {
    name = "";
    variables = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DebugInfo.Scope";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "variables",
      kind: "message",
      T: xK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new vK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vK, e, n);
    }
  };
  DK = class DK extends u {
    relativeWorkspacePath = "";
    lineNumber = 0;
    functionName = "";
    scopes = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DebugInfo.CallStackFrame";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "function_name",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "scopes",
      kind: "message",
      T: vK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new DK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new DK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new DK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(DK, e, n);
    }
  };
  FK = class FK extends u {
    relativeWorkspacePath = "";
    lineNumber = 0;
    linesBeforeBreakpoint = [];
    linesAfterBreakpoint = [];
    exceptionInfo;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DebugInfo.Breakpoint";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "lines_before_breakpoint",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "lines_after_breakpoint",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 5,
      name: "exception_info",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new FK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new FK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new FK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(FK, e, n);
    }
  };
  gl = class gl extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    codeBlocks = [];
    modelDetails;
    documentationIdentifiers = [];
    requestId = "";
    linterErrors;
    summary;
    summaryUpUntilIndex;
    allowLongFileScan;
    isBash;
    conversationId = "";
    canHandleFilenamesAfterLanguageIds;
    useWeb;
    quotes = [];
    debugInfo;
    workspaceId;
    externalLinks = [];
    commitNotes = [];
    longContextMode;
    isEval;
    desiredMaxTokens;
    contextAst;
    isComposer;
    runnableCodeBlocks;
    shouldCache;
    allowModelFallbacks;
    numberOfTimesShownFallbackModelWarning;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetChatRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 8,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 9,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 11,
      name: "summary",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 12,
      name: "summary_up_until_index",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 13,
      name: "allow_long_file_scan",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 14,
      name: "is_bash",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 15,
      name: "conversation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 16,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 17,
      name: "use_web",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 18,
      name: "quotes",
      kind: "message",
      T: qg,
      repeated: true
    }, {
      no: 19,
      name: "debug_info",
      kind: "message",
      T: IK,
      opt: true
    }, {
      no: 20,
      name: "workspace_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 21,
      name: "external_links",
      kind: "message",
      T: CE,
      repeated: true
    }, {
      no: 23,
      name: "commit_notes",
      kind: "message",
      T: bh,
      repeated: true
    }, {
      no: 22,
      name: "long_context_mode",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 24,
      name: "is_eval",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 26,
      name: "desired_max_tokens",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 25,
      name: "context_ast",
      kind: "message",
      T: J8
    }, {
      no: 27,
      name: "is_composer",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 28,
      name: "runnable_code_blocks",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 29,
      name: "should_cache",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 30,
      name: "allow_model_fallbacks",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 31,
      name: "number_of_times_shown_fallback_model_warning",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new gl().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gl().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gl().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gl, e, n);
    }
  };
  kN = class kN extends u {
    conversation = [];
    allowLongFileScan;
    explicitContext;
    canHandleFilenamesAfterLanguageIds;
    modelDetails;
    linterErrors;
    documentationIdentifiers = [];
    useWeb;
    externalLinks = [];
    projectContext;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetNotepadChatRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 2,
      name: "allow_long_file_scan",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 3,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 4,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 6,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 7,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 8,
      name: "use_web",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "external_links",
      kind: "message",
      T: ol,
      repeated: true
    }, {
      no: 10,
      name: "project_context",
      kind: "message",
      T: qa,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new kN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kN, e, n);
    }
  };
  EN = class EN extends u {
    query = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentialLocsInitialQueriesRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new EN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new EN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new EN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(EN, e, n);
    }
  };
  QN = class QN extends u {
    hydeQuery = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentialLocsInitialQueriesResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "hyde_query",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new QN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new QN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new QN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(QN, e, n);
    }
  };
  IN = class IN extends u {
    file = "";
    ranges = [];
    query = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentialLocsUnderneathRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "ranges",
      kind: "message",
      T: lc,
      repeated: true
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new IN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new IN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new IN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(IN, e, n);
    }
  };
  xN = class xN extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentialLocsUnderneathResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new xN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xN, e, n);
    }
  };
  vN = class vN extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentialLocsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new vN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vN, e, n);
    }
  };
  DN = class DN extends u {
    potentialLoc = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentialLocsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "potential_loc",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new DN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new DN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new DN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(DN, e, n);
    }
  };
  yb = class yb extends u {
    conversation = [];
    allowLongFileScan;
    explicitContext;
    canHandleFilenamesAfterLanguageIds;
    modelDetails;
    linterErrors;
    documentationIdentifiers = [];
    useWeb;
    externalLinks = [];
    projectContext;
    diffsForCompressingFiles = [];
    compressEdits;
    shouldCache;
    multiFileLinterErrors = [];
    currentFile;
    recentEdits;
    useReferenceComposerDiffPrompt;
    fileDiffHistories = [];
    useNewCompressionScheme;
    additionalRankedContext = [];
    quotes = [];
    willingToPayExtraForSpeed;
    conversationId = "";
    useUnifiedChatPrompt;
    useFullInputsContext;
    isResume;
    contextBankSessionId;
    contextBankVersion;
    contextBankEncryptionKey;
    usesCodebaseResults;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetComposerChatRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 2,
      name: "allow_long_file_scan",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 3,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 4,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 5,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 6,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 7,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 8,
      name: "use_web",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "external_links",
      kind: "message",
      T: ol,
      repeated: true
    }, {
      no: 10,
      name: "project_context",
      kind: "message",
      T: qa,
      opt: true
    }, {
      no: 11,
      name: "diffs_for_compressing_files",
      kind: "message",
      T: $K,
      repeated: true
    }, {
      no: 12,
      name: "compress_edits",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 13,
      name: "should_cache",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 14,
      name: "multi_file_linter_errors",
      kind: "message",
      T: Si,
      repeated: true
    }, {
      no: 15,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 16,
      name: "recent_edits",
      kind: "message",
      T: NK,
      opt: true
    }, {
      no: 17,
      name: "use_reference_composer_diff_prompt",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 18,
      name: "file_diff_histories",
      kind: "message",
      T: Fh,
      repeated: true
    }, {
      no: 19,
      name: "use_new_compression_scheme",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 20,
      name: "additional_ranked_context",
      kind: "message",
      T: vh,
      repeated: true
    }, {
      no: 21,
      name: "quotes",
      kind: "message",
      T: qg,
      repeated: true
    }, {
      no: 22,
      name: "willing_to_pay_extra_for_speed",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 23,
      name: "conversation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 24,
      name: "use_unified_chat_prompt",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 25,
      name: "use_full_inputs_context",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 26,
      name: "is_resume",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 27,
      name: "context_bank_session_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 28,
      name: "context_bank_version",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 31,
      name: "context_bank_encryption_key",
      kind: "scalar",
      T: 12,
      opt: true
    }, {
      no: 29,
      name: "uses_codebase_results",
      kind: "message",
      T: hb
    }]);
    static fromBinary(e, n) {
      return new yb().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yb().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yb().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yb, e, n);
    }
  };
  $K = class $K extends u {
    relativeWorkspacePath = "";
    redRanges = [];
    redRangesReversed = [];
    startHash = "";
    endHash = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetComposerChatRequest.RedDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "red_ranges",
      kind: "message",
      T: lc,
      repeated: true
    }, {
      no: 3,
      name: "red_ranges_reversed",
      kind: "message",
      T: lc,
      repeated: true
    }, {
      no: 4,
      name: "start_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "end_hash",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new $K().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $K().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $K().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($K, e, n);
    }
  };
  NK = class NK extends u {
    codeBlockInfo = [];
    finalFileValues = [];
    editsBelongToComposerGenerationUuid;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetComposerChatRequest.RecentEdits";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "code_block_info",
      kind: "message",
      T: GK,
      repeated: true
    }, {
      no: 2,
      name: "final_file_values",
      kind: "message",
      T: LK,
      repeated: true
    }, {
      no: 3,
      name: "edits_belong_to_composer_generation_uuid",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new NK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new NK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new NK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(NK, e, n);
    }
  };
  GK = class GK extends u {
    relativeWorkspacePath = "";
    contentBefore;
    contentAfter;
    generationUuid;
    version;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetComposerChatRequest.RecentEdits.CodeBlockInfo";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "content_before",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "content_after",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "generation_uuid",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "version",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new GK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new GK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new GK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(GK, e, n);
    }
  };
  LK = class LK extends u {
    relativeWorkspacePath = "";
    content = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetComposerChatRequest.RecentEdits.FileInfo";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "content",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new LK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new LK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new LK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(LK, e, n);
    }
  };
  Toe = class Toe extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    codeBlocks = [];
    modelDetails;
    documentationIdentifiers = [];
    query = "";
    codeContext;
    rerankResults = false;
    contextResults = {
      case: undefined
    };
    linterErrors;
    isBash;
    rerankResultsV2 = false;
    conversationId = "";
    canHandleFilenamesAfterLanguageIds = false;
    longContextMode = false;
    isEval = false;
    requestId = "";
    desiredMaxTokens;
    runnableCodeBlocks;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamComposerContextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 7,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 8,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 9,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "code_context",
      kind: "message",
      T: MK
    }, {
      no: 11,
      name: "rerank_results",
      kind: "scalar",
      T: 8
    }, {
      no: 12,
      name: "file_search_results",
      kind: "message",
      T: dy,
      oneof: "context_results"
    }, {
      no: 13,
      name: "code_search_results",
      kind: "message",
      T: hb,
      oneof: "context_results"
    }, {
      no: 14,
      name: "linter_errors",
      kind: "message",
      T: Si
    }, {
      no: 15,
      name: "is_bash",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 16,
      name: "rerank_results_v2",
      kind: "scalar",
      T: 8
    }, {
      no: 17,
      name: "conversation_id",
      kind: "scalar",
      T: 9
    }, {
      no: 18,
      name: "can_handle_filenames_after_language_ids",
      kind: "scalar",
      T: 8
    }, {
      no: 19,
      name: "long_context_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 20,
      name: "is_eval",
      kind: "scalar",
      T: 8
    }, {
      no: 21,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 22,
      name: "desired_max_tokens",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 23,
      name: "runnable_code_blocks",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Toe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Toe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Toe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Toe, e, n);
    }
  };
  MK = class MK extends u {
    chunks = [];
    scoredChunks = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamComposerContextRequest.CodeContext";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "chunks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 2,
      name: "scored_chunks",
      kind: "message",
      T: Nr,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new MK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new MK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new MK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(MK, e, n);
    }
  };
  FN = class FN extends u {
    usageEventDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckUsageBasedPriceRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "usage_event_details",
      kind: "message",
      T: qh
    }]);
    static fromBinary(e, n) {
      return new FN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new FN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new FN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(FN, e, n);
    }
  };
  $N = class $N extends u {
    markdownResponse = "";
    cents = 0;
    priceId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckUsageBasedPriceResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "markdown_response",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cents",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "price_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new $N().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $N().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $N().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($N, e, n);
    }
  };
  NN = class NN extends u {
    origRequestId = "";
    modelDetails;
    usageUuid = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckQueuePositionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "orig_request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 3,
      name: "usage_uuid",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new NN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new NN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new NN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(NN, e, n);
    }
  };
  GN = class GN extends u {
    position = 0;
    secondsLeftToWait;
    newQueuePosition;
    hitHardLimit = false;
    couldEnableUsageBasedPricingToSkip = false;
    usageEventDetails;
    customLink;
    modelForSlowPoolNudgeData;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckQueuePositionResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "position",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "seconds_left_to_wait",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 7,
      name: "new_queue_position",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 3,
      name: "hit_hard_limit",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "could_enable_usage_based_pricing_to_skip",
      kind: "scalar",
      T: 8
    }, {
      no: 5,
      name: "usage_event_details",
      kind: "message",
      T: qh
    }, {
      no: 6,
      name: "custom_link",
      kind: "message",
      T: qK
    }, {
      no: 8,
      name: "model_for_slow_pool_nudge_data",
      kind: "message",
      T: jK,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new GN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new GN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new GN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(GN, e, n);
    }
  };
  qK = class qK extends u {
    address = "";
    message = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckQueuePositionResponse.CustomLink";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "address",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new qK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qK, e, n);
    }
  };
  jK = class jK extends u {
    model = "";
    message = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckQueuePositionResponse.ModelForSlowPoolNudgeData";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "message",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new jK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new jK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new jK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(jK, e, n);
    }
  };
  LN = class LN extends u {
    fileContent = "";
    languageId = "";
    commandId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IsolatedTreesitterRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_content",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "language_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "command_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new LN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new LN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new LN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(LN, e, n);
    }
  };
  MN = class MN extends u {
    items = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IsolatedTreesitterResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "items",
      kind: "message",
      T: UK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new MN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new MN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new MN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(MN, e, n);
    }
  };
  qN = class qN extends u {
    row = 0;
    column = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IsolatedTreesitterResponse.TreeSitterPosition";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "row",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "column",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new qN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qN, e, n);
    }
  };
  UK = class UK extends u {
    symbolName = "";
    startPosition;
    endPosition;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.IsolatedTreesitterResponse.TreesitterSymbolNameItem";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "symbol_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_position",
      kind: "message",
      T: qN,
      opt: true
    }, {
      no: 3,
      name: "end_position",
      kind: "message",
      T: qN,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new UK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new UK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new UK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(UK, e, n);
    }
  };
  jN = class jN extends u {
    query = "";
    answerPlaceholder = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetSimplePromptRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "answer_placeholder",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new jN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new jN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new jN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(jN, e, n);
    }
  };
  UN = class UN extends u {
    result = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetSimplePromptResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "result",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new UN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new UN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new UN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(UN, e, n);
    }
  };
  SN = class SN extends u {
    query = "";
    modelName = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetPassthroughPromptRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_name",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new SN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new SN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new SN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(SN, e, n);
    }
  };
  zN = class zN extends u {
    result = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetPassthroughPromptResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "result",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new zN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zN, e, n);
    }
  };
  RN = class RN extends u {
    didFit = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckLongFilesFitResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "did_fit",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new RN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new RN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new RN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(RN, e, n);
    }
  };
  HN = class HN extends u {
    promptType = dce.UNSPECIFIED;
    currentFile;
    query = "";
    bucketId = "";
    queryStrategy = "";
    tokenLimit = 0;
    rerankingStrategy = gce.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetEvaluationPromptRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "prompt_type",
      kind: "enum",
      T: i.getEnumType(dce)
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 3,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "bucket_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "query_strategy",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "token_limit",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "reranking_strategy",
      kind: "enum",
      T: i.getEnumType(gce)
    }]);
    static fromBinary(e, n) {
      return new HN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new HN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new HN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(HN, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.GENERATE = 1] = "GENERATE";
    e[e.CHAT = 2] = "CHAT";
  })(dce ||= {});
  i.util.setEnumType(dce, "aiserver.v1.GetEvaluationPromptRequest.EvaluationPromptType", [{
    no: 0,
    name: "EVALUATION_PROMPT_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "EVALUATION_PROMPT_TYPE_GENERATE"
  }, {
    no: 2,
    name: "EVALUATION_PROMPT_TYPE_CHAT"
  }]);
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.DISTANCE_ONLY = 1] = "DISTANCE_ONLY";
    e[e.GPT4_RELEVANCE = 2] = "GPT4_RELEVANCE";
  })(gce ||= {});
  i.util.setEnumType(gce, "aiserver.v1.GetEvaluationPromptRequest.RerankingStrategy", [{
    no: 0,
    name: "RERANKING_STRATEGY_UNSPECIFIED"
  }, {
    no: 1,
    name: "RERANKING_STRATEGY_DISTANCE_ONLY"
  }, {
    no: 2,
    name: "RERANKING_STRATEGY_GPT4_RELEVANCE"
  }]);
  YN = class YN extends u {
    prompt = "";
    tokenCount = 0;
    estimatedTokenCount = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetEvaluationPromptResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "token_count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "estimated_token_count",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new YN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new YN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new YN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(YN, e, n);
    }
  };
  ON = class ON extends u {
    currentFile;
    prompt = "";
    repositories = [];
    explicitContext;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamInlineEditsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "prompt",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }]);
    static fromBinary(e, n) {
      return new ON().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ON().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ON().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ON, e, n);
    }
  };
  ZN = class ZN extends u {
    line = "";
    debuggingOnlyPrompt;
    debuggingOnlyTokenCount;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamInlineEditsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "line",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "debugging_only_prompt",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "debugging_only_token_count",
      kind: "scalar",
      T: 5,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new ZN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ZN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ZN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ZN, e, n);
    }
  };
  JN = class JN extends u {
    didSummarize = false;
    upUntilIndex = 0;
    summary = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SummarizeConversationResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "did_summarize",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "up_until_index",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "summary",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new JN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new JN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new JN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(JN, e, n);
    }
  };
  KN = class KN extends u {
    conversation = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetChatTitleRequest";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new KN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new KN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new KN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(KN, e, n);
    }
  };
  PN = class PN extends u {
    title = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetChatTitleResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "title",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new PN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new PN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new PN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(PN, e, n);
    }
  };
  Woe = class Woe extends u {
    prompt = "";
    tokenCount = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetChatPromptResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "prompt",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "token_count",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new Woe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Woe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Woe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Woe, e, n);
    }
  };
  SK = class SK extends u {
    serverStartTime = 0;
    serverFirstTokenTime = 0;
    serverRequestSentTime = 0;
    serverEndTime = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ServerTimingInfo";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "server_start_time",
      kind: "scalar",
      T: 1
    }, {
      no: 2,
      name: "server_first_token_time",
      kind: "scalar",
      T: 1
    }, {
      no: 3,
      name: "server_request_sent_time",
      kind: "scalar",
      T: 1
    }, {
      no: 4,
      name: "server_end_time",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new SK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new SK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new SK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(SK, e, n);
    }
  };
  Xc = class Xc extends u {
    text = "";
    serverBubbleId;
    debuggingOnlyChatPrompt;
    debuggingOnlyTokenCount;
    documentCitation;
    filledPrompt;
    isBigFile;
    intermediateText;
    isUsingSlowRequest;
    chunkIdentity;
    docsReference;
    webCitation;
    statusUpdates;
    timingInfo;
    symbolLink;
    fileLink;
    conversationSummary;
    serviceStatusUpdate;
    usedCode;
    stopUsingDsv3AgenticModel;
    usageUuid;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 22,
      name: "server_bubble_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "debugging_only_chat_prompt",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "debugging_only_token_count",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 4,
      name: "document_citation",
      kind: "message",
      T: Dh
    }, {
      no: 5,
      name: "filled_prompt",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "is_big_file",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 7,
      name: "intermediate_text",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "is_using_slow_request",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 8,
      name: "chunk_identity",
      kind: "message",
      T: RK,
      opt: true
    }, {
      no: 9,
      name: "docs_reference",
      kind: "message",
      T: Rg,
      opt: true
    }, {
      no: 11,
      name: "web_citation",
      kind: "message",
      T: l_,
      opt: true
    }, {
      no: 12,
      name: "status_updates",
      kind: "message",
      T: p_,
      opt: true
    }, {
      no: 13,
      name: "timing_info",
      kind: "message",
      T: SK,
      opt: true
    }, {
      no: 14,
      name: "symbol_link",
      kind: "message",
      T: $h,
      opt: true
    }, {
      no: 15,
      name: "file_link",
      kind: "message",
      T: Nh,
      opt: true
    }, {
      no: 16,
      name: "conversation_summary",
      kind: "message",
      T: Ks,
      opt: true
    }, {
      no: 17,
      name: "service_status_update",
      kind: "message",
      T: m_,
      opt: true
    }, {
      no: 18,
      name: "used_code",
      kind: "message",
      T: zK,
      opt: true
    }, {
      no: 26,
      name: "stop_using_dsv3_agentic_model",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 27,
      name: "usage_uuid",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Xc().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Xc().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Xc().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Xc, e, n);
    }
  };
  zK = class zK extends u {
    codeResults = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatResponse.UsedCode";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "code_results",
      kind: "message",
      T: Nr,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new zK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zK, e, n);
    }
  };
  RK = class RK extends u {
    fileName = "";
    startLine = 0;
    endLine = 0;
    text = "";
    chunkType = Yg.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatResponse.ChunkIdentity";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "chunk_type",
      kind: "enum",
      T: i.getEnumType(Yg)
    }]);
    static fromBinary(e, n) {
      return new RK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new RK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new RK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(RK, e, n);
    }
  };
  TN = class TN extends u {
    didWarmCache = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.WarmComposerCacheResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "did_warm_cache",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new TN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new TN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new TN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(TN, e, n);
    }
  };
  WN = class WN extends u {
    request;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.WarmChatCacheRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request",
      kind: "message",
      T: gl
    }]);
    static fromBinary(e, n) {
      return new WN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new WN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new WN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(WN, e, n);
    }
  };
  XN = class XN extends u {
    didWarmCache = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.WarmChatCacheResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "did_warm_cache",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new XN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new XN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new XN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(XN, e, n);
    }
  };
  HK = class HK extends u {
    startLine = 0;
    lines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SurroundingLines";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new HK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new HK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new HK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(HK, e, n);
    }
  };
  VN = class VN extends u {
    fileIdentifier;
    cursorPosition;
    surroundingLines;
    explicitContext;
    suggestionsFromEditor = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetCompletionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_identifier",
      kind: "message",
      T: OK
    }, {
      no: 2,
      name: "cursor_position",
      kind: "message",
      T: al
    }, {
      no: 3,
      name: "surrounding_lines",
      kind: "message",
      T: HK
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "suggestions_from_editor",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new VN().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new VN().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new VN().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(VN, e, n);
    }
  };
  e4 = class e4 extends u {
    completion = "";
    score = 0;
    debuggingOnlyCompletionPrompt;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetCompletionResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "completion",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "score",
      kind: "scalar",
      T: 2
    }, {
      no: 3,
      name: "debugging_only_completion_prompt",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new e4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new e4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new e4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(e4, e, n);
    }
  };
  n4 = class n4 extends u {
    query = "";
    repositories = [];
    topK = 0;
    restrictToBuckets = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetSearchRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 3,
      name: "top_k",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "restrict_to_buckets",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new n4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new n4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new n4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(n4, e, n);
    }
  };
  YK = class YK extends u {
    repositoryRelativeWorkspacePath = "";
    fileRelativeRepositoryPath = "";
    chunk = "";
    distance = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FileSearchResult";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "repository_relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "file_relative_repository_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "chunk",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "distance",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new YK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new YK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new YK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(YK, e, n);
    }
  };
  t4 = class t4 extends u {
    results = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetSearchResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "results",
      kind: "message",
      T: YK,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new t4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new t4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new t4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(t4, e, n);
    }
  };
  OK = class OK extends u {
    projectUuid = "";
    relativePath = "";
    languageId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.UniqueFileIdentifier";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "project_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "language_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new OK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new OK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new OK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(OK, e, n);
    }
  };
  a4 = class a4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetUserInfoRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new a4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new a4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new a4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(a4, e, n);
    }
  };
  ZK = class ZK extends u {
    gpt4Requests = 0;
    gpt4MaxRequests = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.UsageData";
    static fields = i.util.newFieldList(() => [{
      no: 2,
      name: "gpt4_requests",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "gpt4_max_requests",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new ZK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ZK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ZK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ZK, e, n);
    }
  };
  i4 = class i4 extends u {
    userId = "";
    jupyterToken = "";
    usage;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetUserInfoResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "user_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "jupyter_token",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "usage",
      kind: "message",
      T: ZK
    }]);
    static fromBinary(e, n) {
      return new i4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new i4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new i4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(i4, e, n);
    }
  };
  r4 = class r4 extends u {
    bucketId = "";
    commit;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ClearAndRedoEntireBucketRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bucket_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "commit",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new r4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new r4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new r4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(r4, e, n);
    }
  };
  o4 = class o4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ClearAndRedoEntireBucketResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new o4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new o4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new o4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(o4, e, n);
    }
  };
  c4 = class c4 extends u {
    generationUuid = "";
    completion = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeCheckRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "generation_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "completion",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new c4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new c4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new c4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(c4, e, n);
    }
  };
  dC = class dC extends u {
    action = {
      case: undefined
    };
    reasoning = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeCheckResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "skip_action",
      kind: "message",
      T: JK,
      oneof: "action"
    }, {
      no: 2,
      name: "edit_action",
      kind: "message",
      T: KK,
      oneof: "action"
    }, {
      no: 3,
      name: "create_action",
      kind: "message",
      T: PK,
      oneof: "action"
    }, {
      no: 4,
      name: "run_action",
      kind: "message",
      T: TK,
      oneof: "action"
    }, {
      no: 5,
      name: "reasoning",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new dC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new dC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new dC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(dC, e, n);
    }
  };
  JK = class JK extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeCheckResponse.SkipAction";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new JK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new JK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new JK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(JK, e, n);
    }
  };
  KK = class KK extends u {
    relativeWorkspacePath = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeCheckResponse.EditAction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new KK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new KK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new KK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(KK, e, n);
    }
  };
  PK = class PK extends u {
    relativeWorkspacePath = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeCheckResponse.CreateAction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new PK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new PK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new PK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(PK, e, n);
    }
  };
  TK = class TK extends u {
    command = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeCheckResponse.RunAction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new TK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new TK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new TK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(TK, e, n);
    }
  };
  s4 = class s4 extends u {
    generationUuid = "";
    completion = "";
    action;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "generation_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "completion",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "action",
      kind: "message",
      T: dC
    }]);
    static fromBinary(e, n) {
      return new s4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new s4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new s4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(s4, e, n);
    }
  };
  WK = class WK extends u {
    event = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "update_status",
      kind: "message",
      T: XK,
      oneof: "event"
    }]);
    static fromBinary(e, n) {
      return new WK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new WK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new WK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(WK, e, n);
    }
  };
  XK = class XK extends u {
    status = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeResponse.UpdateStatus";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "status",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new XK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new XK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new XK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(XK, e, n);
    }
  };
  A4 = class A4 extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.DoThisForMeResponseWrapped";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: WK,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new A4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new A4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new A4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(A4, e, n);
    }
  };
  l4 = class l4 extends u {
    toolformerSessionId = "";
    toolResult;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatToolformerContinueRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "toolformer_session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_result",
      kind: "message",
      T: Ih
    }]);
    static fromBinary(e, n) {
      return new l4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new l4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new l4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(l4, e, n);
    }
  };
  gC = class gC extends u {
    toolformerSessionId;
    responseType = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatToolformerResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "toolformer_session_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "output",
      kind: "message",
      T: VK,
      oneof: "response_type"
    }, {
      no: 3,
      name: "tool_action",
      kind: "message",
      T: nP,
      oneof: "response_type"
    }, {
      no: 4,
      name: "thought",
      kind: "message",
      T: eP,
      oneof: "response_type"
    }]);
    static fromBinary(e, n) {
      return new gC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gC, e, n);
    }
  };
  VK = class VK extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatToolformerResponse.Output";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new VK().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new VK().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new VK().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(VK, e, n);
    }
  };
  eP = class eP extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatToolformerResponse.Thought";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new eP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new eP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new eP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(eP, e, n);
    }
  };
  nP = class nP extends u {
    userFacingText = "";
    rawModelOutput = "";
    toolCall;
    moreToCome = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamChatToolformerResponse.ToolAction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "user_facing_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "raw_model_output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: c_
    }, {
      no: 4,
      name: "more_to_come",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new nP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new nP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new nP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(nP, e, n);
    }
  };
  p4 = class p4 extends u {
    text = "";
    attachedCodeChunks = [];
    currentFile;
    repositories = [];
    explicitContext;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskInstruction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "attached_code_chunks",
      kind: "message",
      T: tP,
      repeated: true
    }, {
      no: 3,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 4,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 5,
      name: "explicit_context",
      kind: "message",
      T: wi
    }]);
    static fromBinary(e, n) {
      return new p4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new p4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new p4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(p4, e, n);
    }
  };
  tP = class tP extends u {
    relativeWorkspacePath = "";
    startLineNumber = 0;
    lines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskInstruction.CodeChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new tP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new tP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new tP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(tP, e, n);
    }
  };
  m4 = class m4 extends u {
    text = "";
    attachedCodeChunks = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskUserMessage";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "attached_code_chunks",
      kind: "message",
      T: aP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new m4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new m4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new m4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(m4, e, n);
    }
  };
  aP = class aP extends u {
    relativeWorkspacePath = "";
    startLineNumber = 0;
    lines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskUserMessage.CodeChunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new aP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new aP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new aP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(aP, e, n);
    }
  };
  u4 = class u4 extends u {
    thought = "";
    cmdKDebugInfo;
    automated = false;
    metadata;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PushAiThoughtRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "thought",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "cmd_k_debug_info",
      kind: "message",
      T: il
    }, {
      no: 3,
      name: "automated",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "metadata",
      kind: "message",
      T: iP,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new u4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new u4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new u4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(u4, e, n);
    }
  };
  iP = class iP extends u {
    event = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PushAiThoughtRequest.Metadata";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "accepted_hallucinated_function_event",
      kind: "message",
      T: rP,
      oneof: "event"
    }]);
    static fromBinary(e, n) {
      return new iP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new iP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new iP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(iP, e, n);
    }
  };
  rP = class rP extends u {
    implementationUuid = "";
    hallucinatedFunctionUuid = "";
    implementation = "";
    source = "";
    implementationReqid = "";
    planReqid = "";
    reflectionReqid = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PushAiThoughtRequest.Metadata.AcceptedHallucinatedFunctionEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "implementation_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "hallucinated_function_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "implementation",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "source",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "implementation_reqid",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "plan_reqid",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "reflection_reqid",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new rP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new rP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new rP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(rP, e, n);
    }
  };
  d4 = class d4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PushAiThoughtResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new d4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new d4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new d4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(d4, e, n);
    }
  };
  g4 = class g4 extends u {
    modelOutput = "";
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckDoableAsTaskRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new g4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new g4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new g4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(g4, e, n);
    }
  };
  b4 = class b4 extends u {
    doableAsTask = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CheckDoableAsTaskResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "doable_as_task",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new b4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new b4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new b4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(b4, e, n);
    }
  };
  f4 = class f4 extends u {
    modelDetails;
    debuggingOnlyLiveMode = false;
    interfaceAgentClientState;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InterfaceAgentInitRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 2,
      name: "debugging_only_live_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "interface_agent_client_state",
      kind: "message",
      T: aC
    }]);
    static fromBinary(e, n) {
      return new f4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new f4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new f4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(f4, e, n);
    }
  };
  h4 = class h4 extends u {
    taskUuid = "";
    humanReadableTitle = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InterfaceAgentInitResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "human_readable_title",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new h4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new h4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new h4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(h4, e, n);
    }
  };
  y4 = class y4 extends u {
    taskUuid = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamInterfaceAgentStatusRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new y4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new y4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new y4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(y4, e, n);
    }
  };
  w4 = class w4 extends u {
    status;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamInterfaceAgentStatusResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "status",
      kind: "message",
      T: iC
    }]);
    static fromBinary(e, n) {
      return new w4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new w4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new w4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(w4, e, n);
    }
  };
  B4 = class B4 extends u {
    interfaceAgentClientState;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskGetInterfaceAgentStatusRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "interface_agent_client_state",
      kind: "message",
      T: aC
    }]);
    static fromBinary(e, n) {
      return new B4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new B4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new B4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(B4, e, n);
    }
  };
  oP = class oP extends u {
    status;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskGetInterfaceAgentStatusResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "status",
      kind: "message",
      T: iC
    }]);
    static fromBinary(e, n) {
      return new oP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new oP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new oP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(oP, e, n);
    }
  };
  _4 = class _4 extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskGetInterfaceAgentStatusResponseWrapped";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "real_response",
      kind: "message",
      T: oP,
      oneof: "response"
    }, {
      no: 2,
      name: "background_task_uuid",
      kind: "scalar",
      T: 9,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new _4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_4, e, n);
    }
  };
  C4 = class C4 extends u {
    instruction;
    modelDetails;
    debuggingOnlyLiveMode = false;
    engineId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskInitRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "instruction",
      kind: "message",
      T: p4
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 3,
      name: "debugging_only_live_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "engine_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new C4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new C4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new C4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(C4, e, n);
    }
  };
  k4 = class k4 extends u {
    taskUuid = "";
    humanReadableTitle = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskInitResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "human_readable_title",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new k4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new k4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new k4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(k4, e, n);
    }
  };
  E4 = class E4 extends u {
    taskUuid = "";
    startSequenceNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamLogRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_sequence_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new E4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new E4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new E4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(E4, e, n);
    }
  };
  cP = class cP extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskLogOutput";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new cP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new cP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new cP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(cP, e, n);
    }
  };
  sP = class sP extends u {
    userFacingText = "";
    rawModelOutput = "";
    toolCall;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskLogToolAction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "user_facing_text",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "raw_model_output",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "tool_call",
      kind: "message",
      T: c_
    }]);
    static fromBinary(e, n) {
      return new sP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new sP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new sP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(sP, e, n);
    }
  };
  AP = class AP extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskLogThought";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new AP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new AP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new AP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(AP, e, n);
    }
  };
  lP = class lP extends u {
    toolResult;
    actionSequenceNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskLogToolResult";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "tool_result",
      kind: "message",
      T: Ih
    }, {
      no: 2,
      name: "action_sequence_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new lP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new lP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new lP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(lP, e, n);
    }
  };
  pP = class pP extends u {
    sequenceNumber = 0;
    isNotDone = false;
    logItem = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskLogItem";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "sequence_number",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "is_not_done",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "output",
      kind: "message",
      T: cP,
      oneof: "log_item"
    }, {
      no: 4,
      name: "tool_action",
      kind: "message",
      T: sP,
      oneof: "log_item"
    }, {
      no: 5,
      name: "thought",
      kind: "message",
      T: AP,
      oneof: "log_item"
    }, {
      no: 6,
      name: "user_message",
      kind: "message",
      T: m4,
      oneof: "log_item"
    }, {
      no: 7,
      name: "instruction",
      kind: "message",
      T: p4,
      oneof: "log_item"
    }, {
      no: 8,
      name: "tool_result",
      kind: "message",
      T: lP,
      oneof: "log_item"
    }]);
    static fromBinary(e, n) {
      return new pP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new pP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new pP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(pP, e, n);
    }
  };
  Q4 = class Q4 extends u {
    taskUuid = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskInfoRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Q4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Q4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Q4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Q4, e, n);
    }
  };
  I4 = class I4 extends u {
    taskUuid = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskPauseRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new I4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new I4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new I4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(I4, e, n);
    }
  };
  x4 = class x4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskPauseResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new x4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new x4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new x4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(x4, e, n);
    }
  };
  bC = class bC extends u {
    humanReadableTitle = "";
    taskStatus = jP.UNSPECIFIED;
    lastLogSequenceNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskInfoResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "human_readable_title",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "task_status",
      kind: "enum",
      T: i.getEnumType(jP)
    }, {
      no: 3,
      name: "last_log_sequence_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new bC().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new bC().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new bC().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(bC, e, n);
    }
  };
  v4 = class v4 extends u {
    response = {
      case: undefined
    };
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamLogResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "streamed_log_item",
      kind: "message",
      T: pP,
      oneof: "response"
    }, {
      no: 2,
      name: "info_update",
      kind: "message",
      T: mP,
      oneof: "response"
    }, {
      no: 3,
      name: "initial_task_info",
      kind: "message",
      T: bC,
      oneof: "response"
    }]);
    static fromBinary(e, n) {
      return new v4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new v4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new v4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(v4, e, n);
    }
  };
  mP = class mP extends u {
    humanReadableTitle;
    taskStatus;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskStreamLogResponse.InfoUpdate";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "human_readable_title",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "task_status",
      kind: "enum",
      T: i.getEnumType(jP),
      opt: true
    }]);
    static fromBinary(e, n) {
      return new mP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new mP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new mP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(mP, e, n);
    }
  };
  D4 = class D4 extends u {
    taskUuid = "";
    actionSequenceNumber = 0;
    toolResult;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskProvideResultRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "action_sequence_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "tool_result",
      kind: "message",
      T: Ih
    }]);
    static fromBinary(e, n) {
      return new D4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new D4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new D4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(D4, e, n);
    }
  };
  F4 = class F4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskProvideResultResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new F4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new F4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new F4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(F4, e, n);
    }
  };
  $4 = class $4 extends u {
    taskUuid = "";
    userMessage;
    wantsAttentionRightNow = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskSendMessageRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "task_uuid",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "user_message",
      kind: "message",
      T: m4
    }, {
      no: 3,
      name: "wants_attention_right_now",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new $4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($4, e, n);
    }
  };
  N4 = class N4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TaskSendMessageResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new N4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new N4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new N4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(N4, e, n);
    }
  };
  G4 = class G4 extends u {
    feedback = "";
    feedbackType = bce.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportFeedbackRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "feedback",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "feedback_type",
      kind: "enum",
      T: i.getEnumType(bce)
    }]);
    static fromBinary(e, n) {
      return new G4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new G4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new G4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(G4, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.LOW_PRIORITY = 1] = "LOW_PRIORITY";
    e[e.HIGH_PRIORITY = 2] = "HIGH_PRIORITY";
  })(bce ||= {});
  i.util.setEnumType(bce, "aiserver.v1.ReportFeedbackRequest.FeedbackType", [{
    no: 0,
    name: "FEEDBACK_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FEEDBACK_TYPE_LOW_PRIORITY"
  }, {
    no: 2,
    name: "FEEDBACK_TYPE_HIGH_PRIORITY"
  }]);
  L4 = class L4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportFeedbackResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new L4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new L4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new L4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(L4, e, n);
    }
  };
  uP = class uP extends u {
    relativePathToCursorFolder = "";
    contents = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.LogFile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_path_to_cursor_folder",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "contents",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new uP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new uP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new uP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(uP, e, n);
    }
  };
  dP = class dP extends u {
    screenshots = [];
    currentFile;
    conversation = [];
    logs = [];
    consoleLogs = "";
    cursorVersion = "";
    os = "";
    protoUrl = "";
    failingRequstId = "";
    connectionErrorRaw = "";
    debugInfo;
    connectErrorCode;
    errorDetailCode;
    errorDetailTitle;
    errorDetailDetail;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.BugContext";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "screenshots",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 3,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 4,
      name: "logs",
      kind: "message",
      T: uP,
      repeated: true
    }, {
      no: 5,
      name: "console_logs",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "cursor_version",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "os",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "proto_url",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "failing_requst_id",
      kind: "scalar",
      T: 9
    }, {
      no: 10,
      name: "connection_error_raw",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "debug_info",
      kind: "message",
      T: il
    }, {
      no: 13,
      name: "connect_error_code",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 14,
      name: "error_detail_code",
      kind: "enum",
      T: i.getEnumType(fh),
      opt: true
    }, {
      no: 15,
      name: "error_detail_title",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 16,
      name: "error_detail_detail",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new dP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new dP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new dP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(dP, e, n);
    }
  };
  M4 = class M4 extends u {
    bug = "";
    bugType = fce.UNSPECIFIED;
    context;
    contactEmail = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportBugRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "bug_type",
      kind: "enum",
      T: i.getEnumType(fce)
    }, {
      no: 3,
      name: "context",
      kind: "message",
      T: dP
    }, {
      no: 4,
      name: "contact_email",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new M4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new M4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new M4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(M4, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.LOW = 1] = "LOW";
    e[e.MEDIUM = 2] = "MEDIUM";
    e[e.URGENT = 3] = "URGENT";
    e[e.CRASH = 4] = "CRASH";
    e[e.CONNECTION_ERROR = 5] = "CONNECTION_ERROR";
    e[e.IDEA = 6] = "IDEA";
    e[e.MISC_AUTOMATIC_ERROR = 7] = "MISC_AUTOMATIC_ERROR";
  })(fce ||= {});
  i.util.setEnumType(fce, "aiserver.v1.ReportBugRequest.BugType", [{
    no: 0,
    name: "BUG_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "BUG_TYPE_LOW"
  }, {
    no: 2,
    name: "BUG_TYPE_MEDIUM"
  }, {
    no: 3,
    name: "BUG_TYPE_URGENT"
  }, {
    no: 4,
    name: "BUG_TYPE_CRASH"
  }, {
    no: 5,
    name: "BUG_TYPE_CONNECTION_ERROR"
  }, {
    no: 6,
    name: "BUG_TYPE_IDEA"
  }, {
    no: 7,
    name: "BUG_TYPE_MISC_AUTOMATIC_ERROR"
  }]);
  q4 = class q4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportBugResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new q4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new q4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new q4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(q4, e, n);
    }
  };
  j4 = class j4 extends u {
    markers = [];
    modelDetails;
    iterationNumber = 0;
    sequenceId = "";
    userInstruction = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "markers",
      kind: "message",
      T: gP,
      repeated: true
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 3,
      name: "iteration_number",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "sequence_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "user_instruction",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new j4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new j4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new j4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(j4, e, n);
    }
  };
  gP = class gP extends u {
    lines = [];
    startLine = 0;
    endLineInclusive = 0;
    message = "";
    relativeWorkspacePath = "";
    relatedInformation = [];
    contextRanges = [];
    ancestorTypeDefinitions = [];
    insertedSymbolTypes = [];
    quickFixes = [];
    startColumn = 0;
    endColumnInclusive = 0;
    classInformation = [];
    functionSignatures = [];
    snapshot = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "related_information",
      kind: "message",
      T: bP,
      repeated: true
    }, {
      no: 7,
      name: "context_ranges",
      kind: "message",
      T: fP,
      repeated: true
    }, {
      no: 8,
      name: "ancestor_type_definitions",
      kind: "message",
      T: hP,
      repeated: true
    }, {
      no: 9,
      name: "inserted_symbol_types",
      kind: "message",
      T: yP,
      repeated: true
    }, {
      no: 10,
      name: "quick_fixes",
      kind: "message",
      T: wP,
      repeated: true
    }, {
      no: 11,
      name: "start_column",
      kind: "scalar",
      T: 5
    }, {
      no: 12,
      name: "end_column_inclusive",
      kind: "scalar",
      T: 5
    }, {
      no: 13,
      name: "class_information",
      kind: "message",
      T: _P,
      repeated: true
    }, {
      no: 14,
      name: "function_signatures",
      kind: "message",
      T: kP,
      repeated: true
    }, {
      no: 15,
      name: "snapshot",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new gP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new gP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new gP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(gP, e, n);
    }
  };
  bP = class bP extends u {
    message = "";
    relativeWorkspacePath = "";
    relevantLines = [];
    startLine = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.RelatedInformation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "relevant_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "start_line",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new bP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new bP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new bP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(bP, e, n);
    }
  };
  fP = class fP extends u {
    startLine = 0;
    endLineInclusive = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.ContextRange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new fP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new fP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new fP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(fP, e, n);
    }
  };
  hP = class hP extends u {
    name = "";
    relativeWorkspacePath = "";
    startLine = 0;
    lines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.AncestorTypeDefinition";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new hP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new hP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new hP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(hP, e, n);
    }
  };
  yP = class yP extends u {
    symbolName = "";
    symbolType = "";
    relativeWorkspacePath = "";
    symbolLine = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.InsertedSymbolType";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "symbol_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "symbol_type",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "symbol_line",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new yP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yP, e, n);
    }
  };
  wP = class wP extends u {
    message = "";
    kind = "";
    isPreferred = false;
    edits = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.QuickFix";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "kind",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "is_preferred",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "edits",
      kind: "message",
      T: BP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new wP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new wP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new wP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(wP, e, n);
    }
  };
  BP = class BP extends u {
    relativeWorkspacePath = "";
    startLine = 0;
    endLineInclusive = 0;
    deletedLines = [];
    addLines = [];
    snapshot = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.QuickFix.Edit";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "deleted_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 5,
      name: "add_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 6,
      name: "snapshot",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new BP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new BP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new BP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(BP, e, n);
    }
  };
  _P = class _P extends u {
    className = "";
    startLine = 0;
    topLevelLines = [];
    lines = [];
    constructors = [];
    detail = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.ClassInformation";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "class_name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "top_level_lines",
      kind: "scalar",
      T: 5,
      repeated: true
    }, {
      no: 4,
      name: "lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 5,
      name: "constructors",
      kind: "message",
      T: CP,
      repeated: true
    }, {
      no: 6,
      name: "detail",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new _P().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _P().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _P().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_P, e, n);
    }
  };
  CP = class CP extends u {
    startLine = 0;
    endLineInclusive = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.ClassInformation.Constructor";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line_inclusive",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new CP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new CP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new CP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(CP, e, n);
    }
  };
  kP = class kP extends u {
    label = "";
    documentation = "";
    parameters = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.FunctionSignature";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "documentation",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "parameters",
      kind: "message",
      T: EP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new kP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kP, e, n);
    }
  };
  EP = class EP extends u {
    label = "";
    documentation = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersRequest.Marker.FunctionSignature.FunctionParameter";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "documentation",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new EP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new EP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new EP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(EP, e, n);
    }
  };
  U4 = class U4 extends u {
    relativeWorkspacePath = "";
    changes = [];
    success = false;
    iterationNumber = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "changes",
      kind: "message",
      T: QP,
      repeated: true
    }, {
      no: 3,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "iteration_number",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new U4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new U4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new U4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(U4, e, n);
    }
  };
  QP = class QP extends u {
    startLine = 0;
    endLineExclusive = 0;
    deletedLines = [];
    addLines = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FixMarkersResponse.Change";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "start_line",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "end_line_exclusive",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "deleted_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "add_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new QP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new QP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new QP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(QP, e, n);
    }
  };
  S4 = class S4 extends u {
    currentFile;
    conversation = [];
    repositories = [];
    explicitContext;
    workspaceRootPath;
    query = "";
    codeBlocks = [];
    modelDetails;
    documentationIdentifiers = [];
    badNotifications = [];
    lintRules = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamLintRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 4,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 5,
      name: "workspace_root_path",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "query",
      kind: "scalar",
      T: 9
    }, {
      no: 7,
      name: "code_blocks",
      kind: "message",
      T: ui,
      repeated: true
    }, {
      no: 9,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 10,
      name: "documentation_identifiers",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 11,
      name: "bad_notifications",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 12,
      name: "lint_rules",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new S4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new S4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new S4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(S4, e, n);
    }
  };
  z4 = class z4 extends u {
    requestId = "";
    timeSinceCompletedActionMs = 0;
    featureType = gq.UNSPECIFIED;
    relativeWorkspacePath = "";
    contents = "";
    selectionInQuestion;
    linesAboveAndBelow = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportGroundTruthCandidateRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "time_since_completed_action_ms",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "feature_type",
      kind: "enum",
      T: i.getEnumType(gq)
    }, {
      no: 4,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "contents",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "selection_in_question",
      kind: "message",
      T: ar
    }, {
      no: 7,
      name: "lines_above_and_below",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new z4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new z4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new z4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(z4, e, n);
    }
  };
  R4 = class R4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportGroundTruthCandidateResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new R4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new R4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new R4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(R4, e, n);
    }
  };
  H4 = class H4 extends u {
    requestId = "";
    fate = hce.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportCmdKFateRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "fate",
      kind: "enum",
      T: i.getEnumType(hce)
    }]);
    static fromBinary(e, n) {
      return new H4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new H4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new H4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(H4, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.CANCELLED = 1] = "CANCELLED";
    e[e.ACCEPTED = 2] = "ACCEPTED";
    e[e.REJECTED = 3] = "REJECTED";
    e[e.FOLLOWED_UP = 4] = "FOLLOWED_UP";
    e[e.REPROMPTED = 5] = "REPROMPTED";
  })(hce ||= {});
  i.util.setEnumType(hce, "aiserver.v1.ReportCmdKFateRequest.Fate", [{
    no: 0,
    name: "FATE_UNSPECIFIED"
  }, {
    no: 1,
    name: "FATE_CANCELLED"
  }, {
    no: 2,
    name: "FATE_ACCEPTED"
  }, {
    no: 3,
    name: "FATE_REJECTED"
  }, {
    no: 4,
    name: "FATE_FOLLOWED_UP"
  }, {
    no: 5,
    name: "FATE_REPROMPTED"
  }]);
  Y4 = class Y4 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportCmdKFateResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Y4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Y4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Y4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Y4, e, n);
    }
  };
  Xoe = class Xoe extends u {
    sshString = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SshConfigPromptProps";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "ssh_string",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Xoe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Xoe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Xoe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Xoe, e, n);
    }
  };
  O4 = class O4 extends u {
    conversation = [];
    files = [];
    rerankResults;
    contextResults = {
      case: undefined
    };
    rerankResultsV2;
    longContextMode;
    isEval;
    requestId;
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetFilesForComposerRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 2,
      name: "files",
      kind: "message",
      T: xa,
      repeated: true
    }, {
      no: 3,
      name: "rerank_results",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 4,
      name: "file_search_results",
      kind: "message",
      T: dy,
      oneof: "context_results"
    }, {
      no: 5,
      name: "code_search_results",
      kind: "message",
      T: hb,
      oneof: "context_results"
    }, {
      no: 6,
      name: "rerank_results_v2",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 7,
      name: "long_context_mode",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 8,
      name: "is_eval",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 9,
      name: "request_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new O4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new O4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new O4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(O4, e, n);
    }
  };
  Z4 = class Z4 extends u {
    relativeWorkspacePaths = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetFilesForComposerResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_paths",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Z4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Z4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Z4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Z4, e, n);
    }
  };
  J4 = class J4 extends u {
    currentFile;
    modelDetails;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FindBugsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "model_details",
      kind: "message",
      T: Zt
    }]);
    static fromBinary(e, n) {
      return new J4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new J4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new J4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(J4, e, n);
    }
  };
  K4 = class K4 extends u {
    bug;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FindBugsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "bug",
      kind: "message",
      T: IP,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new K4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new K4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new K4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(K4, e, n);
    }
  };
  IP = class IP extends u {
    description = "";
    lineNumber = 0;
    confidence = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FindBugsResponse.Bug";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "description",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "line_number",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "confidence",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new IP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new IP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new IP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(IP, e, n);
    }
  };
  P4 = class P4 extends u {
    diffs = [];
    previousCommitMessages = [];
    explicitContext;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.WriteGitCommitMessageRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "diffs",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "previous_commit_messages",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "explicit_context",
      kind: "message",
      T: wi
    }]);
    static fromBinary(e, n) {
      return new P4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new P4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new P4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(P4, e, n);
    }
  };
  T4 = class T4 extends u {
    commitMessage = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.WriteGitCommitMessageResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "commit_message",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new T4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new T4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new T4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(T4, e, n);
    }
  };
  W4 = class W4 extends u {
    request;
    requestId = "";
    isComposerVisible = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KeepComposerCacheWarmRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request",
      kind: "message",
      T: yb
    }, {
      no: 2,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "is_composer_visible",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new W4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new W4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new W4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(W4, e, n);
    }
  };
  X4 = class X4 extends u {
    didKeepWarm = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KeepComposerCacheWarmResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "did_keep_warm",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new X4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new X4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new X4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(X4, e, n);
    }
  };
  V4 = class V4 extends u {
    diffs = [];
    customInstructions;
    usePremiumModel;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetDiffReviewRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "diffs",
      kind: "message",
      T: xP,
      repeated: true
    }, {
      no: 2,
      name: "custom_instructions",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "use_premium_model",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new V4().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new V4().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new V4().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(V4, e, n);
    }
  };
  xP = class xP extends u {
    relativeWorkspacePath = "";
    chunks = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetDiffReviewRequest.SimpleFileDiff";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "chunks",
      kind: "message",
      T: vP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new xP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xP, e, n);
    }
  };
  vP = class vP extends u {
    oldLines = [];
    newLines = [];
    oldRange;
    newRange;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetDiffReviewRequest.SimpleFileDiff.Chunk";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "old_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "new_lines",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 3,
      name: "old_range",
      kind: "message",
      T: ar
    }, {
      no: 4,
      name: "new_range",
      kind: "message",
      T: ar
    }]);
    static fromBinary(e, n) {
      return new vP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vP, e, n);
    }
  };
  e3 = class e3 extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamDiffReviewResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new e3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new e3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new e3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(e3, e, n);
    }
  };
  n3 = class n3 extends u {
    contextItems = [];
    modelName = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CountTokensRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_items",
      kind: "message",
      T: X_,
      repeated: true
    }, {
      no: 2,
      name: "model_name",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new n3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new n3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new n3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(n3, e, n);
    }
  };
  DP = class DP extends u {
    relativeWorkspacePath = "";
    count = 0;
    lineCount = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ContextItemTokenDetail";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "relative_workspace_path",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "count",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "line_count",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new DP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new DP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new DP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(DP, e, n);
    }
  };
  t3 = class t3 extends u {
    count = 0;
    tokenDetails = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CountTokensResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "count",
      kind: "scalar",
      T: 5
    }, {
      no: 2,
      name: "token_details",
      kind: "message",
      T: DP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new t3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new t3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new t3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(t3, e, n);
    }
  };
  a3 = class a3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetModelLabelsRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new a3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new a3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new a3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(a3, e, n);
    }
  };
  i3 = class i3 extends u {
    modelLabels = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetModelLabelsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model_labels",
      kind: "message",
      T: FP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new i3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new i3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new i3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(i3, e, n);
    }
  };
  FP = class FP extends u {
    name = "";
    label = "";
    shortLabel;
    supportsAgent;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetModelLabelsResponse.ModelLabel";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "label",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "short_label",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "supports_agent",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new FP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new FP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new FP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(FP, e, n);
    }
  };
  r3 = class r3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetLastDefaultModelNudgeRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new r3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new r3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new r3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(r3, e, n);
    }
  };
  o3 = class o3 extends u {
    nudgeDate = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetLastDefaultModelNudgeResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "nudge_date",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new o3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new o3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new o3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(o3, e, n);
    }
  };
  c3 = class c3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetDefaultModelNudgeDataRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new c3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new c3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new c3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(c3, e, n);
    }
  };
  s3 = class s3 extends u {
    nudgeDate = "";
    shouldDefaultSwitchOnNewChat = false;
    modelsWithNoDefaultSwitch = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetDefaultModelNudgeDataResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "nudge_date",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "should_default_switch_on_new_chat",
      kind: "scalar",
      T: 8
    }, {
      no: 3,
      name: "models_with_no_default_switch",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new s3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new s3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new s3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(s3, e, n);
    }
  };
  A3 = class A3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetDefaultModelRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new A3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new A3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new A3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(A3, e, n);
    }
  };
  l3 = class l3 extends u {
    model = "";
    thinkingModel = "";
    maxMode = false;
    nextDefaultSetDate = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetDefaultModelResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "model",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "thinking_model",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "max_mode",
      kind: "scalar",
      T: 8
    }, {
      no: 4,
      name: "next_default_set_date",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new l3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new l3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new l3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(l3, e, n);
    }
  };
  p3 = class p3 extends u {
    accessKey = "";
    secretKey = "";
    region = "";
    modelName = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TestBedrockCredentialsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "access_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "secret_key",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "region",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "model_name",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new p3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new p3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new p3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(p3, e, n);
    }
  };
  m3 = class m3 extends u {
    success = false;
    error;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TestBedrockCredentialsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new m3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new m3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new m3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(m3, e, n);
    }
  };
  Voe = class Voe extends u {
    accessKey = "";
    secretKey = "";
    region = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetBedrockModelsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "access_key",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "secret_key",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "region",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Voe().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Voe().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Voe().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Voe, e, n);
    }
  };
  ece = class ece extends u {
    models = [];
    error;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetBedrockModelsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "models",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 2,
      name: "error",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new ece().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ece().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ece().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ece, e, n);
    }
  };
  u3 = class u3 extends u {
    commitHash = "";
    totalLinesAdded = 0;
    totalLinesDeleted = 0;
    tabLinesAdded = 0;
    tabLinesDeleted = 0;
    composerLinesAdded = 0;
    composerLinesDeleted = 0;
    branchName;
    isPrimaryBranch;
    repoName;
    nonAiLinesAdded = 0;
    nonAiLinesDeleted = 0;
    changeIds = [];
    message;
    commitTs;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportCommitAiAnalyticsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "commit_hash",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "total_lines_added",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "total_lines_deleted",
      kind: "scalar",
      T: 5
    }, {
      no: 4,
      name: "tab_lines_added",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "tab_lines_deleted",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "composer_lines_added",
      kind: "scalar",
      T: 5
    }, {
      no: 7,
      name: "composer_lines_deleted",
      kind: "scalar",
      T: 5
    }, {
      no: 8,
      name: "branch_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "is_primary_branch",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 10,
      name: "repo_name",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 11,
      name: "non_ai_lines_added",
      kind: "scalar",
      T: 5
    }, {
      no: 12,
      name: "non_ai_lines_deleted",
      kind: "scalar",
      T: 5
    }, {
      no: 13,
      name: "change_ids",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 14,
      name: "message",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 15,
      name: "commit_ts",
      kind: "scalar",
      T: 3,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new u3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new u3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new u3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(u3, e, n);
    }
  };
  d3 = class d3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportCommitAiAnalyticsResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new d3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new d3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new d3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(d3, e, n);
    }
  };
  g3 = class g3 extends u {
    changes = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportAiCodeChangeMetricsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "changes",
      kind: "message",
      T: $P,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new g3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new g3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new g3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(g3, e, n);
    }
  };
  $P = class $P extends u {
    changeId = "";
    source = "";
    metadata = [];
    model;
    totalLinesAdded = 0;
    totalLinesDeleted = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.AiCodeChange";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "change_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "source",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "metadata",
      kind: "message",
      T: qP,
      repeated: true
    }, {
      no: 4,
      name: "model",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "total_lines_added",
      kind: "scalar",
      T: 5
    }, {
      no: 6,
      name: "total_lines_deleted",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new $P().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $P().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $P().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($P, e, n);
    }
  };
  b3 = class b3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportAiCodeChangeMetricsResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new b3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new b3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new b3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(b3, e, n);
    }
  };
  f3 = class f3 extends u {
    requestId = "";
    conversation = [];
    gitUpstreamUrl;
    composerId = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentiallyGenerateMemoryRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "git_upstream_url",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "composer_id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new f3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new f3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new f3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(f3, e, n);
    }
  };
  h3 = class h3 extends u {
    savedMemory;
    knowledgeId;
    title;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PotentiallyGenerateMemoryResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "saved_memory",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 2,
      name: "knowledge_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new h3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new h3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new h3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(h3, e, n);
    }
  };
  y3 = class y3 extends u {
    knowledge = "";
    title = "";
    gitOrigin = "";
    composerId;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseAddRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "knowledge",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "git_origin",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "composer_id",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new y3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new y3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new y3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(y3, e, n);
    }
  };
  w3 = class w3 extends u {
    success = false;
    id = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseAddResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new w3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new w3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new w3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(w3, e, n);
    }
  };
  B3 = class B3 extends u {
    id = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseRemoveRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new B3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new B3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new B3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(B3, e, n);
    }
  };
  _3 = class _3 extends u {
    success = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseRemoveResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new _3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_3, e, n);
    }
  };
  C3 = class C3 extends u {
    id = "";
    knowledge = "";
    title = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseUpdateRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "knowledge",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new C3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new C3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new C3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(C3, e, n);
    }
  };
  k3 = class k3 extends u {
    success = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseUpdateResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new k3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new k3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new k3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(k3, e, n);
    }
  };
  E3 = class E3 extends u {
    limit;
    gitOrigin;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseListRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 2,
      name: "git_origin",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new E3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new E3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new E3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(E3, e, n);
    }
  };
  Q3 = class Q3 extends u {
    success = false;
    allResults = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseListResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "all_results",
      kind: "message",
      T: NP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Q3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Q3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Q3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Q3, e, n);
    }
  };
  NP = class NP extends u {
    id = "";
    knowledge = "";
    title = "";
    createdAt = "";
    isGenerated = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseListResponse.Item";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "knowledge",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "is_generated",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new NP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new NP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new NP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(NP, e, n);
    }
  };
  nce = class nce extends u {
    id = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseGetRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new nce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new nce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new nce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(nce, e, n);
    }
  };
  tce = class tce extends u {
    success = false;
    result;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseGetResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "result",
      kind: "message",
      T: GP
    }]);
    static fromBinary(e, n) {
      return new tce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new tce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new tce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(tce, e, n);
    }
  };
  GP = class GP extends u {
    id = "";
    knowledge = "";
    title = "";
    createdAt = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.KnowledgeBaseGetResponse.Item";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "knowledge",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "title",
      kind: "scalar",
      T: 9
    }, {
      no: 4,
      name: "created_at",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new GP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new GP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new GP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(GP, e, n);
    }
  };
  I3 = class I3 extends u {
    requestId = "";
    conversation = [];
    gitOrigin;
    limit;
    taggedFilenames = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FetchRelevantKnowledgeForConversationRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "request_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "conversation",
      kind: "message",
      T: qa,
      repeated: true
    }, {
      no: 3,
      name: "git_origin",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "limit",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 5,
      name: "tagged_filenames",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new I3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new I3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new I3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(I3, e, n);
    }
  };
  x3 = class x3 extends u {
    knowledgeItems = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.FetchRelevantKnowledgeForConversationResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "knowledge_items",
      kind: "message",
      T: Lh,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new x3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new x3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new x3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(x3, e, n);
    }
  };
  v3 = class v3 extends u {
    audio = new Uint8Array(0);
    fileName = "";
    language = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SpeechToTextRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "audio",
      kind: "scalar",
      T: 12
    }, {
      no: 2,
      name: "file_name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "language",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new v3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new v3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new v3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(v3, e, n);
    }
  };
  D3 = class D3 extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SpeechToTextResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new D3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new D3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new D3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(D3, e, n);
    }
  };
  F3 = class F3 extends u {
    commands = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InferBackgroundComposerScriptsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "commands",
      kind: "message",
      T: LP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new F3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new F3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new F3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(F3, e, n);
    }
  };
  LP = class LP extends u {
    command = "";
    timestamp = 0;
    cwd;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InferBackgroundComposerScriptsRequest.Command";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "command",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "timestamp",
      kind: "scalar",
      T: 2
    }, {
      no: 3,
      name: "cwd",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new LP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new LP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new LP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(LP, e, n);
    }
  };
  $3 = class $3 extends u {
    installScript = "";
    startScript = "";
    terminals = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InferBackgroundComposerScriptsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "install_script",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_script",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "terminals",
      kind: "message",
      T: MP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new $3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new $3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new $3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals($3, e, n);
    }
  };
  MP = class MP extends u {
    name = "";
    command = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InferBackgroundComposerScriptsResponse.Terminal";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "command",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new MP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new MP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new MP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(MP, e, n);
    }
  };
  N3 = class N3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetBackgroundComposerFeedbackLinkRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new N3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new N3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new N3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(N3, e, n);
    }
  };
  G3 = class G3 extends u {
    url = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.GetBackgroundComposerFeedbackLinkResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "url",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new G3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new G3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new G3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(G3, e, n);
    }
  };
  ace = class ace extends u {
    sha = "";
    fullPrContents = "";
    score = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PullRequestResult";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "sha",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "full_pr_contents",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "score",
      kind: "scalar",
      T: 2
    }]);
    static fromBinary(e, n) {
      return new ace().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ace().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ace().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ace, e, n);
    }
  };
  qP = class qP extends u {
    fileExtension = "";
    linesAdded = 0;
    linesDeleted = 0;
    changeHashes = [];
    fileName;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ScoredAiCodeMetadata";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "file_extension",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "lines_added",
      kind: "scalar",
      T: 5
    }, {
      no: 3,
      name: "lines_deleted",
      kind: "scalar",
      T: 5
    }, {
      no: 5,
      name: "change_hashes",
      kind: "scalar",
      T: 9,
      repeated: true
    }, {
      no: 4,
      name: "file_name",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new qP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qP, e, n);
    }
  };
});
var yce;
var L3;
var UP;
var wce;
var LVe = G(() => {
  qt();
  Yo();
  i_();
  yce = class yce extends u {
    currentFile;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.InlineGPT4PromptProtoV1";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }]);
    static fromBinary(e, n) {
      return new yce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new yce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new yce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(yce, e, n);
    }
  };
  L3 = class L3 extends u {
    currentFile;
    repositories = [];
    contextBlocks = [];
    explicitContext;
    modelDetails;
    linterErrors;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamInlineLongCompletionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 6,
      name: "repositories",
      kind: "message",
      T: ea,
      repeated: true
    }, {
      no: 7,
      name: "context_blocks",
      kind: "message",
      T: UP,
      repeated: true
    }, {
      no: 13,
      name: "explicit_context",
      kind: "message",
      T: wi
    }, {
      no: 14,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 15,
      name: "linter_errors",
      kind: "message",
      T: Si
    }]);
    static fromBinary(e, n) {
      return new L3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new L3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new L3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(L3, e, n);
    }
  };
  UP = class UP extends u {
    contextType = wce.UNSPECIFIED;
    blocks = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "context_type",
      kind: "enum",
      T: i.getEnumType(wce)
    }, {
      no: 2,
      name: "blocks",
      kind: "message",
      T: ui,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new UP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new UP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new UP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(UP, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.RECENT_LOCATIONS = 1] = "RECENT_LOCATIONS";
  })(wce ||= {});
  i.util.setEnumType(wce, "aiserver.v1.StreamInlineLongCompletionRequest.ContextBlock.ContextType", [{
    no: 0,
    name: "CONTEXT_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "CONTEXT_TYPE_RECENT_LOCATIONS"
  }]);
});
var SP;
var M3;
var q3;
var MVe = G(() => {
  qt();
  Yo();
  SP = class SP extends u {
    mainSymbolsToAnalyzeFromGoToDef = [];
    mainSymbolHoverDetails;
    relatedSymbols = [];
    mainSymbolsToAnalyzeFromImplementations = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiPreviewsIntent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "main_symbols_to_analyze_from_go_to_def",
      kind: "message",
      T: gh,
      repeated: true
    }, {
      no: 4,
      name: "main_symbol_hover_details",
      kind: "message",
      T: _E
    }, {
      no: 3,
      name: "related_symbols",
      kind: "message",
      T: gh,
      repeated: true
    }, {
      no: 6,
      name: "main_symbols_to_analyze_from_implementations",
      kind: "message",
      T: gh,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new SP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new SP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new SP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(SP, e, n);
    }
  };
  M3 = class M3 extends u {
    currentFile;
    intent;
    modelDetails;
    isDetailed;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiPreviewsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "current_file",
      kind: "message",
      T: xa
    }, {
      no: 2,
      name: "intent",
      kind: "message",
      T: SP
    }, {
      no: 14,
      name: "model_details",
      kind: "message",
      T: Zt
    }, {
      no: 15,
      name: "is_detailed",
      kind: "scalar",
      T: 8,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new M3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new M3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new M3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(M3, e, n);
    }
  };
  q3 = class q3 extends u {
    text = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.StreamAiPreviewsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "text",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new q3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new q3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new q3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(q3, e, n);
    }
  };
});
var Fce;
var $ce;
var Nce;
var $be;
var j3;
var U3;
var Bce;
var zP;
var _ce;
var RP;
var HP;
var YP;
var Cce;
var kce;
var OP;
var ZP;
var JP;
var Ece;
var Qce;
var Ice;
var xce;
var KP;
var PP;
var TP;
var Gce;
var WP;
var vce;
var Dce;
var qVe = G(() => {
  qt();
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.CLICK = 1] = "CLICK";
    e[e.POINTER = 2] = "POINTER";
    e[e.TOUCH = 3] = "TOUCH";
    e[e.KEYDOWN = 4] = "KEYDOWN";
    e[e.KEYUP = 5] = "KEYUP";
    e[e.SCROLL = 6] = "SCROLL";
    e[e.LONG_ANIMATION_FRAME = 7] = "LONG_ANIMATION_FRAME";
    e[e.MOUSEDOWN = 8] = "MOUSEDOWN";
    e[e.MOUSEUP = 9] = "MOUSEUP";
  })(Fce ||= {});
  i.util.setEnumType(Fce, "aiserver.v1.PerformanceEventType", [{
    no: 0,
    name: "PERFORMANCE_EVENT_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "PERFORMANCE_EVENT_TYPE_CLICK"
  }, {
    no: 2,
    name: "PERFORMANCE_EVENT_TYPE_POINTER"
  }, {
    no: 3,
    name: "PERFORMANCE_EVENT_TYPE_TOUCH"
  }, {
    no: 4,
    name: "PERFORMANCE_EVENT_TYPE_KEYDOWN"
  }, {
    no: 5,
    name: "PERFORMANCE_EVENT_TYPE_KEYUP"
  }, {
    no: 6,
    name: "PERFORMANCE_EVENT_TYPE_SCROLL"
  }, {
    no: 7,
    name: "PERFORMANCE_EVENT_TYPE_LONG_ANIMATION_FRAME"
  }, {
    no: 8,
    name: "PERFORMANCE_EVENT_TYPE_MOUSEDOWN"
  }, {
    no: 9,
    name: "PERFORMANCE_EVENT_TYPE_MOUSEUP"
  }]);
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.WALL = 1] = "WALL";
    e[e.ALLOCATION = 2] = "ALLOCATION";
    e[e.CPU = 3] = "CPU";
  })($ce ||= {});
  i.util.setEnumType($ce, "aiserver.v1.ProfileKind", [{
    no: 0,
    name: "PROFILE_KIND_UNSPECIFIED"
  }, {
    no: 1,
    name: "PROFILE_KIND_WALL"
  }, {
    no: 2,
    name: "PROFILE_KIND_ALLOCATION"
  }, {
    no: 3,
    name: "PROFILE_KIND_CPU"
  }]);
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.CLICK = 1] = "CLICK";
    e[e.KEYPRESS = 2] = "KEYPRESS";
  })(Nce ||= {});
  i.util.setEnumType(Nce, "aiserver.v1.InteractionType", [{
    no: 0,
    name: "INTERACTION_TYPE_UNSPECIFIED"
  }, {
    no: 1,
    name: "INTERACTION_TYPE_CLICK"
  }, {
    no: 2,
    name: "INTERACTION_TYPE_KEYPRESS"
  }]);
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.INTERNAL = 1] = "INTERNAL";
    e[e.SERVER = 2] = "SERVER";
    e[e.CLIENT = 3] = "CLIENT";
    e[e.PRODUCER = 4] = "PRODUCER";
    e[e.CONSUMER = 5] = "CONSUMER";
  })($be ||= {});
  i.util.setEnumType($be, "aiserver.v1.SpanKind", [{
    no: 0,
    name: "SPAN_KIND_UNSPECIFIED"
  }, {
    no: 1,
    name: "SPAN_KIND_INTERNAL"
  }, {
    no: 2,
    name: "SPAN_KIND_SERVER"
  }, {
    no: 3,
    name: "SPAN_KIND_CLIENT"
  }, {
    no: 4,
    name: "SPAN_KIND_PRODUCER"
  }, {
    no: 5,
    name: "SPAN_KIND_CONSUMER"
  }]);
  j3 = class j3 extends u {
    action = "";
    generationUuid = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportInlineActionRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "action",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "generation_uuid",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new j3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new j3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new j3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(j3, e, n);
    }
  };
  U3 = class U3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportInlineActionResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new U3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new U3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new U3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(U3, e, n);
    }
  };
  Bce = class Bce extends u {
    metrics = {};
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportMetricsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "metrics",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T: zP
      }
    }]);
    static fromBinary(e, n) {
      return new Bce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Bce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Bce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Bce, e, n);
    }
  };
  zP = class zP extends u {
    value;
    tags = {};
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportMetricsRequest.Metric";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "value",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 2,
      name: "tags",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]);
    static fromBinary(e, n) {
      return new zP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new zP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new zP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(zP, e, n);
    }
  };
  _ce = class _ce extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ReportMetricsResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new _ce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new _ce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new _ce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(_ce, e, n);
    }
  };
  RP = class RP extends u {
    name = "";
    startTime = 0;
    duration = 0;
    executionStart = 0;
    forcedStyleAndLayoutDuration = 0;
    pauseDuration = 0;
    sourceUrl = "";
    sourceFunctionName = "";
    sourceCharPosition = 0;
    invoker;
    invokerType = "";
    windowAttribution = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.ScriptTiming";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "start_time",
      kind: "scalar",
      T: 1
    }, {
      no: 3,
      name: "duration",
      kind: "scalar",
      T: 1
    }, {
      no: 4,
      name: "execution_start",
      kind: "scalar",
      T: 1
    }, {
      no: 5,
      name: "forced_style_and_layout_duration",
      kind: "scalar",
      T: 1
    }, {
      no: 6,
      name: "pause_duration",
      kind: "scalar",
      T: 1
    }, {
      no: 7,
      name: "source_url",
      kind: "scalar",
      T: 9
    }, {
      no: 8,
      name: "source_function_name",
      kind: "scalar",
      T: 9
    }, {
      no: 9,
      name: "source_char_position",
      kind: "scalar",
      T: 5
    }, {
      no: 10,
      name: "invoker",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 11,
      name: "invoker_type",
      kind: "scalar",
      T: 9
    }, {
      no: 12,
      name: "window_attribution",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new RP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new RP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new RP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(RP, e, n);
    }
  };
  HP = class HP extends u {
    eventType = Fce.UNSPECIFIED;
    timestamp;
    performanceTimestamp = 0;
    duration;
    targetElement;
    targetClass;
    targetId;
    targetAriaId;
    clientX;
    clientY;
    key;
    code;
    ctrlKey;
    altKey;
    shiftKey;
    metaKey;
    scrollX;
    scrollY;
    scrollDeltaX;
    scrollDeltaY;
    renderStart;
    styleAndLayoutStart;
    firstUiEventTimestamp;
    blockingDuration;
    scripts = [];
    metadata = {};
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PerformanceEvent";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "event_type",
      kind: "enum",
      T: i.getEnumType(Fce)
    }, {
      no: 2,
      name: "timestamp",
      kind: "message",
      T: ho
    }, {
      no: 3,
      name: "performance_timestamp",
      kind: "scalar",
      T: 1
    }, {
      no: 4,
      name: "duration",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 5,
      name: "target_element",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 6,
      name: "target_class",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 7,
      name: "target_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 26,
      name: "target_aria_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 8,
      name: "client_x",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 9,
      name: "client_y",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 10,
      name: "key",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 11,
      name: "code",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 12,
      name: "ctrl_key",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 13,
      name: "alt_key",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 14,
      name: "shift_key",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 15,
      name: "meta_key",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 16,
      name: "scroll_x",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 17,
      name: "scroll_y",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 18,
      name: "scroll_delta_x",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 19,
      name: "scroll_delta_y",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 21,
      name: "render_start",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 22,
      name: "style_and_layout_start",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 23,
      name: "first_ui_event_timestamp",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 24,
      name: "blocking_duration",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 25,
      name: "scripts",
      kind: "message",
      T: RP,
      repeated: true
    }, {
      no: 20,
      name: "metadata",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]);
    static fromBinary(e, n) {
      return new HP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new HP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new HP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(HP, e, n);
    }
  };
  YP = class YP extends u {
    timestamp;
    memoryUsedMb;
    memoryTotalMb;
    cpuUsagePercent;
    activeTabsCount;
    openEditorsCount;
    windowFocused;
    windowSize;
    additionalMetadata = {};
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SystemMetadata";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "timestamp",
      kind: "message",
      T: ho
    }, {
      no: 2,
      name: "memory_used_mb",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 3,
      name: "memory_total_mb",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 4,
      name: "cpu_usage_percent",
      kind: "scalar",
      T: 1,
      opt: true
    }, {
      no: 5,
      name: "active_tabs_count",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 6,
      name: "open_editors_count",
      kind: "scalar",
      T: 5,
      opt: true
    }, {
      no: 7,
      name: "window_focused",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 8,
      name: "window_size",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 9,
      name: "additional_metadata",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]);
    static fromBinary(e, n) {
      return new YP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new YP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new YP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(YP, e, n);
    }
  };
  Cce = class Cce extends u {
    sessionId = "";
    events = [];
    systemMetadata;
    clientVersion = "";
    clientCommit = "";
    platformTags = {};
    windowType;
    metrics = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SubmitPerformanceEventsRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "session_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "events",
      kind: "message",
      T: HP,
      repeated: true
    }, {
      no: 3,
      name: "system_metadata",
      kind: "message",
      T: YP,
      opt: true
    }, {
      no: 4,
      name: "client_version",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "client_commit",
      kind: "scalar",
      T: 9
    }, {
      no: 6,
      name: "platform_tags",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }, {
      no: 7,
      name: "window_type",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 8,
      name: "metrics",
      kind: "message",
      T: KP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Cce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Cce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Cce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Cce, e, n);
    }
  };
  kce = class kce extends u {
    success = false;
    errorMessage;
    eventsProcessed = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SubmitPerformanceEventsResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 3,
      name: "events_processed",
      kind: "scalar",
      T: 5
    }]);
    static fromBinary(e, n) {
      return new kce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new kce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new kce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(kce, e, n);
    }
  };
  OP = class OP extends u {
    timestamp;
    duration;
    profileData = new Uint8Array(0);
    profileConfigId = "";
    profileKind = $ce.UNSPECIFIED;
    tags = {};
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CapturedProfile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "timestamp",
      kind: "message",
      T: ho
    }, {
      no: 2,
      name: "duration",
      kind: "message",
      T: eg
    }, {
      no: 3,
      name: "profile_data",
      kind: "scalar",
      T: 12
    }, {
      no: 4,
      name: "profile_config_id",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "profile_kind",
      kind: "enum",
      T: i.getEnumType($ce)
    }, {
      no: 6,
      name: "tags",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]);
    static fromBinary(e, n) {
      return new OP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new OP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new OP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(OP, e, n);
    }
  };
  ZP = class ZP extends u {
    id = "";
    type = Nce.UNSPECIFIED;
    performanceStartTimestamp = 0;
    performanceEndTimestamp = 0;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.Interaction";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "type",
      kind: "enum",
      T: i.getEnumType(Nce)
    }, {
      no: 3,
      name: "performance_start_timestamp",
      kind: "scalar",
      T: 1
    }, {
      no: 4,
      name: "performance_end_timestamp",
      kind: "scalar",
      T: 1
    }]);
    static fromBinary(e, n) {
      return new ZP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new ZP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new ZP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(ZP, e, n);
    }
  };
  JP = class JP extends u {
    timestamp;
    traceData = new Uint8Array(0);
    tags = {};
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.CapturedWebProfile";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "timestamp",
      kind: "message",
      T: ho
    }, {
      no: 3,
      name: "trace_data",
      kind: "scalar",
      T: 12
    }, {
      no: 4,
      name: "tags",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]);
    static fromBinary(e, n) {
      return new JP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new JP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new JP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(JP, e, n);
    }
  };
  Ece = class Ece extends u {
    profiles = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SubmitProfileRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "profiles",
      kind: "message",
      T: OP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Ece().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ece().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ece().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Ece, e, n);
    }
  };
  Qce = class Qce extends u {
    profileIds = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SubmitProfileResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "profile_ids",
      kind: "scalar",
      T: 9,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Qce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Qce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Qce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Qce, e, n);
    }
  };
  Ice = class Ice extends u {
    timeOrigin;
    webProfile;
    interactions = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SubmitInteractionWindowRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "time_origin",
      kind: "message",
      T: ho
    }, {
      no: 2,
      name: "web_profile",
      kind: "message",
      T: JP
    }, {
      no: 3,
      name: "interactions",
      kind: "message",
      T: ZP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new Ice().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Ice().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Ice().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Ice, e, n);
    }
  };
  xce = class xce extends u {
    success = false;
    errorMessage;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SubmitInteractionWindowResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new xce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new xce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new xce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(xce, e, n);
    }
  };
  KP = class KP extends u {
    timestamp;
    name = "";
    value = 0;
    unit;
    metadata = {};
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.PerformanceMetric";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "timestamp",
      kind: "message",
      T: ho
    }, {
      no: 2,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "value",
      kind: "scalar",
      T: 1
    }, {
      no: 4,
      name: "unit",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 5,
      name: "metadata",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }]);
    static fromBinary(e, n) {
      return new KP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new KP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new KP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(KP, e, n);
    }
  };
  PP = class PP extends u {
    traceId = "";
    spanId = "";
    parentSpanId;
    name = "";
    startTime;
    endTime;
    attributes = {};
    error;
    traceState;
    flags;
    kind;
    status;
    links = [];
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TraceSpan";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "trace_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "span_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "parent_span_id",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "name",
      kind: "scalar",
      T: 9
    }, {
      no: 5,
      name: "start_time",
      kind: "message",
      T: ho
    }, {
      no: 6,
      name: "end_time",
      kind: "message",
      T: ho
    }, {
      no: 7,
      name: "attributes",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }, {
      no: 8,
      name: "error",
      kind: "scalar",
      T: 8,
      opt: true
    }, {
      no: 9,
      name: "trace_state",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 10,
      name: "flags",
      kind: "scalar",
      T: 13,
      opt: true
    }, {
      no: 11,
      name: "kind",
      kind: "enum",
      T: i.getEnumType($be),
      opt: true
    }, {
      no: 12,
      name: "status",
      kind: "message",
      T: TP,
      opt: true
    }, {
      no: 13,
      name: "links",
      kind: "message",
      T: WP,
      repeated: true
    }]);
    static fromBinary(e, n) {
      return new PP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new PP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new PP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(PP, e, n);
    }
  };
  TP = class TP extends u {
    message = "";
    code = Gce.UNSPECIFIED;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.Status";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "message",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "code",
      kind: "enum",
      T: i.getEnumType(Gce)
    }]);
    static fromBinary(e, n) {
      return new TP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new TP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new TP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(TP, e, n);
    }
  };
  (function (e) {
    e[e.UNSPECIFIED = 0] = "UNSPECIFIED";
    e[e.OK = 1] = "OK";
    e[e.ERROR = 2] = "ERROR";
  })(Gce ||= {});
  i.util.setEnumType(Gce, "aiserver.v1.Status.StatusCode", [{
    no: 0,
    name: "STATUS_CODE_UNSPECIFIED"
  }, {
    no: 1,
    name: "STATUS_CODE_OK"
  }, {
    no: 2,
    name: "STATUS_CODE_ERROR"
  }]);
  WP = class WP extends u {
    traceId = "";
    spanId = "";
    traceState;
    attributes = {};
    flags;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.TraceLink";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "trace_id",
      kind: "scalar",
      T: 9
    }, {
      no: 2,
      name: "span_id",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "trace_state",
      kind: "scalar",
      T: 9,
      opt: true
    }, {
      no: 4,
      name: "attributes",
      kind: "map",
      K: 9,
      V: {
        kind: "scalar",
        T: 9
      }
    }, {
      no: 5,
      name: "flags",
      kind: "scalar",
      T: 13,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new WP().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new WP().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new WP().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(WP, e, n);
    }
  };
  vce = class vce extends u {
    spans = [];
    clientVersion = "";
    clientCommit = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SubmitSpansRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "spans",
      kind: "message",
      T: PP,
      repeated: true
    }, {
      no: 2,
      name: "client_version",
      kind: "scalar",
      T: 9
    }, {
      no: 3,
      name: "client_commit",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new vce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new vce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new vce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(vce, e, n);
    }
  };
  Dce = class Dce extends u {
    success = false;
    errorMessage;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SubmitSpansResponse";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "success",
      kind: "scalar",
      T: 8
    }, {
      no: 2,
      name: "error_message",
      kind: "scalar",
      T: 9,
      opt: true
    }]);
    static fromBinary(e, n) {
      return new Dce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Dce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Dce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Dce, e, n);
    }
  };
});
var Lce;
var Mce;
var qce;
var jce;
var Uce;
var S3;
var jVe = G(() => {
  qt();
  Lce = class Lce extends u {
    generateTheWholeThing = false;
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.Specedits1Request";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "generate_the_whole_thing",
      kind: "scalar",
      T: 8
    }]);
    static fromBinary(e, n) {
      return new Lce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Lce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Lce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Lce, e, n);
    }
  };
  Mce = class Mce extends u {
    fullFile = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.Specedits1Response";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "full_file",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new Mce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Mce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Mce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Mce, e, n);
    }
  };
  qce = class qce extends u {
    name = "";
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SimpleRequest";
    static fields = i.util.newFieldList(() => [{
      no: 1,
      name: "name",
      kind: "scalar",
      T: 9
    }]);
    static fromBinary(e, n) {
      return new qce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new qce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new qce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(qce, e, n);
    }
  };
  jce = class jce extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.SimpleResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new jce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new jce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new jce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(jce, e, n);
    }
  };
  Uce = class Uce extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.EmptyRequest";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new Uce().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new Uce().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new Uce().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(Uce, e, n);
    }
  };
  S3 = class S3 extends u {
    constructor(e) {
      super();
      i.util.initPartial(e, this);
    }
    static runtime = i;
    static typeName = "aiserver.v1.EmptyResponse";
    static fields = i.util.newFieldList(() => []);
    static fromBinary(e, n) {
      return new S3().fromBinary(e, n);
    }
    static fromJson(e, n) {
      return new S3().fromJson(e, n);
    }
    static fromJsonString(e, n) {
      return new S3().fromJsonString(e, n);
    }
    static equals(e, n) {
      return i.util.equals(S3, e, n);
    }
  };
});
var UVe;
var SVe = G(() => {
  GVe();
  qt();
  oH();
  LVe();
  MVe();
  boe();
  VQe();
  Vue();
  qVe();
  jVe();
  Qbe();
  tl();
  UVe = {
    typeName: "aiserver.v1.AiService",
    methods: {
      serverTime: {
        name: "ServerTime",
        I: S$,
        O: z$,
        kind: Ae.Unary
      },
      healthCheck: {
        name: "HealthCheck",
        I: uC,
        O: R$,
        kind: Ae.Unary
      },
      privacyCheck: {
        name: "PrivacyCheck",
        I: H$,
        O: Y$,
        kind: Ae.Unary
      },
      timeLeftHealthCheck: {
        name: "TimeLeftHealthCheck",
        I: uC,
        O: O$,
        kind: Ae.Unary
      },
      throwErrorCheck: {
        name: "ThrowErrorCheck",
        I: L$,
        O: M$,
        kind: Ae.Unary
      },
      availableModels: {
        name: "AvailableModels",
        I: q$,
        O: j$,
        kind: Ae.Unary
      },
      streamChatTryReallyHard: {
        name: "StreamChatTryReallyHard",
        I: gl,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      rerankDocuments: {
        name: "RerankDocuments",
        I: LQ,
        O: MQ,
        kind: Ae.Unary
      },
      streamComposer: {
        name: "StreamComposer",
        I: yb,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      streamComposerContext: {
        name: "StreamComposerContext",
        I: pC,
        O: mC,
        kind: Ae.ServerStreaming
      },
      warmComposerCache: {
        name: "WarmComposerCache",
        I: yb,
        O: TN,
        kind: Ae.Unary
      },
      keepComposerCacheWarm: {
        name: "KeepComposerCacheWarm",
        I: W4,
        O: X4,
        kind: Ae.Unary
      },
      countTokens: {
        name: "CountTokens",
        I: n3,
        O: t3,
        kind: Ae.Unary
      },
      streamPotentialLocs: {
        name: "StreamPotentialLocs",
        I: vN,
        O: DN,
        kind: Ae.ServerStreaming
      },
      streamPotentialLocsUnderneath: {
        name: "StreamPotentialLocsUnderneath",
        I: IN,
        O: xN,
        kind: Ae.ServerStreaming
      },
      streamPotentialLocsInitialQueries: {
        name: "StreamPotentialLocsInitialQueries",
        I: EN,
        O: QN,
        kind: Ae.ServerStreaming
      },
      streamNotepadChat: {
        name: "StreamNotepadChat",
        I: kN,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      getChatTitle: {
        name: "GetChatTitle",
        I: KN,
        O: PN,
        kind: Ae.Unary
      },
      getCompletion: {
        name: "GetCompletion",
        I: VN,
        O: e4,
        kind: Ae.Unary
      },
      getSearch: {
        name: "GetSearch",
        I: n4,
        O: t4,
        kind: Ae.Unary
      },
      streamInlineEdits: {
        name: "StreamInlineEdits",
        I: ON,
        O: ZN,
        kind: Ae.ServerStreaming
      },
      summarizeConversation: {
        name: "SummarizeConversation",
        I: gl,
        O: JN,
        kind: Ae.Unary
      },
      isolatedTreesitter: {
        name: "IsolatedTreesitter",
        I: LN,
        O: MN,
        kind: Ae.Unary
      },
      getSimplePrompt: {
        name: "GetSimplePrompt",
        I: jN,
        O: UN,
        kind: Ae.Unary
      },
      getPassthroughPrompt: {
        name: "GetPassthroughPrompt",
        I: SN,
        O: zN,
        kind: Ae.Unary
      },
      checkLongFilesFit: {
        name: "CheckLongFilesFit",
        I: gl,
        O: RN,
        kind: Ae.Unary
      },
      getEvaluationPrompt: {
        name: "GetEvaluationPrompt",
        I: HN,
        O: YN,
        kind: Ae.Unary
      },
      getUserInfo: {
        name: "GetUserInfo",
        I: a4,
        O: i4,
        kind: Ae.Unary
      },
      clearAndRedoEntireBucket: {
        name: "ClearAndRedoEntireBucket",
        I: r4,
        O: o4,
        kind: Ae.Unary
      },
      streamBranchGemini: {
        name: "StreamBranchGemini",
        I: Z9,
        O: K9,
        kind: Ae.ServerStreaming
      },
      streamBranchFileSelections: {
        name: "StreamBranchFileSelections",
        I: Y9,
        O: O9,
        kind: Ae.ServerStreaming
      },
      streamBackgroundEdit: {
        name: "StreamBackgroundEdit",
        I: CN,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      streamGPTFourEdit: {
        name: "StreamGPTFourEdit",
        I: uN,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      streamChat: {
        name: "StreamChat",
        I: gl,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      streamChatWeb: {
        name: "StreamChatWeb",
        I: gl,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      warmChatCache: {
        name: "WarmChatCache",
        I: WN,
        O: XN,
        kind: Ae.Unary
      },
      streamEdit: {
        name: "StreamEdit",
        I: uy,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      preloadEdit: {
        name: "PreloadEdit",
        I: aN,
        O: iN,
        kind: Ae.Unary
      },
      streamFastEdit: {
        name: "StreamFastEdit",
        I: nN,
        O: tN,
        kind: Ae.ServerStreaming
      },
      streamGenerate: {
        name: "StreamGenerate",
        I: rC,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      streamInlineLongCompletion: {
        name: "StreamInlineLongCompletion",
        I: L3,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      slashEdit: {
        name: "SlashEdit",
        I: T$,
        O: W$,
        kind: Ae.ServerStreaming
      },
      slashEditFollowUpWithPreviousEdits: {
        name: "SlashEditFollowUpWithPreviousEdits",
        I: V$,
        O: eN,
        kind: Ae.ServerStreaming
      },
      streamAiPreviews: {
        name: "StreamAiPreviews",
        I: M3,
        O: q3,
        kind: Ae.ServerStreaming
      },
      shouldTurnOnCppOnboarding: {
        name: "ShouldTurnOnCppOnboarding",
        I: d8,
        O: g8,
        kind: Ae.Unary
      },
      streamReview: {
        name: "StreamReview",
        I: Z$,
        O: P$,
        kind: Ae.ServerStreaming
      },
      streamReviewChat: {
        name: "StreamReviewChat",
        I: J$,
        O: K$,
        kind: Ae.ServerStreaming
      },
      checkQueuePosition: {
        name: "CheckQueuePosition",
        I: NN,
        O: GN,
        kind: Ae.Unary
      },
      checkUsageBasedPrice: {
        name: "CheckUsageBasedPrice",
        I: FN,
        O: $N,
        kind: Ae.Unary
      },
      doThisForMeCheck: {
        name: "DoThisForMeCheck",
        I: c4,
        O: dC,
        kind: Ae.Unary
      },
      streamDoThisForMe: {
        name: "StreamDoThisForMe",
        I: s4,
        O: A4,
        kind: Ae.ServerStreaming
      },
      streamChatToolformer: {
        name: "StreamChatToolformer",
        I: gl,
        O: gC,
        kind: Ae.ServerStreaming
      },
      streamChatToolformerContinue: {
        name: "StreamChatToolformerContinue",
        I: l4,
        O: gC,
        kind: Ae.ServerStreaming
      },
      pushAiThought: {
        name: "PushAiThought",
        I: u4,
        O: d4,
        kind: Ae.Unary
      },
      checkDoableAsTask: {
        name: "CheckDoableAsTask",
        I: g4,
        O: b4,
        kind: Ae.Unary
      },
      reportGroundTruthCandidate: {
        name: "ReportGroundTruthCandidate",
        I: z4,
        O: R4,
        kind: Ae.Unary
      },
      reportCmdKFate: {
        name: "ReportCmdKFate",
        I: H4,
        O: Y4,
        kind: Ae.Unary
      },
      showWelcomeScreen: {
        name: "ShowWelcomeScreen",
        I: r$,
        O: o$,
        kind: Ae.Unary
      },
      interfaceAgentInit: {
        name: "InterfaceAgentInit",
        I: f4,
        O: h4,
        kind: Ae.Unary
      },
      streamInterfaceAgentStatus: {
        name: "StreamInterfaceAgentStatus",
        I: y4,
        O: w4,
        kind: Ae.ServerStreaming
      },
      taskGetInterfaceAgentStatus: {
        name: "TaskGetInterfaceAgentStatus",
        I: B4,
        O: _4,
        kind: Ae.ServerStreaming
      },
      updateVscodeProfile: {
        name: "UpdateVscodeProfile",
        I: M9,
        O: q9,
        kind: Ae.Unary
      },
      taskInit: {
        name: "TaskInit",
        I: C4,
        O: k4,
        kind: Ae.Unary
      },
      taskPause: {
        name: "TaskPause",
        I: I4,
        O: x4,
        kind: Ae.Unary
      },
      taskInfo: {
        name: "TaskInfo",
        I: Q4,
        O: bC,
        kind: Ae.Unary
      },
      taskStreamLog: {
        name: "TaskStreamLog",
        I: E4,
        O: v4,
        kind: Ae.ServerStreaming
      },
      taskSendMessage: {
        name: "TaskSendMessage",
        I: $4,
        O: N4,
        kind: Ae.Unary
      },
      taskProvideResult: {
        name: "TaskProvideResult",
        I: D4,
        O: F4,
        kind: Ae.Unary
      },
      createExperimentalIndex: {
        name: "CreateExperimentalIndex",
        I: $E,
        O: NE,
        kind: Ae.Unary
      },
      listExperimentalIndexFiles: {
        name: "ListExperimentalIndexFiles",
        I: GE,
        O: LE,
        kind: Ae.Unary
      },
      listenExperimentalIndex: {
        name: "ListenExperimentalIndex",
        I: n_,
        O: ME,
        kind: Ae.ServerStreaming
      },
      registerFileToIndex: {
        name: "RegisterFileToIndex",
        I: wh,
        O: Ch,
        kind: Ae.Unary
      },
      setupIndexDependencies: {
        name: "SetupIndexDependencies",
        I: qE,
        O: jE,
        kind: Ae.Unary
      },
      computeIndexTopoSort: {
        name: "ComputeIndexTopoSort",
        I: UE,
        O: SE,
        kind: Ae.Unary
      },
      streamChatDeepContext: {
        name: "StreamChatDeepContext",
        I: F$,
        O: $$,
        kind: Ae.ServerStreaming
      },
      chooseCodeReferences: {
        name: "ChooseCodeReferences",
        I: Bh,
        O: Ch,
        kind: Ae.Unary
      },
      registerCodeReferences: {
        name: "RegisterCodeReferences",
        I: RE,
        O: HE,
        kind: Ae.Unary
      },
      extractPaths: {
        name: "ExtractPaths",
        I: JE,
        O: KE,
        kind: Ae.Unary
      },
      summarizeWithReferences: {
        name: "SummarizeWithReferences",
        I: _h,
        O: Ch,
        kind: Ae.Unary
      },
      documentationQuery: {
        name: "DocumentationQuery",
        I: xQ,
        O: vQ,
        kind: Ae.Unary
      },
      availableDocs: {
        name: "AvailableDocs",
        I: N$,
        O: G$,
        kind: Ae.Unary
      },
      reportFeedback: {
        name: "ReportFeedback",
        I: G4,
        O: L4,
        kind: Ae.Unary
      },
      reportBug: {
        name: "ReportBug",
        I: M4,
        O: q4,
        kind: Ae.Unary
      },
      streamChatContext: {
        name: "StreamChatContext",
        I: pC,
        O: mC,
        kind: Ae.ServerStreaming
      },
      generateTldr: {
        name: "GenerateTldr",
        I: I$,
        O: x$,
        kind: Ae.Unary
      },
      taskStreamChatContext: {
        name: "TaskStreamChatContext",
        I: v$,
        O: D$,
        kind: Ae.ServerStreaming
      },
      rerankResults: {
        name: "RerankResults",
        I: E$,
        O: Q$,
        kind: Ae.Unary
      },
      modelQuery: {
        name: "ModelQuery",
        I: lC,
        O: C$,
        kind: Ae.Unary
      },
      modelQueryV2: {
        name: "ModelQueryV2",
        I: lC,
        O: k$,
        kind: Ae.ServerStreaming
      },
      intentPrediction: {
        name: "IntentPrediction",
        I: y$,
        O: w$,
        kind: Ae.Unary
      },
      streamCursorTutor: {
        name: "StreamCursorTutor",
        I: B$,
        O: _$,
        kind: Ae.ServerStreaming
      },
      checkFeatureStatus: {
        name: "CheckFeatureStatus",
        I: oC,
        O: cC,
        kind: Ae.Unary
      },
      checkFeaturesStatus: {
        name: "CheckFeaturesStatus",
        I: u$,
        O: d$,
        kind: Ae.Unary
      },
      checkFeatureStatusUnauthenticated: {
        name: "CheckFeatureStatusUnauthenticated",
        I: oC,
        O: cC,
        kind: Ae.Unary
      },
      getEffectiveTokenLimit: {
        name: "GetEffectiveTokenLimit",
        I: g$,
        O: b$,
        kind: Ae.Unary
      },
      getContextScores: {
        name: "GetContextScores",
        I: n$,
        O: t$,
        kind: Ae.Unary
      },
      streamCpp: {
        name: "StreamCpp",
        I: J_,
        O: b8,
        kind: Ae.ServerStreaming
      },
      cppConfig: {
        name: "CppConfig",
        I: f8,
        O: h8,
        kind: Ae.Unary
      },
      cppEditHistoryStatus: {
        name: "CppEditHistoryStatus",
        I: $8,
        O: N8,
        kind: Ae.Unary
      },
      cppAppend: {
        name: "CppAppend",
        I: x8,
        O: v8,
        kind: Ae.Unary
      },
      refreshTabContext: {
        name: "RefreshTabContext",
        I: C8,
        O: k8,
        kind: Ae.Unary
      },
      checkNumberConfig: {
        name: "CheckNumberConfig",
        I: sC,
        O: AC,
        kind: Ae.Unary
      },
      checkNumberConfigUnauthenticated: {
        name: "CheckNumberConfigUnauthenticated",
        I: sC,
        O: AC,
        kind: Ae.Unary
      },
      checkNumberConfigs: {
        name: "CheckNumberConfigs",
        I: f$,
        O: h$,
        kind: Ae.Unary
      },
      streamTerminalAutocomplete: {
        name: "StreamTerminalAutocomplete",
        I: bN,
        O: _N,
        kind: Ae.ServerStreaming
      },
      streamPseudocodeGenerator: {
        name: "StreamPseudocodeGenerator",
        I: hN,
        O: yN,
        kind: Ae.ServerStreaming
      },
      streamPseudocodeMapper: {
        name: "StreamPseudocodeMapper",
        I: wN,
        O: BN,
        kind: Ae.ServerStreaming
      },
      streamAiLintBug: {
        name: "StreamAiLintBug",
        I: rN,
        O: cN,
        kind: Ae.ServerStreaming
      },
      streamAiCursorHelp: {
        name: "StreamAiCursorHelp",
        I: dN,
        O: gN,
        kind: Ae.ServerStreaming
      },
      logUserLintReply: {
        name: "LogUserLintReply",
        I: sN,
        O: AN,
        kind: Ae.Unary
      },
      logLinterExplicitUserFeedback: {
        name: "LogLinterExplicitUserFeedback",
        I: lN,
        O: pN,
        kind: Ae.Unary
      },
      streamFixMarkers: {
        name: "StreamFixMarkers",
        I: j4,
        O: U4,
        kind: Ae.ServerStreaming
      },
      reportInlineAction: {
        name: "ReportInlineAction",
        I: j3,
        O: U3,
        kind: Ae.Unary
      },
      streamPriomptPrompt: {
        name: "StreamPriomptPrompt",
        I: p$,
        O: m$,
        kind: Ae.ServerStreaming
      },
      streamLint: {
        name: "StreamLint",
        I: S4,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      streamNewLintRule: {
        name: "StreamNewLintRule",
        I: mN,
        O: Xc,
        kind: Ae.ServerStreaming
      },
      aiProject: {
        name: "AiProject",
        I: c$,
        O: s$,
        kind: Ae.ServerStreaming
      },
      toCamelCase: {
        name: "ToCamelCase",
        I: A$,
        O: l$,
        kind: Ae.Unary
      },
      reportGenerationFeedback: {
        name: "ReportGenerationFeedback",
        I: a$,
        O: i$,
        kind: Ae.Unary
      },
      getThoughtAnnotation: {
        name: "GetThoughtAnnotation",
        I: L9,
        O: j9,
        kind: Ae.Unary
      },
      streamWebCmdKV1: {
        name: "StreamWebCmdKV1",
        I: V9,
        O: e$,
        kind: Ae.ServerStreaming
      },
      streamNextCursorPrediction: {
        name: "StreamNextCursorPrediction",
        I: W9,
        O: X9,
        kind: Ae.ServerStreaming
      },
      isCursorPredictionEnabled: {
        name: "IsCursorPredictionEnabled",
        I: P9,
        O: T9,
        kind: Ae.Unary
      },
      getCppEditClassification: {
        name: "GetCppEditClassification",
        I: w8,
        O: B8,
        kind: Ae.Unary
      },
      getTerminalCompletion: {
        name: "GetTerminalCompletion",
        I: k9,
        O: E9,
        kind: Ae.Unary
      },
      takeNotesOnCommitDiff: {
        name: "TakeNotesOnCommitDiff",
        I: z9,
        O: R9,
        kind: Ae.Unary
      },
      bulkEmbed: {
        name: "BulkEmbed",
        I: U9,
        O: S9,
        kind: Ae.Unary
      },
      continueChatRequestWithCommits: {
        name: "ContinueChatRequestWithCommits",
        I: H9,
        O: S3,
        kind: Ae.Unary
      },
      backgroundCmdKEval: {
        name: "BackgroundCmdKEval",
        I: N9,
        O: G9,
        kind: Ae.ServerStreaming
      },
      backgroundCmdK: {
        name: "BackgroundCmdK",
        I: D9,
        O: $9,
        kind: Ae.ServerStreaming
      },
      streamCursorMotion: {
        name: "StreamCursorMotion",
        I: x9,
        O: v9,
        kind: Ae.ServerStreaming
      },
      calculateAutoSelection: {
        name: "CalculateAutoSelection",
        I: Q9,
        O: I9,
        kind: Ae.Unary
      },
      getAtSymbolSuggestions: {
        name: "GetAtSymbolSuggestions",
        I: _9,
        O: C9,
        kind: Ae.Unary
      },
      getCodebaseQuestions: {
        name: "GetCodebaseQuestions",
        I: gl,
        O: B9,
        kind: Ae.Unary
      },
      getRankedContextFromContextBank: {
        name: "GetRankedContextFromContextBank",
        I: y9,
        O: w9,
        kind: Ae.ServerStreaming
      },
      cppEditHistoryAppend: {
        name: "CppEditHistoryAppend",
        I: D8,
        O: F8,
        kind: Ae.Unary
      },
      devOnlyGetPastRequestIds: {
        name: "DevOnlyGetPastRequestIds",
        I: f9,
        O: h9,
        kind: Ae.Unary
      },
      getFilesForComposer: {
        name: "GetFilesForComposer",
        I: O4,
        O: Z4,
        kind: Ae.Unary
      },
      tryParseTypeScriptTreeSitter: {
        name: "TryParseTypeScriptTreeSitter",
        I: g9,
        O: b9,
        kind: Ae.Unary
      },
      nameTab: {
        name: "NameTab",
        I: p9,
        O: m9,
        kind: Ae.Unary
      },
      isTerminalFinishedV2: {
        name: "IsTerminalFinishedV2",
        I: T8,
        O: W8,
        kind: Ae.Unary
      },
      testModelStatus: {
        name: "TestModelStatus",
        I: u9,
        O: d9,
        kind: Ae.Unary
      },
      findBugs: {
        name: "FindBugs",
        I: J4,
        O: K4,
        kind: Ae.Unary
      },
      contextReranking: {
        name: "ContextReranking",
        I: A9,
        O: l9,
        kind: Ae.Unary
      },
      autoContext: {
        name: "AutoContext",
        I: e9,
        O: n9,
        kind: Ae.Unary
      },
      writeGitCommitMessage: {
        name: "WriteGitCommitMessage",
        I: P4,
        O: T4,
        kind: Ae.Unary
      },
      streamBugBot: {
        name: "StreamBugBot",
        I: iy,
        O: s9,
        kind: Ae.ServerStreaming
      },
      checkBugBotPrice: {
        name: "CheckBugBotPrice",
        I: t9,
        O: a9,
        kind: Ae.Unary
      },
      checkBugBotTelemetryHealthy: {
        name: "CheckBugBotTelemetryHealthy",
        I: i9,
        O: r9,
        kind: Ae.Unary
      },
      getSuggestedBugBotIterations: {
        name: "GetSuggestedBugBotIterations",
        I: o9,
        O: c9,
        kind: Ae.Unary
      },
      testBidi: {
        name: "TestBidi",
        I: X8,
        O: V8,
        kind: Ae.BiDiStreaming
      },
      streamDiffReview: {
        name: "StreamDiffReview",
        I: V4,
        O: e3,
        kind: Ae.ServerStreaming
      },
      getModelLabels: {
        name: "GetModelLabels",
        I: a3,
        O: i3,
        kind: Ae.Unary
      },
      getLastDefaultModelNudge: {
        name: "GetLastDefaultModelNudge",
        I: r3,
        O: o3,
        kind: Ae.Unary
      },
      getDefaultModelNudgeData: {
        name: "GetDefaultModelNudgeData",
        I: c3,
        O: s3,
        kind: Ae.Unary
      },
      getDefaultModel: {
        name: "GetDefaultModel",
        I: A3,
        O: l3,
        kind: Ae.Unary
      },
      reportCommitAiAnalytics: {
        name: "ReportCommitAiAnalytics",
        I: u3,
        O: d3,
        kind: Ae.Unary
      },
      testBedrockCredentials: {
        name: "TestBedrockCredentials",
        I: p3,
        O: m3,
        kind: Ae.Unary
      },
      reportAiCodeChangeMetrics: {
        name: "ReportAiCodeChangeMetrics",
        I: g3,
        O: b3,
        kind: Ae.Unary
      },
      potentiallyGenerateMemory: {
        name: "PotentiallyGenerateMemory",
        I: f3,
        O: h3,
        kind: Ae.Unary
      },
      knowledgeBaseAdd: {
        name: "KnowledgeBaseAdd",
        I: y3,
        O: w3,
        kind: Ae.Unary
      },
      knowledgeBaseList: {
        name: "KnowledgeBaseList",
        I: E3,
        O: Q3,
        kind: Ae.Unary
      },
      knowledgeBaseRemove: {
        name: "KnowledgeBaseRemove",
        I: B3,
        O: _3,
        kind: Ae.Unary
      },
      knowledgeBaseUpdate: {
        name: "KnowledgeBaseUpdate",
        I: C3,
        O: k3,
        kind: Ae.Unary
      },
      fetchRelevantKnowledgeForConversation: {
        name: "FetchRelevantKnowledgeForConversation",
        I: I3,
        O: x3,
        kind: Ae.Unary
      },
      speechToText: {
        name: "SpeechToText",
        I: v3,
        O: D3,
        kind: Ae.Unary
      },
      inferBackgroundComposerScripts: {
        name: "InferBackgroundComposerScripts",
        I: F3,
        O: $3,
        kind: Ae.Unary
      },
      getBackgroundComposerFeedbackLink: {
        name: "GetBackgroundComposerFeedbackLink",
        I: N3,
        O: G3,
        kind: Ae.Unary
      },
      getUsableModels: {
        name: "GetUsableModels",
        I: qu,
        O: ph,
        kind: Ae.Unary
      },
      getDefaultModelForCli: {
        name: "GetDefaultModelForCli",
        I: ju,
        O: mh,
        kind: Ae.Unary
      }
    }
  };
});
function Nbe(e, n) {
  return n(e);
}
function Gbe(e, n, t) {
  return a => async r => {
    if (t?.baseUrl && t?.configProvider) {
      try {
        fY({
          credentialManager: e,
          baseUrl: t.baseUrl,
          configProvider: t.configProvider
        });
      } catch {}
    }
    let o = t?.baseUrl || "";
    let c = await xVe(e, o);
    if (c !== undefined) {
      r.header.set("authorization", `Bearer ${c}`);
    }
    let s = crypto.randomUUID();
    let A = (() => {
      try {
        let g = t?.configProvider?.get().privacyCache?.ghostMode;
        if (typeof g === "boolean") {
          return g;
        }
        return true;
      } catch {
        return true;
      }
    })();
    r.header.set("x-ghost-mode", A ? "true" : "false");
    r.header.set("x-cursor-client-version", "cli-32c684dc5c8a0e364043db77d4e5b9a5dc1e2d3b");
    r.header.set("x-request-id", s);
    return await n({
      requestId: s,
      inner: r
    }, g => a(g.inner));
  };
}
function XP(e, n, t) {
  let a = Gbe(e, Nbe, {
    baseUrl: n,
    configProvider: t
  });
  let r = A8({
    baseUrl: n,
    httpVersion: "1.1",
    interceptors: [a],
    nodeOptions: {
      rejectUnauthorized: !lb
    }
  });
  return Sh(ade, r);
}
function zVe(e, n) {
  let t = Gbe(e, n.requestMiddleware ?? Nbe, {
    baseUrl: n.backendUrl,
    configProvider: n.configProvider
  });
  let r = new URL(n.backendUrl).protocol === "https:";
  let o = A8({
    baseUrl: n.backendUrl,
    httpVersion: "2",
    interceptors: [t],
    nodeOptions: r ? {
      protocol: "https:",
      rejectUnauthorized: !n.insecure
    } : undefined
  });
  let c = jXe(AHe, o);
  return new Mve(c);
}
function FWn(e, n) {
  let t = Gbe(e, Nbe, {
    baseUrl: n.endpoint
  });
  if (n.insecure && n.endpoint.startsWith("https:")) {
    process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";
  }
  let a = new Rve({
    baseUrl: n.endpoint,
    interceptors: [t]
  });
  return Sh(yHe, a);
}
function RVe(e, n) {
  let t = FWn(e, n);
  WRe(t, e);
}
function HVe(e, n) {
  let t = Gbe(e, n.requestMiddleware ?? Nbe, {
    baseUrl: n.backendUrl,
    configProvider: n.configProvider
  });
  let a = A8({
    baseUrl: n.backendUrl,
    httpVersion: "1.1",
    interceptors: [t],
    nodeOptions: {
      rejectUnauthorized: !lb
    }
  });
  return Sh(UVe, a);
}
var Sce = G(() => {
  lHe();
  fHe();
  t0e();
  wHe();
  JL();
  Ru();
  yve();
  UXe();
  pVe();
  Ebe();
  IVe();
  Ri();
  Yve();
  SVe();
});
function To(e) {
  try {
    process.stderr.write($Wn(e));
  } catch {}
}
function $Wn(e) {
  if (e.endsWith(`
`)) {
    return e;
  } else {
    return `${e}
`;
  }
}
function nA(e, n) {
  try {
    To(n);
  } finally {
    process.exit(e);
  }
}
