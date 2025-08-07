var iWe = he((e7t, aWe) => {
  var {
    Cache: Nge
  } = tWe();
  var {
    webidl: Vs
  } = ys();
  var {
    kEnumerableProperty: tre
  } = za();
  var {
    kConstruct: are
  } = yr();
  class M_ {
    #e = new Map();
    constructor() {
      if (arguments[0] !== are) {
        Vs.illegalConstructor();
      }
      Vs.util.markAsUncloneable(this);
    }
    async match(e, n = {}) {
      Vs.brandCheck(this, M_);
      Vs.argumentLengthCheck(arguments, 1, "CacheStorage.match");
      e = Vs.converters.RequestInfo(e);
      n = Vs.converters.MultiCacheQueryOptions(n);
      if (n.cacheName != null) {
        if (this.#e.has(n.cacheName)) {
          let t = this.#e.get(n.cacheName);
          return await new Nge(are, t).match(e, n);
        }
      } else {
        for (let t of this.#e.values()) {
          let r = await new Nge(are, t).match(e, n);
          if (r !== undefined) {
            return r;
          }
        }
      }
    }
    async has(e) {
      Vs.brandCheck(this, M_);
      let n = "CacheStorage.has";
      Vs.argumentLengthCheck(arguments, 1, n);
      e = Vs.converters.DOMString(e, n, "cacheName");
      return this.#e.has(e);
    }
    async open(e) {
      Vs.brandCheck(this, M_);
      let n = "CacheStorage.open";
      Vs.argumentLengthCheck(arguments, 1, n);
      e = Vs.converters.DOMString(e, n, "cacheName");
      if (this.#e.has(e)) {
        let a = this.#e.get(e);
        return new Nge(are, a);
      }
      let t = [];
      this.#e.set(e, t);
      return new Nge(are, t);
    }
    async delete(e) {
      Vs.brandCheck(this, M_);
      let n = "CacheStorage.delete";
      Vs.argumentLengthCheck(arguments, 1, n);
      e = Vs.converters.DOMString(e, n, "cacheName");
      return this.#e.delete(e);
    }
    async keys() {
      Vs.brandCheck(this, M_);
      return [...this.#e.keys()];
    }
  }
  Object.defineProperties(M_.prototype, {
    [Symbol.toStringTag]: {
      value: "CacheStorage",
      configurable: true
    },
    match: tre,
    has: tre,
    open: tre,
    delete: tre,
    keys: tre
  });
  aWe.exports = {
    CacheStorage: M_
  };
});
