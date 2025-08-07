// React core module - provides main React functionality including components, hooks, and utilities
var reactCore = he(ReactExports => {
  // React Symbol constants for different element types
  var REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element");
  var REACT_PORTAL_TYPE = Symbol.for("react.portal");
  var REACT_FRAGMENT_TYPE = Symbol.for("react.fragment");
  var REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode");
  var REACT_PROFILER_TYPE = Symbol.for("react.profiler");
  var REACT_CONSUMER_TYPE = Symbol.for("react.consumer");
  var REACT_CONTEXT_TYPE = Symbol.for("react.context");
  var REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref");
  var REACT_SUSPENSE_TYPE = Symbol.for("react.suspense");
  var REACT_MEMO_TYPE = Symbol.for("react.memo");
  var REACT_LAZY_TYPE = Symbol.for("react.lazy");
  var ITERATOR_SYMBOL = Symbol.iterator;
  function RWn(e) {
    if (e === null || typeof e !== "object") {
      return null;
    }
    e = YVe && e[YVe] || e["@@iterator"];
    if (typeof e === "function") {
      return e;
    } else {
      return null;
    }
  }
  var TVe = {
    isMounted: function () {
      return false;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  };
  var WVe = Object.assign;
  var XVe = {};
  function eT(e, n, t) {
    this.props = e;
    this.context = n;
    this.refs = XVe;
    this.updater = t || TVe;
  }
  eT.prototype.isReactComponent = {};
  eT.prototype.setState = function (e, n) {
    if (typeof e !== "object" && typeof e !== "function" && e != null) {
      throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
    }
    this.updater.enqueueSetState(this, e, n, "setState");
  };
  eT.prototype.forceUpdate = function (e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate");
  };
  function VVe() {}
  VVe.prototype = eT.prototype;
  function Pve(e, n, t) {
    this.props = e;
    this.context = n;
    this.refs = XVe;
    this.updater = t || TVe;
  }
  var Tve = Pve.prototype = new VVe();
  Tve.constructor = Pve;
  WVe(Tve, eT.prototype);
  Tve.isPureReactComponent = true;
  var OVe = Array.isArray;
  var Xr = {
    H: null,
    A: null,
    T: null,
    S: null,
    V: null
  };
  var een = Object.prototype.hasOwnProperty;
  function Wve(e, n, t, a, r, o) {
    t = o.ref;
    return {
      $$typeof: Kve,
      type: e,
      key: n,
      ref: t !== undefined ? t : null,
      props: o
    };
  }
  function HWn(e, n) {
    return Wve(e.type, n, undefined, undefined, undefined, e.props);
  }
  function Xve(e) {
    return typeof e === "object" && e !== null && e.$$typeof === Kve;
  }
  function YWn(e) {
    var n = {
      "=": "=0",
      ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function (t) {
      return n[t];
    });
  }
  var ZVe = /\/+/g;
  function Jve(e, n) {
    if (typeof e === "object" && e !== null && e.key != null) {
      return YWn("" + e.key);
    } else {
      return n.toString(36);
    }
  }
  function JVe() {}
  function OWn(e) {
    switch (e.status) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw e.reason;
      default:
        if (typeof e.status === "string") {
          e.then(JVe, JVe);
        } else {
          e.status = "pending";
          e.then(function (n) {
            if (e.status === "pending") {
              e.status = "fulfilled";
              e.value = n;
            }
          }, function (n) {
            if (e.status === "pending") {
              e.status = "rejected";
              e.reason = n;
            }
          });
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw e.reason;
        }
    }
    throw e;
  }
  function VP(e, n, t, a, r) {
    var o = typeof e;
    if (o === "undefined" || o === "boolean") {
      e = null;
    }
    var c = false;
    if (e === null) {
      c = true;
    } else {
      switch (o) {
        case "bigint":
        case "string":
        case "number":
          c = true;
          break;
        case "object":
          switch (e.$$typeof) {
            case Kve:
            case NWn:
              c = true;
              break;
            case PVe:
              c = e._init;
              return VP(c(e._payload), n, t, a, r);
          }
      }
    }
    if (c) {
      r = r(e);
      c = a === "" ? "." + Jve(e, 0) : a;
      if (OVe(r)) {
        t = "";
        if (c != null) {
          t = c.replace(ZVe, "$&/") + "/";
        }
        VP(r, n, t, "", function (l) {
          return l;
        });
      } else if (r != null) {
        if (Xve(r)) {
          r = HWn(r, t + (r.key == null || e && e.key === r.key ? "" : ("" + r.key).replace(ZVe, "$&/") + "/") + c);
        }
        n.push(r);
      }
      return 1;
    }
    c = 0;
    var s = a === "" ? "." : a + ":";
    if (OVe(e)) {
      for (var A = 0; A < e.length; A++) {
        a = e[A];
        o = s + Jve(a, A);
        c += VP(a, n, t, o, r);
      }
    } else {
      A = RWn(e);
      if (typeof A === "function") {
        e = A.call(e);
        A = 0;
        while (!(a = e.next()).done) {
          a = a.value;
          o = s + Jve(a, A++);
          c += VP(a, n, t, o, r);
        }
      } else if (o === "object") {
        if (typeof e.then === "function") {
          return VP(OWn(e), n, t, a, r);
        }
        n = String(e);
        throw Error("Objects are not valid as a React child (found: " + (n === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : n) + "). If you meant to render a collection of children, use an array instead.");
      }
    }
    return c;
  }
  function Lbe(e, n, t) {
    if (e == null) {
      return e;
    }
    var a = [];
    var r = 0;
    VP(e, a, "", "", function (o) {
      return n.call(t, o, r++);
    });
    return a;
  }
  function ZWn(e) {
    if (e._status === -1) {
      var n = e._result;
      n = n();
      n.then(function (t) {
        if (e._status === 0 || e._status === -1) {
          e._status = 1;
          e._result = t;
        }
      }, function (t) {
        if (e._status === 0 || e._status === -1) {
          e._status = 2;
          e._result = t;
        }
      });
      if (e._status === -1) {
        e._status = 0;
        e._result = n;
      }
    }
    if (e._status === 1) {
      return e._result.default;
    }
    throw e._result;
  }
  var KVe = typeof reportError === "function" ? reportError : function (e) {
    if (typeof window === "object" && typeof window.ErrorEvent === "function") {
      var n = new window.ErrorEvent("error", {
        bubbles: true,
        cancelable: true,
        message: typeof e === "object" && e !== null && typeof e.message === "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(n)) {
        return;
      }
    } else if (typeof process === "object" && typeof process.emit === "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  };
  function JWn() {}
  KWn.Children = {
    map: Lbe,
    forEach: function (e, n, t) {
      Lbe(e, function () {
        n.apply(this, arguments);
      }, t);
    },
    count: function (e) {
      var n = 0;
      Lbe(e, function () {
        n++;
      });
      return n;
    },
    toArray: function (e) {
      return Lbe(e, function (n) {
        return n;
      }) || [];
    },
    only: function (e) {
      if (!Xve(e)) {
        throw Error("React.Children.only expected to receive a single React element child.");
      }
      return e;
    }
  };
  KWn.Component = eT;
  KWn.Fragment = GWn;
  KWn.Profiler = MWn;
  KWn.PureComponent = Pve;
  KWn.StrictMode = LWn;
  KWn.Suspense = SWn;
  KWn.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Xr;
  KWn.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function (e) {
      return Xr.H.useMemoCache(e);
    }
  };
  KWn.cache = function (e) {
    return function () {
      return e.apply(null, arguments);
    };
  };
  KWn.cloneElement = function (e, n, t) {
    if (e === null || e === undefined) {
      throw Error("The argument must be a React element, but you passed " + e + ".");
    }
    var a = WVe({}, e.props);
    var r = e.key;
    var o = undefined;
    if (n != null) {
      if (n.ref !== undefined) {
        o = undefined;
      }
      if (n.key !== undefined) {
        r = "" + n.key;
      }
      for (c in n) {
        if (!!een.call(n, c) && c !== "key" && c !== "__self" && c !== "__source" && (c !== "ref" || n.ref !== undefined)) {
          a[c] = n[c];
        }
      }
    }
    var c = arguments.length - 2;
    if (c === 1) {
      a.children = t;
    } else if (c > 1) {
      var s = Array(c);
      for (var A = 0; A < c; A++) {
        s[A] = arguments[A + 2];
      }
      a.children = s;
    }
    return Wve(e.type, r, undefined, undefined, o, a);
  };
  KWn.createContext = function (e) {
    e = {
      $$typeof: jWn,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    };
    e.Provider = e;
    e.Consumer = {
      $$typeof: qWn,
      _context: e
    };
    return e;
  };
  KWn.createElement = function (e, n, t) {
    var a;
    var r = {};
    var o = null;
    if (n != null) {
      if (n.key !== undefined) {
        o = "" + n.key;
      }
      for (a in n) {
        if (een.call(n, a) && a !== "key" && a !== "__self" && a !== "__source") {
          r[a] = n[a];
        }
      }
    }
    var c = arguments.length - 2;
    if (c === 1) {
      r.children = t;
    } else if (c > 1) {
      var s = Array(c);
      for (var A = 0; A < c; A++) {
        s[A] = arguments[A + 2];
      }
      r.children = s;
    }
    if (e && e.defaultProps) {
      c = e.defaultProps;
      for (a in c) {
        if (r[a] === undefined) {
          r[a] = c[a];
        }
      }
    }
    return Wve(e, o, undefined, undefined, null, r);
  };
  KWn.createRef = function () {
    return {
      current: null
    };
  };
  KWn.forwardRef = function (e) {
    return {
      $$typeof: UWn,
      render: e
    };
  };
  KWn.isValidElement = Xve;
  KWn.lazy = function (e) {
    return {
      $$typeof: PVe,
      _payload: {
        _status: -1,
        _result: e
      },
      _init: ZWn
    };
  };
  KWn.memo = function (e, n) {
    return {
      $$typeof: zWn,
      type: e,
      compare: n === undefined ? null : n
    };
  };
  KWn.startTransition = function (e) {
    var n = Xr.T;
    var t = {};
    Xr.T = t;
    try {
      var a = e();
      var r = Xr.S;
      if (r !== null) {
        r(t, a);
      }
      if (typeof a === "object" && a !== null && typeof a.then === "function") {
        a.then(JWn, KVe);
      }
    } catch (o) {
      KVe(o);
    } finally {
      Xr.T = n;
    }
  };
  KWn.unstable_useCacheRefresh = function () {
    return Xr.H.useCacheRefresh();
  };
  KWn.use = function (e) {
    return Xr.H.use(e);
  };
  KWn.useActionState = function (e, n, t) {
    return Xr.H.useActionState(e, n, t);
  };
  KWn.useCallback = function (e, n) {
    return Xr.H.useCallback(e, n);
  };
  KWn.useContext = function (e) {
    return Xr.H.useContext(e);
  };
  KWn.useDebugValue = function () {};
  KWn.useDeferredValue = function (e, n) {
    return Xr.H.useDeferredValue(e, n);
  };
  KWn.useEffect = function (e, n, t) {
    var a = Xr.H;
    if (typeof t === "function") {
      throw Error("useEffect CRUD overload is not enabled in this build of React.");
    }
    return a.useEffect(e, n);
  };
  KWn.useId = function () {
    return Xr.H.useId();
  };
  KWn.useImperativeHandle = function (e, n, t) {
    return Xr.H.useImperativeHandle(e, n, t);
  };
  KWn.useInsertionEffect = function (e, n) {
    return Xr.H.useInsertionEffect(e, n);
  };
  KWn.useLayoutEffect = function (e, n) {
    return Xr.H.useLayoutEffect(e, n);
  };
  KWn.useMemo = function (e, n) {
    return Xr.H.useMemo(e, n);
  };
  KWn.useOptimistic = function (e, n) {
    return Xr.H.useOptimistic(e, n);
  };
  KWn.useReducer = function (e, n, t) {
    return Xr.H.useReducer(e, n, t);
  };
  KWn.useRef = function (e) {
    return Xr.H.useRef(e);
  };
  KWn.useState = function (e) {
    return Xr.H.useState(e);
  };
  KWn.useSyncExternalStore = function (e, n, t) {
    return Xr.H.useSyncExternalStore(e, n, t);
  };
  KWn.useTransition = function () {
    return Xr.H.useTransition();
  };
  KWn.version = "19.1.0";
});
function nen(e, n, {
  signal: t,
  edges: a
} = {}) {
  let r = undefined;
  let o = null;
  let c = a != null && a.includes("leading");
  let s = a == null || a.includes("trailing");
  let A = () => {
    if (o !== null) {
      e.apply(r, o);
      r = undefined;
      o = null;
    }
  };
  let l = () => {
    if (s) {
      A();
    }
    f();
  };
  let p = null;
  let g = () => {
    if (p != null) {
      clearTimeout(p);
    }
    p = setTimeout(() => {
      p = null;
      l();
    }, n);
  };
  let b = () => {
    if (p !== null) {
      clearTimeout(p);
      p = null;
    }
  };
  let f = () => {
    b();
    r = undefined;
    o = null;
  };
  let h = () => {
    b();
    A();
  };
  let y = function (...w) {
    if (t?.aborted) {
      return;
    }
    r = this;
    o = w;
    let C = p == null;
    g();
    if (c && C) {
      A();
    }
  };
  y.schedule = g;
  y.cancel = f;
  y.flush = h;
  t?.addEventListener("abort", f, {
    once: true
  });
  return y;
}
var ten = () => {};
function aen(e, n = 0, t = {}) {
  if (typeof t !== "object") {
    t = {};
  }
  let {
    leading: a = false,
    trailing: r = true,
    maxWait: o
  } = t;
  let c = Array(2);
  if (a) {
    c[0] = "leading";
  }
  if (r) {
    c[1] = "trailing";
  }
  let s = undefined;
  let A = null;
  let l = nen(function (...b) {
    s = e.apply(this, b);
    A = null;
  }, n, {
    edges: c
  });
  let p = function (...b) {
    if (o != null) {
      if (A === null) {
        A = Date.now();
      }
      if (Date.now() - A >= o) {
        s = e.apply(this, b);
        A = Date.now();
        l.cancel();
        l.schedule();
        return s;
      }
    }
    l.apply(this, b);
    return s;
  };
  let g = () => {
    l.flush();
    return s;
  };
  p.cancel = l.cancel;
  p.flush = g;
  return p;
}
var ien = G(() => {
  ten();
});
function Mbe(e, n = 0, t = {}) {
  if (typeof t !== "object") {
    t = {};
  }
  let {
    leading: a = true,
    trailing: r = true
  } = t;
  return aen(e, n, {
    leading: a,
    trailing: r,
    maxWait: n
  });
}
var ren = G(() => {
  ien();
});
var oen = G(() => {
  ren();
});
var qbe;
var WZt;
var XZt;
var VZt;
var eJt;
var nJt;
var tJt;
var aJt;
var iJt;
var rJt;
var zce;
var oJt;
var cJt;
var sJt;
var AJt;
var lJt;
var cen = G(() => {
  qbe = globalThis.window?.document !== undefined;
  WZt = globalThis.process?.versions?.node !== undefined;
  XZt = globalThis.process?.versions?.bun !== undefined;
  VZt = globalThis.Deno?.version?.deno !== undefined;
  eJt = globalThis.process?.versions?.electron !== undefined;
  nJt = globalThis.navigator?.userAgent?.includes("jsdom") === true;
  tJt = typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
  aJt = typeof DedicatedWorkerGlobalScope !== "undefined" && globalThis instanceof DedicatedWorkerGlobalScope;
  iJt = typeof SharedWorkerGlobalScope !== "undefined" && globalThis instanceof SharedWorkerGlobalScope;
  rJt = typeof ServiceWorkerGlobalScope !== "undefined" && globalThis instanceof ServiceWorkerGlobalScope;
  zce = globalThis.navigator?.userAgentData?.platform;
  oJt = zce === "macOS" || globalThis.navigator?.platform === "MacIntel" || globalThis.navigator?.userAgent?.includes(" Mac ") === true || globalThis.process?.platform === "darwin";
  cJt = zce === "Windows" || globalThis.navigator?.platform === "Win32" || globalThis.process?.platform === "win32";
  sJt = zce === "Linux" || globalThis.navigator?.platform?.startsWith("Linux") === true || globalThis.navigator?.userAgent?.includes(" Linux ") === true || globalThis.process?.platform === "linux";
  AJt = zce === "iOS" || globalThis.navigator?.platform === "MacIntel" && globalThis.navigator?.maxTouchPoints > 1 || /iPad|iPhone|iPod/.test(globalThis.navigator?.platform);
  lJt = zce === "Android" || globalThis.navigator?.platform === "Android" || globalThis.navigator?.userAgent?.includes(" Android ") === true || globalThis.process?.platform === "android";
});
var z3 = {};
$e(z3, {
  scrollUp: () => VXn,
  scrollDown: () => eVn,
  link: () => oVn,
  image: () => cVn,
  iTerm: () => sVn,
  exitAlternativeScreen: () => iVn,
  eraseUp: () => XXn,
  eraseStartLine: () => TXn,
  eraseScreen: () => Vve,
  eraseLines: () => KXn,
  eraseLine: () => pen,
  eraseEndLine: () => PXn,
  eraseDown: () => WXn,
  enterAlternativeScreen: () => aVn,
  cursorUp: () => Aen,
  cursorTo: () => MXn,
  cursorShow: () => JXn,
  cursorSavePosition: () => zXn,
  cursorRestorePosition: () => RXn,
  cursorPrevLine: () => OXn,
  cursorNextLine: () => YXn,
  cursorMove: () => qXn,
  cursorLeft: () => len,
  cursorHide: () => ZXn,
  cursorGetPosition: () => HXn,
  cursorForward: () => UXn,
  cursorDown: () => jXn,
  cursorBackward: () => SXn,
  clearTerminal: () => tVn,
  clearScreen: () => nVn,
  beep: () => rVn
});
import eDe from "node:process";
var Vi = "[";
var Hce = "]";
var nT = "";
var Rce = ";";
var sen;
var GXn;
var LXn;
var MXn = (e, n) => {
  if (typeof e !== "number") {
    throw new TypeError("The `x` argument is required");
  }
  if (typeof n !== "number") {
    return Vi + (e + 1) + "G";
  }
  return Vi + (n + 1) + Rce + (e + 1) + "H";
};
var qXn = (e, n) => {
  if (typeof e !== "number") {
    throw new TypeError("The `x` argument is required");
  }
  let t = "";
  if (e < 0) {
    t += Vi + -e + "D";
  } else if (e > 0) {
    t += Vi + e + "C";
  }
  if (n < 0) {
    t += Vi + -n + "A";
  } else if (n > 0) {
    t += Vi + n + "B";
  }
  return t;
};
var Aen = (e = 1) => Vi + e + "A";
var jXn = (e = 1) => Vi + e + "B";
var UXn = (e = 1) => Vi + e + "C";
var SXn = (e = 1) => Vi + e + "D";
var len;
var zXn;
var RXn;
var HXn;
var YXn;
var OXn;
var ZXn;
var JXn;
var KXn = e => {
  let n = "";
  for (let t = 0; t < e; t++) {
    n += pen + (t < e - 1 ? Aen() : "");
  }
  if (e) {
    n += len;
  }
  return n;
};
var PXn;
var TXn;
var pen;
var WXn;
var XXn;
var Vve;
var VXn;
var eVn;
var nVn = "c";
var tVn;
var aVn;
var iVn;
var rVn;
var oVn = (e, n) => [Hce, "8", Rce, Rce, n, nT, e, Hce, "8", Rce, Rce, nT].join("");
var cVn = (e, n = {}) => {
  let t = `${Hce}1337;File=inline=1`;
  if (n.width) {
    t += `;width=${n.width}`;
  }
  if (n.height) {
    t += `;height=${n.height}`;
  }
  if (n.preserveAspectRatio === false) {
    t += ";preserveAspectRatio=0";
  }
  return t + ":" + Buffer.from(e).toString("base64") + nT;
};
var sVn;
var nDe = G(() => {
  cen();
  sen = !qbe && eDe.env.TERM_PROGRAM === "Apple_Terminal";
  GXn = !qbe && eDe.platform === "win32";
  LXn = qbe ? () => {
    throw new Error("`process.cwd()` only works in Node.js, not the browser.");
  } : eDe.cwd;
  len = Vi + "G";
  zXn = sen ? "7" : Vi + "s";
  RXn = sen ? "8" : Vi + "u";
  HXn = Vi + "6n";
  YXn = Vi + "E";
  OXn = Vi + "F";
  ZXn = Vi + "?25l";
  JXn = Vi + "?25h";
  PXn = Vi + "K";
  TXn = Vi + "1K";
  pen = Vi + "2K";
  WXn = Vi + "J";
  XXn = Vi + "1J";
  Vve = Vi + "2J";
  VXn = Vi + "S";
  eVn = Vi + "T";
  tVn = GXn ? `${Vve}${Vi}0f` : `${Vve}${Vi}3J${Vi}H`;
  aVn = Vi + "?1049h";
  iVn = Vi + "?1049l";
  rVn = nT;
  sVn = {
    setCwd: (e = LXn()) => `${Hce}50;CurrentDir=${e}${nT}`,
    annotation(e, n = {}) {
      let t = `${Hce}1337;`;
      let a = n.x !== undefined;
      let r = n.y !== undefined;
      if ((a || r) && (!a || !r || n.length === undefined)) {
        throw new Error("`x`, `y` and `length` must be defined when `x` or `y` is defined");
      }
      e = e.replaceAll("|", "");
      t += n.isHidden ? "AddHiddenAnnotation=" : "AddAnnotation=";
      if (n.length > 0) {
        t += (a ? [e, n.length, n.x, n.y] : [n.length, e]).join("|");
      } else {
        t += e;
      }
      return t + nT;
    }
  };
});
var tDe = G(() => {
  nDe();
  nDe();
});
import { env as Yce } from "node:process";
var AVn;
var R3;
var men = G(() => {
  AVn = Yce.CI !== "0" && Yce.CI !== "false" && ("CI" in Yce || "CONTINUOUS_INTEGRATION" in Yce || Object.keys(Yce).some(e => e.startsWith("CI_")));
  R3 = AVn;
});
function aDe(e, {
  include: n,
  exclude: t
} = {}) {
  let a = r => {
    let o = c => typeof c === "string" ? r === c : c.test(r);
    if (n) {
      return n.some(o);
    }
    if (t) {
      return !t.some(o);
    }
    return true;
  };
  for (let [r, o] of lVn(e.constructor.prototype)) {
    if (o === "constructor" || !a(o)) {
      continue;
    }
    let c = Reflect.getOwnPropertyDescriptor(r, o);
    if (c && typeof c.value === "function") {
      e[o] = e[o].bind(e);
    }
  }
  return e;
}
var lVn = e => {
  let n = new Set();
  do {
    for (let t of Reflect.ownKeys(e)) {
      n.add([e, t]);
    }
  } while ((e = Reflect.getPrototypeOf(e)) && e !== Object.prototype);
  return n;
};
