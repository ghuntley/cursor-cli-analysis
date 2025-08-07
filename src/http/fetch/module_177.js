var P5 = he((Tzt, MTe) => {
  var {
    extractBody: HZn,
    mixinBody: YZn,
    cloneBody: OZn,
    bodyUnusable: CTe
  } = v5();
  var {
    Headers: vTe,
    fill: ZZn,
    HeadersList: Cge,
    setHeadersGuard: qxe,
    getHeadersGuard: JZn,
    setHeadersList: DTe,
    getHeadersList: kTe
  } = e8();
  var {
    FinalizationRegistry: KZn
  } = _Te()();
  var _ge = za();
  var ETe = wn("node:util");
  var {
    isValidHTTPToken: PZn,
    sameOrigin: QTe,
    environmentSettingsObject: Bge
  } = CA();
  var {
    forbiddenMethodsSet: TZn,
    corsSafeListedMethodsSet: WZn,
    referrerPolicy: XZn,
    requestRedirect: VZn,
    requestMode: eJn,
    requestCredentials: nJn,
    requestCache: tJn,
    requestDuplex: aJn
  } = yie();
  var {
    kEnumerableProperty: uc,
    normalizedMethodRecordsBase: iJn,
    normalizedMethodRecords: rJn
  } = _ge;
  var {
    webidl: ya
  } = ys();
  var {
    URLSerializer: oJn
  } = np();
  var {
    kConstruct: kge
  } = yr();
  var cJn = wn("node:assert");
  var {
    getMaxListeners: FTe,
    setMaxListeners: sJn,
    defaultMaxListeners: AJn
  } = wn("node:events");
  var lJn = Symbol("abortController");
  var $Te = new KZn(({
    signal: e,
    abort: n
  }) => {
    e.removeEventListener("abort", n);
  });
  var Ege = new WeakMap();
  var jxe;
  try {
    jxe = FTe(new AbortController().signal) > 0;
  } catch {
    jxe = false;
  }
  function ITe(e) {
    return n;
    function n() {
      let t = e.deref();
      if (t !== undefined) {
        $Te.unregister(n);
        this.removeEventListener("abort", n);
        t.abort(this.reason);
        let a = Ege.get(t.signal);
        if (a !== undefined) {
          if (a.size !== 0) {
            for (let r of a) {
              let o = r.deref();
              if (o !== undefined) {
                o.abort(this.reason);
              }
            }
            a.clear();
          }
          Ege.delete(t.signal);
        }
      }
    }
  }
  var xTe = false;
  class Oi {
    #e;
    #n;
    #t;
    #a;
    constructor(e, n = undefined) {
      ya.util.markAsUncloneable(this);
      if (e === kge) {
        return;
      }
      let t = "Request constructor";
      ya.argumentLengthCheck(arguments, 1, t);
      e = ya.converters.RequestInfo(e, t, "input");
      n = ya.converters.RequestInit(n, t, "init");
      let a = null;
      let r = null;
      let o = Bge.settingsObject.baseUrl;
      let c = null;
      if (typeof e === "string") {
        this.#n = n.dispatcher;
        let w;
        try {
          w = new URL(e, o);
        } catch (C) {
          throw new TypeError("Failed to parse URL from " + e, {
            cause: C
          });
        }
        if (w.username || w.password) {
          throw new TypeError("Request cannot be constructed from a URL that includes credentials: " + e);
        }
        a = Qge({
          urlList: [w]
        });
        r = "cors";
      } else {
        cJn(ya.is.Request(e));
        a = e.#a;
        c = e.#e;
        this.#n = n.dispatcher || e.#n;
      }
      let s = Bge.settingsObject.origin;
      let A = "client";
      if (a.window?.constructor?.name === "EnvironmentSettingsObject" && QTe(a.window, s)) {
        A = a.window;
      }
      if (n.window != null) {
        throw new TypeError(`'window' option '${A}' must be null`);
      }
      if ("window" in n) {
        A = "no-window";
      }
      a = Qge({
        method: a.method,
        headersList: a.headersList,
        unsafeRequest: a.unsafeRequest,
        client: Bge.settingsObject,
        window: A,
        priority: a.priority,
        origin: a.origin,
        referrer: a.referrer,
        referrerPolicy: a.referrerPolicy,
        mode: a.mode,
        credentials: a.credentials,
        cache: a.cache,
        redirect: a.redirect,
        integrity: a.integrity,
        keepalive: a.keepalive,
        reloadNavigation: a.reloadNavigation,
        historyNavigation: a.historyNavigation,
        urlList: [...a.urlList]
      });
      let l = Object.keys(n).length !== 0;
      if (l) {
        if (a.mode === "navigate") {
          a.mode = "same-origin";
        }
        a.reloadNavigation = false;
        a.historyNavigation = false;
        a.origin = "client";
        a.referrer = "client";
        a.referrerPolicy = "";
        a.url = a.urlList[a.urlList.length - 1];
        a.urlList = [a.url];
      }
      if (n.referrer !== undefined) {
        let w = n.referrer;
        if (w === "") {
          a.referrer = "no-referrer";
        } else {
          let C;
          try {
            C = new URL(w, o);
          } catch (Q) {
            throw new TypeError(`Referrer "${w}" is not a valid URL.`, {
              cause: Q
            });
          }
          if (C.protocol === "about:" && C.hostname === "client" || s && !QTe(C, Bge.settingsObject.baseUrl)) {
            a.referrer = "client";
          } else {
            a.referrer = C;
          }
        }
      }
      if (n.referrerPolicy !== undefined) {
        a.referrerPolicy = n.referrerPolicy;
      }
      let p;
      if (n.mode !== undefined) {
        p = n.mode;
      } else {
        p = r;
      }
      if (p === "navigate") {
        throw ya.errors.exception({
          header: "Request constructor",
          message: "invalid request mode navigate."
        });
      }
      if (p != null) {
        a.mode = p;
      }
      if (n.credentials !== undefined) {
        a.credentials = n.credentials;
      }
      if (n.cache !== undefined) {
        a.cache = n.cache;
      }
      if (a.cache === "only-if-cached" && a.mode !== "same-origin") {
        throw new TypeError("'only-if-cached' can be set only with 'same-origin' mode");
      }
      if (n.redirect !== undefined) {
        a.redirect = n.redirect;
      }
      if (n.integrity != null) {
        a.integrity = String(n.integrity);
      }
      if (n.keepalive !== undefined) {
        a.keepalive = Boolean(n.keepalive);
      }
      if (n.method !== undefined) {
        let w = n.method;
        let C = rJn[w];
        if (C !== undefined) {
          a.method = C;
        } else {
          if (!PZn(w)) {
            throw new TypeError(`'${w}' is not a valid HTTP method.`);
          }
          let Q = w.toUpperCase();
          if (TZn.has(Q)) {
            throw new TypeError(`'${w}' HTTP method is unsupported.`);
          }
          w = iJn[Q] ?? w;
          a.method = w;
        }
        if (!xTe && a.method === "patch") {
          process.emitWarning("Using `patch` is highly likely to result in a `405 Method Not Allowed`. `PATCH` is much more likely to succeed.", {
            code: "UNDICI-FETCH-patch"
          });
          xTe = true;
        }
      }
      if (n.signal !== undefined) {
        c = n.signal;
      }
      this.#a = a;
      let g = new AbortController();
      this.#e = g.signal;
      if (c != null) {
        if (c.aborted) {
          g.abort(c.reason);
        } else {
          this[lJn] = g;
          let w = new WeakRef(g);
          let C = ITe(w);
          if (jxe && FTe(c) === AJn) {
            sJn(1500, c);
          }
          _ge.addAbortListener(c, C);
          $Te.register(g, {
            signal: c,
            abort: C
          }, C);
        }
      }
      this.#t = new vTe(kge);
      DTe(this.#t, a.headersList);
      qxe(this.#t, "request");
      if (p === "no-cors") {
        if (!WZn.has(a.method)) {
          throw new TypeError(`'${a.method} is unsupported in no-cors mode.`);
        }
        qxe(this.#t, "request-no-cors");
      }
      if (l) {
        let w = kTe(this.#t);
        let C = n.headers !== undefined ? n.headers : new Cge(w);
        w.clear();
        if (C instanceof Cge) {
          for (let {
            name: Q,
            value: I
          } of C.rawValues()) {
            w.append(Q, I, false);
          }
          w.cookies = C.cookies;
        } else {
          ZZn(this.#t, C);
        }
      }
      let b = ya.is.Request(e) ? e.#a.body : null;
      if ((n.body != null || b != null) && (a.method === "GET" || a.method === "HEAD")) {
        throw new TypeError("Request with GET/HEAD method cannot have body.");
      }
      let f = null;
      if (n.body != null) {
        let [w, C] = HZn(n.body, a.keepalive);
        f = w;
        if (C && !kTe(this.#t).contains("content-type", true)) {
          this.#t.append("content-type", C, true);
        }
      }
      let h = f ?? b;
      if (h != null && h.source == null) {
        if (f != null && n.duplex == null) {
          throw new TypeError("RequestInit: duplex option is required when sending a body.");
        }
        if (a.mode !== "same-origin" && a.mode !== "cors") {
          throw new TypeError("If request is made from ReadableStream, mode should be \"same-origin\" or \"cors\"");
        }
        a.useCORSPreflightFlag = true;
      }
      let y = h;
      if (f == null && b != null) {
        if (CTe(e.#a)) {
          throw new TypeError("Cannot construct a Request with a Request object that has already been used.");
        }
        let w = new TransformStream();
        b.stream.pipeThrough(w);
        y = {
          source: b.source,
          length: b.length,
          stream: w.readable
        };
      }
      this.#a.body = y;
    }
    get method() {
      ya.brandCheck(this, Oi);
      return this.#a.method;
    }
    get url() {
      ya.brandCheck(this, Oi);
      return oJn(this.#a.url);
    }
    get headers() {
      ya.brandCheck(this, Oi);
      return this.#t;
    }
    get destination() {
      ya.brandCheck(this, Oi);
      return this.#a.destination;
    }
    get referrer() {
      ya.brandCheck(this, Oi);
      if (this.#a.referrer === "no-referrer") {
        return "";
      }
      if (this.#a.referrer === "client") {
        return "about:client";
      }
      return this.#a.referrer.toString();
    }
    get referrerPolicy() {
      ya.brandCheck(this, Oi);
      return this.#a.referrerPolicy;
    }
    get mode() {
      ya.brandCheck(this, Oi);
      return this.#a.mode;
    }
    get credentials() {
      ya.brandCheck(this, Oi);
      return this.#a.credentials;
    }
    get cache() {
      ya.brandCheck(this, Oi);
      return this.#a.cache;
    }
    get redirect() {
      ya.brandCheck(this, Oi);
      return this.#a.redirect;
    }
    get integrity() {
      ya.brandCheck(this, Oi);
      return this.#a.integrity;
    }
    get keepalive() {
      ya.brandCheck(this, Oi);
      return this.#a.keepalive;
    }
    get isReloadNavigation() {
      ya.brandCheck(this, Oi);
      return this.#a.reloadNavigation;
    }
    get isHistoryNavigation() {
      ya.brandCheck(this, Oi);
      return this.#a.historyNavigation;
    }
    get signal() {
      ya.brandCheck(this, Oi);
      return this.#e;
    }
    get body() {
      ya.brandCheck(this, Oi);
      if (this.#a.body) {
        return this.#a.body.stream;
      } else {
        return null;
      }
    }
    get bodyUsed() {
      ya.brandCheck(this, Oi);
      return !!this.#a.body && _ge.isDisturbed(this.#a.body.stream);
    }
    get duplex() {
      ya.brandCheck(this, Oi);
      return "half";
    }
    clone() {
      ya.brandCheck(this, Oi);
      if (CTe(this.#a)) {
        throw new TypeError("unusable");
      }
      let e = GTe(this.#a);
      let n = new AbortController();
      if (this.signal.aborted) {
        n.abort(this.signal.reason);
      } else {
        let t = Ege.get(this.signal);
        if (t === undefined) {
          t = new Set();
          Ege.set(this.signal, t);
        }
        let a = new WeakRef(n);
        t.add(a);
        _ge.addAbortListener(n.signal, ITe(a));
      }
      return LTe(e, this.#n, n.signal, JZn(this.#t));
    }
    [ETe.inspect.custom](e, n) {
      if (n.depth === null) {
        n.depth = 2;
      }
      n.colors ??= true;
      let t = {
        method: this.method,
        url: this.url,
        headers: this.headers,
        destination: this.destination,
        referrer: this.referrer,
        referrerPolicy: this.referrerPolicy,
        mode: this.mode,
        credentials: this.credentials,
        cache: this.cache,
        redirect: this.redirect,
        integrity: this.integrity,
        keepalive: this.keepalive,
        isReloadNavigation: this.isReloadNavigation,
        isHistoryNavigation: this.isHistoryNavigation,
        signal: this.signal
      };
      return `Request ${ETe.formatWithOptions(n, t)}`;
    }
    static setRequestSignal(e, n) {
      e.#e = n;
      return e;
    }
    static getRequestDispatcher(e) {
      return e.#n;
    }
    static setRequestDispatcher(e, n) {
      e.#n = n;
    }
    static setRequestHeaders(e, n) {
      e.#t = n;
    }
    static getRequestState(e) {
      return e.#a;
    }
    static setRequestState(e, n) {
      e.#a = n;
    }
  }
  var {
    setRequestSignal: pJn,
    getRequestDispatcher: mJn,
    setRequestDispatcher: uJn,
    setRequestHeaders: dJn,
    getRequestState: NTe,
    setRequestState: gJn
  } = Oi;
  Reflect.deleteProperty(Oi, "setRequestSignal");
  Reflect.deleteProperty(Oi, "getRequestDispatcher");
  Reflect.deleteProperty(Oi, "setRequestDispatcher");
  Reflect.deleteProperty(Oi, "setRequestHeaders");
  Reflect.deleteProperty(Oi, "getRequestState");
  Reflect.deleteProperty(Oi, "setRequestState");
  YZn(Oi, NTe);
  function Qge(e) {
    return {
      method: e.method ?? "GET",
      localURLsOnly: e.localURLsOnly ?? false,
      unsafeRequest: e.unsafeRequest ?? false,
      body: e.body ?? null,
      client: e.client ?? null,
      reservedClient: e.reservedClient ?? null,
      replacesClientId: e.replacesClientId ?? "",
      window: e.window ?? "client",
      keepalive: e.keepalive ?? false,
      serviceWorkers: e.serviceWorkers ?? "all",
      initiator: e.initiator ?? "",
      destination: e.destination ?? "",
      priority: e.priority ?? null,
      origin: e.origin ?? "client",
      policyContainer: e.policyContainer ?? "client",
      referrer: e.referrer ?? "client",
      referrerPolicy: e.referrerPolicy ?? "",
      mode: e.mode ?? "no-cors",
      useCORSPreflightFlag: e.useCORSPreflightFlag ?? false,
      credentials: e.credentials ?? "same-origin",
      useCredentials: e.useCredentials ?? false,
      cache: e.cache ?? "default",
      redirect: e.redirect ?? "follow",
      integrity: e.integrity ?? "",
      cryptoGraphicsNonceMetadata: e.cryptoGraphicsNonceMetadata ?? "",
      parserMetadata: e.parserMetadata ?? "",
      reloadNavigation: e.reloadNavigation ?? false,
      historyNavigation: e.historyNavigation ?? false,
      userActivation: e.userActivation ?? false,
      taintedOrigin: e.taintedOrigin ?? false,
      redirectCount: e.redirectCount ?? 0,
      responseTainting: e.responseTainting ?? "basic",
      preventNoCacheCacheControlHeaderModification: e.preventNoCacheCacheControlHeaderModification ?? false,
      done: e.done ?? false,
      timingAllowFailed: e.timingAllowFailed ?? false,
      urlList: e.urlList,
      url: e.urlList[0],
      headersList: e.headersList ? new Cge(e.headersList) : new Cge()
    };
  }
  function GTe(e) {
    let n = Qge({
      ...e,
      body: null
    });
    if (e.body != null) {
      n.body = OZn(n, e.body);
    }
    return n;
  }
  function LTe(e, n, t, a) {
    let r = new Oi(kge);
    gJn(r, e);
    uJn(r, n);
    pJn(r, t);
    let o = new vTe(kge);
    dJn(r, o);
    DTe(o, e.headersList);
    qxe(o, a);
    return r;
  }
  Object.defineProperties(Oi.prototype, {
    method: uc,
    url: uc,
    headers: uc,
    redirect: uc,
    clone: uc,
    signal: uc,
    duplex: uc,
    destination: uc,
    body: uc,
    bodyUsed: uc,
    isHistoryNavigation: uc,
    isReloadNavigation: uc,
    keepalive: uc,
    integrity: uc,
    cache: uc,
    credentials: uc,
    attribute: uc,
    referrerPolicy: uc,
    referrer: uc,
    mode: uc,
    [Symbol.toStringTag]: {
      value: "Request",
      configurable: true
    }
  });
  ya.is.Request = ya.util.MakeTypeAssertion(Oi);
  ya.converters.RequestInfo = function (e, n, t) {
    if (typeof e === "string") {
      return ya.converters.USVString(e);
    }
    if (ya.is.Request(e)) {
      return e;
    }
    return ya.converters.USVString(e);
  };
  ya.converters.RequestInit = ya.dictionaryConverter([{
    key: "method",
    converter: ya.converters.ByteString
  }, {
    key: "headers",
    converter: ya.converters.HeadersInit
  }, {
    key: "body",
    converter: ya.nullableConverter(ya.converters.BodyInit)
  }, {
    key: "referrer",
    converter: ya.converters.USVString
  }, {
    key: "referrerPolicy",
    converter: ya.converters.DOMString,
    allowedValues: XZn
  }, {
    key: "mode",
    converter: ya.converters.DOMString,
    allowedValues: eJn
  }, {
    key: "credentials",
    converter: ya.converters.DOMString,
    allowedValues: nJn
  }, {
    key: "cache",
    converter: ya.converters.DOMString,
    allowedValues: tJn
  }, {
    key: "redirect",
    converter: ya.converters.DOMString,
    allowedValues: VZn
  }, {
    key: "integrity",
    converter: ya.converters.DOMString
  }, {
    key: "keepalive",
    converter: ya.converters.boolean
  }, {
    key: "signal",
    converter: ya.nullableConverter(e => ya.converters.AbortSignal(e, "RequestInit", "signal"))
  }, {
    key: "window",
    converter: ya.converters.any
  }, {
    key: "duplex",
    converter: ya.converters.DOMString,
    allowedValues: aJn
  }, {
    key: "dispatcher",
    converter: ya.converters.any
  }]);
  MTe.exports = {
    Request: Oi,
    makeRequest: Qge,
    fromInnerRequest: LTe,
    cloneRequest: GTe,
    getRequestDispatcher: mJn,
    getRequestState: NTe
  };
});
