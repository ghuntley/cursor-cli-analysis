var hi = he((LSt, L5e) => {
  class xo extends Error {
    constructor(e, n) {
      super(e, n);
      this.name = "UndiciError";
      this.code = "UND_ERR";
    }
  }
  class d5e extends xo {
    constructor(e) {
      super(e);
      this.name = "ConnectTimeoutError";
      this.message = e || "Connect Timeout Error";
      this.code = "UND_ERR_CONNECT_TIMEOUT";
    }
  }
  class g5e extends xo {
    constructor(e) {
      super(e);
      this.name = "HeadersTimeoutError";
      this.message = e || "Headers Timeout Error";
      this.code = "UND_ERR_HEADERS_TIMEOUT";
    }
  }
  class b5e extends xo {
    constructor(e) {
      super(e);
      this.name = "HeadersOverflowError";
      this.message = e || "Headers Overflow Error";
      this.code = "UND_ERR_HEADERS_OVERFLOW";
    }
  }
  class f5e extends xo {
    constructor(e) {
      super(e);
      this.name = "BodyTimeoutError";
      this.message = e || "Body Timeout Error";
      this.code = "UND_ERR_BODY_TIMEOUT";
    }
  }
  class h5e extends xo {
    constructor(e, n, t, a) {
      super(e);
      this.name = "ResponseStatusCodeError";
      this.message = e || "Response Status Code Error";
      this.code = "UND_ERR_RESPONSE_STATUS_CODE";
      this.body = a;
      this.status = n;
      this.statusCode = n;
      this.headers = t;
    }
  }
  class y5e extends xo {
    constructor(e) {
      super(e);
      this.name = "InvalidArgumentError";
      this.message = e || "Invalid Argument Error";
      this.code = "UND_ERR_INVALID_ARG";
    }
  }
  class w5e extends xo {
    constructor(e) {
      super(e);
      this.name = "InvalidReturnValueError";
      this.message = e || "Invalid Return Value Error";
      this.code = "UND_ERR_INVALID_RETURN_VALUE";
    }
  }
  class U0e extends xo {
    constructor(e) {
      super(e);
      this.name = "AbortError";
      this.message = e || "The operation was aborted";
    }
  }
  class B5e extends U0e {
    constructor(e) {
      super(e);
      this.name = "AbortError";
      this.message = e || "Request aborted";
      this.code = "UND_ERR_ABORTED";
    }
  }
  class _5e extends xo {
    constructor(e) {
      super(e);
      this.name = "InformationalError";
      this.message = e || "Request information";
      this.code = "UND_ERR_INFO";
    }
  }
  class C5e extends xo {
    constructor(e) {
      super(e);
      this.name = "RequestContentLengthMismatchError";
      this.message = e || "Request body length does not match content-length header";
      this.code = "UND_ERR_REQ_CONTENT_LENGTH_MISMATCH";
    }
  }
  class k5e extends xo {
    constructor(e) {
      super(e);
      this.name = "ResponseContentLengthMismatchError";
      this.message = e || "Response body length does not match content-length header";
      this.code = "UND_ERR_RES_CONTENT_LENGTH_MISMATCH";
    }
  }
  class E5e extends xo {
    constructor(e) {
      super(e);
      this.name = "ClientDestroyedError";
      this.message = e || "The client is destroyed";
      this.code = "UND_ERR_DESTROYED";
    }
  }
  class Q5e extends xo {
    constructor(e) {
      super(e);
      this.name = "ClientClosedError";
      this.message = e || "The client is closed";
      this.code = "UND_ERR_CLOSED";
    }
  }
  class I5e extends xo {
    constructor(e, n) {
      super(e);
      this.name = "SocketError";
      this.message = e || "Socket error";
      this.code = "UND_ERR_SOCKET";
      this.socket = n;
    }
  }
  class x5e extends xo {
    constructor(e) {
      super(e);
      this.name = "NotSupportedError";
      this.message = e || "Not supported error";
      this.code = "UND_ERR_NOT_SUPPORTED";
    }
  }
  class v5e extends xo {
    constructor(e) {
      super(e);
      this.name = "MissingUpstreamError";
      this.message = e || "No upstream has been added to the BalancedPool";
      this.code = "UND_ERR_BPL_MISSING_UPSTREAM";
    }
  }
  class D5e extends Error {
    constructor(e, n, t) {
      super(e);
      this.name = "HTTPParserError";
      this.code = n ? `HPE_${n}` : undefined;
      this.data = t ? t.toString() : undefined;
    }
  }
  class F5e extends xo {
    constructor(e) {
      super(e);
      this.name = "ResponseExceededMaxSizeError";
      this.message = e || "Response content exceeded max size";
      this.code = "UND_ERR_RES_EXCEEDED_MAX_SIZE";
    }
  }
  class $5e extends xo {
    constructor(e, n, {
      headers: t,
      data: a
    }) {
      super(e);
      this.name = "RequestRetryError";
      this.message = e || "Request retry error";
      this.code = "UND_ERR_REQ_RETRY";
      this.statusCode = n;
      this.data = a;
      this.headers = t;
    }
  }
  class N5e extends xo {
    constructor(e, n, {
      headers: t,
      body: a
    }) {
      super(e);
      this.name = "ResponseError";
      this.message = e || "Response error";
      this.code = "UND_ERR_RESPONSE";
      this.statusCode = n;
      this.body = a;
      this.headers = t;
    }
  }
  class G5e extends xo {
    constructor(e, n, t = {}) {
      super(n, {
        cause: e,
        ...t
      });
      this.name = "SecureProxyConnectionError";
      this.message = n || "Secure Proxy Connection failed";
      this.code = "UND_ERR_PRX_TLS";
      this.cause = e;
    }
  }
  L5e.exports = {
    AbortError: U0e,
    HTTPParserError: D5e,
    UndiciError: xo,
    HeadersTimeoutError: g5e,
    HeadersOverflowError: b5e,
    BodyTimeoutError: f5e,
    RequestContentLengthMismatchError: C5e,
    ConnectTimeoutError: d5e,
    ResponseStatusCodeError: h5e,
    InvalidArgumentError: y5e,
    InvalidReturnValueError: w5e,
    RequestAbortedError: B5e,
    ClientDestroyedError: E5e,
    ClientClosedError: Q5e,
    InformationalError: _5e,
    SocketError: I5e,
    NotSupportedError: x5e,
    ResponseContentLengthMismatchError: k5e,
    BalancedPoolMissingUpstreamError: v5e,
    ResponseExceededMaxSizeError: F5e,
    RequestRetryError: $5e,
    ResponseError: N5e,
    SecureProxyConnectionError: G5e
  };
});
