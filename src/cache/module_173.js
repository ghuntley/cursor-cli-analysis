var XPe = he((Zzt, WPe) => {
  var {
    Writable: mZn
  } = wn("stream");
  var {
    assertCacheKey: Fxe,
    assertCacheValue: uZn
  } = Pie();
  var $xe;
  WPe.exports = class e {
    #e = 2000000000;
    #n = Infinity;
    #t;
    #a;
    #r;
    #i;
    #A;
    #o;
    #c;
    #p;
    constructor(n) {
      if (n) {
        if (typeof n !== "object") {
          throw new TypeError("SqliteCacheStore options must be an object");
        }
        if (n.maxEntrySize !== undefined) {
          if (typeof n.maxEntrySize !== "number" || !Number.isInteger(n.maxEntrySize) || n.maxEntrySize < 0) {
            throw new TypeError("SqliteCacheStore options.maxEntrySize must be a non-negative integer");
          }
          if (n.maxEntrySize > 2000000000) {
            throw new TypeError("SqliteCacheStore options.maxEntrySize must be less than 2gb");
          }
          this.#e = n.maxEntrySize;
        }
        if (n.maxCount !== undefined) {
          if (typeof n.maxCount !== "number" || !Number.isInteger(n.maxCount) || n.maxCount < 0) {
            throw new TypeError("SqliteCacheStore options.maxCount must be a non-negative integer");
          }
          this.#n = n.maxCount;
        }
      }
      if (!$xe) {
        $xe = wn("node:sqlite").DatabaseSync;
      }
      this.#t = new $xe(n?.location ?? ":memory:");
      this.#t.exec(`
      PRAGMA journal_mode = WAL;
      PRAGMA synchronous = NORMAL;
      PRAGMA temp_store = memory;
      PRAGMA optimize;

      CREATE TABLE IF NOT EXISTS cacheInterceptorV3 (
        -- Data specific to us
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        url TEXT NOT NULL,
        method TEXT NOT NULL,

        -- Data returned to the interceptor
        body BUF NULL,
        deleteAt INTEGER NOT NULL,
        statusCode INTEGER NOT NULL,
        statusMessage TEXT NOT NULL,
        headers TEXT NULL,
        cacheControlDirectives TEXT NULL,
        etag TEXT NULL,
        vary TEXT NULL,
        cachedAt INTEGER NOT NULL,
        staleAt INTEGER NOT NULL
      );

      CREATE INDEX IF NOT EXISTS idx_cacheInterceptorV3_getValuesQuery ON cacheInterceptorV3(url, method, deleteAt);
      CREATE INDEX IF NOT EXISTS idx_cacheInterceptorV3_deleteByUrlQuery ON cacheInterceptorV3(deleteAt);
    `);
      this.#a = this.#t.prepare(`
      SELECT
        id,
        body,
        deleteAt,
        statusCode,
        statusMessage,
        headers,
        etag,
        cacheControlDirectives,
        vary,
        cachedAt,
        staleAt
      FROM cacheInterceptorV3
      WHERE
        url = ?
        AND method = ?
      ORDER BY
        deleteAt ASC
    `);
      this.#r = this.#t.prepare(`
      UPDATE cacheInterceptorV3 SET
        body = ?,
        deleteAt = ?,
        statusCode = ?,
        statusMessage = ?,
        headers = ?,
        etag = ?,
        cacheControlDirectives = ?,
        cachedAt = ?,
        staleAt = ?
      WHERE
        id = ?
    `);
      this.#i = this.#t.prepare(`
      INSERT INTO cacheInterceptorV3 (
        url,
        method,
        body,
        deleteAt,
        statusCode,
        statusMessage,
        headers,
        etag,
        cacheControlDirectives,
        vary,
        cachedAt,
        staleAt
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
      this.#o = this.#t.prepare("DELETE FROM cacheInterceptorV3 WHERE url = ?");
      this.#c = this.#t.prepare("SELECT COUNT(*) AS total FROM cacheInterceptorV3");
      this.#A = this.#t.prepare("DELETE FROM cacheInterceptorV3 WHERE deleteAt <= ?");
      this.#p = this.#n === Infinity ? null : this.#t.prepare(`
        DELETE FROM cacheInterceptorV3
        WHERE id IN (
          SELECT
            id
          FROM cacheInterceptorV3
          ORDER BY cachedAt DESC
          LIMIT ?
        )
      `);
    }
    close() {
      this.#t.close();
    }
    get(n) {
      Fxe(n);
      let t = this.#u(n);
      if (t) {
        return {
          body: t.body ? Buffer.from(t.body.buffer, t.body.byteOffset, t.body.byteLength) : undefined,
          statusCode: t.statusCode,
          statusMessage: t.statusMessage,
          headers: t.headers ? JSON.parse(t.headers) : undefined,
          etag: t.etag ? t.etag : undefined,
          vary: t.vary ? JSON.parse(t.vary) : undefined,
          cacheControlDirectives: t.cacheControlDirectives ? JSON.parse(t.cacheControlDirectives) : undefined,
          cachedAt: t.cachedAt,
          staleAt: t.staleAt,
          deleteAt: t.deleteAt
        };
      } else {
        return undefined;
      }
    }
    set(n, t) {
      Fxe(n);
      let a = this.#s(n);
      let r = Array.isArray(t.body) ? Buffer.concat(t.body) : t.body;
      let o = r?.byteLength;
      if (o && o > this.#e) {
        return;
      }
      let c = this.#u(n, true);
      if (c) {
        this.#r.run(r, t.deleteAt, t.statusCode, t.statusMessage, t.headers ? JSON.stringify(t.headers) : null, t.etag ? t.etag : null, t.cacheControlDirectives ? JSON.stringify(t.cacheControlDirectives) : null, t.cachedAt, t.staleAt, c.id);
      } else {
        this.#m();
        this.#i.run(a, n.method, r, t.deleteAt, t.statusCode, t.statusMessage, t.headers ? JSON.stringify(t.headers) : null, t.etag ? t.etag : null, t.cacheControlDirectives ? JSON.stringify(t.cacheControlDirectives) : null, t.vary ? JSON.stringify(t.vary) : null, t.cachedAt, t.staleAt);
      }
    }
    createWriteStream(n, t) {
      Fxe(n);
      uZn(t);
      let a = 0;
      let r = [];
      let o = this;
      return new mZn({
        decodeStrings: true,
        write(c, s, A) {
          a += c.byteLength;
          if (a < o.#e) {
            r.push(c);
          } else {
            this.destroy();
          }
          A();
        },
        final(c) {
          o.set(n, {
            ...t,
            body: r
          });
          c();
        }
      });
    }
    delete(n) {
      if (typeof n !== "object") {
        throw new TypeError(`expected key to be object, got ${typeof n}`);
      }
      this.#o.run(this.#s(n));
    }
    #m() {
      if (Number.isFinite(this.#n) && this.size <= this.#n) {
        return 0;
      }
      {
        let n = this.#A.run(Date.now()).changes;
        if (n) {
          return n;
        }
      }
      {
        let n = this.#p?.run(Math.max(Math.floor(this.#n * 0.1), 1)).changes;
        if (n) {
          return n;
        }
      }
      return 0;
    }
    get size() {
      let {
        total: n
      } = this.#c.get();
      return n;
    }
    #s(n) {
      return `${n.origin}/${n.path}`;
    }
    #u(n, t = false) {
      let a = this.#s(n);
      let {
        headers: r,
        method: o
      } = n;
      let c = this.#a.all(a, o);
      if (c.length === 0) {
        return;
      }
      let s = Date.now();
      for (let A of c) {
        if (s >= A.deleteAt && !t) {
          return;
        }
        let l = true;
        if (A.vary) {
          let p = JSON.parse(A.vary);
          for (let g in p) {
            if (!dZn(r[g], p[g])) {
              l = false;
              break;
            }
          }
        }
        if (l) {
          return A;
        }
      }
      return;
    }
  };
  function dZn(e, n) {
    if (e == null && n == null) {
      return true;
    }
    if (e == null && n != null || e != null && n == null) {
      return false;
    }
    if (Array.isArray(e) && Array.isArray(n)) {
      if (e.length !== n.length) {
        return false;
      }
      return e.every((t, a) => t === n[a]);
    }
    return e === n;
  }
});
