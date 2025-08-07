var CA = he((nzt, $Oe) => {
  var {
    Transform: USn
  } = wn("node:stream");
  var dOe = wn("node:zlib");
  var {
    redirectStatusSet: SSn,
    referrerPolicyTokens: zSn,
    badPortsSet: RSn
  } = yie();
  var {
    getGlobalOrigin: gOe
  } = iIe();
  var {
    collectASequenceOfCodePoints: q2,
    collectAnHTTPQuotedString: HSn,
    removeChars: YSn,
    parseMIMEType: OSn
  } = np();
  var {
    performance: ZSn
  } = wn("node:perf_hooks");
  var {
    ReadableStreamFrom: JSn,
    isValidHTTPToken: bOe,
    normalizedMethodRecordsBase: KSn
  } = za();
  var S2 = wn("node:assert");
  var {
    isUint8Array: PSn
  } = wn("node:util/types");
  var {
    webidl: k_
  } = ys();
  var fOe = [];
  var Dde;
  try {
    Dde = wn("node:crypto");
    let e = ["sha256", "sha384", "sha512"];
    fOe = Dde.getHashes().filter(n => e.includes(n));
  } catch {}
  function hOe(e) {
    let n = e.urlList;
    let t = n.length;
    if (t === 0) {
      return null;
    } else {
      return n[t - 1].toString();
    }
  }
  function TSn(e, n) {
    if (!SSn.has(e.status)) {
      return null;
    }
    let t = e.headersList.get("location", true);
    if (t !== null && wOe(t)) {
      if (!yOe(t)) {
        t = WSn(t);
      }
      t = new URL(t, hOe(e));
    }
    if (t && !t.hash) {
      t.hash = n;
    }
    return t;
  }
  function yOe(e) {
    for (let n = 0; n < e.length; ++n) {
      let t = e.charCodeAt(n);
      if (t > 126 || t < 32) {
        return false;
      }
    }
    return true;
  }
  function WSn(e) {
    return Buffer.from(e, "binary").toString("utf8");
  }
  function U2(e) {
    return e.urlList[e.urlList.length - 1];
  }
  function XSn(e) {
    let n = U2(e);
    if (IOe(n) && RSn.has(n.port)) {
      return "blocked";
    }
    return "allowed";
  }
  function VSn(e) {
    return e instanceof Error || e?.constructor?.name === "Error" || e?.constructor?.name === "DOMException";
  }
  function ezn(e) {
    for (let n = 0; n < e.length; ++n) {
      let t = e.charCodeAt(n);
      if (t !== 9 && (!(t >= 32) || !(t <= 126)) && (!(t >= 128) || !(t <= 255))) {
        return false;
      }
    }
    return true;
  }
  var nzn = bOe;
  function wOe(e) {
    return (e[0] === "\t" || e[0] === " " || e[e.length - 1] === "\t" || e[e.length - 1] === " " || e.includes(`
`) || e.includes("\r") || e.includes("\0")) === false;
  }
  function tzn(e) {
    let n = (e.headersList.get("referrer-policy", true) ?? "").split(",");
    let t = "";
    if (n.length) {
      for (let a = n.length; a !== 0; a--) {
        let r = n[a - 1].trim();
        if (zSn.has(r)) {
          t = r;
          break;
        }
      }
    }
    return t;
  }
  function azn(e, n) {
    let t = tzn(n);
    if (t !== "") {
      e.referrerPolicy = t;
    }
  }
  function izn() {
    return "allowed";
  }
  function rzn() {
    return "success";
  }
  function ozn() {
    return "success";
  }
  function czn(e) {
    let n = null;
    n = e.mode;
    e.headersList.set("sec-fetch-mode", n, true);
  }
  function szn(e) {
    let n = e.origin;
    if (n === "client" || n === undefined) {
      return;
    }
    if (e.responseTainting === "cors" || e.mode === "websocket") {
      e.headersList.append("origin", n, true);
    } else if (e.method !== "GET" && e.method !== "HEAD") {
      switch (e.referrerPolicy) {
        case "no-referrer":
          n = null;
          break;
        case "no-referrer-when-downgrade":
        case "strict-origin":
        case "strict-origin-when-cross-origin":
          if (e.origin && sIe(e.origin) && !sIe(U2(e))) {
            n = null;
          }
          break;
        case "same-origin":
          if (!Bie(e, U2(e))) {
            n = null;
          }
          break;
        default:
      }
      e.headersList.append("origin", n, true);
    }
  }
  function Q5(e, n) {
    return e;
  }
  function Azn(e, n, t) {
    if (!e?.startTime || e.startTime < n) {
      return {
        domainLookupStartTime: n,
        domainLookupEndTime: n,
        connectionStartTime: n,
        connectionEndTime: n,
        secureConnectionStartTime: n,
        ALPNNegotiatedProtocol: e?.ALPNNegotiatedProtocol
      };
    }
    return {
      domainLookupStartTime: Q5(e.domainLookupStartTime, t),
      domainLookupEndTime: Q5(e.domainLookupEndTime, t),
      connectionStartTime: Q5(e.connectionStartTime, t),
      connectionEndTime: Q5(e.connectionEndTime, t),
      secureConnectionStartTime: Q5(e.secureConnectionStartTime, t),
      ALPNNegotiatedProtocol: e.ALPNNegotiatedProtocol
    };
  }
  function lzn(e) {
    return Q5(ZSn.now(), e);
  }
  function pzn(e) {
    return {
      startTime: e.startTime ?? 0,
      redirectStartTime: 0,
      redirectEndTime: 0,
      postRedirectStartTime: e.startTime ?? 0,
      finalServiceWorkerStartTime: 0,
      finalNetworkResponseStartTime: 0,
      finalNetworkRequestStartTime: 0,
      endTime: 0,
      encodedBodySize: 0,
      decodedBodySize: 0,
      finalConnectionTimingInfo: null
    };
  }
  function BOe() {
    return {
      referrerPolicy: "strict-origin-when-cross-origin"
    };
  }
  function mzn(e) {
    return {
      referrerPolicy: e.referrerPolicy
    };
  }
  function uzn(e) {
    let n = e.referrerPolicy;
    S2(n);
    let t = null;
    if (e.referrer === "client") {
      let o = gOe();
      if (!o || o.origin === "null") {
        return "no-referrer";
      }
      t = new URL(o);
    } else if (k_.is.URL(e.referrer)) {
      t = e.referrer;
    }
    let a = cIe(t);
    let r = cIe(t, true);
    if (a.toString().length > 4096) {
      a = r;
    }
    switch (n) {
      case "no-referrer":
        return "no-referrer";
      case "origin":
        if (r != null) {
          return r;
        }
        return cIe(t, true);
      case "unsafe-url":
        return a;
      case "strict-origin":
        {
          let o = U2(e);
          if (j2(a) && !j2(o)) {
            return "no-referrer";
          }
          return r;
        }
      case "strict-origin-when-cross-origin":
        {
          let o = U2(e);
          if (Bie(a, o)) {
            return a;
          }
          if (j2(a) && !j2(o)) {
            return "no-referrer";
          }
          return r;
        }
      case "same-origin":
        if (Bie(e, a)) {
          return a;
        }
        return "no-referrer";
      case "origin-when-cross-origin":
        if (Bie(e, a)) {
          return a;
        }
        return r;
      case "no-referrer-when-downgrade":
        {
          let o = U2(e);
          if (j2(a) && !j2(o)) {
            return "no-referrer";
          }
          return r;
        }
    }
  }
  function cIe(e, n = false) {
    S2(k_.is.URL(e));
    e = new URL(e);
    if (QOe(e)) {
      return "no-referrer";
    }
    e.username = "";
    e.password = "";
    e.hash = "";
    if (n === true) {
      e.pathname = "";
      e.search = "";
    }
    return e;
  }
  var dzn = new RegExp("^(?:(?:127\\.)(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\\.){2}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[1-9]))$");
  var gzn = new RegExp("^(?:(?:(?:0{1,4}):){7}(?:(?:0{0,3}1))|(?:(?:0{1,4}):){1,6}(?::(?:0{0,3}1))|(?:::(?:0{0,3}1))|)$");
  function _Oe(e) {
    if (e.includes(":")) {
      if (e[0] === "[" && e[e.length - 1] === "]") {
        e = e.slice(1, -1);
      }
      return gzn.test(e);
    }
    return dzn.test(e);
  }
  function bzn(e) {
    if (e == null || e === "null") {
      return false;
    }
    e = new URL(e);
    if (e.protocol === "https:" || e.protocol === "wss:") {
      return true;
    }
    if (_Oe(e.hostname)) {
      return true;
    }
    if (e.hostname === "localhost" || e.hostname === "localhost.") {
      return true;
    }
    if (e.hostname.endsWith(".localhost") || e.hostname.endsWith(".localhost.")) {
      return true;
    }
    if (e.protocol === "file:") {
      return true;
    }
    return false;
  }
  function j2(e) {
    if (!k_.is.URL(e)) {
      return false;
    }
    if (e.href === "about:blank" || e.href === "about:srcdoc") {
      return true;
    }
    if (e.protocol === "data:") {
      return true;
    }
    if (e.protocol === "blob:") {
      return true;
    }
    return bzn(e.origin);
  }
  function fzn(e, n) {
    if (Dde === undefined) {
      return true;
    }
    let t = COe(n);
    if (t === "no metadata") {
      return true;
    }
    if (t.length === 0) {
      return true;
    }
    let a = yzn(t);
    let r = wzn(t, a);
    for (let o of r) {
      let {
        algo: c,
        hash: s
      } = o;
      let A = Dde.createHash(c).update(e).digest("base64");
      if (A[A.length - 1] === "=") {
        if (A[A.length - 2] === "=") {
          A = A.slice(0, -2);
        } else {
          A = A.slice(0, -1);
        }
      }
      if (Bzn(A, s)) {
        return true;
      }
    }
    return false;
  }
  var hzn = /(?<algo>sha256|sha384|sha512)-((?<hash>[A-Za-z0-9+/]+|[A-Za-z0-9_-]+)={0,2}(?:\s|$)( +[!-~]*)?)?/i;
  function COe(e) {
    let n = [];
    let t = true;
    for (let a of e.split(" ")) {
      t = false;
      let r = hzn.exec(a);
      if (r === null || r.groups === undefined || r.groups.algo === undefined) {
        continue;
      }
      let o = r.groups.algo.toLowerCase();
      if (fOe.includes(o)) {
        n.push(r.groups);
      }
    }
    if (t === true) {
      return "no metadata";
    }
    return n;
  }
  function yzn(e) {
    let n = e[0].algo;
    if (n[3] === "5") {
      return n;
    }
    for (let t = 1; t < e.length; ++t) {
      let a = e[t];
      if (a.algo[3] === "5") {
        n = "sha512";
        break;
      } else if (n[3] === "3") {
        continue;
      } else if (a.algo[3] === "3") {
        n = "sha384";
      }
    }
    return n;
  }
  function wzn(e, n) {
    if (e.length === 1) {
      return e;
    }
    let t = 0;
    for (let a = 0; a < e.length; ++a) {
      if (e[a].algo === n) {
        e[t++] = e[a];
      }
    }
    e.length = t;
    return e;
  }
  function Bzn(e, n) {
    if (e.length !== n.length) {
      return false;
    }
    for (let t = 0; t < e.length; ++t) {
      if (e[t] !== n[t]) {
        if (e[t] === "+" && n[t] === "-" || e[t] === "/" && n[t] === "_") {
          continue;
        }
        return false;
      }
    }
    return true;
  }
  function _zn(e) {}
  function Bie(e, n) {
    if (e.origin === n.origin && e.origin === "null") {
      return true;
    }
    if (e.protocol === n.protocol && e.hostname === n.hostname && e.port === n.port) {
      return true;
    }
    return false;
  }
  function Czn() {
    let e;
    let n;
    return {
      promise: new Promise((a, r) => {
        e = a;
        n = r;
      }),
      resolve: e,
      reject: n
    };
  }
  function kzn(e) {
    return e.controller.state === "aborted";
  }
  function Ezn(e) {
    return e.controller.state === "aborted" || e.controller.state === "terminated";
  }
  function Qzn(e) {
    return KSn[e.toLowerCase()] ?? e;
  }
  function Izn(e) {
    let n = JSON.stringify(e);
    if (n === undefined) {
      throw new TypeError("Value is not JSON serializable");
    }
    S2(typeof n === "string");
    return n;
  }
  var xzn = Object.getPrototypeOf(Object.getPrototypeOf([][Symbol.iterator]()));
  function kOe(e, n, t = 0, a = 1) {
    class r {
      #e;
      #n;
      #t;
      constructor(o, c) {
        this.#e = o;
        this.#n = c;
        this.#t = 0;
      }
      next() {
        if (typeof this !== "object" || this === null || !(#e in this)) {
          throw new TypeError(`'next' called on an object that does not implement interface ${e} Iterator.`);
        }
        let o = this.#t;
        let c = n(this.#e);
        let s = c.length;
        if (o >= s) {
          return {
            value: undefined,
            done: true
          };
        }
        let {
          [t]: A,
          [a]: l
        } = c[o];
        this.#t = o + 1;
        let p;
        switch (this.#n) {
          case "key":
            p = A;
            break;
          case "value":
            p = l;
            break;
          case "key+value":
            p = [A, l];
            break;
        }
        return {
          value: p,
          done: false
        };
      }
    }
    delete r.prototype.constructor;
    Object.setPrototypeOf(r.prototype, xzn);
    Object.defineProperties(r.prototype, {
      [Symbol.toStringTag]: {
        writable: false,
        enumerable: false,
        configurable: true,
        value: `${e} Iterator`
      },
      next: {
        writable: true,
        enumerable: true,
        configurable: true
      }
    });
    return function (o, c) {
      return new r(o, c);
    };
  }
  function vzn(e, n, t, a = 0, r = 1) {
    let o = kOe(e, t, a, r);
    let c = {
      keys: {
        writable: true,
        enumerable: true,
        configurable: true,
        value: function s() {
          k_.brandCheck(this, n);
          return o(this, "key");
        }
      },
      values: {
        writable: true,
        enumerable: true,
        configurable: true,
        value: function s() {
          k_.brandCheck(this, n);
          return o(this, "value");
        }
      },
      entries: {
        writable: true,
        enumerable: true,
        configurable: true,
        value: function s() {
          k_.brandCheck(this, n);
          return o(this, "key+value");
        }
      },
      forEach: {
        writable: true,
        enumerable: true,
        configurable: true,
        value: function s(A, l = globalThis) {
          k_.brandCheck(this, n);
          k_.argumentLengthCheck(arguments, 1, `${e}.forEach`);
          if (typeof A !== "function") {
            throw new TypeError(`Failed to execute 'forEach' on '${e}': parameter 1 is not of type 'Function'.`);
          }
          for (let {
            0: p,
            1: g
          } of o(this, "key+value")) {
            A.call(l, g, p, this);
          }
        }
      }
    };
    return Object.defineProperties(n.prototype, {
      ...c,
      [Symbol.iterator]: {
        writable: true,
        enumerable: false,
        configurable: true,
        value: c.entries.value
      }
    });
  }
  function Dzn(e, n, t) {
    let a = n;
    let r = t;
    let o;
    try {
      o = e.stream.getReader();
    } catch (c) {
      r(c);
      return;
    }
    EOe(o, a, r);
  }
  function Fzn(e) {
    try {
      e.close();
      e.byobRequest?.respond(0);
    } catch (n) {
      if (!n.message.includes("Controller is already closed") && !n.message.includes("ReadableStream is already closed")) {
        throw n;
      }
    }
  }
  var $zn = /[^\x00-\xFF]/;
  function vde(e) {
    S2(!$zn.test(e));
    return e;
  }
  async function EOe(e, n, t) {
    let a = [];
    let r = 0;
    try {
      do {
        let {
          done: o,
          value: c
        } = await e.read();
        if (o) {
          n(Buffer.concat(a, r));
          return;
        }
        if (!PSn(c)) {
          t(TypeError("Received non-Uint8Array chunk"));
          return;
        }
        a.push(c);
        r += c.length;
      } while (true);
    } catch (o) {
      t(o);
    }
  }
  function QOe(e) {
    S2("protocol" in e);
    let n = e.protocol;
    return n === "about:" || n === "blob:" || n === "data:";
  }
  function sIe(e) {
    return typeof e === "string" && e[5] === ":" && e[0] === "h" && e[1] === "t" && e[2] === "t" && e[3] === "p" && e[4] === "s" || e.protocol === "https:";
  }
  function IOe(e) {
    S2("protocol" in e);
    let n = e.protocol;
    return n === "http:" || n === "https:";
  }
  function Nzn(e, n) {
    let t = e;
    if (!t.startsWith("bytes")) {
      return "failure";
    }
    let a = {
      position: 5
    };
    if (n) {
      q2(A => A === "\t" || A === " ", t, a);
    }
    if (t.charCodeAt(a.position) !== 61) {
      return "failure";
    }
    a.position++;
    if (n) {
      q2(A => A === "\t" || A === " ", t, a);
    }
    let r = q2(A => {
      let l = A.charCodeAt(0);
      return l >= 48 && l <= 57;
    }, t, a);
    let o = r.length ? Number(r) : null;
    if (n) {
      q2(A => A === "\t" || A === " ", t, a);
    }
    if (t.charCodeAt(a.position) !== 45) {
      return "failure";
    }
    a.position++;
    if (n) {
      q2(A => A === "\t" || A === " ", t, a);
    }
    let c = q2(A => {
      let l = A.charCodeAt(0);
      return l >= 48 && l <= 57;
    }, t, a);
    let s = c.length ? Number(c) : null;
    if (a.position < t.length) {
      return "failure";
    }
    if (s === null && o === null) {
      return "failure";
    }
    if (o > s) {
      return "failure";
    }
    return {
      rangeStartValue: o,
      rangeEndValue: s
    };
  }
  function Gzn(e, n, t) {
    let a = "bytes ";
    a += vde(`${e}`);
    a += "-";
    a += vde(`${n}`);
    a += "/";
    a += vde(`${t}`);
    return a;
  }
  class xOe extends USn {
    #e;
    constructor(e) {
      super();
      this.#e = e;
    }
    _transform(e, n, t) {
      if (!this._inflateStream) {
        if (e.length === 0) {
          t();
          return;
        }
        this._inflateStream = (e[0] & 15) === 8 ? dOe.createInflate(this.#e) : dOe.createInflateRaw(this.#e);
        this._inflateStream.on("data", this.push.bind(this));
        this._inflateStream.on("end", () => this.push(null));
        this._inflateStream.on("error", a => this.destroy(a));
      }
      this._inflateStream.write(e, n, t);
    }
    _final(e) {
      if (this._inflateStream) {
        this._inflateStream.end();
        this._inflateStream = null;
      }
      e();
    }
  }
  function Lzn(e) {
    return new xOe(e);
  }
  function Mzn(e) {
    let n = null;
    let t = null;
    let a = null;
    let r = vOe("content-type", e);
    if (r === null) {
      return "failure";
    }
    for (let o of r) {
      let c = OSn(o);
      if (c === "failure" || c.essence === "*/*") {
        continue;
      }
      a = c;
      if (a.essence !== t) {
        n = null;
        if (a.parameters.has("charset")) {
          n = a.parameters.get("charset");
        }
        t = a.essence;
      } else if (!a.parameters.has("charset") && n !== null) {
        a.parameters.set("charset", n);
      }
    }
    if (a == null) {
      return "failure";
    }
    return a;
  }
  function qzn(e) {
    let n = e;
    let t = {
      position: 0
    };
    let a = [];
    let r = "";
    while (t.position < n.length) {
      r += q2(o => o !== "\"" && o !== ",", n, t);
      if (t.position < n.length) {
        if (n.charCodeAt(t.position) === 34) {
          r += HSn(n, t);
          if (t.position < n.length) {
            continue;
          }
        } else {
          S2(n.charCodeAt(t.position) === 44);
          t.position++;
        }
      }
      r = YSn(r, true, true, o => o === 9 || o === 32);
      a.push(r);
      r = "";
    }
    return a;
  }
  function vOe(e, n) {
    let t = n.get(e, true);
    if (t === null) {
      return null;
    }
    return qzn(t);
  }
  var jzn = new TextDecoder();
  function Uzn(e) {
    if (e.length === 0) {
      return "";
    }
    if (e[0] === 239 && e[1] === 187 && e[2] === 191) {
      e = e.subarray(3);
    }
    return jzn.decode(e);
  }
  class DOe {
    get baseUrl() {
      return gOe();
    }
    get origin() {
      return this.baseUrl?.origin;
    }
    policyContainer = BOe();
  }
  class FOe {
    settingsObject = new DOe();
  }
  var Szn = new FOe();
  $Oe.exports = {
    isAborted: kzn,
    isCancelled: Ezn,
    isValidEncodedURL: yOe,
    createDeferredPromise: Czn,
    ReadableStreamFrom: JSn,
    tryUpgradeRequestToAPotentiallyTrustworthyURL: _zn,
    clampAndCoarsenConnectionTimingInfo: Azn,
    coarsenedSharedCurrentTime: lzn,
    determineRequestsReferrer: uzn,
    makePolicyContainer: BOe,
    clonePolicyContainer: mzn,
    appendFetchMetadata: czn,
    appendRequestOriginHeader: szn,
    TAOCheck: ozn,
    corsCheck: rzn,
    crossOriginResourcePolicyCheck: izn,
    createOpaqueTimingInfo: pzn,
    setRequestReferrerPolicyOnRedirect: azn,
    isValidHTTPToken: bOe,
    requestBadPort: XSn,
    requestCurrentURL: U2,
    responseURL: hOe,
    responseLocationURL: TSn,
    isURLPotentiallyTrustworthy: j2,
    isValidReasonPhrase: ezn,
    sameOrigin: Bie,
    normalizeMethod: Qzn,
    serializeJavascriptValueToJSONString: Izn,
    iteratorMixin: vzn,
    createIterator: kOe,
    isValidHeaderName: nzn,
    isValidHeaderValue: wOe,
    isErrorLike: VSn,
    fullyReadBody: Dzn,
    bytesMatch: fzn,
    readableStreamClose: Fzn,
    isomorphicEncode: vde,
    urlIsLocal: QOe,
    urlHasHttpsScheme: sIe,
    urlIsHttpHttpsScheme: IOe,
    readAllBytes: EOe,
    simpleRangeHeaderValue: Nzn,
    buildContentRange: Gzn,
    parseMetadata: COe,
    createInflate: Lzn,
    extractMimeType: Mzn,
    getDecodeSplit: vOe,
    utf8DecodeBytes: Uzn,
    environmentSettingsObject: Szn,
    isOriginIPPotentiallyTrustworthy: _Oe
  };
});
