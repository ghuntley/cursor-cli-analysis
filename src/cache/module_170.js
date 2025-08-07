var Dxe = he((Hzt, RPe) => {
  var {
    Writable: WOn
  } = wn("node:stream");
  var {
    EventEmitter: XOn
  } = wn("node:events");
  var {
    assertCacheKey: UPe,
    assertCacheValue: VOn
  } = Pie();
  class zPe extends XOn {
    #e = Infinity;
    #n = Infinity;
    #t = Infinity;
    #a = 0;
    #r = 0;
    #i = new Map();
    #A = false;
    constructor(e) {
      super();
      if (e) {
        if (typeof e !== "object") {
          throw new TypeError("MemoryCacheStore options must be an object");
        }
        if (e.maxCount !== undefined) {
          if (typeof e.maxCount !== "number" || !Number.isInteger(e.maxCount) || e.maxCount < 0) {
            throw new TypeError("MemoryCacheStore options.maxCount must be a non-negative integer");
          }
          this.#e = e.maxCount;
        }
        if (e.maxSize !== undefined) {
          if (typeof e.maxSize !== "number" || !Number.isInteger(e.maxSize) || e.maxSize < 0) {
            throw new TypeError("MemoryCacheStore options.maxSize must be a non-negative integer");
          }
          this.#n = e.maxSize;
        }
        if (e.maxEntrySize !== undefined) {
          if (typeof e.maxEntrySize !== "number" || !Number.isInteger(e.maxEntrySize) || e.maxEntrySize < 0) {
            throw new TypeError("MemoryCacheStore options.maxEntrySize must be a non-negative integer");
          }
          this.#t = e.maxEntrySize;
        }
      }
    }
    get size() {
      return this.#a;
    }
    isFull() {
      return this.#a >= this.#n || this.#r >= this.#e;
    }
    get(e) {
      UPe(e);
      let n = `${e.origin}:${e.path}`;
      let t = Date.now();
      let a = this.#i.get(n);
      let r = a ? SPe(e, a, t) : null;
      if (r == null) {
        return undefined;
      } else {
        return {
          statusMessage: r.statusMessage,
          statusCode: r.statusCode,
          headers: r.headers,
          body: r.body,
          vary: r.vary ? r.vary : undefined,
          etag: r.etag,
          cacheControlDirectives: r.cacheControlDirectives,
          cachedAt: r.cachedAt,
          staleAt: r.staleAt,
          deleteAt: r.deleteAt
        };
      }
    }
    createWriteStream(e, n) {
      UPe(e);
      VOn(n);
      let t = `${e.origin}:${e.path}`;
      let a = this;
      let r = {
        ...e,
        ...n,
        body: [],
        size: 0
      };
      return new WOn({
        write(o, c, s) {
          if (typeof o === "string") {
            o = Buffer.from(o, c);
          }
          r.size += o.byteLength;
          if (r.size >= a.#t) {
            this.destroy();
          } else {
            r.body.push(o);
          }
          s(null);
        },
        final(o) {
          let c = a.#i.get(t);
          if (!c) {
            c = [];
            a.#i.set(t, c);
          }
          let s = SPe(e, c, Date.now());
          if (s) {
            let A = c.indexOf(s);
            c.splice(A, 1, r);
            a.#a -= s.size;
          } else {
            c.push(r);
            a.#r += 1;
          }
          a.#a += r.size;
          if (a.#a > a.#n || a.#r > a.#e) {
            if (!a.#A) {
              a.emit("maxSizeExceeded", {
                size: a.#a,
                maxSize: a.#n,
                count: a.#r,
                maxCount: a.#e
              });
              a.#A = true;
            }
            for (let [A, l] of a.#i) {
              for (let p of l.splice(0, l.length / 2)) {
                a.#a -= p.size;
                a.#r -= 1;
              }
              if (l.length === 0) {
                a.#i.delete(A);
              }
            }
            if (a.#a < a.#n && a.#r < a.#e) {
              a.#A = false;
            }
          }
          o(null);
        }
      });
    }
    delete(e) {
      if (typeof e !== "object") {
        throw new TypeError(`expected key to be object, got ${typeof e}`);
      }
      let n = `${e.origin}:${e.path}`;
      for (let t of this.#i.get(n) ?? []) {
        this.#a -= t.size;
        this.#r -= 1;
      }
      this.#i.delete(n);
    }
  }
  function SPe(e, n, t) {
    return n.find(a => a.deleteAt > t && a.method === e.method && (a.vary == null || Object.keys(a.vary).every(r => {
      if (a.vary[r] === null) {
        return e.headers[r] === undefined;
      }
      return a.vary[r] === e.headers[r];
    })));
  }
  RPe.exports = zPe;
});
