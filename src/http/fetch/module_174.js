var e8 = he((Jzt, rTe) => {
  var {
    kConstruct: gZn
  } = yr();
  var {
    kEnumerableProperty: J5
  } = za();
  var {
    iteratorMixin: bZn,
    isValidHeaderName: Tie,
    isValidHeaderValue: eTe
  } = CA();
  var {
    webidl: Ii
  } = ys();
  var Nxe = wn("node:assert");
  var gge = wn("node:util");
  function VPe(e) {
    return e === 10 || e === 13 || e === 9 || e === 32;
  }
  function nTe(e) {
    let n = 0;
    let t = e.length;
    while (t > n && VPe(e.charCodeAt(t - 1))) {
      --t;
    }
    while (t > n && VPe(e.charCodeAt(n))) {
      ++n;
    }
    if (n === 0 && t === e.length) {
      return e;
    } else {
      return e.substring(n, t);
    }
  }
  function tTe(e, n) {
    if (Array.isArray(n)) {
      for (let t = 0; t < n.length; ++t) {
        let a = n[t];
        if (a.length !== 2) {
          throw Ii.errors.exception({
            header: "Headers constructor",
            message: `expected name/value pair to be length 2, found ${a.length}.`
          });
        }
        Gxe(e, a[0], a[1]);
      }
    } else if (typeof n === "object" && n !== null) {
      let t = Object.keys(n);
      for (let a = 0; a < t.length; ++a) {
        Gxe(e, t[a], n[t[a]]);
      }
    } else {
      throw Ii.errors.conversionFailed({
        prefix: "Headers constructor",
        argument: "Argument 1",
        types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
      });
    }
  }
  function Gxe(e, n, t) {
    t = nTe(t);
    if (!Tie(n)) {
      throw Ii.errors.invalidArgument({
        prefix: "Headers.append",
        value: n,
        type: "header name"
      });
    } else if (!eTe(t)) {
      throw Ii.errors.invalidArgument({
        prefix: "Headers.append",
        value: t,
        type: "header value"
      });
    }
    if (iTe(e) === "immutable") {
      throw new TypeError("immutable");
    }
    return fge(e).append(n, t, false);
  }
  function fZn(e) {
    let n = fge(e);
    if (!n) {
      return [];
    }
    if (n.sortedMap) {
      return n.sortedMap;
    }
    let t = [];
    let a = n.toSortedArray();
    let r = n.cookies;
    if (r === null || r.length === 1) {
      return n.sortedMap = a;
    }
    for (let o = 0; o < a.length; ++o) {
      let {
        0: c,
        1: s
      } = a[o];
      if (c === "set-cookie") {
        for (let A = 0; A < r.length; ++A) {
          t.push([c, r[A]]);
        }
      } else {
        t.push([c, s]);
      }
    }
    return n.sortedMap = t;
  }
  function aTe(e, n) {
    if (e[0] < n[0]) {
      return -1;
    } else {
      return 1;
    }
  }
  class bge {
    cookies = null;
    sortedMap;
    headersMap;
    constructor(e) {
      if (e instanceof bge) {
        this.headersMap = new Map(e.headersMap);
        this.sortedMap = e.sortedMap;
        this.cookies = e.cookies === null ? null : [...e.cookies];
      } else {
        this.headersMap = new Map(e);
        this.sortedMap = null;
      }
    }
    contains(e, n) {
      return this.headersMap.has(n ? e : e.toLowerCase());
    }
    clear() {
      this.headersMap.clear();
      this.sortedMap = null;
      this.cookies = null;
    }
    append(e, n, t) {
      this.sortedMap = null;
      let a = t ? e : e.toLowerCase();
      let r = this.headersMap.get(a);
      if (r) {
        let o = a === "cookie" ? "; " : ", ";
        this.headersMap.set(a, {
          name: r.name,
          value: `${r.value}${o}${n}`
        });
      } else {
        this.headersMap.set(a, {
          name: e,
          value: n
        });
      }
      if (a === "set-cookie") {
        (this.cookies ??= []).push(n);
      }
    }
    set(e, n, t) {
      this.sortedMap = null;
      let a = t ? e : e.toLowerCase();
      if (a === "set-cookie") {
        this.cookies = [n];
      }
      this.headersMap.set(a, {
        name: e,
        value: n
      });
    }
    delete(e, n) {
      this.sortedMap = null;
      if (!n) {
        e = e.toLowerCase();
      }
      if (e === "set-cookie") {
        this.cookies = null;
      }
      this.headersMap.delete(e);
    }
    get(e, n) {
      return this.headersMap.get(n ? e : e.toLowerCase())?.value ?? null;
    }
    *[Symbol.iterator]() {
      for (let {
        0: e,
        1: {
          value: n
        }
      } of this.headersMap) {
        yield [e, n];
      }
    }
    get entries() {
      let e = {};
      if (this.headersMap.size !== 0) {
        for (let {
          name: n,
          value: t
        } of this.headersMap.values()) {
          e[n] = t;
        }
      }
      return e;
    }
    rawValues() {
      return this.headersMap.values();
    }
    get entriesList() {
      let e = [];
      if (this.headersMap.size !== 0) {
        for (let {
          0: n,
          1: {
            name: t,
            value: a
          }
        } of this.headersMap) {
          if (n === "set-cookie") {
            for (let r of this.cookies) {
              e.push([t, r]);
            }
          } else {
            e.push([t, a]);
          }
        }
      }
      return e;
    }
    toSortedArray() {
      let e = this.headersMap.size;
      let n = new Array(e);
      if (e <= 32) {
        if (e === 0) {
          return n;
        }
        let t = this.headersMap[Symbol.iterator]();
        let a = t.next().value;
        n[0] = [a[0], a[1].value];
        Nxe(a[1].value !== null);
        for (let r = 1, o = 0, c = 0, s = 0, A = 0, l, p; r < e; ++r) {
          p = t.next().value;
          l = n[r] = [p[0], p[1].value];
          Nxe(l[1] !== null);
          s = 0;
          c = r;
          while (s < c) {
            A = s + (c - s >> 1);
            if (n[A][0] <= l[0]) {
              s = A + 1;
            } else {
              c = A;
            }
          }
          if (r !== A) {
            o = r;
            while (o > s) {
              n[o] = n[--o];
            }
            n[s] = l;
          }
        }
        if (!t.next().done) {
          throw new TypeError("Unreachable");
        }
        return n;
      } else {
        let t = 0;
        for (let {
          0: a,
          1: {
            value: r
          }
        } of this.headersMap) {
          n[t++] = [a, r];
          Nxe(r !== null);
        }
        return n.sort(aTe);
      }
    }
  }
  class Xs {
    #e;
    #n;
    constructor(e = undefined) {
      Ii.util.markAsUncloneable(this);
      if (e === gZn) {
        return;
      }
      this.#n = new bge();
      this.#e = "none";
      if (e !== undefined) {
        e = Ii.converters.HeadersInit(e, "Headers constructor", "init");
        tTe(this, e);
      }
    }
    append(e, n) {
      Ii.brandCheck(this, Xs);
      Ii.argumentLengthCheck(arguments, 2, "Headers.append");
      let t = "Headers.append";
      e = Ii.converters.ByteString(e, t, "name");
      n = Ii.converters.ByteString(n, t, "value");
      return Gxe(this, e, n);
    }
    delete(e) {
      Ii.brandCheck(this, Xs);
      Ii.argumentLengthCheck(arguments, 1, "Headers.delete");
      let n = "Headers.delete";
      e = Ii.converters.ByteString(e, n, "name");
      if (!Tie(e)) {
        throw Ii.errors.invalidArgument({
          prefix: "Headers.delete",
          value: e,
          type: "header name"
        });
      }
      if (this.#e === "immutable") {
        throw new TypeError("immutable");
      }
      if (!this.#n.contains(e, false)) {
        return;
      }
      this.#n.delete(e, false);
    }
    get(e) {
      Ii.brandCheck(this, Xs);
      Ii.argumentLengthCheck(arguments, 1, "Headers.get");
      let n = "Headers.get";
      e = Ii.converters.ByteString(e, n, "name");
      if (!Tie(e)) {
        throw Ii.errors.invalidArgument({
          prefix: n,
          value: e,
          type: "header name"
        });
      }
      return this.#n.get(e, false);
    }
    has(e) {
      Ii.brandCheck(this, Xs);
      Ii.argumentLengthCheck(arguments, 1, "Headers.has");
      let n = "Headers.has";
      e = Ii.converters.ByteString(e, n, "name");
      if (!Tie(e)) {
        throw Ii.errors.invalidArgument({
          prefix: n,
          value: e,
          type: "header name"
        });
      }
      return this.#n.contains(e, false);
    }
    set(e, n) {
      Ii.brandCheck(this, Xs);
      Ii.argumentLengthCheck(arguments, 2, "Headers.set");
      let t = "Headers.set";
      e = Ii.converters.ByteString(e, t, "name");
      n = Ii.converters.ByteString(n, t, "value");
      n = nTe(n);
      if (!Tie(e)) {
        throw Ii.errors.invalidArgument({
          prefix: t,
          value: e,
          type: "header name"
        });
      } else if (!eTe(n)) {
        throw Ii.errors.invalidArgument({
          prefix: t,
          value: n,
          type: "header value"
        });
      }
      if (this.#e === "immutable") {
        throw new TypeError("immutable");
      }
      this.#n.set(e, n, false);
    }
    getSetCookie() {
      Ii.brandCheck(this, Xs);
      let e = this.#n.cookies;
      if (e) {
        return [...e];
      }
      return [];
    }
    [gge.inspect.custom](e, n) {
      n.depth ??= e;
      return `Headers ${gge.formatWithOptions(n, this.#n.entries)}`;
    }
    static getHeadersGuard(e) {
      return e.#e;
    }
    static setHeadersGuard(e, n) {
      e.#e = n;
    }
    static getHeadersList(e) {
      return e.#n;
    }
    static setHeadersList(e, n) {
      e.#n = n;
    }
  }
  var {
    getHeadersGuard: iTe,
    setHeadersGuard: hZn,
    getHeadersList: fge,
    setHeadersList: yZn
  } = Xs;
  Reflect.deleteProperty(Xs, "getHeadersGuard");
  Reflect.deleteProperty(Xs, "setHeadersGuard");
  Reflect.deleteProperty(Xs, "getHeadersList");
  Reflect.deleteProperty(Xs, "setHeadersList");
  bZn("Headers", Xs, fZn, 0, 1);
  Object.defineProperties(Xs.prototype, {
    append: J5,
    delete: J5,
    get: J5,
    has: J5,
    set: J5,
    getSetCookie: J5,
    [Symbol.toStringTag]: {
      value: "Headers",
      configurable: true
    },
    [gge.inspect.custom]: {
      enumerable: false
    }
  });
  Ii.converters.HeadersInit = function (e, n, t) {
    if (Ii.util.Type(e) === Ii.util.Types.OBJECT) {
      let a = Reflect.get(e, Symbol.iterator);
      if (!gge.types.isProxy(e) && a === Xs.prototype.entries) {
        try {
          return fge(e).entriesList;
        } catch {}
      }
      if (typeof a === "function") {
        return Ii.converters["sequence<sequence<ByteString>>"](e, n, t, a.bind(e));
      }
      return Ii.converters["record<ByteString, ByteString>"](e, n, t);
    }
    throw Ii.errors.conversionFailed({
      prefix: "Headers constructor",
      argument: "Argument 1",
      types: ["sequence<sequence<ByteString>>", "record<ByteString, ByteString>"]
    });
  };
  rTe.exports = {
    fill: tTe,
    compareHeaderName: aTe,
    Headers: Xs,
    HeadersList: bge,
    getHeadersGuard: iTe,
    setHeadersGuard: hZn,
    setHeadersList: yZn,
    getHeadersList: fge
  };
});
