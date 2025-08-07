var Ixe = he((Gzt, gPe) => {
  var ap = za();
  var {
    kBodyUsed: Kie
  } = yr();
  var Exe = wn("node:assert");
  var {
    InvalidArgumentError: pPe
  } = hi();
  var rOn = wn("node:events");
  var oOn = [300, 301, 302, 303, 307, 308];
  var mPe = Symbol("body");
  var uPe = () => {};
  class kxe {
    constructor(e) {
      this[mPe] = e;
      this[Kie] = false;
    }
    async *[Symbol.asyncIterator]() {
      Exe(!this[Kie], "disturbed");
      this[Kie] = true;
      yield* this[mPe];
    }
  }
  class Qxe {
    static buildDispatch(e, n) {
      if (n != null && (!Number.isInteger(n) || n < 0)) {
        throw new pPe("maxRedirections must be a positive number");
      }
      let t = e.dispatch.bind(e);
      return (a, r) => t(a, new Qxe(t, n, a, r));
    }
    constructor(e, n, t, a) {
      if (n != null && (!Number.isInteger(n) || n < 0)) {
        throw new pPe("maxRedirections must be a positive number");
      }
      this.dispatch = e;
      this.location = null;
      this.opts = {
        ...t,
        maxRedirections: 0
      };
      this.maxRedirections = n;
      this.handler = a;
      this.history = [];
      if (ap.isStream(this.opts.body)) {
        if (ap.bodyLength(this.opts.body) === 0) {
          this.opts.body.on("data", function () {
            Exe(false);
          });
        }
        if (typeof this.opts.body.readableDidRead !== "boolean") {
          this.opts.body[Kie] = false;
          rOn.prototype.on.call(this.opts.body, "data", function () {
            this[Kie] = true;
          });
        }
      } else if (this.opts.body && typeof this.opts.body.pipeTo === "function") {
        this.opts.body = new kxe(this.opts.body);
      } else if (this.opts.body && typeof this.opts.body !== "string" && !ArrayBuffer.isView(this.opts.body) && ap.isIterable(this.opts.body) && !ap.isFormDataLike(this.opts.body)) {
        this.opts.body = new kxe(this.opts.body);
      }
    }
    onRequestStart(e, n) {
      this.handler.onRequestStart?.(e, {
        ...n,
        history: this.history
      });
    }
    onRequestUpgrade(e, n, t, a) {
      this.handler.onRequestUpgrade?.(e, n, t, a);
    }
    onResponseStart(e, n, t, a) {
      if (this.opts.throwOnMaxRedirect && this.history.length >= this.maxRedirections) {
        throw new Error("max redirects");
      }
      if ((n === 301 || n === 302) && this.opts.method === "POST") {
        this.opts.method = "GET";
        if (ap.isStream(this.opts.body)) {
          ap.destroy(this.opts.body.on("error", uPe));
        }
        this.opts.body = null;
      }
      if (n === 303 && this.opts.method !== "HEAD") {
        this.opts.method = "GET";
        if (ap.isStream(this.opts.body)) {
          ap.destroy(this.opts.body.on("error", uPe));
        }
        this.opts.body = null;
      }
      this.location = this.history.length >= this.maxRedirections || ap.isDisturbed(this.opts.body) || oOn.indexOf(n) === -1 ? null : t.location;
      if (this.opts.origin) {
        this.history.push(new URL(this.opts.path, this.opts.origin));
      }
      if (!this.location) {
        this.handler.onResponseStart?.(e, n, t, a);
        return;
      }
      let {
        origin: r,
        pathname: o,
        search: c
      } = ap.parseURL(new URL(this.location, this.opts.origin && new URL(this.opts.path, this.opts.origin)));
      let s = c ? `${o}${c}` : o;
      this.opts.headers = cOn(this.opts.headers, n === 303, this.opts.origin !== r);
      this.opts.path = s;
      this.opts.origin = r;
      this.opts.maxRedirections = 0;
      this.opts.query = null;
    }
    onResponseData(e, n) {
      if (this.location) ;else {
        this.handler.onResponseData?.(e, n);
      }
    }
    onResponseEnd(e, n) {
      if (this.location) {
        this.dispatch(this.opts, this);
      } else {
        this.handler.onResponseEnd(e, n);
      }
    }
    onResponseError(e, n) {
      this.handler.onResponseError?.(e, n);
    }
  }
  function dPe(e, n, t) {
    if (e.length === 4) {
      return ap.headerNameToString(e) === "host";
    }
    if (n && ap.headerNameToString(e).startsWith("content-")) {
      return true;
    }
    if (t && (e.length === 13 || e.length === 6 || e.length === 19)) {
      let a = ap.headerNameToString(e);
      return a === "authorization" || a === "cookie" || a === "proxy-authorization";
    }
    return false;
  }
  function cOn(e, n, t) {
    let a = [];
    if (Array.isArray(e)) {
      for (let r = 0; r < e.length; r += 2) {
        if (!dPe(e[r], n, t)) {
          a.push(e[r], e[r + 1]);
        }
      }
    } else if (e && typeof e === "object") {
      let r = typeof e[Symbol.iterator] === "function" ? e : Object.entries(e);
      for (let [o, c] of r) {
        if (!dPe(o, n, t)) {
          a.push(o, c);
        }
      }
    } else {
      Exe(e == null, "headers must be an object or an array");
    }
    return a;
  }
  gPe.exports = Qxe;
});
