var Xie = he((Kzt, bTe) => {
  var {
    Headers: pTe,
    HeadersList: oTe,
    fill: wZn,
    getHeadersGuard: BZn,
    setHeadersGuard: mTe,
    setHeadersList: uTe
  } = e8();
  var {
    extractBody: cTe,
    cloneBody: _Zn,
    mixinBody: CZn,
    hasFinalizationRegistry: kZn,
    streamRegistry: EZn,
    bodyUnusable: QZn
  } = v5();
  var dTe = za();
  var sTe = wn("node:util");
  var {
    kEnumerableProperty: ip
  } = dTe;
  var {
    isValidReasonPhrase: IZn,
    isCancelled: xZn,
    isAborted: vZn,
    serializeJavascriptValueToJSONString: DZn,
    isErrorLike: FZn,
    isomorphicEncode: $Zn,
    environmentSettingsObject: NZn
  } = CA();
  var {
    redirectStatusSet: GZn,
    nullBodyStatus: LZn
  } = yie();
  var {
    webidl: _i
  } = ys();
  var {
    URLSerializer: ATe
  } = np();
  var {
    kConstruct: yge
  } = yr();
  var Lxe = wn("node:assert");
  var {
    types: MZn
  } = wn("node:util");
  var qZn = new TextEncoder("utf-8");
  class Do {
    #e;
    #n;
    static error() {
      return Wie(wge(), "immutable");
    }
    static json(e, n = undefined) {
      _i.argumentLengthCheck(arguments, 1, "Response.json");
      if (n !== null) {
        n = _i.converters.ResponseInit(n);
      }
      let t = qZn.encode(DZn(e));
      let a = cTe(t);
      let r = Wie(K5({}), "response");
      lTe(r, n, {
        body: a[0],
        type: "application/json"
      });
      return r;
    }
    static redirect(e, n = 302) {
      _i.argumentLengthCheck(arguments, 1, "Response.redirect");
      e = _i.converters.USVString(e);
      n = _i.converters["unsigned short"](n);
      let t;
      try {
        t = new URL(e, NZn.settingsObject.baseUrl);
      } catch (o) {
        throw new TypeError(`Failed to parse URL from ${e}`, {
          cause: o
        });
      }
      if (!GZn.has(n)) {
        throw new RangeError(`Invalid status code ${n}`);
      }
      let a = Wie(K5({}), "immutable");
      a.#n.status = n;
      let r = $Zn(ATe(t));
      a.#n.headersList.append("location", r, true);
      return a;
    }
    constructor(e = null, n = undefined) {
      _i.util.markAsUncloneable(this);
      if (e === yge) {
        return;
      }
      if (e !== null) {
        e = _i.converters.BodyInit(e);
      }
      n = _i.converters.ResponseInit(n);
      this.#n = K5({});
      this.#e = new pTe(yge);
      mTe(this.#e, "response");
      uTe(this.#e, this.#n.headersList);
      let t = null;
      if (e != null) {
        let [a, r] = cTe(e);
        t = {
          body: a,
          type: r
        };
      }
      lTe(this, n, t);
    }
    get type() {
      _i.brandCheck(this, Do);
      return this.#n.type;
    }
    get url() {
      _i.brandCheck(this, Do);
      let e = this.#n.urlList;
      let n = e[e.length - 1] ?? null;
      if (n === null) {
        return "";
      }
      return ATe(n, true);
    }
    get redirected() {
      _i.brandCheck(this, Do);
      return this.#n.urlList.length > 1;
    }
    get status() {
      _i.brandCheck(this, Do);
      return this.#n.status;
    }
    get ok() {
      _i.brandCheck(this, Do);
      return this.#n.status >= 200 && this.#n.status <= 299;
    }
    get statusText() {
      _i.brandCheck(this, Do);
      return this.#n.statusText;
    }
    get headers() {
      _i.brandCheck(this, Do);
      return this.#e;
    }
    get body() {
      _i.brandCheck(this, Do);
      if (this.#n.body) {
        return this.#n.body.stream;
      } else {
        return null;
      }
    }
    get bodyUsed() {
      _i.brandCheck(this, Do);
      return !!this.#n.body && dTe.isDisturbed(this.#n.body.stream);
    }
    clone() {
      _i.brandCheck(this, Do);
      if (QZn(this.#n)) {
        throw _i.errors.exception({
          header: "Response.clone",
          message: "Body has already been consumed."
        });
      }
      let e = Mxe(this.#n);
      return Wie(e, BZn(this.#e));
    }
    [sTe.inspect.custom](e, n) {
      if (n.depth === null) {
        n.depth = 2;
      }
      n.colors ??= true;
      let t = {
        status: this.status,
        statusText: this.statusText,
        headers: this.headers,
        body: this.body,
        bodyUsed: this.bodyUsed,
        ok: this.ok,
        redirected: this.redirected,
        type: this.type,
        url: this.url
      };
      return `Response ${sTe.formatWithOptions(n, t)}`;
    }
    static getResponseHeaders(e) {
      return e.#e;
    }
    static setResponseHeaders(e, n) {
      e.#e = n;
    }
    static getResponseState(e) {
      return e.#n;
    }
    static setResponseState(e, n) {
      e.#n = n;
    }
  }
  var {
    getResponseHeaders: jZn,
    setResponseHeaders: UZn,
    getResponseState: n8,
    setResponseState: SZn
  } = Do;
  Reflect.deleteProperty(Do, "getResponseHeaders");
  Reflect.deleteProperty(Do, "setResponseHeaders");
  Reflect.deleteProperty(Do, "getResponseState");
  Reflect.deleteProperty(Do, "setResponseState");
  CZn(Do, n8);
  Object.defineProperties(Do.prototype, {
    type: ip,
    url: ip,
    status: ip,
    ok: ip,
    redirected: ip,
    statusText: ip,
    headers: ip,
    clone: ip,
    body: ip,
    bodyUsed: ip,
    [Symbol.toStringTag]: {
      value: "Response",
      configurable: true
    }
  });
  Object.defineProperties(Do, {
    json: ip,
    redirect: ip,
    error: ip
  });
  function Mxe(e) {
    if (e.internalResponse) {
      return gTe(Mxe(e.internalResponse), e.type);
    }
    let n = K5({
      ...e,
      body: null
    });
    if (e.body != null) {
      n.body = _Zn(n, e.body);
    }
    return n;
  }
  function K5(e) {
    return {
      aborted: false,
      rangeRequested: false,
      timingAllowPassed: false,
      requestIncludesCredentials: false,
      type: "default",
      status: 200,
      timingInfo: null,
      cacheState: "",
      statusText: "",
      ...e,
      headersList: e?.headersList ? new oTe(e?.headersList) : new oTe(),
      urlList: e?.urlList ? [...e.urlList] : []
    };
  }
  function wge(e) {
    let n = FZn(e);
    return K5({
      type: "error",
      status: 0,
      error: n ? e : new Error(e ? String(e) : e),
      aborted: e && e.name === "AbortError"
    });
  }
  function zZn(e) {
    return e.type === "error" && e.status === 0;
  }
  function hge(e, n) {
    n = {
      internalResponse: e,
      ...n
    };
    return new Proxy(e, {
      get(t, a) {
        if (a in n) {
          return n[a];
        } else {
          return t[a];
        }
      },
      set(t, a, r) {
        Lxe(!(a in n));
        t[a] = r;
        return true;
      }
    });
  }
  function gTe(e, n) {
    if (n === "basic") {
      return hge(e, {
        type: "basic",
        headersList: e.headersList
      });
    } else if (n === "cors") {
      return hge(e, {
        type: "cors",
        headersList: e.headersList
      });
    } else if (n === "opaque") {
      return hge(e, {
        type: "opaque",
        urlList: Object.freeze([]),
        status: 0,
        statusText: "",
        body: null
      });
    } else if (n === "opaqueredirect") {
      return hge(e, {
        type: "opaqueredirect",
        status: 0,
        statusText: "",
        headersList: [],
        body: null
      });
    } else {
      Lxe(false);
    }
  }
  function RZn(e, n = null) {
    Lxe(xZn(e));
    if (vZn(e)) {
      return wge(Object.assign(new DOMException("The operation was aborted.", "AbortError"), {
        cause: n
      }));
    } else {
      return wge(Object.assign(new DOMException("Request was cancelled."), {
        cause: n
      }));
    }
  }
  function lTe(e, n, t) {
    if (n.status !== null && (n.status < 200 || n.status > 599)) {
      throw new RangeError("init[\"status\"] must be in the range of 200 to 599, inclusive.");
    }
    if ("statusText" in n && n.statusText != null) {
      if (!IZn(String(n.statusText))) {
        throw new TypeError("Invalid statusText");
      }
    }
    if ("status" in n && n.status != null) {
      n8(e).status = n.status;
    }
    if ("statusText" in n && n.statusText != null) {
      n8(e).statusText = n.statusText;
    }
    if ("headers" in n && n.headers != null) {
      wZn(jZn(e), n.headers);
    }
    if (t) {
      if (LZn.includes(e.status)) {
        throw _i.errors.exception({
          header: "Response constructor",
          message: `Invalid response status code ${e.status}`
        });
      }
      n8(e).body = t.body;
      if (t.type != null && !n8(e).headersList.contains("content-type", true)) {
        n8(e).headersList.append("content-type", t.type, true);
      }
    }
  }
  function Wie(e, n) {
    let t = new Do(yge);
    SZn(t, e);
    let a = new pTe(yge);
    UZn(t, a);
    uTe(a, e.headersList);
    mTe(a, n);
    if (kZn && e.body?.stream) {
      EZn.register(t, new WeakRef(e.body.stream));
    }
    return t;
  }
  _i.converters.XMLHttpRequestBodyInit = function (e, n, t) {
    if (typeof e === "string") {
      return _i.converters.USVString(e, n, t);
    }
    if (_i.is.Blob(e)) {
      return e;
    }
    if (ArrayBuffer.isView(e) || MZn.isArrayBuffer(e)) {
      return e;
    }
    if (_i.is.FormData(e)) {
      return e;
    }
    if (_i.is.URLSearchParams(e)) {
      return e;
    }
    return _i.converters.DOMString(e, n, t);
  };
  _i.converters.BodyInit = function (e, n, t) {
    if (_i.is.ReadableStream(e)) {
      return e;
    }
    if (e?.[Symbol.asyncIterator]) {
      return e;
    }
    return _i.converters.XMLHttpRequestBodyInit(e, n, t);
  };
  _i.converters.ResponseInit = _i.dictionaryConverter([{
    key: "status",
    converter: _i.converters["unsigned short"],
    defaultValue: () => 200
  }, {
    key: "statusText",
    converter: _i.converters.ByteString,
    defaultValue: () => ""
  }, {
    key: "headers",
    converter: _i.converters.HeadersInit
  }]);
  _i.is.Response = _i.util.MakeTypeAssertion(Do);
  bTe.exports = {
    isNetworkError: zZn,
    makeNetworkError: wge,
    makeResponse: K5,
    makeAppropriateNetworkError: RZn,
    filterResponse: gTe,
    Response: Do,
    cloneResponse: Mxe,
    fromInnerResponse: Wie,
    getResponseState: n8
  };
});
