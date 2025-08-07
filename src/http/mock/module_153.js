var uxe = he((yYn, mxe) => {
  var {
    getResponseData: bYn,
    buildKey: fYn,
    addMockDispatch: sxe
  } = Yie();
  var {
    kDispatches: rge,
    kDispatchKey: oge,
    kDefaultHeaders: Axe,
    kDefaultTrailers: lxe,
    kContentLength: pxe,
    kMockDispatch: cge,
    kIgnoreTrailingSlash: sge
  } = T2();
  var {
    InvalidArgumentError: rb
  } = hi();
  var {
    serializePathWithQuery: hYn
  } = za();
  class Oie {
    constructor(e) {
      this[cge] = e;
    }
    delay(e) {
      if (typeof e !== "number" || !Number.isInteger(e) || e <= 0) {
        throw new rb("waitInMs must be a valid integer > 0");
      }
      this[cge].delay = e;
      return this;
    }
    persist() {
      this[cge].persist = true;
      return this;
    }
    times(e) {
      if (typeof e !== "number" || !Number.isInteger(e) || e <= 0) {
        throw new rb("repeatTimes must be a valid integer > 0");
      }
      this[cge].times = e;
      return this;
    }
  }
  class FKe {
    constructor(e, n) {
      if (typeof e !== "object") {
        throw new rb("opts must be an object");
      }
      if (typeof e.path === "undefined") {
        throw new rb("opts.path must be defined");
      }
      if (typeof e.method === "undefined") {
        e.method = "GET";
      }
      if (typeof e.path === "string") {
        if (e.query) {
          e.path = hYn(e.path, e.query);
        } else {
          let t = new URL(e.path, "data://");
          e.path = t.pathname + t.search;
        }
      }
      if (typeof e.method === "string") {
        e.method = e.method.toUpperCase();
      }
      this[oge] = fYn(e);
      this[rge] = n;
      this[sge] = e.ignoreTrailingSlash ?? false;
      this[Axe] = {};
      this[lxe] = {};
      this[pxe] = false;
    }
    createMockScopeDispatchData({
      statusCode: e,
      data: n,
      responseOptions: t
    }) {
      let a = bYn(n);
      let r = this[pxe] ? {
        "content-length": a.length
      } : {};
      let o = {
        ...this[Axe],
        ...r,
        ...t.headers
      };
      let c = {
        ...this[lxe],
        ...t.trailers
      };
      return {
        statusCode: e,
        data: n,
        headers: o,
        trailers: c
      };
    }
    validateReplyParameters(e) {
      if (typeof e.statusCode === "undefined") {
        throw new rb("statusCode must be defined");
      }
      if (typeof e.responseOptions !== "object" || e.responseOptions === null) {
        throw new rb("responseOptions must be an object");
      }
    }
    reply(e) {
      if (typeof e === "function") {
        let r = c => {
          let s = e(c);
          if (typeof s !== "object" || s === null) {
            throw new rb("reply options callback must return an object");
          }
          let A = {
            data: "",
            responseOptions: {},
            ...s
          };
          this.validateReplyParameters(A);
          return {
            ...this.createMockScopeDispatchData(A)
          };
        };
        let o = sxe(this[rge], this[oge], r, {
          ignoreTrailingSlash: this[sge]
        });
        return new Oie(o);
      }
      let n = {
        statusCode: e,
        data: arguments[1] === undefined ? "" : arguments[1],
        responseOptions: arguments[2] === undefined ? {} : arguments[2]
      };
      this.validateReplyParameters(n);
      let t = this.createMockScopeDispatchData(n);
      let a = sxe(this[rge], this[oge], t, {
        ignoreTrailingSlash: this[sge]
      });
      return new Oie(a);
    }
    replyWithError(e) {
      if (typeof e === "undefined") {
        throw new rb("error must be defined");
      }
      let n = sxe(this[rge], this[oge], {
        error: e
      }, {
        ignoreTrailingSlash: this[sge]
      });
      return new Oie(n);
    }
    defaultReplyHeaders(e) {
      if (typeof e === "undefined") {
        throw new rb("headers must be defined");
      }
      this[Axe] = e;
      return this;
    }
    defaultReplyTrailers(e) {
      if (typeof e === "undefined") {
        throw new rb("trailers must be defined");
      }
      this[lxe] = e;
      return this;
    }
    replyContentLength() {
      this[pxe] = true;
      return this;
    }
  }
  yYn.MockInterceptor = FKe;
  yYn.MockScope = Oie;
});
