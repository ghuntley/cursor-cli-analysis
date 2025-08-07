var ege = he((gzt, wJe) => {
  var j5 = wn("node:assert");
  var {
    kRetryHandlerDefaultRetry: fJe
  } = yr();
  var {
    RequestRetryError: Sie
  } = hi();
  var i5n = _de();
  var {
    isDisturbed: hJe,
    parseRangeHeader: yJe,
    wrapRequestBody: r5n
  } = za();
  function o5n(e) {
    let n = new Date(e).getTime();
    if (isNaN(n)) {
      return 0;
    } else {
      return n - Date.now();
    }
  }
  class OIe {
    constructor(e, {
      dispatch: n,
      handler: t
    }) {
      let {
        retryOptions: a,
        ...r
      } = e;
      let {
        retry: o,
        maxRetries: c,
        maxTimeout: s,
        minTimeout: A,
        timeoutFactor: l,
        methods: p,
        errorCodes: g,
        retryAfter: b,
        statusCodes: f
      } = a ?? {};
      this.dispatch = n;
      this.handler = i5n.wrap(t);
      this.opts = {
        ...r,
        body: r5n(e.body)
      };
      this.retryOpts = {
        retry: o ?? OIe[fJe],
        retryAfter: b ?? true,
        maxTimeout: s ?? 30000,
        minTimeout: A ?? 500,
        timeoutFactor: l ?? 2,
        maxRetries: c ?? 5,
        methods: p ?? ["GET", "HEAD", "OPTIONS", "PUT", "DELETE", "TRACE"],
        statusCodes: f ?? [500, 502, 503, 504, 429],
        errorCodes: g ?? ["ECONNRESET", "ECONNREFUSED", "ENOTFOUND", "ENETDOWN", "ENETUNREACH", "EHOSTDOWN", "EHOSTUNREACH", "EPIPE", "UND_ERR_SOCKET"]
      };
      this.retryCount = 0;
      this.retryCountCheckpoint = 0;
      this.headersSent = false;
      this.start = 0;
      this.end = null;
      this.etag = null;
    }
    onRequestStart(e, n) {
      if (!this.headersSent) {
        this.handler.onRequestStart?.(e, n);
      }
    }
    onRequestUpgrade(e, n, t, a) {
      this.handler.onRequestUpgrade?.(e, n, t, a);
    }
    static [fJe](e, {
      state: n,
      opts: t
    }, a) {
      let {
        statusCode: r,
        code: o,
        headers: c
      } = e;
      let {
        method: s,
        retryOptions: A
      } = t;
      let {
        maxRetries: l,
        minTimeout: p,
        maxTimeout: g,
        timeoutFactor: b,
        statusCodes: f,
        errorCodes: h,
        methods: y
      } = A;
      let {
        counter: w
      } = n;
      if (o && o !== "UND_ERR_REQ_RETRY" && !h.includes(o)) {
        a(e);
        return;
      }
      if (Array.isArray(y) && !y.includes(s)) {
        a(e);
        return;
      }
      if (r != null && Array.isArray(f) && !f.includes(r)) {
        a(e);
        return;
      }
      if (w > l) {
        a(e);
        return;
      }
      let C = c?.["retry-after"];
      if (C) {
        C = Number(C);
        C = Number.isNaN(C) ? o5n(c["retry-after"]) : C * 1000;
      }
      let Q = C > 0 ? Math.min(C, g) : Math.min(p * b ** (w - 1), g);
      setTimeout(() => a(null), Q);
    }
    onResponseStart(e, n, t, a) {
      this.retryCount += 1;
      if (n >= 300) {
        if (this.retryOpts.statusCodes.includes(n) === false) {
          this.headersSent = true;
          this.handler.onResponseStart?.(e, n, t, a);
          return;
        } else {
          throw new Sie("Request failed", n, {
            headers: t,
            data: {
              count: this.retryCount
            }
          });
        }
      }
      if (this.headersSent) {
        if (n !== 206 && (this.start > 0 || n !== 200)) {
          throw new Sie("server does not support the range header and the payload was partially consumed", n, {
            headers: t,
            data: {
              count: this.retryCount
            }
          });
        }
        let r = yJe(t["content-range"]);
        if (!r) {
          throw new Sie("Content-Range mismatch", n, {
            headers: t,
            data: {
              count: this.retryCount
            }
          });
        }
        if (this.etag != null && this.etag !== t.etag) {
          throw new Sie("ETag mismatch", n, {
            headers: t,
            data: {
              count: this.retryCount
            }
          });
        }
        let {
          start: o,
          size: c,
          end: s = c ? c - 1 : null
        } = r;
        j5(this.start === o, "content-range mismatch");
        j5(this.end == null || this.end === s, "content-range mismatch");
        return;
      }
      if (this.end == null) {
        if (n === 206) {
          let r = yJe(t["content-range"]);
          if (r == null) {
            this.headersSent = true;
            this.handler.onResponseStart?.(e, n, t, a);
            return;
          }
          let {
            start: o,
            size: c,
            end: s = c ? c - 1 : null
          } = r;
          j5(o != null && Number.isFinite(o), "content-range mismatch");
          j5(s != null && Number.isFinite(s), "invalid content-length");
          this.start = o;
          this.end = s;
        }
        if (this.end == null) {
          let r = t["content-length"];
          this.end = r != null ? Number(r) - 1 : null;
        }
        j5(Number.isFinite(this.start));
        j5(this.end == null || Number.isFinite(this.end), "invalid content-length");
        this.resume = true;
        this.etag = t.etag ?? null;
        if (this.etag != null && this.etag[0] === "W" && this.etag[1] === "/") {
          this.etag = null;
        }
        this.headersSent = true;
        this.handler.onResponseStart?.(e, n, t, a);
      } else {
        throw new Sie("Request failed", n, {
          headers: t,
          data: {
            count: this.retryCount
          }
        });
      }
    }
    onResponseData(e, n) {
      this.start += n.length;
      this.handler.onResponseData?.(e, n);
    }
    onResponseEnd(e, n) {
      this.retryCount = 0;
      return this.handler.onResponseEnd?.(e, n);
    }
    onResponseError(e, n) {
      if (e?.aborted || hJe(this.opts.body)) {
        this.handler.onResponseError?.(e, n);
        return;
      }
      if (this.retryCount - this.retryCountCheckpoint > 0) {
        this.retryCount = this.retryCountCheckpoint + (this.retryCount - this.retryCountCheckpoint);
      } else {
        this.retryCount += 1;
      }
      this.retryOpts.retry(n, {
        state: {
          counter: this.retryCount
        },
        opts: {
          retryOptions: this.retryOpts,
          ...this.opts
        }
      }, t.bind(this));
      function t(a) {
        if (a != null || e?.aborted || hJe(this.opts.body)) {
          return this.handler.onResponseError?.(e, a);
        }
        if (this.start !== 0) {
          let r = {
            range: `bytes=${this.start}-${this.end ?? ""}`
          };
          if (this.etag != null) {
            r["if-match"] = this.etag;
          }
          this.opts = {
            ...this.opts,
            headers: {
              ...this.opts.headers,
              ...r
            }
          };
        }
        try {
          this.retryCountCheckpoint = this.retryCount;
          this.dispatch(this.opts, this);
        } catch (r) {
          this.handler.onResponseError?.(e, r);
        }
      }
    }
  }
  wJe.exports = OIe;
});
