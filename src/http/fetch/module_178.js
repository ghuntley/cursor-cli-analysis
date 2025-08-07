var ere = he((Wzt, TTe) => {
  var {
    makeNetworkError: Ar,
    makeAppropriateNetworkError: Ige,
    filterResponse: Uxe,
    makeResponse: xge,
    fromInnerResponse: bJn,
    getResponseState: fJn
  } = Xie();
  var {
    HeadersList: qTe
  } = e8();
  var {
    Request: hJn,
    cloneRequest: yJn,
    getRequestDispatcher: wJn,
    getRequestState: BJn
  } = P5();
  var L_ = wn("node:zlib");
  var {
    bytesMatch: _Jn,
    makePolicyContainer: CJn,
    clonePolicyContainer: kJn,
    requestBadPort: EJn,
    TAOCheck: QJn,
    appendRequestOriginHeader: IJn,
    responseLocationURL: xJn,
    requestCurrentURL: ob,
    setRequestReferrerPolicyOnRedirect: vJn,
    tryUpgradeRequestToAPotentiallyTrustworthyURL: DJn,
    createOpaqueTimingInfo: Yxe,
    appendFetchMetadata: FJn,
    corsCheck: $Jn,
    crossOriginResourcePolicyCheck: NJn,
    determineRequestsReferrer: GJn,
    coarsenedSharedCurrentTime: Vie,
    createDeferredPromise: LJn,
    sameOrigin: Hxe,
    isCancelled: t8,
    isAborted: jTe,
    isErrorLike: MJn,
    fullyReadBody: qJn,
    readableStreamClose: jJn,
    isomorphicEncode: vge,
    urlIsLocal: UJn,
    urlIsHttpHttpsScheme: Fge,
    urlHasHttpsScheme: SJn,
    clampAndCoarsenConnectionTimingInfo: zJn,
    simpleRangeHeaderValue: RJn,
    buildContentRange: HJn,
    createInflate: YJn,
    extractMimeType: OJn
  } = CA();
  var a8 = wn("node:assert");
  var {
    safelyExtractBody: Oxe,
    extractBody: UTe
  } = v5();
  var {
    redirectStatusSet: RTe,
    nullBodyStatus: HTe,
    safeMethodsSet: ZJn,
    requestBodyHeader: JJn,
    subresourceSet: KJn
  } = yie();
  var PJn = wn("node:events");
  var {
    Readable: TJn,
    pipeline: WJn,
    finished: XJn,
    isErrored: VJn,
    isReadable: Dge
  } = wn("node:stream");
  var {
    addAbortListener: eKn,
    bufferToLowerCasedHeaderName: STe
  } = za();
  var {
    dataURLProcessor: nKn,
    serializeAMimeType: tKn,
    minimizeSupportedMimeType: aKn
  } = np();
  var {
    getGlobalDispatcher: iKn
  } = uge();
  var {
    webidl: Zxe
  } = ys();
  var {
    STATUS_CODES: rKn
  } = wn("node:http");
  var oKn = ["GET", "HEAD"];
  var cKn = typeof __UNDICI_IS_NODE__ !== "undefined" || typeof esbuildDetection !== "undefined" ? "node" : "undici";
  var Sxe;
  class Jxe extends PJn {
    constructor(e) {
      super();
      this.dispatcher = e;
      this.connection = null;
      this.dump = false;
      this.state = "ongoing";
    }
    terminate(e) {
      if (this.state !== "ongoing") {
        return;
      }
      this.state = "terminated";
      this.connection?.destroy(e);
      this.emit("terminated", e);
    }
    abort(e) {
      if (this.state !== "ongoing") {
        return;
      }
      this.state = "aborted";
      if (!e) {
        e = new DOMException("The operation was aborted.", "AbortError");
      }
      this.serializedAbortReason = e;
      this.connection?.destroy(e);
      this.emit("terminated", e);
    }
  }
  function sKn(e) {
    YTe(e, "fetch");
  }
  function AKn(e, n = undefined) {
    Zxe.argumentLengthCheck(arguments, 1, "globalThis.fetch");
    let t = LJn();
    let a;
    try {
      a = new hJn(e, n);
    } catch (p) {
      t.reject(p);
      return t.promise;
    }
    let r = BJn(a);
    if (a.signal.aborted) {
      zxe(t, r, null, a.signal.reason);
      return t.promise;
    }
    if (r.client.globalObject?.constructor?.name === "ServiceWorkerGlobalScope") {
      r.serviceWorkers = "none";
    }
    let c = null;
    let s = false;
    let A = null;
    eKn(a.signal, () => {
      s = true;
      a8(A != null);
      A.abort(a.signal.reason);
      let p = c?.deref();
      zxe(t, r, p, a.signal.reason);
    });
    A = ZTe({
      request: r,
      processResponseEndOfBody: sKn,
      processResponse: p => {
        if (s) {
          return;
        }
        if (p.aborted) {
          zxe(t, r, c, A.serializedAbortReason);
          return;
        }
        if (p.type === "error") {
          t.reject(new TypeError("fetch failed", {
            cause: p.error
          }));
          return;
        }
        c = new WeakRef(bJn(p, "immutable"));
        t.resolve(c.deref());
        t = null;
      },
      dispatcher: wJn(a)
    });
    return t.promise;
  }
  function YTe(e, n = "other") {
    if (e.type === "error" && e.aborted) {
      return;
    }
    if (!e.urlList?.length) {
      return;
    }
    let t = e.urlList[0];
    let a = e.timingInfo;
    let r = e.cacheState;
    if (!Fge(t)) {
      return;
    }
    if (a === null) {
      return;
    }
    if (!e.timingAllowPassed) {
      a = Yxe({
        startTime: a.startTime
      });
      r = "";
    }
    a.endTime = Vie();
    e.timingInfo = a;
    OTe(a, t.href, n, globalThis, r, "", e.status);
  }
  var OTe = performance.markResourceTiming;
  function zxe(e, n, t, a) {
    if (e) {
      e.reject(a);
    }
    if (n.body?.stream != null && Dge(n.body.stream)) {
      n.body.stream.cancel(a).catch(o => {
        if (o.code === "ERR_INVALID_STATE") {
          return;
        }
        throw o;
      });
    }
    if (t == null) {
      return;
    }
    let r = fJn(t);
    if (r.body?.stream != null && Dge(r.body.stream)) {
      r.body.stream.cancel(a).catch(o => {
        if (o.code === "ERR_INVALID_STATE") {
          return;
        }
        throw o;
      });
    }
  }
  function ZTe({
    request: e,
    processRequestBodyChunkLength: n,
    processRequestEndOfBody: t,
    processResponse: a,
    processResponseEndOfBody: r,
    processResponseConsumeBody: o,
    useParallelQueue: c = false,
    dispatcher: s = iKn()
  }) {
    a8(s);
    let A = null;
    let l = false;
    if (e.client != null) {
      A = e.client.globalObject;
      l = e.client.crossOriginIsolatedCapability;
    }
    let p = Vie(l);
    let g = Yxe({
      startTime: p
    });
    let b = {
      controller: new Jxe(s),
      request: e,
      timingInfo: g,
      processRequestBodyChunkLength: n,
      processRequestEndOfBody: t,
      processResponse: a,
      processResponseConsumeBody: o,
      processResponseEndOfBody: r,
      taskDestination: A,
      crossOriginIsolatedCapability: l
    };
    a8(!e.body || e.body.stream);
    if (e.window === "client") {
      e.window = e.client?.globalObject?.constructor?.name === "Window" ? e.client : "no-window";
    }
    if (e.origin === "client") {
      e.origin = e.client.origin;
    }
    if (e.policyContainer === "client") {
      if (e.client != null) {
        e.policyContainer = kJn(e.client.policyContainer);
      } else {
        e.policyContainer = CJn();
      }
    }
    if (!e.headersList.contains("accept", true)) {
      e.headersList.append("accept", "*/*", true);
    }
    if (!e.headersList.contains("accept-language", true)) {
      e.headersList.append("accept-language", "*", true);
    }
    if (e.priority === null) ;
    if (KJn.has(e.destination)) ;
    JTe(b).catch(f => {
      b.controller.terminate(f);
    });
    return b.controller;
  }
  async function JTe(e, n = false) {
    let t = e.request;
    let a = null;
    if (t.localURLsOnly && !UJn(ob(t))) {
      a = Ar("local URLs only");
    }
    DJn(t);
    if (EJn(t) === "blocked") {
      a = Ar("bad port");
    }
    if (t.referrerPolicy === "") {
      t.referrerPolicy = t.policyContainer.referrerPolicy;
    }
    if (t.referrer !== "no-referrer") {
      t.referrer = GJn(t);
    }
    if (a === null) {
      let o = ob(t);
      if (Hxe(o, t.url) && t.responseTainting === "basic" || o.protocol === "data:" || t.mode === "navigate" || t.mode === "websocket") {
        t.responseTainting = "basic";
        a = await zTe(e);
      } else if (t.mode === "same-origin") {
        a = Ar("request mode cannot be \"same-origin\"");
      } else if (t.mode === "no-cors") {
        if (t.redirect !== "follow") {
          a = Ar("redirect mode cannot be \"follow\" for \"no-cors\" request");
        } else {
          t.responseTainting = "opaque";
          a = await zTe(e);
        }
      } else if (!Fge(ob(t))) {
        a = Ar("URL scheme must be a HTTP(S) scheme");
      } else {
        t.responseTainting = "cors";
        a = await KTe(e);
      }
    }
    if (n) {
      return a;
    }
    if (a.status !== 0 && !a.internalResponse) {
      if (t.responseTainting === "cors") ;
      if (t.responseTainting === "basic") {
        a = Uxe(a, "basic");
      } else if (t.responseTainting === "cors") {
        a = Uxe(a, "cors");
      } else if (t.responseTainting === "opaque") {
        a = Uxe(a, "opaque");
      } else {
        a8(false);
      }
    }
    let r = a.status === 0 ? a : a.internalResponse;
    if (r.urlList.length === 0) {
      r.urlList.push(...t.urlList);
    }
    if (!t.timingAllowFailed) {
      a.timingAllowPassed = true;
    }
    if (a.type === "opaque" && r.status === 206 && r.rangeRequested && !t.headers.contains("range", true)) {
      a = r = Ar();
    }
    if (a.status !== 0 && (t.method === "HEAD" || t.method === "CONNECT" || HTe.includes(r.status))) {
      r.body = null;
      e.controller.dump = true;
    }
    if (t.integrity) {
      let o = s => Rxe(e, Ar(s));
      if (t.responseTainting === "opaque" || a.body == null) {
        o(a.error);
        return;
      }
      let c = s => {
        if (!_Jn(s, t.integrity)) {
          o("integrity mismatch");
          return;
        }
        a.body = Oxe(s)[0];
        Rxe(e, a);
      };
      await qJn(a.body, c, o);
    } else {
      Rxe(e, a);
    }
  }
  function zTe(e) {
    if (t8(e) && e.request.redirectCount === 0) {
      return Promise.resolve(Ige(e));
    }
    let {
      request: n
    } = e;
    let {
      protocol: t
    } = ob(n);
    switch (t) {
      case "about:":
        return Promise.resolve(Ar("about scheme is not supported"));
      case "blob:":
        {
          if (!Sxe) {
            Sxe = wn("node:buffer").resolveObjectURL;
          }
          let a = ob(n);
          if (a.search.length !== 0) {
            return Promise.resolve(Ar("NetworkError when attempting to fetch resource."));
          }
          let r = Sxe(a.toString());
          if (n.method !== "GET" || !Zxe.is.Blob(r)) {
            return Promise.resolve(Ar("invalid method"));
          }
          let o = xge();
          let c = r.size;
          let s = vge(`${c}`);
          let A = r.type;
          if (!n.headersList.contains("range", true)) {
            let l = UTe(r);
            o.statusText = "OK";
            o.body = l[0];
            o.headersList.set("content-length", s, true);
            o.headersList.set("content-type", A, true);
          } else {
            o.rangeRequested = true;
            let l = n.headersList.get("range", true);
            let p = RJn(l, true);
            if (p === "failure") {
              return Promise.resolve(Ar("failed to fetch the data URL"));
            }
            let {
              rangeStartValue: g,
              rangeEndValue: b
            } = p;
            if (g === null) {
              g = c - b;
              b = g + b - 1;
            } else {
              if (g >= c) {
                return Promise.resolve(Ar("Range start is greater than the blob's size."));
              }
              if (b === null || b >= c) {
                b = c - 1;
              }
            }
            let f = r.slice(g, b, A);
            let h = UTe(f);
            o.body = h[0];
            let y = vge(`${f.size}`);
            let w = HJn(g, b, c);
            o.status = 206;
            o.statusText = "Partial Content";
            o.headersList.set("content-length", y, true);
            o.headersList.set("content-type", A, true);
            o.headersList.set("content-range", w, true);
          }
          return Promise.resolve(o);
        }
      case "data:":
        {
          let a = ob(n);
          let r = nKn(a);
          if (r === "failure") {
            return Promise.resolve(Ar("failed to fetch the data URL"));
          }
          let o = tKn(r.mimeType);
          return Promise.resolve(xge({
            statusText: "OK",
            headersList: [["content-type", {
              name: "Content-Type",
              value: o
            }]],
            body: Oxe(r.body)[0]
          }));
        }
      case "file:":
        return Promise.resolve(Ar("not implemented... yet..."));
      case "http:":
      case "https:":
        return KTe(e).catch(a => Ar(a));
      default:
        return Promise.resolve(Ar("unknown scheme"));
    }
  }
  function lKn(e, n) {
    e.request.done = true;
    if (e.processResponseDone != null) {
      queueMicrotask(() => e.processResponseDone(n));
    }
  }
  function Rxe(e, n) {
    let t = e.timingInfo;
    let a = () => {
      let o = Date.now();
      if (e.request.destination === "document") {
        e.controller.fullTimingInfo = t;
      }
      e.controller.reportTimingSteps = () => {
        if (!Fge(e.request.url)) {
          return;
        }
        t.endTime = o;
        let {
          cacheState: s,
          bodyInfo: A
        } = n;
        if (!n.timingAllowPassed) {
          t = Yxe(t);
          s = "";
        }
        let l = 0;
        if (e.request.mode !== "navigator" || !n.hasCrossOriginRedirects) {
          l = n.status;
          let p = OJn(n.headersList);
          if (p !== "failure") {
            A.contentType = aKn(p);
          }
        }
        if (e.request.initiatorType != null) {
          OTe(t, e.request.url.href, e.request.initiatorType, globalThis, s, A, l);
        }
      };
      let c = () => {
        e.request.done = true;
        if (e.processResponseEndOfBody != null) {
          queueMicrotask(() => e.processResponseEndOfBody(n));
        }
        if (e.request.initiatorType != null) {
          e.controller.reportTimingSteps();
        }
      };
      queueMicrotask(() => c());
    };
    if (e.processResponse != null) {
      queueMicrotask(() => {
        e.processResponse(n);
        e.processResponse = null;
      });
    }
    let r = n.type === "error" ? n : n.internalResponse ?? n;
    if (r.body == null) {
      a();
    } else {
      XJn(r.body.stream, () => {
        a();
      });
    }
  }
  async function KTe(e) {
    let n = e.request;
    let t = null;
    let a = null;
    let r = e.timingInfo;
    if (n.serviceWorkers === "all") ;
    if (t === null) {
      if (n.redirect === "follow") {
        n.serviceWorkers = "none";
      }
      a = t = await PTe(e);
      if (n.responseTainting === "cors" && $Jn(n, t) === "failure") {
        return Ar("cors failure");
      }
      if (QJn(n, t) === "failure") {
        n.timingAllowFailed = true;
      }
    }
    if ((n.responseTainting === "opaque" || t.type === "opaque") && NJn(n.origin, n.client, n.destination, a) === "blocked") {
      return Ar("blocked");
    }
    if (RTe.has(a.status)) {
      if (n.redirect !== "manual") {
        e.controller.connection.destroy(undefined, false);
      }
      if (n.redirect === "error") {
        t = Ar("unexpected redirect");
      } else if (n.redirect === "manual") {
        t = a;
      } else if (n.redirect === "follow") {
        t = await pKn(e, t);
      } else {
        a8(false);
      }
    }
    t.timingInfo = r;
    return t;
  }
  function pKn(e, n) {
    let t = e.request;
    let a = n.internalResponse ? n.internalResponse : n;
    let r;
    try {
      r = xJn(a, ob(t).hash);
      if (r == null) {
        return n;
      }
    } catch (c) {
      return Promise.resolve(Ar(c));
    }
    if (!Fge(r)) {
      return Promise.resolve(Ar("URL scheme must be a HTTP(S) scheme"));
    }
    if (t.redirectCount === 20) {
      return Promise.resolve(Ar("redirect count exceeded"));
    }
    t.redirectCount += 1;
    if (t.mode === "cors" && (r.username || r.password) && !Hxe(t, r)) {
      return Promise.resolve(Ar("cross origin not allowed for request mode \"cors\""));
    }
    if (t.responseTainting === "cors" && (r.username || r.password)) {
      return Promise.resolve(Ar("URL cannot contain credentials for request mode \"cors\""));
    }
    if (a.status !== 303 && t.body != null && t.body.source == null) {
      return Promise.resolve(Ar());
    }
    if ([301, 302].includes(a.status) && t.method === "POST" || a.status === 303 && !oKn.includes(t.method)) {
      t.method = "GET";
      t.body = null;
      for (let c of JJn) {
        t.headersList.delete(c);
      }
    }
    if (!Hxe(ob(t), r)) {
      t.headersList.delete("authorization", true);
      t.headersList.delete("proxy-authorization", true);
      t.headersList.delete("cookie", true);
      t.headersList.delete("host", true);
    }
    if (t.body != null) {
      a8(t.body.source != null);
      t.body = Oxe(t.body.source)[0];
    }
    let o = e.timingInfo;
    o.redirectEndTime = o.postRedirectStartTime = Vie(e.crossOriginIsolatedCapability);
    if (o.redirectStartTime === 0) {
      o.redirectStartTime = o.startTime;
    }
    t.urlList.push(r);
    vJn(t, a);
    return JTe(e, true);
  }
  async function PTe(e, n = false, t = false) {
    let a = e.request;
    let r = null;
    let o = null;
    let c = null;
    let s = null;
    let A = false;
    if (a.window === "no-window" && a.redirect === "error") {
      r = e;
      o = a;
    } else {
      o = yJn(a);
      r = {
        ...e
      };
      r.request = o;
    }
    let l = a.credentials === "include" || a.credentials === "same-origin" && a.responseTainting === "basic";
    let p = o.body ? o.body.length : null;
    let g = null;
    if (o.body == null && ["POST", "PUT"].includes(o.method)) {
      g = "0";
    }
    if (p != null) {
      g = vge(`${p}`);
    }
    if (g != null) {
      o.headersList.append("content-length", g, true);
    }
    if (p != null && o.keepalive) ;
    if (Zxe.is.URL(o.referrer)) {
      o.headersList.append("referer", vge(o.referrer.href), true);
    }
    IJn(o);
    FJn(o);
    if (!o.headersList.contains("user-agent", true)) {
      o.headersList.append("user-agent", cKn, true);
    }
    if (o.cache === "default" && (o.headersList.contains("if-modified-since", true) || o.headersList.contains("if-none-match", true) || o.headersList.contains("if-unmodified-since", true) || o.headersList.contains("if-match", true) || o.headersList.contains("if-range", true))) {
      o.cache = "no-store";
    }
    if (o.cache === "no-cache" && !o.preventNoCacheCacheControlHeaderModification && !o.headersList.contains("cache-control", true)) {
      o.headersList.append("cache-control", "max-age=0", true);
    }
    if (o.cache === "no-store" || o.cache === "reload") {
      if (!o.headersList.contains("pragma", true)) {
        o.headersList.append("pragma", "no-cache", true);
      }
      if (!o.headersList.contains("cache-control", true)) {
        o.headersList.append("cache-control", "no-cache", true);
      }
    }
    if (o.headersList.contains("range", true)) {
      o.headersList.append("accept-encoding", "identity", true);
    }
    if (!o.headersList.contains("accept-encoding", true)) {
      if (SJn(ob(o))) {
        o.headersList.append("accept-encoding", "br, gzip, deflate", true);
      } else {
        o.headersList.append("accept-encoding", "gzip, deflate", true);
      }
    }
    o.headersList.delete("host", true);
    if (s == null) {
      o.cache = "no-store";
    }
    if (o.cache !== "no-store" && o.cache !== "reload") ;
    if (c == null) {
      if (o.cache === "only-if-cached") {
        return Ar("only if cached");
      }
      let b = await mKn(r, l, t);
      if (!ZJn.has(o.method) && b.status >= 200 && b.status <= 399) ;
      if (A && b.status === 304) ;
      if (c == null) {
        c = b;
      }
    }
    c.urlList = [...o.urlList];
    if (o.headersList.contains("range", true)) {
      c.rangeRequested = true;
    }
    c.requestIncludesCredentials = l;
    if (c.status === 407) {
      if (a.window === "no-window") {
        return Ar();
      }
      if (t8(e)) {
        return Ige(e);
      }
      return Ar("proxy authentication required");
    }
    if (c.status === 421 && !t && (a.body == null || a.body.source != null)) {
      if (t8(e)) {
        return Ige(e);
      }
      e.controller.connection.destroy();
      c = await PTe(e, n, true);
    }
    return c;
  }
  async function mKn(e, n = false, t = false) {
    a8(!e.controller.connection || e.controller.connection.destroyed);
    e.controller.connection = {
      abort: null,
      destroyed: false,
      destroy(h, y = true) {
        if (!this.destroyed) {
          this.destroyed = true;
          if (y) {
            this.abort?.(h ?? new DOMException("The operation was aborted.", "AbortError"));
          }
        }
      }
    };
    let a = e.request;
    let r = null;
    let o = e.timingInfo;
    if (true) {
      a.cache = "no-store";
    }
    let s = t ? "yes" : "no";
    if (a.mode === "websocket") ;
    let A = null;
    if (a.body == null && e.processRequestEndOfBody) {
      queueMicrotask(() => e.processRequestEndOfBody());
    } else if (a.body != null) {
      let h = async function* (C) {
        if (t8(e)) {
          return;
        }
        yield C;
        e.processRequestBodyChunkLength?.(C.byteLength);
      };
      let y = () => {
        if (t8(e)) {
          return;
        }
        if (e.processRequestEndOfBody) {
          e.processRequestEndOfBody();
        }
      };
      let w = C => {
        if (t8(e)) {
          return;
        }
        if (C.name === "AbortError") {
          e.controller.abort();
        } else {
          e.controller.terminate(C);
        }
      };
      A = async function* () {
        try {
          for await (let C of a.body.stream) {
            yield* h(C);
          }
          y();
        } catch (C) {
          w(C);
        }
      }();
    }
    try {
      let {
        body: h,
        status: y,
        statusText: w,
        headersList: C,
        socket: Q
      } = await f({
        body: A
      });
      if (Q) {
        r = xge({
          status: y,
          statusText: w,
          headersList: C,
          socket: Q
        });
      } else {
        let I = h[Symbol.asyncIterator]();
        e.controller.next = () => I.next();
        r = xge({
          status: y,
          statusText: w,
          headersList: C
        });
      }
    } catch (h) {
      if (h.name === "AbortError") {
        e.controller.connection.destroy();
        return Ige(e, h);
      }
      return Ar(h);
    }
    let l = () => {
      return e.controller.resume();
    };
    let p = h => {
      if (!t8(e)) {
        e.controller.abort(h);
      }
    };
    let g = new ReadableStream({
      async start(h) {
        e.controller.controller = h;
      },
      async pull(h) {
        await l(h);
      },
      async cancel(h) {
        await p(h);
      },
      type: "bytes"
    });
    r.body = {
      stream: g,
      source: null,
      length: null
    };
    if (!e.controller.resume) {
      e.controller.on("terminated", b);
    }
    e.controller.resume = async () => {
      while (true) {
        let h;
        let y;
        try {
          let {
            done: C,
            value: Q
          } = await e.controller.next();
          if (jTe(e)) {
            break;
          }
          h = C ? undefined : Q;
        } catch (C) {
          if (e.controller.ended && !o.encodedBodySize) {
            h = undefined;
          } else {
            h = C;
            y = true;
          }
        }
        if (h === undefined) {
          jJn(e.controller.controller);
          lKn(e, r);
          return;
        }
        o.decodedBodySize += h?.byteLength ?? 0;
        if (y) {
          e.controller.terminate(h);
          return;
        }
        let w = new Uint8Array(h);
        if (w.byteLength) {
          e.controller.controller.enqueue(w);
        }
        if (VJn(g)) {
          e.controller.terminate();
          return;
        }
        if (e.controller.controller.desiredSize <= 0) {
          return;
        }
      }
    };
    function b(h) {
      if (jTe(e)) {
        r.aborted = true;
        if (Dge(g)) {
          e.controller.controller.error(e.controller.serializedAbortReason);
        }
      } else if (Dge(g)) {
        e.controller.controller.error(new TypeError("terminated", {
          cause: MJn(h) ? h : undefined
        }));
      }
      e.controller.connection.destroy();
    }
    return r;
    function f({
      body: h
    }) {
      let y = ob(a);
      let w = e.controller.dispatcher;
      return new Promise((C, Q) => w.dispatch({
        path: y.pathname + y.search,
        origin: y.origin,
        method: a.method,
        body: w.isMockActive ? a.body && (a.body.source || a.body.stream) : h,
        headers: a.headersList.entries,
        maxRedirections: 0,
        upgrade: a.mode === "websocket" ? "websocket" : undefined
      }, {
        body: null,
        abort: null,
        onConnect(I) {
          let {
            connection: M
          } = e.controller;
          o.finalConnectionTimingInfo = zJn(undefined, o.postRedirectStartTime, e.crossOriginIsolatedCapability);
          if (M.destroyed) {
            I(new DOMException("The operation was aborted.", "AbortError"));
          } else {
            e.controller.on("terminated", I);
            this.abort = M.abort = I;
          }
          o.finalNetworkRequestStartTime = Vie(e.crossOriginIsolatedCapability);
        },
        onResponseStarted() {
          o.finalNetworkResponseStartTime = Vie(e.crossOriginIsolatedCapability);
        },
        onHeaders(I, M, v, F) {
          if (I < 200) {
            return;
          }
          let E = [];
          let z = "";
          let U = new qTe();
          for (let j = 0; j < M.length; j += 2) {
            U.append(STe(M[j]), M[j + 1].toString("latin1"), true);
          }
          let Z = U.get("content-encoding", true);
          if (Z) {
            E = Z.toLowerCase().split(",").map(j => j.trim());
          }
          z = U.get("location", true);
          this.body = new TJn({
            read: v
          });
          let Y = [];
          let O = z && a.redirect === "follow" && RTe.has(I);
          if (E.length !== 0 && a.method !== "HEAD" && a.method !== "CONNECT" && !HTe.includes(I) && !O) {
            for (let j = E.length - 1; j >= 0; --j) {
              let R = E[j];
              if (R === "x-gzip" || R === "gzip") {
                Y.push(L_.createGunzip({
                  flush: L_.constants.Z_SYNC_FLUSH,
                  finishFlush: L_.constants.Z_SYNC_FLUSH
                }));
              } else if (R === "deflate") {
                Y.push(YJn({
                  flush: L_.constants.Z_SYNC_FLUSH,
                  finishFlush: L_.constants.Z_SYNC_FLUSH
                }));
              } else if (R === "br") {
                Y.push(L_.createBrotliDecompress({
                  flush: L_.constants.BROTLI_OPERATION_FLUSH,
                  finishFlush: L_.constants.BROTLI_OPERATION_FLUSH
                }));
              } else {
                Y.length = 0;
                break;
              }
            }
          }
          let H = this.onError.bind(this);
          C({
            status: I,
            statusText: F,
            headersList: U,
            body: Y.length ? WJn(this.body, ...Y, j => {
              if (j) {
                this.onError(j);
              }
            }).on("error", H) : this.body.on("error", H)
          });
          return true;
        },
        onData(I) {
          if (e.controller.dump) {
            return;
          }
          let M = I;
          o.encodedBodySize += M.byteLength;
          return this.body.push(M);
        },
        onComplete() {
          if (this.abort) {
            e.controller.off("terminated", this.abort);
          }
          e.controller.ended = true;
          this.body.push(null);
        },
        onError(I) {
          if (this.abort) {
            e.controller.off("terminated", this.abort);
          }
          this.body?.destroy(I);
          e.controller.terminate(I);
          Q(I);
        },
        onUpgrade(I, M, v) {
          if (I !== 101) {
            return;
          }
          let F = new qTe();
          for (let E = 0; E < M.length; E += 2) {
            F.append(STe(M[E]), M[E + 1].toString("latin1"), true);
          }
          C({
            status: I,
            statusText: rKn[I],
            headersList: F,
            socket: v
          });
          return true;
        }
      }));
    }
  }
  TTe.exports = {
    fetch: AKn,
    Fetch: Jxe,
    fetching: ZTe,
    finalizeAndReportTiming: YTe
  };
});
