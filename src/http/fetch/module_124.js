var ys = he((ezt, uOe) => {
  var {
    types: M2,
    inspect: MSn
  } = wn("node:util");
  var {
    markAsUncloneable: qSn
  } = wn("node:worker_threads");
  var {
    toUSVString: jSn
  } = za();
  var mOe = Function.call.bind(Function.prototype[Symbol.hasInstance]);
  var Tn = {
    converters: {},
    util: {},
    errors: {},
    is: {}
  };
  Tn.errors.exception = function (e) {
    return new TypeError(`${e.header}: ${e.message}`);
  };
  Tn.errors.conversionFailed = function (e) {
    let n = e.types.length === 1 ? "" : " one of";
    let t = `${e.argument} could not be converted to${n}: ${e.types.join(", ")}.`;
    return Tn.errors.exception({
      header: e.prefix,
      message: t
    });
  };
  Tn.errors.invalidArgument = function (e) {
    return Tn.errors.exception({
      header: e.prefix,
      message: `"${e.value}" is an invalid ${e.type}.`
    });
  };
  Tn.brandCheck = function (e, n) {
    if (!mOe(n, e)) {
      let t = new TypeError("Illegal invocation");
      t.code = "ERR_INVALID_THIS";
      throw t;
    }
  };
  Tn.brandCheckMultiple = function (e) {
    let n = e.map(t => Tn.util.MakeTypeAssertion(t));
    return t => {
      if (n.every(a => !a(t))) {
        let a = new TypeError("Illegal invocation");
        a.code = "ERR_INVALID_THIS";
        throw a;
      }
    };
  };
  Tn.argumentLengthCheck = function ({
    length: e
  }, n, t) {
    if (e < n) {
      throw Tn.errors.exception({
        message: `${n} argument${n !== 1 ? "s" : ""} required, but${e ? " only" : ""} ${e} found.`,
        header: t
      });
    }
  };
  Tn.illegalConstructor = function () {
    throw Tn.errors.exception({
      header: "TypeError",
      message: "Illegal constructor"
    });
  };
  Tn.util.MakeTypeAssertion = function (e) {
    return n => mOe(e, n);
  };
  Tn.util.Type = function (e) {
    switch (typeof e) {
      case "undefined":
        return 1;
      case "boolean":
        return 2;
      case "string":
        return 3;
      case "symbol":
        return 4;
      case "number":
        return 5;
      case "bigint":
        return 6;
      case "function":
      case "object":
        {
          if (e === null) {
            return 7;
          }
          return 8;
        }
    }
  };
  Tn.util.Types = {
    UNDEFINED: 1,
    BOOLEAN: 2,
    STRING: 3,
    SYMBOL: 4,
    NUMBER: 5,
    BIGINT: 6,
    NULL: 7,
    OBJECT: 8
  };
  Tn.util.TypeValueToString = function (e) {
    switch (Tn.util.Type(e)) {
      case 1:
        return "Undefined";
      case 2:
        return "Boolean";
      case 3:
        return "String";
      case 4:
        return "Symbol";
      case 5:
        return "Number";
      case 6:
        return "BigInt";
      case 7:
        return "Null";
      case 8:
        return "Object";
    }
  };
  Tn.util.markAsUncloneable = qSn || (() => {});
  Tn.util.ConvertToInt = function (e, n, t, a) {
    let r;
    let o;
    if (n === 64) {
      r = Math.pow(2, 53) - 1;
      if (t === "unsigned") {
        o = 0;
      } else {
        o = Math.pow(-2, 53) + 1;
      }
    } else if (t === "unsigned") {
      o = 0;
      r = Math.pow(2, n) - 1;
    } else {
      o = Math.pow(-2, n) - 1;
      r = Math.pow(2, n - 1) - 1;
    }
    let c = Number(e);
    if (c === 0) {
      c = 0;
    }
    if (a?.enforceRange === true) {
      if (Number.isNaN(c) || c === Number.POSITIVE_INFINITY || c === Number.NEGATIVE_INFINITY) {
        throw Tn.errors.exception({
          header: "Integer conversion",
          message: `Could not convert ${Tn.util.Stringify(e)} to an integer.`
        });
      }
      c = Tn.util.IntegerPart(c);
      if (c < o || c > r) {
        throw Tn.errors.exception({
          header: "Integer conversion",
          message: `Value must be between ${o}-${r}, got ${c}.`
        });
      }
      return c;
    }
    if (!Number.isNaN(c) && a?.clamp === true) {
      c = Math.min(Math.max(c, o), r);
      if (Math.floor(c) % 2 === 0) {
        c = Math.floor(c);
      } else {
        c = Math.ceil(c);
      }
      return c;
    }
    if (Number.isNaN(c) || c === 0 && Object.is(0, c) || c === Number.POSITIVE_INFINITY || c === Number.NEGATIVE_INFINITY) {
      return 0;
    }
    c = Tn.util.IntegerPart(c);
    c = c % Math.pow(2, n);
    if (t === "signed" && c >= Math.pow(2, n) - 1) {
      return c - Math.pow(2, n);
    }
    return c;
  };
  Tn.util.IntegerPart = function (e) {
    let n = Math.floor(Math.abs(e));
    if (e < 0) {
      return n * -1;
    }
    return n;
  };
  Tn.util.Stringify = function (e) {
    switch (Tn.util.Type(e)) {
      case 4:
        return `Symbol(${e.description})`;
      case 8:
        return MSn(e);
      case 3:
        return `"${e}"`;
      default:
        return `${e}`;
    }
  };
  Tn.sequenceConverter = function (e) {
    return (n, t, a, r) => {
      if (Tn.util.Type(n) !== 8) {
        throw Tn.errors.exception({
          header: t,
          message: `${a} (${Tn.util.Stringify(n)}) is not iterable.`
        });
      }
      let o = typeof r === "function" ? r() : n?.[Symbol.iterator]?.();
      let c = [];
      let s = 0;
      if (o === undefined || typeof o.next !== "function") {
        throw Tn.errors.exception({
          header: t,
          message: `${a} is not iterable.`
        });
      }
      while (true) {
        let {
          done: A,
          value: l
        } = o.next();
        if (A) {
          break;
        }
        c.push(e(l, t, `${a}[${s++}]`));
      }
      return c;
    };
  };
  Tn.recordConverter = function (e, n) {
    return (t, a, r) => {
      if (Tn.util.Type(t) !== 8) {
        throw Tn.errors.exception({
          header: a,
          message: `${r} ("${Tn.util.TypeValueToString(t)}") is not an Object.`
        });
      }
      let o = {};
      if (!M2.isProxy(t)) {
        let s = [...Object.getOwnPropertyNames(t), ...Object.getOwnPropertySymbols(t)];
        for (let A of s) {
          let l = Tn.util.Stringify(A);
          let p = e(A, a, `Key ${l} in ${r}`);
          let g = n(t[A], a, `${r}[${l}]`);
          o[p] = g;
        }
        return o;
      }
      let c = Reflect.ownKeys(t);
      for (let s of c) {
        if (Reflect.getOwnPropertyDescriptor(t, s)?.enumerable) {
          let l = e(s, a, r);
          let p = n(t[s], a, r);
          o[l] = p;
        }
      }
      return o;
    };
  };
  Tn.interfaceConverter = function (e, n) {
    return (t, a, r) => {
      if (!e(t)) {
        throw Tn.errors.exception({
          header: a,
          message: `Expected ${r} ("${Tn.util.Stringify(t)}") to be an instance of ${n}.`
        });
      }
      return t;
    };
  };
  Tn.dictionaryConverter = function (e) {
    return (n, t, a) => {
      let r = {};
      if (n != null && Tn.util.Type(n) !== 8) {
        throw Tn.errors.exception({
          header: t,
          message: `Expected ${n} to be one of: Null, Undefined, Object.`
        });
      }
      for (let o of e) {
        let {
          key: c,
          defaultValue: s,
          required: A,
          converter: l
        } = o;
        if (A === true) {
          if (n == null || !Object.hasOwn(n, c)) {
            throw Tn.errors.exception({
              header: t,
              message: `Missing required key "${c}".`
            });
          }
        }
        let p = n?.[c];
        let g = s !== undefined;
        if (g && p === undefined) {
          p = s();
        }
        if (A || g || p !== undefined) {
          p = l(p, t, `${a}.${c}`);
          if (o.allowedValues && !o.allowedValues.includes(p)) {
            throw Tn.errors.exception({
              header: t,
              message: `${p} is not an accepted type. Expected one of ${o.allowedValues.join(", ")}.`
            });
          }
          r[c] = p;
        }
      }
      return r;
    };
  };
  Tn.nullableConverter = function (e) {
    return (n, t, a) => {
      if (n === null) {
        return n;
      }
      return e(n, t, a);
    };
  };
  Tn.is.ReadableStream = Tn.util.MakeTypeAssertion(ReadableStream);
  Tn.is.Blob = Tn.util.MakeTypeAssertion(Blob);
  Tn.is.URLSearchParams = Tn.util.MakeTypeAssertion(URLSearchParams);
  Tn.is.File = Tn.util.MakeTypeAssertion(globalThis.File ?? wn("node:buffer").File);
  Tn.is.URL = Tn.util.MakeTypeAssertion(URL);
  Tn.is.AbortSignal = Tn.util.MakeTypeAssertion(AbortSignal);
  Tn.is.MessagePort = Tn.util.MakeTypeAssertion(MessagePort);
  Tn.converters.DOMString = function (e, n, t, a) {
    if (e === null && a?.legacyNullToEmptyString) {
      return "";
    }
    if (typeof e === "symbol") {
      throw Tn.errors.exception({
        header: n,
        message: `${t} is a symbol, which cannot be converted to a DOMString.`
      });
    }
    return String(e);
  };
  Tn.converters.ByteString = function (e, n, t) {
    if (typeof e === "symbol") {
      throw Tn.errors.exception({
        header: n,
        message: `${t} is a symbol, which cannot be converted to a ByteString.`
      });
    }
    let a = String(e);
    for (let r = 0; r < a.length; r++) {
      if (a.charCodeAt(r) > 255) {
        throw new TypeError(`Cannot convert argument to a ByteString because the character at index ${r} has a value of ${a.charCodeAt(r)} which is greater than 255.`);
      }
    }
    return a;
  };
  Tn.converters.USVString = jSn;
  Tn.converters.boolean = function (e) {
    return Boolean(e);
  };
  Tn.converters.any = function (e) {
    return e;
  };
  Tn.converters["long long"] = function (e, n, t) {
    return Tn.util.ConvertToInt(e, 64, "signed", undefined, n, t);
  };
  Tn.converters["unsigned long long"] = function (e, n, t) {
    return Tn.util.ConvertToInt(e, 64, "unsigned", undefined, n, t);
  };
  Tn.converters["unsigned long"] = function (e, n, t) {
    return Tn.util.ConvertToInt(e, 32, "unsigned", undefined, n, t);
  };
  Tn.converters["unsigned short"] = function (e, n, t, a) {
    return Tn.util.ConvertToInt(e, 16, "unsigned", a, n, t);
  };
  Tn.converters.ArrayBuffer = function (e, n, t, a) {
    if (Tn.util.Type(e) !== 8 || !M2.isAnyArrayBuffer(e)) {
      throw Tn.errors.conversionFailed({
        prefix: n,
        argument: `${t} ("${Tn.util.Stringify(e)}")`,
        types: ["ArrayBuffer"]
      });
    }
    if (a?.allowShared === false && M2.isSharedArrayBuffer(e)) {
      throw Tn.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
    }
    if (e.resizable || e.growable) {
      throw Tn.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
    }
    return e;
  };
  Tn.converters.TypedArray = function (e, n, t, a, r) {
    if (Tn.util.Type(e) !== 8 || !M2.isTypedArray(e) || e.constructor.name !== n.name) {
      throw Tn.errors.conversionFailed({
        prefix: t,
        argument: `${a} ("${Tn.util.Stringify(e)}")`,
        types: [n.name]
      });
    }
    if (r?.allowShared === false && M2.isSharedArrayBuffer(e.buffer)) {
      throw Tn.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
    }
    if (e.buffer.resizable || e.buffer.growable) {
      throw Tn.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
    }
    return e;
  };
  Tn.converters.DataView = function (e, n, t, a) {
    if (Tn.util.Type(e) !== 8 || !M2.isDataView(e)) {
      throw Tn.errors.exception({
        header: n,
        message: `${t} is not a DataView.`
      });
    }
    if (a?.allowShared === false && M2.isSharedArrayBuffer(e.buffer)) {
      throw Tn.errors.exception({
        header: "ArrayBuffer",
        message: "SharedArrayBuffer is not allowed."
      });
    }
    if (e.buffer.resizable || e.buffer.growable) {
      throw Tn.errors.exception({
        header: "ArrayBuffer",
        message: "Received a resizable ArrayBuffer."
      });
    }
    return e;
  };
  Tn.converters["sequence<ByteString>"] = Tn.sequenceConverter(Tn.converters.ByteString);
  Tn.converters["sequence<sequence<ByteString>>"] = Tn.sequenceConverter(Tn.converters["sequence<ByteString>"]);
  Tn.converters["record<ByteString, ByteString>"] = Tn.recordConverter(Tn.converters.ByteString, Tn.converters.ByteString);
  Tn.converters.Blob = Tn.interfaceConverter(Tn.is.Blob, "Blob");
  Tn.converters.AbortSignal = Tn.interfaceConverter(Tn.is.AbortSignal, "AbortSignal");
  uOe.exports = {
    webidl: Tn
  };
});
