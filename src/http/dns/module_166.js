var vPe = he((Uzt, xPe) => {
  var {
    isIP: fOn
  } = wn("node:net");
  var {
    lookup: hOn
  } = wn("node:dns");
  var yOn = Jie();
  var {
    InvalidArgumentError: O5,
    InformationalError: wOn
  } = hi();
  var xxe = Math.pow(2, 31) - 1;
  class QPe {
    #e = 0;
    #n = 0;
    #t = new Map();
    dualStack = true;
    affinity = null;
    lookup = null;
    pick = null;
    constructor(e) {
      this.#e = e.maxTTL;
      this.#n = e.maxItems;
      this.dualStack = e.dualStack;
      this.affinity = e.affinity;
      this.lookup = e.lookup ?? this.#a;
      this.pick = e.pick ?? this.#r;
    }
    get full() {
      return this.#t.size === this.#n;
    }
    runLookup(e, n, t) {
      let a = this.#t.get(e.hostname);
      if (a == null && this.full) {
        t(null, e);
        return;
      }
      let r = {
        affinity: this.affinity,
        dualStack: this.dualStack,
        lookup: this.lookup,
        pick: this.pick,
        ...n.dns,
        maxTTL: this.#e,
        maxItems: this.#n
      };
      if (a == null) {
        this.lookup(e, r, (o, c) => {
          if (o || c == null || c.length === 0) {
            t(o ?? new wOn("No DNS entries found"));
            return;
          }
          this.setRecords(e, c);
          let s = this.#t.get(e.hostname);
          let A = this.pick(e, s, r.affinity);
          let l;
          if (typeof A.port === "number") {
            l = `:${A.port}`;
          } else if (e.port !== "") {
            l = `:${e.port}`;
          } else {
            l = "";
          }
          t(null, new URL(`${e.protocol}//${A.family === 6 ? `[${A.address}]` : A.address}${l}`));
        });
      } else {
        let o = this.pick(e, a, r.affinity);
        if (o == null) {
          this.#t.delete(e.hostname);
          this.runLookup(e, n, t);
          return;
        }
        let c;
        if (typeof o.port === "number") {
          c = `:${o.port}`;
        } else if (e.port !== "") {
          c = `:${e.port}`;
        } else {
          c = "";
        }
        t(null, new URL(`${e.protocol}//${o.family === 6 ? `[${o.address}]` : o.address}${c}`));
      }
    }
    #a(e, n, t) {
      hOn(e.hostname, {
        all: true,
        family: this.dualStack === false ? this.affinity : 0,
        order: "ipv4first"
      }, (a, r) => {
        if (a) {
          return t(a);
        }
        let o = new Map();
        for (let c of r) {
          o.set(`${c.address}:${c.family}`, c);
        }
        t(null, o.values());
      });
    }
    #r(e, n, t) {
      let a = null;
      let {
        records: r,
        offset: o
      } = n;
      let c;
      if (this.dualStack) {
        if (t == null) {
          if (o == null || o === xxe) {
            n.offset = 0;
            t = 4;
          } else {
            n.offset++;
            t = (n.offset & 1) === 1 ? 6 : 4;
          }
        }
        if (r[t] != null && r[t].ips.length > 0) {
          c = r[t];
        } else {
          c = r[t === 4 ? 6 : 4];
        }
      } else {
        c = r[t];
      }
      if (c == null || c.ips.length === 0) {
        return a;
      }
      if (c.offset == null || c.offset === xxe) {
        c.offset = 0;
      } else {
        c.offset++;
      }
      let s = c.offset % c.ips.length;
      a = c.ips[s] ?? null;
      if (a == null) {
        return a;
      }
      if (Date.now() - a.timestamp > a.ttl) {
        c.ips.splice(s, 1);
        return this.pick(e, n, t);
      }
      return a;
    }
    pickFamily(e, n) {
      let t = this.#t.get(e.hostname)?.records;
      if (!t) {
        return null;
      }
      let a = t[n];
      if (!a) {
        return null;
      }
      if (a.offset == null || a.offset === xxe) {
        a.offset = 0;
      } else {
        a.offset++;
      }
      let r = a.offset % a.ips.length;
      let o = a.ips[r] ?? null;
      if (o == null) {
        return o;
      }
      if (Date.now() - o.timestamp > o.ttl) {
        a.ips.splice(r, 1);
      }
      return o;
    }
    setRecords(e, n) {
      let t = Date.now();
      let a = {
        records: {
          4: null,
          6: null
        }
      };
      for (let r of n) {
        r.timestamp = t;
        if (typeof r.ttl === "number") {
          r.ttl = Math.min(r.ttl, this.#e);
        } else {
          r.ttl = this.#e;
        }
        let o = a.records[r.family] ?? {
          ips: []
        };
        o.ips.push(r);
        a.records[r.family] = o;
      }
      this.#t.set(e.hostname, a);
    }
    deleteRecords(e) {
      this.#t.delete(e.hostname);
    }
    getHandler(e, n) {
      return new IPe(this, e, n);
    }
  }
  class IPe extends yOn {
    #e = null;
    #n = null;
    #t = null;
    #a = null;
    #r = null;
    #i = null;
    #A = true;
    constructor(e, {
      origin: n,
      handler: t,
      dispatch: a,
      newOrigin: r
    }, o) {
      super(t);
      this.#a = n;
      this.#i = r;
      this.#n = {
        ...o
      };
      this.#e = e;
      this.#t = a;
    }
    onResponseError(e, n) {
      switch (n.code) {
        case "ETIMEDOUT":
        case "ECONNREFUSED":
          {
            if (this.#e.dualStack) {
              if (!this.#A) {
                super.onResponseError(e, n);
                return;
              }
              this.#A = false;
              let t = this.#i.hostname[0] === "[" ? 4 : 6;
              let a = this.#e.pickFamily(this.#a, t);
              if (a == null) {
                super.onResponseError(e, n);
                return;
              }
              let r;
              if (typeof a.port === "number") {
                r = `:${a.port}`;
              } else if (this.#a.port !== "") {
                r = `:${this.#a.port}`;
              } else {
                r = "";
              }
              let o = {
                ...this.#n,
                origin: `${this.#a.protocol}//${a.family === 6 ? `[${a.address}]` : a.address}${r}`
              };
              this.#t(o, this);
              return;
            }
            super.onResponseError(e, n);
            break;
          }
        case "ENOTFOUND":
          this.#e.deleteRecords(this.#a);
          super.onResponseError(e, n);
          break;
        default:
          super.onResponseError(e, n);
          break;
      }
    }
  }
  xPe.exports = e => {
    if (e?.maxTTL != null && (typeof e?.maxTTL !== "number" || e?.maxTTL < 0)) {
      throw new O5("Invalid maxTTL. Must be a positive number");
    }
    if (e?.maxItems != null && (typeof e?.maxItems !== "number" || e?.maxItems < 1)) {
      throw new O5("Invalid maxItems. Must be a positive number and greater than zero");
    }
    if (e?.affinity != null && e?.affinity !== 4 && e?.affinity !== 6) {
      throw new O5("Invalid affinity. Must be either 4 or 6");
    }
    if (e?.dualStack != null && typeof e?.dualStack !== "boolean") {
      throw new O5("Invalid dualStack. Must be a boolean");
    }
    if (e?.lookup != null && typeof e?.lookup !== "function") {
      throw new O5("Invalid lookup. Must be a function");
    }
    if (e?.pick != null && typeof e?.pick !== "function") {
      throw new O5("Invalid pick. Must be a function");
    }
    let n = e?.dualStack ?? true;
    let t;
    if (n) {
      t = e?.affinity ?? null;
    } else {
      t = e?.affinity ?? 4;
    }
    let a = {
      maxTTL: e?.maxTTL ?? 10000,
      lookup: e?.lookup ?? null,
      pick: e?.pick ?? null,
      dualStack: n,
      affinity: t,
      maxItems: e?.maxItems ?? Infinity
    };
    let r = new QPe(a);
    return o => {
      return function c(s, A) {
        let l = s.origin.constructor === URL ? s.origin : new URL(s.origin);
        if (fOn(l.hostname) !== 0) {
          return o(s, A);
        }
        r.runLookup(l, s, (p, g) => {
          if (p) {
            return A.onResponseError(null, p);
          }
          let b = {
            ...s,
            servername: l.hostname,
            origin: g.origin,
            headers: {
              host: l.host,
              ...s.headers
            }
          };
          o(b, r.getHandler({
            origin: l,
            dispatch: o,
            handler: A,
            newOrigin: g
          }, s));
        });
        return true;
      };
    };
  };
});
