var qJe = he((hzt, MJe) => {
  var FJe = wn("node:assert");
  var {
    Readable: g5n
  } = wn("node:stream");
  var {
    RequestAbortedError: $Je,
    NotSupportedError: b5n,
    InvalidArgumentError: f5n,
    AbortError: ZIe
  } = hi();
  var NJe = za();
  var {
    ReadableStreamFrom: h5n
  } = za();
  var tp = Symbol("kConsume");
  var nge = Symbol("kReading");
  var P2 = Symbol("kBody");
  var xJe = Symbol("kAbort");
  var GJe = Symbol("kContentType");
  var JIe = Symbol("kContentLength");
  var KIe = Symbol("kUsed");
  var tge = Symbol("kBytesRead");
  var y5n = () => {};
  class LJe extends g5n {
    constructor({
      resume: e,
      abort: n,
      contentType: t = "",
      contentLength: a,
      highWaterMark: r = 65536
    }) {
      super({
        autoDestroy: true,
        read: e,
        highWaterMark: r
      });
      this._readableState.dataEmitted = false;
      this[xJe] = n;
      this[tp] = null;
      this[tge] = 0;
      this[P2] = null;
      this[KIe] = false;
      this[GJe] = t;
      this[JIe] = Number.isFinite(a) ? a : null;
      this[nge] = false;
    }
    _destroy(e, n) {
      if (!e && !this._readableState.endEmitted) {
        e = new $Je();
      }
      if (e) {
        this[xJe]();
      }
      if (!this[KIe]) {
        setImmediate(() => {
          n(e);
        });
      } else {
        n(e);
      }
    }
    on(e, n) {
      if (e === "data" || e === "readable") {
        this[nge] = true;
        this[KIe] = true;
      }
      return super.on(e, n);
    }
    addListener(e, n) {
      return this.on(e, n);
    }
    off(e, n) {
      let t = super.off(e, n);
      if (e === "data" || e === "readable") {
        this[nge] = this.listenerCount("data") > 0 || this.listenerCount("readable") > 0;
      }
      return t;
    }
    removeListener(e, n) {
      return this.off(e, n);
    }
    push(e) {
      this[tge] += e ? e.length : 0;
      if (this[tp] && e !== null) {
        TIe(this[tp], e);
        if (this[nge]) {
          return super.push(e);
        } else {
          return true;
        }
      }
      return super.push(e);
    }
    text() {
      return zie(this, "text");
    }
    json() {
      return zie(this, "json");
    }
    blob() {
      return zie(this, "blob");
    }
    bytes() {
      return zie(this, "bytes");
    }
    arrayBuffer() {
      return zie(this, "arrayBuffer");
    }
    async formData() {
      throw new b5n();
    }
    get bodyUsed() {
      return NJe.isDisturbed(this);
    }
    get body() {
      if (!this[P2]) {
        this[P2] = h5n(this);
        if (this[tp]) {
          this[P2].getReader();
          FJe(this[P2].locked);
        }
      }
      return this[P2];
    }
    async dump(e) {
      let n = e?.signal;
      if (n != null && (typeof n !== "object" || !("aborted" in n))) {
        throw new f5n("signal must be an AbortSignal");
      }
      let t = e?.limit && Number.isFinite(e.limit) ? e.limit : 131072;
      n?.throwIfAborted();
      if (this._readableState.closeEmitted) {
        return null;
      }
      return await new Promise((a, r) => {
        if (this[JIe] && this[JIe] > t || this[tge] > t) {
          this.destroy(new ZIe());
        }
        if (n) {
          let o = () => {
            this.destroy(n.reason ?? new ZIe());
          };
          n.addEventListener("abort", o);
          this.on("close", function () {
            n.removeEventListener("abort", o);
            if (n.aborted) {
              r(n.reason ?? new ZIe());
            } else {
              a(null);
            }
          });
        } else {
          this.on("close", a);
        }
        this.on("error", y5n).on("data", () => {
          if (this[tge] > t) {
            this.destroy();
          }
        }).resume();
      });
    }
    setEncoding(e) {
      if (Buffer.isEncoding(e)) {
        this._readableState.encoding = e;
      }
      return this;
    }
  }
  function w5n(e) {
    return e[P2]?.locked === true || e[tp] !== null;
  }
  function B5n(e) {
    return NJe.isDisturbed(e) || w5n(e);
  }
  function zie(e, n) {
    FJe(!e[tp]);
    return new Promise((t, a) => {
      if (B5n(e)) {
        let r = e._readableState;
        if (r.destroyed && r.closeEmitted === false) {
          e.on("error", o => {
            a(o);
          }).on("close", () => {
            a(new TypeError("unusable"));
          });
        } else {
          a(r.errored ?? new TypeError("unusable"));
        }
      } else {
        queueMicrotask(() => {
          e[tp] = {
            type: n,
            stream: e,
            resolve: t,
            reject: a,
            length: 0,
            body: []
          };
          e.on("error", function (r) {
            WIe(this[tp], r);
          }).on("close", function () {
            if (this[tp].body !== null) {
              WIe(this[tp], new $Je());
            }
          });
          _5n(e[tp]);
        });
      }
    });
  }
  function _5n(e) {
    if (e.body === null) {
      return;
    }
    let {
      _readableState: n
    } = e.stream;
    if (n.bufferIndex) {
      let t = n.bufferIndex;
      let a = n.buffer.length;
      for (let r = t; r < a; r++) {
        TIe(e, n.buffer[r]);
      }
    } else {
      for (let t of n.buffer) {
        TIe(e, t);
      }
    }
    if (n.endEmitted) {
      DJe(this[tp], this._readableState.encoding);
    } else {
      e.stream.on("end", function () {
        DJe(this[tp], this._readableState.encoding);
      });
    }
    e.stream.resume();
    while (e.stream.read() != null);
  }
  function PIe(e, n, t) {
    if (e.length === 0 || n === 0) {
      return "";
    }
    let a = e.length === 1 ? e[0] : Buffer.concat(e, n);
    let r = a.length;
    let o = r > 2 && a[0] === 239 && a[1] === 187 && a[2] === 191 ? 3 : 0;
    if (!t || t === "utf8" || t === "utf-8") {
      return a.utf8Slice(o, r);
    } else {
      return a.subarray(o, r).toString(t);
    }
  }
  function vJe(e, n) {
    if (e.length === 0 || n === 0) {
      return new Uint8Array(0);
    }
    if (e.length === 1) {
      return new Uint8Array(e[0]);
    }
    let t = new Uint8Array(Buffer.allocUnsafeSlow(n).buffer);
    let a = 0;
    for (let r = 0; r < e.length; ++r) {
      let o = e[r];
      t.set(o, a);
      a += o.length;
    }
    return t;
  }
  function DJe(e, n) {
    let {
      type: t,
      body: a,
      resolve: r,
      stream: o,
      length: c
    } = e;
    try {
      if (t === "text") {
        r(PIe(a, c, n));
      } else if (t === "json") {
        r(JSON.parse(PIe(a, c, n)));
      } else if (t === "arrayBuffer") {
        r(vJe(a, c).buffer);
      } else if (t === "blob") {
        r(new Blob(a, {
          type: o[GJe]
        }));
      } else if (t === "bytes") {
        r(vJe(a, c));
      }
      WIe(e);
    } catch (s) {
      o.destroy(s);
    }
  }
  function TIe(e, n) {
    e.length += n.length;
    e.body.push(n);
  }
  function WIe(e, n) {
    if (e.body === null) {
      return;
    }
    if (n) {
      e.reject(n);
    } else {
      e.resolve();
    }
    e.type = null;
    e.stream = null;
    e.resolve = null;
    e.reject = null;
    e.length = 0;
    e.body = null;
  }
  MJe.exports = {
    Readable: LJe,
    chunksDecode: PIe
  };
});
