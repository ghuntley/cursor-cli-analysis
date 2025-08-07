var Fde = he((tzt, LOe) => {
  var {
    iteratorMixin: zzn
  } = CA();
  var {
    kEnumerableProperty: I5
  } = za();
  var {
    webidl: Xi
  } = ys();
  var {
    File: Rzn
  } = wn("node:buffer");
  var NOe = wn("node:util");
  var GOe = globalThis.File ?? Rzn;
  class ll {
    #e = [];
    constructor(e) {
      Xi.util.markAsUncloneable(this);
      if (e !== undefined) {
        throw Xi.errors.conversionFailed({
          prefix: "FormData constructor",
          argument: "Argument 1",
          types: ["undefined"]
        });
      }
    }
    append(e, n, t = undefined) {
      Xi.brandCheck(this, ll);
      let a = "FormData.append";
      Xi.argumentLengthCheck(arguments, 2, a);
      e = Xi.converters.USVString(e);
      if (arguments.length === 3 || Xi.is.Blob(n)) {
        n = Xi.converters.Blob(n, a, "value");
        if (t !== undefined) {
          t = Xi.converters.USVString(t);
        }
      } else {
        n = Xi.converters.USVString(n);
      }
      let r = AIe(e, n, t);
      this.#e.push(r);
    }
    delete(e) {
      Xi.brandCheck(this, ll);
      let n = "FormData.delete";
      Xi.argumentLengthCheck(arguments, 1, n);
      e = Xi.converters.USVString(e);
      this.#e = this.#e.filter(t => t.name !== e);
    }
    get(e) {
      Xi.brandCheck(this, ll);
      let n = "FormData.get";
      Xi.argumentLengthCheck(arguments, 1, n);
      e = Xi.converters.USVString(e);
      let t = this.#e.findIndex(a => a.name === e);
      if (t === -1) {
        return null;
      }
      return this.#e[t].value;
    }
    getAll(e) {
      Xi.brandCheck(this, ll);
      let n = "FormData.getAll";
      Xi.argumentLengthCheck(arguments, 1, n);
      e = Xi.converters.USVString(e);
      return this.#e.filter(t => t.name === e).map(t => t.value);
    }
    has(e) {
      Xi.brandCheck(this, ll);
      let n = "FormData.has";
      Xi.argumentLengthCheck(arguments, 1, n);
      e = Xi.converters.USVString(e);
      return this.#e.findIndex(t => t.name === e) !== -1;
    }
    set(e, n, t = undefined) {
      Xi.brandCheck(this, ll);
      let a = "FormData.set";
      Xi.argumentLengthCheck(arguments, 2, a);
      e = Xi.converters.USVString(e);
      if (arguments.length === 3 || Xi.is.Blob(n)) {
        n = Xi.converters.Blob(n, a, "value");
        if (t !== undefined) {
          t = Xi.converters.USVString(t);
        }
      } else {
        n = Xi.converters.USVString(n);
      }
      let r = AIe(e, n, t);
      let o = this.#e.findIndex(c => c.name === e);
      if (o !== -1) {
        this.#e = [...this.#e.slice(0, o), r, ...this.#e.slice(o + 1).filter(c => c.name !== e)];
      } else {
        this.#e.push(r);
      }
    }
    [NOe.inspect.custom](e, n) {
      let t = this.#e.reduce((r, o) => {
        if (r[o.name]) {
          if (Array.isArray(r[o.name])) {
            r[o.name].push(o.value);
          } else {
            r[o.name] = [r[o.name], o.value];
          }
        } else {
          r[o.name] = o.value;
        }
        return r;
      }, {
        __proto__: null
      });
      n.depth ??= e;
      n.colors ??= true;
      let a = NOe.formatWithOptions(n, t);
      return `FormData ${a.slice(a.indexOf("]") + 2)}`;
    }
    static getFormDataState(e) {
      return e.#e;
    }
    static setFormDataState(e, n) {
      e.#e = n;
    }
  }
  var {
    getFormDataState: Hzn,
    setFormDataState: Yzn
  } = ll;
  Reflect.deleteProperty(ll, "getFormDataState");
  Reflect.deleteProperty(ll, "setFormDataState");
  zzn("FormData", ll, Hzn, "name", "value");
  Object.defineProperties(ll.prototype, {
    append: I5,
    delete: I5,
    get: I5,
    getAll: I5,
    has: I5,
    set: I5,
    [Symbol.toStringTag]: {
      value: "FormData",
      configurable: true
    }
  });
  function AIe(e, n, t) {
    if (typeof n === "string") ;else {
      if (!Xi.is.File(n)) {
        n = new GOe([n], "blob", {
          type: n.type
        });
      }
      if (t !== undefined) {
        let a = {
          type: n.type,
          lastModified: n.lastModified
        };
        n = new GOe([n], t, a);
      }
    }
    return {
      name: e,
      value: n
    };
  }
  Xi.is.FormData = Xi.util.MakeTypeAssertion(ll);
  LOe.exports = {
    FormData: ll,
    makeEntry: AIe,
    setFormDataState: Yzn
  };
});
