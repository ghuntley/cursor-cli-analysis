var v5 = he((izt, JOe) => {
  var Lde = za();
  var {
    ReadableStreamFrom: o7n,
    readableStreamClose: c7n,
    createDeferredPromise: s7n,
    fullyReadBody: A7n,
    extractMimeType: l7n,
    utf8DecodeBytes: HOe
  } = CA();
  var {
    FormData: zOe,
    setFormDataState: p7n
  } = Fde();
  var {
    webidl: Zh
  } = ys();
  var {
    Blob: m7n
  } = wn("node:buffer");
  var pIe = wn("node:assert");
  var {
    isErrored: YOe,
    isDisturbed: u7n
  } = wn("node:stream");
  var {
    isArrayBuffer: d7n
  } = wn("node:util/types");
  var {
    serializeAMimeType: g7n
  } = np();
  var {
    multipartFormDataParser: b7n
  } = SOe();
  var mIe;
  try {
    let e = wn("node:crypto");
    mIe = n => e.randomInt(0, n);
  } catch {
    mIe = e => Math.floor(Math.random() * e);
  }
  var Gde = new TextEncoder();
  function f7n() {}
  var uIe = globalThis.FinalizationRegistry && process.version.indexOf("v18") !== 0;
  var dIe;
  if (uIe) {
    dIe = new FinalizationRegistry(e => {
      let n = e.deref();
      if (n && !n.locked && !u7n(n) && !YOe(n)) {
        n.cancel("Response object has been garbage collected").catch(f7n);
      }
    });
  }
  function OOe(e, n = false) {
    let t = null;
    if (Zh.is.ReadableStream(e)) {
      t = e;
    } else if (Zh.is.Blob(e)) {
      t = e.stream();
    } else {
      t = new ReadableStream({
        async pull(A) {
          let l = typeof r === "string" ? Gde.encode(r) : r;
          if (l.byteLength) {
            A.enqueue(l);
          }
          queueMicrotask(() => c7n(A));
        },
        start() {},
        type: "bytes"
      });
    }
    pIe(Zh.is.ReadableStream(t));
    let a = null;
    let r = null;
    let o = null;
    let c = null;
    if (typeof e === "string") {
      r = e;
      c = "text/plain;charset=UTF-8";
    } else if (Zh.is.URLSearchParams(e)) {
      r = e.toString();
      c = "application/x-www-form-urlencoded;charset=UTF-8";
    } else if (d7n(e)) {
      r = new Uint8Array(e.slice());
    } else if (ArrayBuffer.isView(e)) {
      r = new Uint8Array(e.buffer.slice(e.byteOffset, e.byteOffset + e.byteLength));
    } else if (Zh.is.FormData(e)) {
      let A = `----formdata-undici-0${`${mIe(100000000000)}`.padStart(11, "0")}`;
      let l = `--${A}\r
Content-Disposition: form-data`;
      /*! formdata-polyfill. MIT License. Jimmy Wärting <https://jimmy.warting.se/opensource> */
      let p = w => w.replace(/\n/g, "%0A").replace(/\r/g, "%0D").replace(/"/g, "%22");
      let g = w => w.replace(/\r?\n|\r/g, `\r
`);
      let b = [];
      let f = new Uint8Array([13, 10]);
      o = 0;
      let h = false;
      for (let [w, C] of e) {
        if (typeof C === "string") {
          let Q = Gde.encode(`${l}; name="${p(g(w))}"\r
\r
${g(C)}\r
`);
          b.push(Q);
          o += Q.byteLength;
        } else {
          let Q = Gde.encode(`${l}; name="${p(g(w))}"${C.name ? `; filename="${p(C.name)}"` : ""}\r
Content-Type: ${C.type || "application/octet-stream"}\r
\r
`);
          b.push(Q, C, f);
          if (typeof C.size === "number") {
            o += Q.byteLength + C.size + f.byteLength;
          } else {
            h = true;
          }
        }
      }
      let y = Gde.encode(`--${A}--\r
`);
      b.push(y);
      o += y.byteLength;
      if (h) {
        o = null;
      }
      r = e;
      a = async function* () {
        for (let w of b) {
          if (w.stream) {
            yield* w.stream();
          } else {
            yield w;
          }
        }
      };
      c = `multipart/form-data; boundary=${A}`;
    } else if (Zh.is.Blob(e)) {
      r = e;
      o = e.size;
      if (e.type) {
        c = e.type;
      }
    } else if (typeof e[Symbol.asyncIterator] === "function") {
      if (n) {
        throw new TypeError("keepalive");
      }
      if (Lde.isDisturbed(e) || e.locked) {
        throw new TypeError("Response body object should not be disturbed or locked");
      }
      t = Zh.is.ReadableStream(e) ? e : o7n(e);
    }
    if (typeof r === "string" || Lde.isBuffer(r)) {
      o = Buffer.byteLength(r);
    }
    if (a != null) {
      let A;
      t = new ReadableStream({
        async start() {
          A = a(e)[Symbol.asyncIterator]();
        },
        async pull(l) {
          let {
            value: p,
            done: g
          } = await A.next();
          if (g) {
            queueMicrotask(() => {
              l.close();
              l.byobRequest?.respond(0);
            });
          } else if (!YOe(t)) {
            let b = new Uint8Array(p);
            if (b.byteLength) {
              l.enqueue(b);
            }
          }
          return l.desiredSize > 0;
        },
        async cancel(l) {
          await A.return();
        },
        type: "bytes"
      });
    }
    return [{
      stream: t,
      source: r,
      length: o
    }, c];
  }
  function h7n(e, n = false) {
    if (Zh.is.ReadableStream(e)) {
      pIe(!Lde.isDisturbed(e), "The body has already been consumed.");
      pIe(!e.locked, "The stream is locked.");
    }
    return OOe(e, n);
  }
  function y7n(e, n) {
    let [t, a] = n.stream.tee();
    if (uIe) {
      dIe.register(e, new WeakRef(t));
    }
    n.stream = t;
    return {
      stream: a,
      length: n.length,
      source: n.source
    };
  }
  function w7n(e) {
    if (e.aborted) {
      throw new DOMException("The operation was aborted.", "AbortError");
    }
  }
  function B7n(e, n) {
    return {
      blob() {
        return x5(this, a => {
          let r = ROe(n(this));
          if (r === null) {
            r = "";
          } else if (r) {
            r = g7n(r);
          }
          return new m7n([a], {
            type: r
          });
        }, e, n);
      },
      arrayBuffer() {
        return x5(this, a => {
          return new Uint8Array(a).buffer;
        }, e, n);
      },
      text() {
        return x5(this, HOe, e, n);
      },
      json() {
        return x5(this, C7n, e, n);
      },
      formData() {
        return x5(this, a => {
          let r = ROe(n(this));
          if (r !== null) {
            switch (r.essence) {
              case "multipart/form-data":
                {
                  let o = b7n(a, r);
                  let c = new zOe();
                  p7n(c, o);
                  return c;
                }
              case "application/x-www-form-urlencoded":
                {
                  let o = new URLSearchParams(a.toString());
                  let c = new zOe();
                  for (let [s, A] of o) {
                    c.append(s, A);
                  }
                  return c;
                }
            }
          }
          throw new TypeError("Content-Type was not one of \"multipart/form-data\" or \"application/x-www-form-urlencoded\".");
        }, e, n);
      },
      bytes() {
        return x5(this, a => {
          return new Uint8Array(a);
        }, e, n);
      }
    };
  }
  function _7n(e, n) {
    Object.assign(e.prototype, B7n(e, n));
  }
  async function x5(e, n, t, a) {
    Zh.brandCheck(e, t);
    let r = a(e);
    if (ZOe(r)) {
      throw new TypeError("Body is unusable: Body has already been read");
    }
    w7n(r);
    let o = s7n();
    let c = A => o.reject(A);
    let s = A => {
      try {
        o.resolve(n(A));
      } catch (l) {
        c(l);
      }
    };
    if (r.body == null) {
      s(Buffer.allocUnsafe(0));
      return o.promise;
    }
    A7n(r.body, s, c);
    return o.promise;
  }
  function ZOe(e) {
    let n = e.body;
    return n != null && (n.stream.locked || Lde.isDisturbed(n.stream));
  }
  function C7n(e) {
    return JSON.parse(HOe(e));
  }
  function ROe(e) {
    let n = e.headersList;
    let t = l7n(n);
    if (t === "failure") {
      return null;
    }
    return t;
  }
  JOe.exports = {
    extractBody: OOe,
    safelyExtractBody: h7n,
    cloneBody: y7n,
    mixinBody: _7n,
    streamRegistry: dIe,
    hasFinalizationRegistry: uIe,
    bodyUnusable: ZOe
  };
});
