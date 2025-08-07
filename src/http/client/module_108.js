var za = he((jSt, cYe) => {
  var die = wn("node:assert");
  var {
    kDestroyed: O5e,
    kBodyUsed: B5,
    kListeners: fde,
    kBody: R5e
  } = yr();
  var {
    IncomingMessage: Cjn
  } = wn("node:http");
  var Z5e = wn("node:stream");
  var kjn = wn("node:net");
  var {
    Blob: Ejn
  } = wn("node:buffer");
  var Qjn = wn("node:util");
  var {
    stringify: Ijn
  } = wn("node:querystring");
  var {
    EventEmitter: xjn
  } = wn("node:events");
  var bde = j0e();
  var {
    InvalidArgumentError: Tc,
    ConnectTimeoutError: vjn
  } = hi();
  var {
    headerNameLowerCasedRecord: Djn
  } = gde();
  var {
    tree: J5e
  } = z5e();
  var [Fjn, $jn] = process.versions.node.split(".", 2).map(e => Number(e));
  class R0e {
    constructor(e) {
      this[R5e] = e;
      this[B5] = false;
    }
    async *[Symbol.asyncIterator]() {
      die(!this[B5], "disturbed");
      this[B5] = true;
      yield* this[R5e];
    }
  }
  function H5e() {}
  function Njn(e) {
    if (yde(e)) {
      if (X5e(e) === 0) {
        e.on("data", function () {
          die(false);
        });
      }
      if (typeof e.readableDidRead !== "boolean") {
        e[B5] = false;
        xjn.prototype.on.call(e, "data", function () {
          this[B5] = true;
        });
      }
      return e;
    } else if (e && typeof e.pipeTo === "function") {
      return new R0e(e);
    } else if (e && typeof e !== "string" && !ArrayBuffer.isView(e) && W5e(e)) {
      return new R0e(e);
    } else {
      return e;
    }
  }
  function yde(e) {
    return e && typeof e === "object" && typeof e.pipe === "function" && typeof e.on === "function";
  }
  function K5e(e) {
    if (e === null) {
      return false;
    } else if (e instanceof Ejn) {
      return true;
    } else if (typeof e !== "object") {
      return false;
    } else {
      let n = e[Symbol.toStringTag];
      return (n === "Blob" || n === "File") && ("stream" in e && typeof e.stream === "function" || "arrayBuffer" in e && typeof e.arrayBuffer === "function");
    }
  }
  function Gjn(e, n) {
    if (e.includes("?") || e.includes("#")) {
      throw new Error("Query params cannot be passed when url already contains \"?\" or \"#\".");
    }
    let t = Ijn(n);
    if (t) {
      e += "?" + t;
    }
    return e;
  }
  function P5e(e) {
    let n = parseInt(e, 10);
    return n === Number(e) && n >= 0 && n <= 65535;
  }
  function hde(e) {
    return e != null && e[0] === "h" && e[1] === "t" && e[2] === "t" && e[3] === "p" && (e[4] === ":" || e[4] === "s" && e[5] === ":");
  }
  function T5e(e) {
    if (typeof e === "string") {
      e = new URL(e);
      if (!hde(e.origin || e.protocol)) {
        throw new Tc("Invalid URL protocol: the URL must start with `http:` or `https:`.");
      }
      return e;
    }
    if (!e || typeof e !== "object") {
      throw new Tc("Invalid URL: The URL argument must be a non-null object.");
    }
    if (!(e instanceof URL)) {
      if (e.port != null && e.port !== "" && P5e(e.port) === false) {
        throw new Tc("Invalid URL: port must be a valid integer or a string representation of an integer.");
      }
      if (e.path != null && typeof e.path !== "string") {
        throw new Tc("Invalid URL path: the path must be a string or null/undefined.");
      }
      if (e.pathname != null && typeof e.pathname !== "string") {
        throw new Tc("Invalid URL pathname: the pathname must be a string or null/undefined.");
      }
      if (e.hostname != null && typeof e.hostname !== "string") {
        throw new Tc("Invalid URL hostname: the hostname must be a string or null/undefined.");
      }
      if (e.origin != null && typeof e.origin !== "string") {
        throw new Tc("Invalid URL origin: the origin must be a string or null/undefined.");
      }
      if (!hde(e.origin || e.protocol)) {
        throw new Tc("Invalid URL protocol: the URL must start with `http:` or `https:`.");
      }
      let n = e.port ?? (e.protocol === "https:" ? 443 : 80);
      let t = e.origin ?? `${e.protocol || ""}//${e.hostname || ""}:${n}`;
      let a = e.path ?? `${e.pathname || ""}${e.search || ""}`;
      if (t[t.length - 1] === "/") {
        t = t.slice(0, t.length - 1);
      }
      if (a && a[0] !== "/") {
        a = `/${a}`;
      }
      return new URL(`${t}${a}`);
    }
    if (!hde(e.origin || e.protocol)) {
      throw new Tc("Invalid URL protocol: the URL must start with `http:` or `https:`.");
    }
    return e;
  }
  function Ljn(e) {
    e = T5e(e);
    if (e.pathname !== "/" || e.search || e.hash) {
      throw new Tc("invalid url");
    }
    return e;
  }
  function Mjn(e) {
    if (e[0] === "[") {
      let t = e.indexOf("]");
      die(t !== -1);
      return e.substring(1, t);
    }
    let n = e.indexOf(":");
    if (n === -1) {
      return e;
    }
    return e.substring(0, n);
  }
  function qjn(e) {
    if (!e) {
      return null;
    }
    die(typeof e === "string");
    let n = Mjn(e);
    if (kjn.isIP(n)) {
      return "";
    }
    return n;
  }
  function jjn(e) {
    return JSON.parse(JSON.stringify(e));
  }
  function Ujn(e) {
    return e != null && typeof e[Symbol.asyncIterator] === "function";
  }
  function W5e(e) {
    return e != null && (typeof e[Symbol.iterator] === "function" || typeof e[Symbol.asyncIterator] === "function");
  }
  function X5e(e) {
    if (e == null) {
      return 0;
    } else if (yde(e)) {
      let n = e._readableState;
      if (n && n.objectMode === false && n.ended === true && Number.isFinite(n.length)) {
        return n.length;
      } else {
        return null;
      }
    } else if (K5e(e)) {
      return e.size ?? null;
    } else if (tYe(e)) {
      return e.byteLength;
    }
    return null;
  }
  function V5e(e) {
    return e && (!!e.destroyed || !!e[O5e] || !!Z5e.isDestroyed?.(e));
  }
  function eYe(e, n) {
    if (e == null || !yde(e) || V5e(e)) {
      return;
    }
    if (typeof e.destroy === "function") {
      if (Object.getPrototypeOf(e).constructor === Cjn) {
        e.socket = null;
      }
      e.destroy(n);
    } else if (n) {
      queueMicrotask(() => {
        e.emit("error", n);
      });
    }
    if (e.destroyed !== true) {
      e[O5e] = true;
    }
  }
  var Sjn = /timeout=(\d+)/;
  function zjn(e) {
    let n = e.match(Sjn);
    if (n) {
      return parseInt(n[1], 10) * 1000;
    } else {
      return null;
    }
  }
  function nYe(e) {
    if (typeof e === "string") {
      return Djn[e] ?? e.toLowerCase();
    } else {
      return J5e.lookup(e) ?? e.toString("latin1").toLowerCase();
    }
  }
  function Rjn(e) {
    return J5e.lookup(e) ?? e.toString("latin1").toLowerCase();
  }
  function Hjn(e, n = {}) {
    for (let t = 0; t < e.length; t += 2) {
      let a = nYe(e[t]);
      let r = n[a];
      if (r) {
        if (typeof r === "string") {
          r = [r];
          n[a] = r;
        }
        r.push(e[t + 1].toString("utf8"));
      } else {
        let o = e[t + 1];
        if (typeof o === "string") {
          n[a] = o;
        } else {
          n[a] = Array.isArray(o) ? o.map(c => c.toString("utf8")) : o.toString("utf8");
        }
      }
    }
    if ("content-length" in n && "content-disposition" in n) {
      n["content-disposition"] = Buffer.from(n["content-disposition"]).toString("latin1");
    }
    return n;
  }
  function Yjn(e) {
    let n = e.length;
    let t = new Array(n);
    let a = false;
    let r = -1;
    let o;
    let c;
    let s = 0;
    for (let A = 0; A < n; A += 2) {
      o = e[A];
      c = e[A + 1];
      if (typeof o !== "string") {
        o = o.toString();
      }
      if (typeof c !== "string") {
        c = c.toString("utf8");
      }
      s = o.length;
      if (s === 14 && o[7] === "-" && (o === "content-length" || o.toLowerCase() === "content-length")) {
        a = true;
      } else if (s === 19 && o[7] === "-" && (o === "content-disposition" || o.toLowerCase() === "content-disposition")) {
        r = A + 1;
      }
      t[A] = o;
      t[A + 1] = c;
    }
    if (a && r !== -1) {
      t[r] = Buffer.from(t[r]).toString("latin1");
    }
    return t;
  }
  function Ojn(e) {
    if (!Array.isArray(e)) {
      throw new TypeError("expected headers to be an array");
    }
    return e.map(n => Buffer.from(n));
  }
  function tYe(e) {
    return e instanceof Uint8Array || Buffer.isBuffer(e);
  }
  function Zjn(e, n, t) {
    if (!e || typeof e !== "object") {
      throw new Tc("handler must be an object");
    }
    if (typeof e.onRequestStart === "function") {
      return;
    }
    if (typeof e.onConnect !== "function") {
      throw new Tc("invalid onConnect method");
    }
    if (typeof e.onError !== "function") {
      throw new Tc("invalid onError method");
    }
    if (typeof e.onBodySent !== "function" && e.onBodySent !== undefined) {
      throw new Tc("invalid onBodySent method");
    }
    if (t || n === "CONNECT") {
      if (typeof e.onUpgrade !== "function") {
        throw new Tc("invalid onUpgrade method");
      }
    } else {
      if (typeof e.onHeaders !== "function") {
        throw new Tc("invalid onHeaders method");
      }
      if (typeof e.onData !== "function") {
        throw new Tc("invalid onData method");
      }
      if (typeof e.onComplete !== "function") {
        throw new Tc("invalid onComplete method");
      }
    }
  }
  function Jjn(e) {
    return !!e && (!!Z5e.isDisturbed(e) || !!e[B5]);
  }
  function Kjn(e) {
    return {
      localAddress: e.localAddress,
      localPort: e.localPort,
      remoteAddress: e.remoteAddress,
      remotePort: e.remotePort,
      remoteFamily: e.remoteFamily,
      timeout: e.timeout,
      bytesWritten: e.bytesWritten,
      bytesRead: e.bytesRead
    };
  }
  function Pjn(e) {
    let n;
    return new ReadableStream({
      async start() {
        n = e[Symbol.asyncIterator]();
      },
      pull(t) {
        async function a() {
          let {
            done: r,
            value: o
          } = await n.next();
          if (r) {
            queueMicrotask(() => {
              t.close();
              t.byobRequest?.respond(0);
            });
          } else {
            let c = Buffer.isBuffer(o) ? o : Buffer.from(o);
            if (c.byteLength) {
              t.enqueue(new Uint8Array(c));
            } else {
              return await a();
            }
          }
        }
        return a();
      },
      async cancel() {
        await n.return();
      },
      type: "bytes"
    });
  }
  function Tjn(e) {
    return e && typeof e === "object" && typeof e.append === "function" && typeof e.delete === "function" && typeof e.get === "function" && typeof e.getAll === "function" && typeof e.has === "function" && typeof e.set === "function" && e[Symbol.toStringTag] === "FormData";
  }
  function Wjn(e, n) {
    if ("addEventListener" in e) {
      e.addEventListener("abort", n, {
        once: true
      });
      return () => e.removeEventListener("abort", n);
    }
    e.once("abort", n);
    return () => e.removeListener("abort", n);
  }
  var aYe = (() => {
    if (typeof String.prototype.toWellFormed === "function") {
      return e => `${e}`.toWellFormed();
    } else {
      return Qjn.toUSVString;
    }
  })();
  var Xjn = (() => {
    if (typeof String.prototype.isWellFormed === "function") {
      return e => `${e}`.isWellFormed();
    } else {
      return e => aYe(e) === `${e}`;
    }
  })();
  function iYe(e) {
    switch (e) {
      case 34:
      case 40:
      case 41:
      case 44:
      case 47:
      case 58:
      case 59:
      case 60:
      case 61:
      case 62:
      case 63:
      case 64:
      case 91:
      case 92:
      case 93:
      case 123:
      case 125:
        return false;
      default:
        return e >= 33 && e <= 126;
    }
  }
  function Vjn(e) {
    if (e.length === 0) {
      return false;
    }
    for (let n = 0; n < e.length; ++n) {
      if (!iYe(e.charCodeAt(n))) {
        return false;
      }
    }
    return true;
  }
  var eUn = /[^\t\x20-\x7e\x80-\xff]/;
  function nUn(e) {
    return !eUn.test(e);
  }
  var tUn = /^bytes (\d+)-(\d+)\/(\d+)?$/;
  function aUn(e) {
    if (e == null || e === "") {
      return {
        start: 0,
        end: null,
        size: null
      };
    }
    let n = e ? e.match(tUn) : null;
    if (n) {
      return {
        start: parseInt(n[1]),
        end: n[2] ? parseInt(n[2]) : null,
        size: n[3] ? parseInt(n[3]) : null
      };
    } else {
      return null;
    }
  }
  function iUn(e, n, t) {
    (e[fde] ??= []).push([n, t]);
    e.on(n, t);
    return e;
  }
  function rUn(e) {
    if (e[fde] != null) {
      for (let [n, t] of e[fde]) {
        e.removeListener(n, t);
      }
      e[fde] = null;
    }
    return e;
  }
  function oUn(e, n, t) {
    try {
      n.onError(t);
      die(n.aborted);
    } catch (a) {
      e.emit("error", a);
    }
  }
  var cUn = process.platform === "win32" ? (e, n) => {
    if (!n.timeout) {
      return H5e;
    }
    let t = null;
    let a = null;
    let r = bde.setFastTimeout(() => {
      t = setImmediate(() => {
        a = setImmediate(() => Y5e(e.deref(), n));
      });
    }, n.timeout);
    return () => {
      bde.clearFastTimeout(r);
      clearImmediate(t);
      clearImmediate(a);
    };
  } : (e, n) => {
    if (!n.timeout) {
      return H5e;
    }
    let t = null;
    let a = bde.setFastTimeout(() => {
      t = setImmediate(() => {
        Y5e(e.deref(), n);
      });
    }, n.timeout);
    return () => {
      bde.clearFastTimeout(a);
      clearImmediate(t);
    };
  };
  function Y5e(e, n) {
    if (e == null) {
      return;
    }
    let t = "Connect Timeout Error";
    if (Array.isArray(e.autoSelectFamilyAttemptedAddresses)) {
      t += ` (attempted addresses: ${e.autoSelectFamilyAttemptedAddresses.join(", ")},`;
    } else {
      t += ` (attempted address: ${n.hostname}:${n.port},`;
    }
    t += ` timeout: ${n.timeout}ms)`;
    eYe(e, new vjn(t));
  }
  var rYe = Object.create(null);
  rYe.enumerable = true;
  var H0e = {
    delete: "DELETE",
    DELETE: "DELETE",
    get: "GET",
    GET: "GET",
    head: "HEAD",
    HEAD: "HEAD",
    options: "OPTIONS",
    OPTIONS: "OPTIONS",
    post: "POST",
    POST: "POST",
    put: "PUT",
    PUT: "PUT"
  };
  var oYe = {
    ...H0e,
    patch: "patch",
    PATCH: "PATCH"
  };
  Object.setPrototypeOf(H0e, null);
  Object.setPrototypeOf(oYe, null);
  cYe.exports = {
    kEnumerableProperty: rYe,
    isDisturbed: Jjn,
    toUSVString: aYe,
    isUSVString: Xjn,
    isBlobLike: K5e,
    parseOrigin: Ljn,
    parseURL: T5e,
    getServerName: qjn,
    isStream: yde,
    isIterable: W5e,
    isAsyncIterable: Ujn,
    isDestroyed: V5e,
    headerNameToString: nYe,
    bufferToLowerCasedHeaderName: Rjn,
    addListener: iUn,
    removeAllListeners: rUn,
    errorRequest: oUn,
    parseRawHeaders: Yjn,
    encodeRawHeaders: Ojn,
    parseHeaders: Hjn,
    parseKeepAliveTimeout: zjn,
    destroy: eYe,
    bodyLength: X5e,
    deepClone: jjn,
    ReadableStreamFrom: Pjn,
    isBuffer: tYe,
    assertRequestHandler: Zjn,
    getSocketInfo: Kjn,
    isFormDataLike: Tjn,
    serializePathWithQuery: Gjn,
    addAbortListener: Wjn,
    isValidHTTPToken: Vjn,
    isValidHeaderValue: nUn,
    isTokenCharCode: iYe,
    parseRangeHeader: aUn,
    normalizedMethodRecordsBase: H0e,
    normalizedMethodRecords: oYe,
    isValidPort: P5e,
    isHttpOrHttpsPrefixed: hde,
    nodeMajor: Fjn,
    nodeMinor: $jn,
    safeHTTPMethods: Object.freeze(["GET", "HEAD", "OPTIONS", "TRACE"]),
    wrapRequestBody: Njn,
    setupConnectTimeout: cUn
  };
});
