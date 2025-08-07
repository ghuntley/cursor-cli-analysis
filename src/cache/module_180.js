var tWe = he((Vzt, nWe) => {
  var {
    kConstruct: fKn
  } = yr();
  var {
    urlEquals: hKn,
    getFieldValues: Kxe
  } = VTe();
  var {
    kEnumerableProperty: i8,
    isDisturbed: yKn
  } = za();
  var {
    webidl: ca
  } = ys();
  var {
    cloneResponse: wKn,
    fromInnerResponse: BKn,
    getResponseState: _Kn
  } = Xie();
  var {
    Request: nre,
    fromInnerRequest: CKn,
    getRequestState: cb
  } = P5();
  var {
    fetching: kKn
  } = ere();
  var {
    urlIsHttpHttpsScheme: $ge,
    createDeferredPromise: T5,
    readAllBytes: EKn
  } = CA();
  var Pxe = wn("node:assert");
  class sb {
    #e;
    constructor() {
      if (arguments[0] !== fKn) {
        ca.illegalConstructor();
      }
      ca.util.markAsUncloneable(this);
      this.#e = arguments[1];
    }
    async match(e, n = {}) {
      ca.brandCheck(this, sb);
      let t = "Cache.match";
      ca.argumentLengthCheck(arguments, 1, t);
      e = ca.converters.RequestInfo(e, t, "request");
      n = ca.converters.CacheQueryOptions(n, t, "options");
      let a = this.#r(e, n, 1);
      if (a.length === 0) {
        return;
      }
      return a[0];
    }
    async matchAll(e = undefined, n = {}) {
      ca.brandCheck(this, sb);
      let t = "Cache.matchAll";
      if (e !== undefined) {
        e = ca.converters.RequestInfo(e, t, "request");
      }
      n = ca.converters.CacheQueryOptions(n, t, "options");
      return this.#r(e, n);
    }
    async add(e) {
      ca.brandCheck(this, sb);
      let n = "Cache.add";
      ca.argumentLengthCheck(arguments, 1, n);
      e = ca.converters.RequestInfo(e, n, "request");
      let t = [e];
      return await this.addAll(t);
    }
    async addAll(e) {
      ca.brandCheck(this, sb);
      let n = "Cache.addAll";
      ca.argumentLengthCheck(arguments, 1, n);
      let t = [];
      let a = [];
      for (let g of e) {
        if (g === undefined) {
          throw ca.errors.conversionFailed({
            prefix: n,
            argument: "Argument 1",
            types: ["undefined is not allowed"]
          });
        }
        g = ca.converters.RequestInfo(g);
        if (typeof g === "string") {
          continue;
        }
        let b = cb(g);
        if (!$ge(b.url) || b.method !== "GET") {
          throw ca.errors.exception({
            header: n,
            message: "Expected http/s scheme when method is not GET."
          });
        }
      }
      let r = [];
      for (let g of e) {
        let b = cb(new nre(g));
        if (!$ge(b.url)) {
          throw ca.errors.exception({
            header: n,
            message: "Expected http/s scheme."
          });
        }
        b.initiator = "fetch";
        b.destination = "subresource";
        a.push(b);
        let f = T5();
        r.push(kKn({
          request: b,
          processResponse(h) {
            if (h.type === "error" || h.status === 206 || h.status < 200 || h.status > 299) {
              f.reject(ca.errors.exception({
                header: "Cache.addAll",
                message: "Received an invalid status code or the request failed."
              }));
            } else if (h.headersList.contains("vary")) {
              let y = Kxe(h.headersList.get("vary"));
              for (let w of y) {
                if (w === "*") {
                  f.reject(ca.errors.exception({
                    header: "Cache.addAll",
                    message: "invalid vary field value"
                  }));
                  for (let C of r) {
                    C.abort();
                  }
                  return;
                }
              }
            }
          },
          processResponseEndOfBody(h) {
            if (h.aborted) {
              f.reject(new DOMException("aborted", "AbortError"));
              return;
            }
            f.resolve(h);
          }
        }));
        t.push(f.promise);
      }
      let c = await Promise.all(t);
      let s = [];
      let A = 0;
      for (let g of c) {
        let b = {
          type: "put",
          request: a[A],
          response: g
        };
        s.push(b);
        A++;
      }
      let l = T5();
      let p = null;
      try {
        this.#n(s);
      } catch (g) {
        p = g;
      }
      queueMicrotask(() => {
        if (p === null) {
          l.resolve(undefined);
        } else {
          l.reject(p);
        }
      });
      return l.promise;
    }
    async put(e, n) {
      ca.brandCheck(this, sb);
      let t = "Cache.put";
      ca.argumentLengthCheck(arguments, 2, t);
      e = ca.converters.RequestInfo(e, t, "request");
      n = ca.converters.Response(n, t, "response");
      let a = null;
      if (ca.is.Request(e)) {
        a = cb(e);
      } else {
        a = cb(new nre(e));
      }
      if (!$ge(a.url) || a.method !== "GET") {
        throw ca.errors.exception({
          header: t,
          message: "Expected an http/s scheme when method is not GET"
        });
      }
      let r = _Kn(n);
      if (r.status === 206) {
        throw ca.errors.exception({
          header: t,
          message: "Got 206 status"
        });
      }
      if (r.headersList.contains("vary")) {
        let b = Kxe(r.headersList.get("vary"));
        for (let f of b) {
          if (f === "*") {
            throw ca.errors.exception({
              header: t,
              message: "Got * vary field value"
            });
          }
        }
      }
      if (r.body && (yKn(r.body.stream) || r.body.stream.locked)) {
        throw ca.errors.exception({
          header: t,
          message: "Response body is locked or disturbed"
        });
      }
      let o = wKn(r);
      let c = T5();
      if (r.body != null) {
        let f = r.body.stream.getReader();
        EKn(f, c.resolve, c.reject);
      } else {
        c.resolve(undefined);
      }
      let s = [];
      let A = {
        type: "put",
        request: a,
        response: o
      };
      s.push(A);
      let l = await c.promise;
      if (o.body != null) {
        o.body.source = l;
      }
      let p = T5();
      let g = null;
      try {
        this.#n(s);
      } catch (b) {
        g = b;
      }
      queueMicrotask(() => {
        if (g === null) {
          p.resolve();
        } else {
          p.reject(g);
        }
      });
      return p.promise;
    }
    async delete(e, n = {}) {
      ca.brandCheck(this, sb);
      let t = "Cache.delete";
      ca.argumentLengthCheck(arguments, 1, t);
      e = ca.converters.RequestInfo(e, t, "request");
      n = ca.converters.CacheQueryOptions(n, t, "options");
      let a = null;
      if (ca.is.Request(e)) {
        a = cb(e);
        if (a.method !== "GET" && !n.ignoreMethod) {
          return false;
        }
      } else {
        Pxe(typeof e === "string");
        a = cb(new nre(e));
      }
      let r = [];
      let o = {
        type: "delete",
        request: a,
        options: n
      };
      r.push(o);
      let c = T5();
      let s = null;
      let A;
      try {
        A = this.#n(r);
      } catch (l) {
        s = l;
      }
      queueMicrotask(() => {
        if (s === null) {
          c.resolve(!!A?.length);
        } else {
          c.reject(s);
        }
      });
      return c.promise;
    }
    async keys(e = undefined, n = {}) {
      ca.brandCheck(this, sb);
      let t = "Cache.keys";
      if (e !== undefined) {
        e = ca.converters.RequestInfo(e, t, "request");
      }
      n = ca.converters.CacheQueryOptions(n, t, "options");
      let a = null;
      if (e !== undefined) {
        if (ca.is.Request(e)) {
          a = cb(e);
          if (a.method !== "GET" && !n.ignoreMethod) {
            return [];
          }
        } else if (typeof e === "string") {
          a = cb(new nre(e));
        }
      }
      let r = T5();
      let o = [];
      if (e === undefined) {
        for (let c of this.#e) {
          o.push(c[0]);
        }
      } else {
        let c = this.#t(a, n);
        for (let s of c) {
          o.push(s[0]);
        }
      }
      queueMicrotask(() => {
        let c = [];
        for (let s of o) {
          let A = CKn(s, undefined, new AbortController().signal, "immutable");
          c.push(A);
        }
        r.resolve(Object.freeze(c));
      });
      return r.promise;
    }
    #n(e) {
      let n = this.#e;
      let t = [...n];
      let a = [];
      let r = [];
      try {
        for (let o of e) {
          if (o.type !== "delete" && o.type !== "put") {
            throw ca.errors.exception({
              header: "Cache.#batchCacheOperations",
              message: "operation type does not match \"delete\" or \"put\""
            });
          }
          if (o.type === "delete" && o.response != null) {
            throw ca.errors.exception({
              header: "Cache.#batchCacheOperations",
              message: "delete operation should not have an associated response"
            });
          }
          if (this.#t(o.request, o.options, a).length) {
            throw new DOMException("???", "InvalidStateError");
          }
          let c;
          if (o.type === "delete") {
            c = this.#t(o.request, o.options);
            if (c.length === 0) {
              return [];
            }
            for (let s of c) {
              let A = n.indexOf(s);
              Pxe(A !== -1);
              n.splice(A, 1);
            }
          } else if (o.type === "put") {
            if (o.response == null) {
              throw ca.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "put operation should have an associated response"
              });
            }
            let s = o.request;
            if (!$ge(s.url)) {
              throw ca.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "expected http or https scheme"
              });
            }
            if (s.method !== "GET") {
              throw ca.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "not get method"
              });
            }
            if (o.options != null) {
              throw ca.errors.exception({
                header: "Cache.#batchCacheOperations",
                message: "options must not be defined"
              });
            }
            c = this.#t(o.request);
            for (let A of c) {
              let l = n.indexOf(A);
              Pxe(l !== -1);
              n.splice(l, 1);
            }
            n.push([o.request, o.response]);
            a.push([o.request, o.response]);
          }
          r.push([o.request, o.response]);
        }
        return r;
      } catch (o) {
        this.#e.length = 0;
        this.#e = t;
        throw o;
      }
    }
    #t(e, n, t) {
      let a = [];
      let r = t ?? this.#e;
      for (let o of r) {
        let [c, s] = o;
        if (this.#a(e, c, s, n)) {
          a.push(o);
        }
      }
      return a;
    }
    #a(e, n, t = null, a) {
      let r = new URL(e.url);
      let o = new URL(n.url);
      if (a?.ignoreSearch) {
        o.search = "";
        r.search = "";
      }
      if (!hKn(r, o, true)) {
        return false;
      }
      if (t == null || a?.ignoreVary || !t.headersList.contains("vary")) {
        return true;
      }
      let c = Kxe(t.headersList.get("vary"));
      for (let s of c) {
        if (s === "*") {
          return false;
        }
        let A = n.headersList.get(s);
        let l = e.headersList.get(s);
        if (A !== l) {
          return false;
        }
      }
      return true;
    }
    #r(e, n, t = Infinity) {
      let a = null;
      if (e !== undefined) {
        if (ca.is.Request(e)) {
          a = cb(e);
          if (a.method !== "GET" && !n.ignoreMethod) {
            return [];
          }
        } else if (typeof e === "string") {
          a = cb(new nre(e));
        }
      }
      let r = [];
      if (e === undefined) {
        for (let c of this.#e) {
          r.push(c[1]);
        }
      } else {
        let c = this.#t(a, n);
        for (let s of c) {
          r.push(s[1]);
        }
      }
      let o = [];
      for (let c of r) {
        let s = BKn(c, "immutable");
        o.push(s.clone());
        if (o.length >= t) {
          break;
        }
      }
      return Object.freeze(o);
    }
  }
  Object.defineProperties(sb.prototype, {
    [Symbol.toStringTag]: {
      value: "Cache",
      configurable: true
    },
    match: i8,
    matchAll: i8,
    add: i8,
    addAll: i8,
    put: i8,
    delete: i8,
    keys: i8
  });
  var eWe = [{
    key: "ignoreSearch",
    converter: ca.converters.boolean,
    defaultValue: () => false
  }, {
    key: "ignoreMethod",
    converter: ca.converters.boolean,
    defaultValue: () => false
  }, {
    key: "ignoreVary",
    converter: ca.converters.boolean,
    defaultValue: () => false
  }];
  ca.converters.CacheQueryOptions = ca.dictionaryConverter(eWe);
  ca.converters.MultiCacheQueryOptions = ca.dictionaryConverter([...eWe, {
    key: "cacheName",
    converter: ca.converters.DOMString
  }]);
  ca.converters.Response = ca.interfaceConverter(ca.is.Response, "Response");
  ca.converters["sequence<RequestInfo>"] = ca.sequenceConverter(ca.converters.RequestInfo);
  nWe.exports = {
    Cache: sb
  };
});
