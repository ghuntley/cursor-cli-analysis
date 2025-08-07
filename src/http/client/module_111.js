var EYe = he((zSt, kYe) => {
  var {
    InvalidArgumentError: Tr,
    NotSupportedError: uUn
  } = hi();
  var Pg = wn("node:assert");
  var {
    isValidHTTPToken: _Ye,
    isValidHeaderValue: wYe,
    isStream: dUn,
    destroy: gUn,
    isBuffer: bUn,
    isFormDataLike: fUn,
    isIterable: hUn,
    isBlobLike: yUn,
    serializePathWithQuery: wUn,
    assertRequestHandler: BUn,
    getServerName: _Un,
    normalizedMethodRecords: CUn
  } = za();
  var {
    channels: Tg
  } = Hh();
  var {
    headerNameLowerCasedRecord: BYe
  } = gde();
  var kUn = /[^\u0021-\u00ff]/;
  var mm = Symbol("handler");
  class CYe {
    constructor(e, {
      path: n,
      method: t,
      body: a,
      headers: r,
      query: o,
      idempotent: c,
      blocking: s,
      upgrade: A,
      headersTimeout: l,
      bodyTimeout: p,
      reset: g,
      expectContinue: b,
      servername: f,
      throwOnError: h
    }, y) {
      if (typeof n !== "string") {
        throw new Tr("path must be a string");
      } else if (n[0] !== "/" && !n.startsWith("http://") && !n.startsWith("https://") && t !== "CONNECT") {
        throw new Tr("path must be an absolute URL or start with a slash");
      } else if (kUn.test(n)) {
        throw new Tr("invalid request path");
      }
      if (typeof t !== "string") {
        throw new Tr("method must be a string");
      } else if (CUn[t] === undefined && !_Ye(t)) {
        throw new Tr("invalid request method");
      }
      if (A && typeof A !== "string") {
        throw new Tr("upgrade must be a string");
      }
      if (l != null && (!Number.isFinite(l) || l < 0)) {
        throw new Tr("invalid headersTimeout");
      }
      if (p != null && (!Number.isFinite(p) || p < 0)) {
        throw new Tr("invalid bodyTimeout");
      }
      if (g != null && typeof g !== "boolean") {
        throw new Tr("invalid reset");
      }
      if (b != null && typeof b !== "boolean") {
        throw new Tr("invalid expectContinue");
      }
      if (h != null) {
        throw new Tr("invalid throwOnError");
      }
      this.headersTimeout = l;
      this.bodyTimeout = p;
      this.method = t;
      this.abort = null;
      if (a == null) {
        this.body = null;
      } else if (dUn(a)) {
        this.body = a;
        let w = this.body._readableState;
        if (!w || !w.autoDestroy) {
          this.endHandler = function C() {
            gUn(this);
          };
          this.body.on("end", this.endHandler);
        }
        this.errorHandler = C => {
          if (this.abort) {
            this.abort(C);
          } else {
            this.error = C;
          }
        };
        this.body.on("error", this.errorHandler);
      } else if (bUn(a)) {
        this.body = a.byteLength ? a : null;
      } else if (ArrayBuffer.isView(a)) {
        this.body = a.buffer.byteLength ? Buffer.from(a.buffer, a.byteOffset, a.byteLength) : null;
      } else if (a instanceof ArrayBuffer) {
        this.body = a.byteLength ? Buffer.from(a) : null;
      } else if (typeof a === "string") {
        this.body = a.length ? Buffer.from(a) : null;
      } else if (fUn(a) || hUn(a) || yUn(a)) {
        this.body = a;
      } else {
        throw new Tr("body must be a string, a Buffer, a Readable stream, an iterable, or an async iterable");
      }
      this.completed = false;
      this.aborted = false;
      this.upgrade = A || null;
      this.path = o ? wUn(n, o) : n;
      this.origin = e;
      this.idempotent = c == null ? t === "HEAD" || t === "GET" : c;
      this.blocking = s ?? this.method !== "HEAD";
      this.reset = g == null ? null : g;
      this.host = null;
      this.contentLength = null;
      this.contentType = null;
      this.headers = [];
      this.expectContinue = b ?? false;
      if (Array.isArray(r)) {
        if (r.length % 2 !== 0) {
          throw new Tr("headers array must be even");
        }
        for (let w = 0; w < r.length; w += 2) {
          Bde(this, r[w], r[w + 1]);
        }
      } else if (r && typeof r === "object") {
        if (r[Symbol.iterator]) {
          for (let w of r) {
            if (!Array.isArray(w) || w.length !== 2) {
              throw new Tr("headers must be in key-value pair format");
            }
            Bde(this, w[0], w[1]);
          }
        } else {
          let w = Object.keys(r);
          for (let C = 0; C < w.length; ++C) {
            Bde(this, w[C], r[w[C]]);
          }
        }
      } else if (r != null) {
        throw new Tr("headers must be an object or an array");
      }
      BUn(y, t, A);
      this.servername = f || _Un(this.host) || null;
      this[mm] = y;
      if (Tg.create.hasSubscribers) {
        Tg.create.publish({
          request: this
        });
      }
    }
    onBodySent(e) {
      if (this[mm].onBodySent) {
        try {
          return this[mm].onBodySent(e);
        } catch (n) {
          this.abort(n);
        }
      }
    }
    onRequestSent() {
      if (Tg.bodySent.hasSubscribers) {
        Tg.bodySent.publish({
          request: this
        });
      }
      if (this[mm].onRequestSent) {
        try {
          return this[mm].onRequestSent();
        } catch (e) {
          this.abort(e);
        }
      }
    }
    onConnect(e) {
      Pg(!this.aborted);
      Pg(!this.completed);
      if (this.error) {
        e(this.error);
      } else {
        this.abort = e;
        return this[mm].onConnect(e);
      }
    }
    onResponseStarted() {
      return this[mm].onResponseStarted?.();
    }
    onHeaders(e, n, t, a) {
      Pg(!this.aborted);
      Pg(!this.completed);
      if (Tg.headers.hasSubscribers) {
        Tg.headers.publish({
          request: this,
          response: {
            statusCode: e,
            headers: n,
            statusText: a
          }
        });
      }
      try {
        return this[mm].onHeaders(e, n, t, a);
      } catch (r) {
        this.abort(r);
      }
    }
    onData(e) {
      Pg(!this.aborted);
      Pg(!this.completed);
      try {
        return this[mm].onData(e);
      } catch (n) {
        this.abort(n);
        return false;
      }
    }
    onUpgrade(e, n, t) {
      Pg(!this.aborted);
      Pg(!this.completed);
      return this[mm].onUpgrade(e, n, t);
    }
    onComplete(e) {
      this.onFinally();
      Pg(!this.aborted);
      Pg(!this.completed);
      this.completed = true;
      if (Tg.trailers.hasSubscribers) {
        Tg.trailers.publish({
          request: this,
          trailers: e
        });
      }
      try {
        return this[mm].onComplete(e);
      } catch (n) {
        this.onError(n);
      }
    }
    onError(e) {
      this.onFinally();
      if (Tg.error.hasSubscribers) {
        Tg.error.publish({
          request: this,
          error: e
        });
      }
      if (this.aborted) {
        return;
      }
      this.aborted = true;
      return this[mm].onError(e);
    }
    onFinally() {
      if (this.errorHandler) {
        this.body.off("error", this.errorHandler);
        this.errorHandler = null;
      }
      if (this.endHandler) {
        this.body.off("end", this.endHandler);
        this.endHandler = null;
      }
    }
    addHeader(e, n) {
      Bde(this, e, n);
      return this;
    }
  }
  function Bde(e, n, t) {
    if (t && typeof t === "object" && !Array.isArray(t)) {
      throw new Tr(`invalid ${n} header`);
    } else if (t === undefined) {
      return;
    }
    let a = BYe[n];
    if (a === undefined) {
      a = n.toLowerCase();
      if (BYe[a] === undefined && !_Ye(a)) {
        throw new Tr("invalid header key");
      }
    }
    if (Array.isArray(t)) {
      let r = [];
      for (let o = 0; o < t.length; o++) {
        if (typeof t[o] === "string") {
          if (!wYe(t[o])) {
            throw new Tr(`invalid ${n} header`);
          }
          r.push(t[o]);
        } else if (t[o] === null) {
          r.push("");
        } else if (typeof t[o] === "object") {
          throw new Tr(`invalid ${n} header`);
        } else {
          r.push(`${t[o]}`);
        }
      }
      t = r;
    } else if (typeof t === "string") {
      if (!wYe(t)) {
        throw new Tr(`invalid ${n} header`);
      }
    } else if (t === null) {
      t = "";
    } else {
      t = `${t}`;
    }
    if (e.host === null && a === "host") {
      if (typeof t !== "string") {
        throw new Tr("invalid host header");
      }
      e.host = t;
    } else if (e.contentLength === null && a === "content-length") {
      e.contentLength = parseInt(t, 10);
      if (!Number.isFinite(e.contentLength)) {
        throw new Tr("invalid content-length header");
      }
    } else if (e.contentType === null && a === "content-type") {
      e.contentType = t;
      e.headers.push(n, t);
    } else if (a === "transfer-encoding" || a === "keep-alive" || a === "upgrade") {
      throw new Tr(`invalid ${a} header`);
    } else if (a === "connection") {
      let r = typeof t === "string" ? t.toLowerCase() : null;
      if (r !== "close" && r !== "keep-alive") {
        throw new Tr("invalid connection header");
      }
      if (r === "close") {
        e.reset = true;
      }
    } else if (a === "expect") {
      throw new uUn("expect header not supported");
    } else {
      e.headers.push(n, t);
    }
  }
  kYe.exports = CYe;
});
