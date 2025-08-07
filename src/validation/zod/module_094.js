var ZV = he(Zd => {
  var mLn = Zd && Zd.__createBinding || (Object.create ? function (e, n, t, a = t) {
    var r = Object.getOwnPropertyDescriptor(n, t);
    if (!r || ("get" in r ? !n.__esModule : r.writable || r.configurable)) {
      r = {
        enumerable: true,
        get: function () {
          return n[t];
        }
      };
    }
    Object.defineProperty(e, a, r);
  } : function (e, n, t, a = t) {
    e[a] = n[t];
  });
  var b7e = Zd && Zd.__exportStar || function (e, n) {
    for (var t in e) {
      if (t !== "default" && !Object.prototype.hasOwnProperty.call(n, t)) {
        mLn(n, e, t);
      }
    }
  };
  Object.defineProperty(Zd, "__esModule", {
    value: true
  });
  Zd.createProtocolConnection = undefined;
  var uLn = qw();
  b7e(qw(), Zd);
  b7e(g7e(), Zd);
  function dLn(e, n, t, a) {
    return uLn.createMessageConnection(e, n, t, a);
  }
  Zd.createProtocolConnection = dLn;
});
function hLn(e) {
  B7e = e;
}
function iue() {
  return B7e;
}
function Lt(e, n) {
  let t = iue();
  let a = rue({
    issueData: n,
    data: e.data,
    path: e.path,
    errorMaps: [e.common.contextualErrorMap, e.schemaErrorMap, t, t === $L ? undefined : $L].filter(r => r)
  });
  e.common.issues.push(a);
}
class Hs {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    if (this.value === "valid") {
      this.value = "dirty";
    }
  }
  abort() {
    if (this.value !== "aborted") {
      this.value = "aborted";
    }
  }
  static mergeArray(e, n) {
    let t = [];
    for (let a of n) {
      if (a.status === "aborted") {
        return Ia;
      }
      if (a.status === "dirty") {
        e.dirty();
      }
      t.push(a.value);
    }
    return {
      status: e.value,
      value: t
    };
  }
  static async mergeObjectAsync(e, n) {
    let t = [];
    for (let a of n) {
      let r = await a.key;
      let o = await a.value;
      t.push({
        key: r,
        value: o
      });
    }
    return Hs.mergeObjectSync(e, t);
  }
  static mergeObjectSync(e, n) {
    let t = {};
    for (let a of n) {
      let {
        key: r,
        value: o
      } = a;
      if (r.status === "aborted") {
        return Ia;
      }
      if (o.status === "aborted") {
        return Ia;
      }
      if (r.status === "dirty") {
        e.dirty();
      }
      if (o.status === "dirty") {
        e.dirty();
      }
      if (r.value !== "__proto__" && (typeof o.value !== "undefined" || a.alwaysSet)) {
        t[r.value] = o.value;
      }
    }
    return {
      status: e.value,
      value: t
    };
  }
}
function oue(e, n, t, a) {
  if (t === "a" && !a) {
    throw new TypeError("Private accessor was defined without a getter");
  }
  if (typeof n === "function" ? e !== n || !a : !n.has(e)) {
    throw new TypeError("Cannot read private member from an object whose class did not declare it");
  }
  if (t === "m") {
    return a;
  } else if (t === "a") {
    return a.call(e);
  } else if (a) {
    return a.value;
  } else {
    return n.get(e);
  }
}
function _7e(e, n, t, a, r) {
  if (a === "m") {
    throw new TypeError("Private method is not writable");
  }
  if (a === "a" && !r) {
    throw new TypeError("Private accessor was defined without a setter");
  }
  if (typeof n === "function" ? e !== n || !r : !n.has(e)) {
    throw new TypeError("Cannot write private member to an object whose class did not declare it");
  }
  if (a === "a") {
    r.call(e, t);
  } else if (r) {
    r.value = t;
  } else {
    n.set(e, t);
  }
  return t;
}
class Qu {
  constructor(e, n, t, a) {
    this._cachedPath = [];
    this.parent = e;
    this.data = n;
    this._path = t;
    this._key = a;
  }
  get path() {
    if (!this._cachedPath.length) {
      if (this._key instanceof Array) {
        this._cachedPath.push(...this._path, ...this._key);
      } else {
        this._cachedPath.push(...this._path, this._key);
      }
    }
    return this._cachedPath;
  }
}
function Ka(e) {
  if (!e) {
    return {};
  }
  let {
    errorMap: n,
    invalid_type_error: t,
    required_error: a,
    description: r
  } = e;
  if (n && (t || a)) {
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  }
  if (n) {
    return {
      errorMap: n,
      description: r
    };
  }
  return {
    errorMap: (c, s) => {
      let {
        message: p
      } = e;
      if (c.code === "invalid_enum_value") {
        return {
          message: p ?? s.defaultError
        };
      }
      if (typeof s.data === "undefined") {
        return {
          message: p ?? a ?? s.defaultError
        };
      }
      if (c.code !== "invalid_type") {
        return {
          message: s.defaultError
        };
      }
      return {
        message: p ?? t ?? s.defaultError
      };
    },
    description: r
  };
}
class Xa {
  get description() {
    return this._def.description;
  }
  _getType(e) {
    return gf(e.data);
  }
  _getOrReturnCtx(e, n) {
    return n || {
      common: e.parent.common,
      data: e.data,
      parsedType: gf(e.data),
      schemaErrorMap: this._def.errorMap,
      path: e.path,
      parent: e.parent
    };
  }
  _processInputParams(e) {
    return {
      status: new Hs(),
      ctx: {
        common: e.parent.common,
        data: e.data,
        parsedType: gf(e.data),
        schemaErrorMap: this._def.errorMap,
        path: e.path,
        parent: e.parent
      }
    };
  }
  _parseSync(e) {
    let n = this._parse(e);
    if (WV(n)) {
      throw new Error("Synchronous parse encountered promise.");
    }
    return n;
  }
  _parseAsync(e) {
    let n = this._parse(e);
    return Promise.resolve(n);
  }
  parse(e, n) {
    let t = this.safeParse(e, n);
    if (t.success) {
      return t.data;
    }
    throw t.error;
  }
  safeParse(e, n) {
    let a = {
      common: {
        issues: [],
        async: n?.async ?? false,
        contextualErrorMap: n?.errorMap
      },
      path: n?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: gf(e)
    };
    let r = this._parseSync({
      data: e,
      path: a.path,
      parent: a
    });
    return h7e(a, r);
  }
  "~validate"(e) {
    var n;
    var t;
    let a = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: gf(e)
    };
    if (!this["~standard"].async) {
      try {
        let r = this._parseSync({
          data: e,
          path: [],
          parent: a
        });
        if (Jk(r)) {
          return {
            value: r.value
          };
        } else {
          return {
            issues: a.common.issues
          };
        }
      } catch (r) {
        if ((t = (n = r?.message) === null || n === undefined ? undefined : n.toLowerCase()) === null || t === undefined ? undefined : t.includes("encountered")) {
          this["~standard"].async = true;
        }
        a.common = {
          issues: [],
          async: true
        };
      }
    }
    return this._parseAsync({
      data: e,
      path: [],
      parent: a
    }).then(r => Jk(r) ? {
      value: r.value
    } : {
      issues: a.common.issues
    });
  }
  async parseAsync(e, n) {
    let t = await this.safeParseAsync(e, n);
    if (t.success) {
      return t.data;
    }
    throw t.error;
  }
  async safeParseAsync(e, n) {
    let t = {
      common: {
        issues: [],
        contextualErrorMap: n?.errorMap,
        async: true
      },
      path: n?.path || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: e,
      parsedType: gf(e)
    };
    let a = this._parse({
      data: e,
      path: t.path,
      parent: t
    });
    let r = await (WV(a) ? a : Promise.resolve(a));
    return h7e(t, r);
  }
  refine(e, n) {
    let t = a => {
      if (typeof n === "string" || typeof n === "undefined") {
        return {
          message: n
        };
      } else if (typeof n === "function") {
        return n(a);
      } else {
        return n;
      }
    };
    return this._refinement((a, r) => {
      let o = e(a);
      let c = () => r.addIssue({
        code: st.custom,
        ...t(a)
      });
      if (typeof Promise !== "undefined" && o instanceof Promise) {
        return o.then(s => {
          if (!s) {
            c();
            return false;
          } else {
            return true;
          }
        });
      }
      if (!o) {
        c();
        return false;
      } else {
        return true;
      }
    });
  }
  refinement(e, n) {
    return this._refinement((t, a) => {
      if (!e(t)) {
        a.addIssue(typeof n === "function" ? n(t, a) : n);
        return false;
      } else {
        return true;
      }
    });
  }
  _refinement(e) {
    return new Op({
      schema: this,
      typeName: ka.ZodEffects,
      effect: {
        type: "refinement",
        refinement: e
      }
    });
  }
  superRefine(e) {
    return this._refinement(e);
  }
  constructor(e) {
    this.spa = this.safeParseAsync;
    this._def = e;
    this.parse = this.parse.bind(this);
    this.safeParse = this.safeParse.bind(this);
    this.parseAsync = this.parseAsync.bind(this);
    this.safeParseAsync = this.safeParseAsync.bind(this);
    this.spa = this.spa.bind(this);
    this.refine = this.refine.bind(this);
    this.refinement = this.refinement.bind(this);
    this.superRefine = this.superRefine.bind(this);
    this.optional = this.optional.bind(this);
    this.nullable = this.nullable.bind(this);
    this.nullish = this.nullish.bind(this);
    this.array = this.array.bind(this);
    this.promise = this.promise.bind(this);
    this.or = this.or.bind(this);
    this.and = this.and.bind(this);
    this.transform = this.transform.bind(this);
    this.brand = this.brand.bind(this);
    this.default = this.default.bind(this);
    this.catch = this.catch.bind(this);
    this.describe = this.describe.bind(this);
    this.pipe = this.pipe.bind(this);
    this.readonly = this.readonly.bind(this);
    this.isNullable = this.isNullable.bind(this);
    this.isOptional = this.isOptional.bind(this);
    this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: n => this["~validate"](n)
    };
  }
  optional() {
    return Eu.create(this, this._def);
  }
  nullable() {
    return bf.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return ku.create(this);
  }
  promise() {
    return Wk.create(this, this._def);
  }
  or(e) {
    return ML.create([this, e], this._def);
  }
  and(e) {
    return qL.create(this, e, this._def);
  }
  transform(e) {
    return new Op({
      ...Ka(this._def),
      schema: this,
      typeName: ka.ZodEffects,
      effect: {
        type: "transform",
        transform: e
      }
    });
  }
  default(e) {
    let n = typeof e === "function" ? e : () => e;
    return new zL({
      ...Ka(this._def),
      innerType: this,
      defaultValue: n,
      typeName: ka.ZodDefault
    });
  }
  brand() {
    return new sue({
      typeName: ka.ZodBranded,
      type: this,
      ...Ka(this._def)
    });
  }
  catch(e) {
    let n = typeof e === "function" ? e : () => e;
    return new RL({
      ...Ka(this._def),
      innerType: this,
      catchValue: n,
      typeName: ka.ZodCatch
    });
  }
  describe(e) {
    return new this.constructor({
      ...this._def,
      description: e
    });
  }
  pipe(e) {
    return aee.create(this, e);
  }
  readonly() {
    return HL.create(this);
  }
  isOptional() {
    return this.safeParse(undefined).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
function k7e(e) {
  let n = "([01]\\d|2[0-3]):[0-5]\\d:[0-5]\\d";
  if (e.precision) {
    n = `${n}\\.\\d{${e.precision}}`;
  } else if (e.precision == null) {
    n = `${n}(\\.\\d+)?`;
  }
  return n;
}
function MLn(e) {
  return new RegExp(`^${k7e(e)}$`);
}
function E7e(e) {
  let n = `${C7e}T${k7e(e)}`;
  let t = [];
  t.push(e.local ? "Z?" : "Z");
  if (e.offset) {
    t.push("([+-]\\d{2}:?\\d{2})");
  }
  n = `${n}(${t.join("|")})`;
  return new RegExp(`^${n}$`);
}
function qLn(e, n) {
  if ((n === "v4" || !n) && vLn.test(e)) {
    return true;
  }
  if ((n === "v6" || !n) && FLn.test(e)) {
    return true;
  }
  return false;
}
function jLn(e, n) {
  if (!ELn.test(e)) {
    return false;
  }
  try {
    let [t] = e.split(".");
    let a = t.replace(/-/g, "+").replace(/_/g, "/").padEnd(t.length + (4 - t.length % 4) % 4, "=");
    let r = JSON.parse(atob(a));
    if (typeof r !== "object" || r === null) {
      return false;
    }
    if (!r.typ || !r.alg) {
      return false;
    }
    if (n && r.alg !== n) {
      return false;
    }
    return true;
  } catch (t) {
    return false;
  }
}
function ULn(e, n) {
  if ((n === "v4" || !n) && DLn.test(e)) {
    return true;
  }
  if ((n === "v6" || !n) && $Ln.test(e)) {
    return true;
  }
  return false;
}
function SLn(e, n) {
  let t = (e.toString().split(".")[1] || "").length;
  let a = (n.toString().split(".")[1] || "").length;
  let r = t > a ? t : a;
  let o = parseInt(e.toFixed(r).replace(".", ""));
  let c = parseInt(n.toFixed(r).replace(".", ""));
  return o % c / Math.pow(10, r);
}
function vL(e) {
  if (e instanceof bo) {
    let n = {};
    for (let t in e.shape) {
      let a = e.shape[t];
      n[t] = Eu.create(vL(a));
    }
    return new bo({
      ...e._def,
      shape: () => n
    });
  } else if (e instanceof ku) {
    return new ku({
      ...e._def,
      type: vL(e.element)
    });
  } else if (e instanceof Eu) {
    return Eu.create(vL(e.unwrap()));
  } else if (e instanceof bf) {
    return bf.create(vL(e.unwrap()));
  } else if (e instanceof Kd) {
    return Kd.create(e.items.map(n => vL(n)));
  } else {
    return e;
  }
}
function iQe(e, n) {
  let t = gf(e);
  let a = gf(n);
  if (e === n) {
    return {
      valid: true,
      data: e
    };
  } else if (t === Rt.object && a === Rt.object) {
    let r = Fi.objectKeys(n);
    let o = Fi.objectKeys(e).filter(s => r.indexOf(s) !== -1);
    let c = {
      ...e,
      ...n
    };
    for (let s of o) {
      let A = iQe(e[s], n[s]);
      if (!A.valid) {
        return {
          valid: false
        };
      }
      c[s] = A.data;
    }
    return {
      valid: true,
      data: c
    };
  } else if (t === Rt.array && a === Rt.array) {
    if (e.length !== n.length) {
      return {
        valid: false
      };
    }
    let r = [];
    for (let o = 0; o < e.length; o++) {
      let c = e[o];
      let s = n[o];
      let A = iQe(c, s);
      if (!A.valid) {
        return {
          valid: false
        };
      }
      r.push(A.data);
    }
    return {
      valid: true,
      data: r
    };
  } else if (t === Rt.date && a === Rt.date && +e === +n) {
    return {
      valid: true,
      data: e
    };
  } else {
    return {
      valid: false
    };
  }
}
function Q7e(e, n) {
  return new zw({
    values: e,
    typeName: ka.ZodEnum,
    ...Ka(n)
  });
}
function y7e(e, n) {
  let t = typeof e === "function" ? e(n) : typeof e === "string" ? {
    message: e
  } : e;
  if (typeof t === "string") {
    return {
      message: t
    };
  } else {
    return t;
  }
}
function I7e(e, n = {}, t) {
  if (e) {
    return Pk.create().superRefine((a, r) => {
      let s = e(a);
      if (s instanceof Promise) {
        return s.then(A => {
          if (!A) {
            let g = y7e(n, a);
            let b = g.fatal ?? t ?? true;
            r.addIssue({
              code: "custom",
              ...g,
              fatal: b
            });
          }
        });
      }
      if (!s) {
        let A = y7e(n, a);
        let l = A.fatal ?? t ?? true;
        r.addIssue({
          code: "custom",
          ...A,
          fatal: l
        });
      }
      return;
    });
  }
  return Pk.create();
}
var Fi;
var nQe;
var Rt;
var gf = e => {
  switch (typeof e) {
    case "undefined":
      return Rt.undefined;
    case "string":
      return Rt.string;
    case "number":
      if (isNaN(e)) {
        return Rt.nan;
      } else {
        return Rt.number;
      }
    case "boolean":
      return Rt.boolean;
    case "function":
      return Rt.function;
    case "bigint":
      return Rt.bigint;
    case "symbol":
      return Rt.symbol;
    case "object":
      if (Array.isArray(e)) {
        return Rt.array;
      }
      if (e === null) {
        return Rt.null;
      }
      if (e.then && typeof e.then === "function" && e.catch && typeof e.catch === "function") {
        return Rt.promise;
      }
      if (typeof Map !== "undefined" && e instanceof Map) {
        return Rt.map;
      }
      if (typeof Set !== "undefined" && e instanceof Set) {
        return Rt.set;
      }
      if (typeof Date !== "undefined" && e instanceof Date) {
        return Rt.date;
      }
      return Rt.object;
    default:
      return Rt.unknown;
  }
};
var st;
var fLn = e => {
  return JSON.stringify(e, null, 2).replace(/"([^"]+)":/g, "$1:");
};
var Ul;
var $L = (e, n) => {
  let t;
  switch (e.code) {
    case st.invalid_type:
      if (e.received === Rt.undefined) {
        t = "Required";
      } else {
        t = `Expected ${e.expected}, received ${e.received}`;
      }
      break;
    case st.invalid_literal:
      t = `Invalid literal value, expected ${JSON.stringify(e.expected, Fi.jsonStringifyReplacer)}`;
      break;
    case st.unrecognized_keys:
      t = `Unrecognized key(s) in object: ${Fi.joinValues(e.keys, ", ")}`;
      break;
    case st.invalid_union:
      t = "Invalid input";
      break;
    case st.invalid_union_discriminator:
      t = `Invalid discriminator value. Expected ${Fi.joinValues(e.options)}`;
      break;
    case st.invalid_enum_value:
      t = `Invalid enum value. Expected ${Fi.joinValues(e.options)}, received '${e.received}'`;
      break;
    case st.invalid_arguments:
      t = "Invalid function arguments";
      break;
    case st.invalid_return_type:
      t = "Invalid function return type";
      break;
    case st.invalid_date:
      t = "Invalid date";
      break;
    case st.invalid_string:
      if (typeof e.validation === "object") {
        if ("includes" in e.validation) {
          t = `Invalid input: must include "${e.validation.includes}"`;
          if (typeof e.validation.position === "number") {
            t = `${t} at one or more positions greater than or equal to ${e.validation.position}`;
          }
        } else if ("startsWith" in e.validation) {
          t = `Invalid input: must start with "${e.validation.startsWith}"`;
        } else if ("endsWith" in e.validation) {
          t = `Invalid input: must end with "${e.validation.endsWith}"`;
        } else {
          Fi.assertNever(e.validation);
        }
      } else if (e.validation !== "regex") {
        t = `Invalid ${e.validation}`;
      } else {
        t = "Invalid";
      }
      break;
    case st.too_small:
      if (e.type === "array") {
        t = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)`;
      } else if (e.type === "string") {
        t = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)`;
      } else if (e.type === "number") {
        t = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}`;
      } else if (e.type === "date") {
        t = `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}`;
      } else {
        t = "Invalid input";
      }
      break;
    case st.too_big:
      if (e.type === "array") {
        t = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)`;
      } else if (e.type === "string") {
        t = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)`;
      } else if (e.type === "number") {
        t = `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}`;
      } else if (e.type === "bigint") {
        t = `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}`;
      } else if (e.type === "date") {
        t = `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}`;
      } else {
        t = "Invalid input";
      }
      break;
    case st.custom:
      t = "Invalid input";
      break;
    case st.invalid_intersection_types:
      t = "Intersection results could not be merged";
      break;
    case st.not_multiple_of:
      t = `Number must be a multiple of ${e.multipleOf}`;
      break;
    case st.not_finite:
      t = "Number must be finite";
      break;
    default:
      t = n.defaultError;
      Fi.assertNever(e);
  }
  return {
    message: t
  };
};
var B7e;
var rue = e => {
  let {
    data: n,
    path: t,
    errorMaps: a,
    issueData: r
  } = e;
  let o = [...t, ...(r.path || [])];
  let c = {
    ...r,
    path: o
  };
  if (r.message !== undefined) {
    return {
      ...r,
      path: o,
      message: r.message
    };
  }
  let s = "";
  let A = a.filter(l => !!l).slice().reverse();
  for (let l of A) {
    s = l(c, {
      data: n,
      defaultError: s
    }).message;
  }
  return {
    ...r,
    path: o,
    message: s
  };
};
var yLn;
var Ia;
var DL = e => ({
  status: "dirty",
  value: e
});
var bA = e => ({
  status: "valid",
  value: e
});
var tQe = e => e.status === "aborted";
var aQe = e => e.status === "dirty";
var Jk = e => e.status === "valid";
var WV = e => typeof Promise !== "undefined" && e instanceof Promise;
var oa;
var PV;
var TV;
var h7e = (e, n) => {
  if (Jk(n)) {
    return {
      success: true,
      data: n.value
    };
  } else {
    if (!e.common.issues.length) {
      throw new Error("Validation failed but no issues detected.");
    }
    return {
      success: false,
      get error() {
        if (this._error) {
          return this._error;
        }
        let t = new Ul(e.common.issues);
        this._error = t;
        return this._error;
      }
    };
  }
};
var wLn;
var BLn;
var _Ln;
var CLn;
var kLn;
var ELn;
var QLn;
var ILn;
var xLn = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
var eQe;
var vLn;
var DLn;
var FLn;
var $Ln;
var NLn;
var GLn;
var C7e = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))";
var LLn;
var Cu;
var Uw;
var Sw;
var NL;
var Kk;
var XV;
var GL;
var LL;
var Pk;
var jw;
var Jd;
var VV;
var ku;
var bo;
var ML;
var df = e => {
  if (e instanceof jL) {
    return df(e.schema);
  } else if (e instanceof Op) {
    return df(e.innerType());
  } else if (e instanceof UL) {
    return [e.value];
  } else if (e instanceof zw) {
    return e.options;
  } else if (e instanceof SL) {
    return Fi.objectValues(e.enum);
  } else if (e instanceof zL) {
    return df(e._def.innerType);
  } else if (e instanceof GL) {
    return [undefined];
  } else if (e instanceof LL) {
    return [null];
  } else if (e instanceof Eu) {
    return [undefined, ...df(e.unwrap())];
  } else if (e instanceof bf) {
    return [null, ...df(e.unwrap())];
  } else if (e instanceof sue) {
    return df(e.unwrap());
  } else if (e instanceof HL) {
    return df(e.unwrap());
  } else if (e instanceof RL) {
    return df(e._def.innerType);
  } else {
    return [];
  }
};
var cue;
var qL;
var Kd;
var eee;
var nee;
var Tk;
var FL;
var jL;
var UL;
var zw;
var SL;
var Wk;
var Op;
var Eu;
var bf;
var zL;
var RL;
var tee;
var zLn;
var sue;
var aee;
var HL;
var RLn;
var ka;
var HLn = (e, n = {
  message: `Input not instance of ${e.name}`
}) => I7e(t => t instanceof e, n);
var x7e;
var v7e;
var YLn;
var OLn;
var D7e;
var ZLn;
var JLn;
var KLn;
var PLn;
var TLn;
var WLn;
var XLn;
var VLn;
var eMn;
var nMn;
var tMn;
var aMn;
var iMn;
var rMn;
var oMn;
var cMn;
var sMn;
var AMn;
var lMn;
var pMn;
var mMn;
var uMn;
var dMn;
var gMn;
var w7e;
var bMn;
var fMn;
var hMn;
var yMn;
var wMn = () => x7e().optional();
var BMn = () => v7e().optional();
var _Mn = () => D7e().optional();
var CMn;
var kMn;
var $;
var Kr = G(() => {
  (function (e) {
    e.assertEqual = r => r;
    function n(r) {}
    e.assertIs = n;
    function t(r) {
      throw new Error();
    }
    e.assertNever = t;
    e.arrayToEnum = r => {
      let o = {};
      for (let c of r) {
        o[c] = c;
      }
      return o;
    };
    e.getValidEnumValues = r => {
      let o = e.objectKeys(r).filter(s => typeof r[r[s]] !== "number");
      let c = {};
      for (let s of o) {
        c[s] = r[s];
      }
      return e.objectValues(c);
    };
    e.objectValues = r => {
      return e.objectKeys(r).map(function (o) {
        return r[o];
      });
    };
    e.objectKeys = typeof Object.keys === "function" ? r => Object.keys(r) : r => {
      let o = [];
      for (let c in r) {
        if (Object.prototype.hasOwnProperty.call(r, c)) {
          o.push(c);
        }
      }
      return o;
    };
    e.find = (r, o) => {
      for (let c of r) {
        if (o(c)) {
          return c;
        }
      }
      return;
    };
    e.isInteger = typeof Number.isInteger === "function" ? r => Number.isInteger(r) : r => typeof r === "number" && isFinite(r) && Math.floor(r) === r;
    function a(r, o = " | ") {
      return r.map(c => typeof c === "string" ? `'${c}'` : c).join(o);
    }
    e.joinValues = a;
    e.jsonStringifyReplacer = (r, o) => {
      if (typeof o === "bigint") {
        return o.toString();
      }
      return o;
    };
  })(Fi ||= {});
  (function (e) {
    e.mergeShapes = (n, t) => {
      return {
        ...n,
        ...t
      };
    };
  })(nQe ||= {});
  Rt = Fi.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"]);
  st = Fi.arrayToEnum(["invalid_type", "invalid_literal", "custom", "invalid_union", "invalid_union_discriminator", "invalid_enum_value", "unrecognized_keys", "invalid_arguments", "invalid_return_type", "invalid_date", "invalid_string", "too_small", "too_big", "invalid_intersection_types", "not_multiple_of", "not_finite"]);
  Ul = class Ul extends Error {
    get errors() {
      return this.issues;
    }
    constructor(e) {
      super();
      this.issues = [];
      this.addIssue = t => {
        this.issues = [...this.issues, t];
      };
      this.addIssues = (t = []) => {
        this.issues = [...this.issues, ...t];
      };
      let n = new.target.prototype;
      if (Object.setPrototypeOf) {
        Object.setPrototypeOf(this, n);
      } else {
        this.__proto__ = n;
      }
      this.name = "ZodError";
      this.issues = e;
    }
    format(e) {
      let n = e || function (r) {
        return r.message;
      };
      let t = {
        _errors: []
      };
      let a = r => {
        for (let o of r.issues) {
          if (o.code === "invalid_union") {
            o.unionErrors.map(a);
          } else if (o.code === "invalid_return_type") {
            a(o.returnTypeError);
          } else if (o.code === "invalid_arguments") {
            a(o.argumentsError);
          } else if (o.path.length === 0) {
            t._errors.push(n(o));
          } else {
            let c = t;
            let s = 0;
            while (s < o.path.length) {
              let A = o.path[s];
              if (s !== o.path.length - 1) {
                c[A] = c[A] || {
                  _errors: []
                };
              } else {
                c[A] = c[A] || {
                  _errors: []
                };
                c[A]._errors.push(n(o));
              }
              c = c[A];
              s++;
            }
          }
        }
      };
      a(this);
      return t;
    }
    static assert(e) {
      if (!(e instanceof Ul)) {
        throw new Error(`Not a ZodError: ${e}`);
      }
    }
    toString() {
      return this.message;
    }
    get message() {
      return JSON.stringify(this.issues, Fi.jsonStringifyReplacer, 2);
    }
    get isEmpty() {
      return this.issues.length === 0;
    }
    flatten(e = n => n.message) {
      let n = {};
      let t = [];
      for (let a of this.issues) {
        if (a.path.length > 0) {
          n[a.path[0]] = n[a.path[0]] || [];
          n[a.path[0]].push(e(a));
        } else {
          t.push(e(a));
        }
      }
      return {
        formErrors: t,
        fieldErrors: n
      };
    }
    get formErrors() {
      return this.flatten();
    }
  };
  Ul.create = e => {
    return new Ul(e);
  };
  B7e = $L;
  yLn = [];
  Ia = Object.freeze({
    status: "aborted"
  });
  (function (e) {
    e.errToObj = n => typeof n === "string" ? {
      message: n
    } : n || {};
    e.toString = n => typeof n === "string" ? n : n?.message;
  })(oa ||= {});
  wLn = /^c[^\s-]{8,}$/i;
  BLn = /^[0-9a-z]+$/;
  _Ln = /^[0-9A-HJKMNP-TV-Z]{26}$/i;
  CLn = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i;
  kLn = /^[a-z0-9_-]{21}$/i;
  ELn = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/;
  QLn = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/;
  ILn = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i;
  vLn = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/;
  DLn = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/;
  FLn = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/;
  $Ln = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/;
  NLn = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/;
  GLn = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/;
  LLn = new RegExp(`^${C7e}$`);
  Cu = class Cu extends Xa {
    _parse(e) {
      if (this._def.coerce) {
        e.data = String(e.data);
      }
      if (this._getType(e) !== Rt.string) {
        let r = this._getOrReturnCtx(e);
        Lt(r, {
          code: st.invalid_type,
          expected: Rt.string,
          received: r.parsedType
        });
        return Ia;
      }
      let t = new Hs();
      let a = undefined;
      for (let r of this._def.checks) {
        if (r.kind === "min") {
          if (e.data.length < r.value) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.too_small,
              minimum: r.value,
              type: "string",
              inclusive: true,
              exact: false,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "max") {
          if (e.data.length > r.value) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.too_big,
              maximum: r.value,
              type: "string",
              inclusive: true,
              exact: false,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "length") {
          let o = e.data.length > r.value;
          let c = e.data.length < r.value;
          if (o || c) {
            a = this._getOrReturnCtx(e, a);
            if (o) {
              Lt(a, {
                code: st.too_big,
                maximum: r.value,
                type: "string",
                inclusive: true,
                exact: true,
                message: r.message
              });
            } else if (c) {
              Lt(a, {
                code: st.too_small,
                minimum: r.value,
                type: "string",
                inclusive: true,
                exact: true,
                message: r.message
              });
            }
            t.dirty();
          }
        } else if (r.kind === "email") {
          if (!ILn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "email",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "emoji") {
          if (!eQe) {
            eQe = new RegExp(xLn, "u");
          }
          if (!eQe.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "emoji",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "uuid") {
          if (!CLn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "uuid",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "nanoid") {
          if (!kLn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "nanoid",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "cuid") {
          if (!wLn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "cuid",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "cuid2") {
          if (!BLn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "cuid2",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "ulid") {
          if (!_Ln.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "ulid",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "url") {
          try {
            new URL(e.data);
          } catch (o) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "url",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "regex") {
          r.regex.lastIndex = 0;
          if (!r.regex.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "regex",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "trim") {
          e.data = e.data.trim();
        } else if (r.kind === "includes") {
          if (!e.data.includes(r.value, r.position)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.invalid_string,
              validation: {
                includes: r.value,
                position: r.position
              },
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "toLowerCase") {
          e.data = e.data.toLowerCase();
        } else if (r.kind === "toUpperCase") {
          e.data = e.data.toUpperCase();
        } else if (r.kind === "startsWith") {
          if (!e.data.startsWith(r.value)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.invalid_string,
              validation: {
                startsWith: r.value
              },
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "endsWith") {
          if (!e.data.endsWith(r.value)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.invalid_string,
              validation: {
                endsWith: r.value
              },
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "datetime") {
          if (!E7e(r).test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.invalid_string,
              validation: "datetime",
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "date") {
          if (!LLn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.invalid_string,
              validation: "date",
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "time") {
          if (!MLn(r).test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.invalid_string,
              validation: "time",
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "duration") {
          if (!QLn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "duration",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "ip") {
          if (!qLn(e.data, r.version)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "ip",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "jwt") {
          if (!jLn(e.data, r.alg)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "jwt",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "cidr") {
          if (!ULn(e.data, r.version)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "cidr",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "base64") {
          if (!NLn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "base64",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else if (r.kind === "base64url") {
          if (!GLn.test(e.data)) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              validation: "base64url",
              code: st.invalid_string,
              message: r.message
            });
            t.dirty();
          }
        } else {
          Fi.assertNever(r);
        }
      }
      return {
        status: t.value,
        value: e.data
      };
    }
    _regex(e, n, t) {
      return this.refinement(a => e.test(a), {
        validation: n,
        code: st.invalid_string,
        ...oa.errToObj(t)
      });
    }
    _addCheck(e) {
      return new Cu({
        ...this._def,
        checks: [...this._def.checks, e]
      });
    }
    email(e) {
      return this._addCheck({
        kind: "email",
        ...oa.errToObj(e)
      });
    }
    url(e) {
      return this._addCheck({
        kind: "url",
        ...oa.errToObj(e)
      });
    }
    emoji(e) {
      return this._addCheck({
        kind: "emoji",
        ...oa.errToObj(e)
      });
    }
    uuid(e) {
      return this._addCheck({
        kind: "uuid",
        ...oa.errToObj(e)
      });
    }
    nanoid(e) {
      return this._addCheck({
        kind: "nanoid",
        ...oa.errToObj(e)
      });
    }
    cuid(e) {
      return this._addCheck({
        kind: "cuid",
        ...oa.errToObj(e)
      });
    }
    cuid2(e) {
      return this._addCheck({
        kind: "cuid2",
        ...oa.errToObj(e)
      });
    }
    ulid(e) {
      return this._addCheck({
        kind: "ulid",
        ...oa.errToObj(e)
      });
    }
    base64(e) {
      return this._addCheck({
        kind: "base64",
        ...oa.errToObj(e)
      });
    }
    base64url(e) {
      return this._addCheck({
        kind: "base64url",
        ...oa.errToObj(e)
      });
    }
    jwt(e) {
      return this._addCheck({
        kind: "jwt",
        ...oa.errToObj(e)
      });
    }
    ip(e) {
      return this._addCheck({
        kind: "ip",
        ...oa.errToObj(e)
      });
    }
    cidr(e) {
      return this._addCheck({
        kind: "cidr",
        ...oa.errToObj(e)
      });
    }
    datetime(e) {
      if (typeof e === "string") {
        return this._addCheck({
          kind: "datetime",
          precision: null,
          offset: false,
          local: false,
          message: e
        });
      }
      return this._addCheck({
        kind: "datetime",
        precision: typeof e?.precision === "undefined" ? null : e?.precision,
        offset: e?.offset ?? false,
        local: e?.local ?? false,
        ...oa.errToObj(e?.message)
      });
    }
    date(e) {
      return this._addCheck({
        kind: "date",
        message: e
      });
    }
    time(e) {
      if (typeof e === "string") {
        return this._addCheck({
          kind: "time",
          precision: null,
          message: e
        });
      }
      return this._addCheck({
        kind: "time",
        precision: typeof e?.precision === "undefined" ? null : e?.precision,
        ...oa.errToObj(e?.message)
      });
    }
    duration(e) {
      return this._addCheck({
        kind: "duration",
        ...oa.errToObj(e)
      });
    }
    regex(e, n) {
      return this._addCheck({
        kind: "regex",
        regex: e,
        ...oa.errToObj(n)
      });
    }
    includes(e, n) {
      return this._addCheck({
        kind: "includes",
        value: e,
        position: n?.position,
        ...oa.errToObj(n?.message)
      });
    }
    startsWith(e, n) {
      return this._addCheck({
        kind: "startsWith",
        value: e,
        ...oa.errToObj(n)
      });
    }
    endsWith(e, n) {
      return this._addCheck({
        kind: "endsWith",
        value: e,
        ...oa.errToObj(n)
      });
    }
    min(e, n) {
      return this._addCheck({
        kind: "min",
        value: e,
        ...oa.errToObj(n)
      });
    }
    max(e, n) {
      return this._addCheck({
        kind: "max",
        value: e,
        ...oa.errToObj(n)
      });
    }
    length(e, n) {
      return this._addCheck({
        kind: "length",
        value: e,
        ...oa.errToObj(n)
      });
    }
    nonempty(e) {
      return this.min(1, oa.errToObj(e));
    }
    trim() {
      return new Cu({
        ...this._def,
        checks: [...this._def.checks, {
          kind: "trim"
        }]
      });
    }
    toLowerCase() {
      return new Cu({
        ...this._def,
        checks: [...this._def.checks, {
          kind: "toLowerCase"
        }]
      });
    }
    toUpperCase() {
      return new Cu({
        ...this._def,
        checks: [...this._def.checks, {
          kind: "toUpperCase"
        }]
      });
    }
    get isDatetime() {
      return !!this._def.checks.find(e => e.kind === "datetime");
    }
    get isDate() {
      return !!this._def.checks.find(e => e.kind === "date");
    }
    get isTime() {
      return !!this._def.checks.find(e => e.kind === "time");
    }
    get isDuration() {
      return !!this._def.checks.find(e => e.kind === "duration");
    }
    get isEmail() {
      return !!this._def.checks.find(e => e.kind === "email");
    }
    get isURL() {
      return !!this._def.checks.find(e => e.kind === "url");
    }
    get isEmoji() {
      return !!this._def.checks.find(e => e.kind === "emoji");
    }
    get isUUID() {
      return !!this._def.checks.find(e => e.kind === "uuid");
    }
    get isNANOID() {
      return !!this._def.checks.find(e => e.kind === "nanoid");
    }
    get isCUID() {
      return !!this._def.checks.find(e => e.kind === "cuid");
    }
    get isCUID2() {
      return !!this._def.checks.find(e => e.kind === "cuid2");
    }
    get isULID() {
      return !!this._def.checks.find(e => e.kind === "ulid");
    }
    get isIP() {
      return !!this._def.checks.find(e => e.kind === "ip");
    }
    get isCIDR() {
      return !!this._def.checks.find(e => e.kind === "cidr");
    }
    get isBase64() {
      return !!this._def.checks.find(e => e.kind === "base64");
    }
    get isBase64url() {
      return !!this._def.checks.find(e => e.kind === "base64url");
    }
    get minLength() {
      let e = null;
      for (let n of this._def.checks) {
        if (n.kind === "min") {
          if (e === null || n.value > e) {
            e = n.value;
          }
        }
      }
      return e;
    }
    get maxLength() {
      let e = null;
      for (let n of this._def.checks) {
        if (n.kind === "max") {
          if (e === null || n.value < e) {
            e = n.value;
          }
        }
      }
      return e;
    }
  };
  Cu.create = e => {
    return new Cu({
      checks: [],
      typeName: ka.ZodString,
      coerce: e?.coerce ?? false,
      ...Ka(e)
    });
  };
  Uw = class Uw extends Xa {
    constructor() {
      super(...arguments);
      this.min = this.gte;
      this.max = this.lte;
      this.step = this.multipleOf;
    }
    _parse(e) {
      if (this._def.coerce) {
        e.data = Number(e.data);
      }
      if (this._getType(e) !== Rt.number) {
        let r = this._getOrReturnCtx(e);
        Lt(r, {
          code: st.invalid_type,
          expected: Rt.number,
          received: r.parsedType
        });
        return Ia;
      }
      let t = undefined;
      let a = new Hs();
      for (let r of this._def.checks) {
        if (r.kind === "int") {
          if (!Fi.isInteger(e.data)) {
            t = this._getOrReturnCtx(e, t);
            Lt(t, {
              code: st.invalid_type,
              expected: "integer",
              received: "float",
              message: r.message
            });
            a.dirty();
          }
        } else if (r.kind === "min") {
          if (r.inclusive ? e.data < r.value : e.data <= r.value) {
            t = this._getOrReturnCtx(e, t);
            Lt(t, {
              code: st.too_small,
              minimum: r.value,
              type: "number",
              inclusive: r.inclusive,
              exact: false,
              message: r.message
            });
            a.dirty();
          }
        } else if (r.kind === "max") {
          if (r.inclusive ? e.data > r.value : e.data >= r.value) {
            t = this._getOrReturnCtx(e, t);
            Lt(t, {
              code: st.too_big,
              maximum: r.value,
              type: "number",
              inclusive: r.inclusive,
              exact: false,
              message: r.message
            });
            a.dirty();
          }
        } else if (r.kind === "multipleOf") {
          if (SLn(e.data, r.value) !== 0) {
            t = this._getOrReturnCtx(e, t);
            Lt(t, {
              code: st.not_multiple_of,
              multipleOf: r.value,
              message: r.message
            });
            a.dirty();
          }
        } else if (r.kind === "finite") {
          if (!Number.isFinite(e.data)) {
            t = this._getOrReturnCtx(e, t);
            Lt(t, {
              code: st.not_finite,
              message: r.message
            });
            a.dirty();
          }
        } else {
          Fi.assertNever(r);
        }
      }
      return {
        status: a.value,
        value: e.data
      };
    }
    gte(e, n) {
      return this.setLimit("min", e, true, oa.toString(n));
    }
    gt(e, n) {
      return this.setLimit("min", e, false, oa.toString(n));
    }
    lte(e, n) {
      return this.setLimit("max", e, true, oa.toString(n));
    }
    lt(e, n) {
      return this.setLimit("max", e, false, oa.toString(n));
    }
    setLimit(e, n, t, a) {
      return new Uw({
        ...this._def,
        checks: [...this._def.checks, {
          kind: e,
          value: n,
          inclusive: t,
          message: oa.toString(a)
        }]
      });
    }
    _addCheck(e) {
      return new Uw({
        ...this._def,
        checks: [...this._def.checks, e]
      });
    }
    int(e) {
      return this._addCheck({
        kind: "int",
        message: oa.toString(e)
      });
    }
    positive(e) {
      return this._addCheck({
        kind: "min",
        value: 0,
        inclusive: false,
        message: oa.toString(e)
      });
    }
    negative(e) {
      return this._addCheck({
        kind: "max",
        value: 0,
        inclusive: false,
        message: oa.toString(e)
      });
    }
    nonpositive(e) {
      return this._addCheck({
        kind: "max",
        value: 0,
        inclusive: true,
        message: oa.toString(e)
      });
    }
    nonnegative(e) {
      return this._addCheck({
        kind: "min",
        value: 0,
        inclusive: true,
        message: oa.toString(e)
      });
    }
    multipleOf(e, n) {
      return this._addCheck({
        kind: "multipleOf",
        value: e,
        message: oa.toString(n)
      });
    }
    finite(e) {
      return this._addCheck({
        kind: "finite",
        message: oa.toString(e)
      });
    }
    safe(e) {
      return this._addCheck({
        kind: "min",
        inclusive: true,
        value: Number.MIN_SAFE_INTEGER,
        message: oa.toString(e)
      })._addCheck({
        kind: "max",
        inclusive: true,
        value: Number.MAX_SAFE_INTEGER,
        message: oa.toString(e)
      });
    }
    get minValue() {
      let e = null;
      for (let n of this._def.checks) {
        if (n.kind === "min") {
          if (e === null || n.value > e) {
            e = n.value;
          }
        }
      }
      return e;
    }
    get maxValue() {
      let e = null;
      for (let n of this._def.checks) {
        if (n.kind === "max") {
          if (e === null || n.value < e) {
            e = n.value;
          }
        }
      }
      return e;
    }
    get isInt() {
      return !!this._def.checks.find(e => e.kind === "int" || e.kind === "multipleOf" && Fi.isInteger(e.value));
    }
    get isFinite() {
      let e = null;
      let n = null;
      for (let t of this._def.checks) {
        if (t.kind === "finite" || t.kind === "int" || t.kind === "multipleOf") {
          return true;
        } else if (t.kind === "min") {
          if (n === null || t.value > n) {
            n = t.value;
          }
        } else if (t.kind === "max") {
          if (e === null || t.value < e) {
            e = t.value;
          }
        }
      }
      return Number.isFinite(n) && Number.isFinite(e);
    }
  };
  Uw.create = e => {
    return new Uw({
      checks: [],
      typeName: ka.ZodNumber,
      coerce: e?.coerce || false,
      ...Ka(e)
    });
  };
  Sw = class Sw extends Xa {
    constructor() {
      super(...arguments);
      this.min = this.gte;
      this.max = this.lte;
    }
    _parse(e) {
      if (this._def.coerce) {
        try {
          e.data = BigInt(e.data);
        } catch (r) {
          return this._getInvalidInput(e);
        }
      }
      if (this._getType(e) !== Rt.bigint) {
        return this._getInvalidInput(e);
      }
      let t = undefined;
      let a = new Hs();
      for (let r of this._def.checks) {
        if (r.kind === "min") {
          if (r.inclusive ? e.data < r.value : e.data <= r.value) {
            t = this._getOrReturnCtx(e, t);
            Lt(t, {
              code: st.too_small,
              type: "bigint",
              minimum: r.value,
              inclusive: r.inclusive,
              message: r.message
            });
            a.dirty();
          }
        } else if (r.kind === "max") {
          if (r.inclusive ? e.data > r.value : e.data >= r.value) {
            t = this._getOrReturnCtx(e, t);
            Lt(t, {
              code: st.too_big,
              type: "bigint",
              maximum: r.value,
              inclusive: r.inclusive,
              message: r.message
            });
            a.dirty();
          }
        } else if (r.kind === "multipleOf") {
          if (e.data % r.value !== BigInt(0)) {
            t = this._getOrReturnCtx(e, t);
            Lt(t, {
              code: st.not_multiple_of,
              multipleOf: r.value,
              message: r.message
            });
            a.dirty();
          }
        } else {
          Fi.assertNever(r);
        }
      }
      return {
        status: a.value,
        value: e.data
      };
    }
    _getInvalidInput(e) {
      let n = this._getOrReturnCtx(e);
      Lt(n, {
        code: st.invalid_type,
        expected: Rt.bigint,
        received: n.parsedType
      });
      return Ia;
    }
    gte(e, n) {
      return this.setLimit("min", e, true, oa.toString(n));
    }
    gt(e, n) {
      return this.setLimit("min", e, false, oa.toString(n));
    }
    lte(e, n) {
      return this.setLimit("max", e, true, oa.toString(n));
    }
    lt(e, n) {
      return this.setLimit("max", e, false, oa.toString(n));
    }
    setLimit(e, n, t, a) {
      return new Sw({
        ...this._def,
        checks: [...this._def.checks, {
          kind: e,
          value: n,
          inclusive: t,
          message: oa.toString(a)
        }]
      });
    }
    _addCheck(e) {
      return new Sw({
        ...this._def,
        checks: [...this._def.checks, e]
      });
    }
    positive(e) {
      return this._addCheck({
        kind: "min",
        value: BigInt(0),
        inclusive: false,
        message: oa.toString(e)
      });
    }
    negative(e) {
      return this._addCheck({
        kind: "max",
        value: BigInt(0),
        inclusive: false,
        message: oa.toString(e)
      });
    }
    nonpositive(e) {
      return this._addCheck({
        kind: "max",
        value: BigInt(0),
        inclusive: true,
        message: oa.toString(e)
      });
    }
    nonnegative(e) {
      return this._addCheck({
        kind: "min",
        value: BigInt(0),
        inclusive: true,
        message: oa.toString(e)
      });
    }
    multipleOf(e, n) {
      return this._addCheck({
        kind: "multipleOf",
        value: e,
        message: oa.toString(n)
      });
    }
    get minValue() {
      let e = null;
      for (let n of this._def.checks) {
        if (n.kind === "min") {
          if (e === null || n.value > e) {
            e = n.value;
          }
        }
      }
      return e;
    }
    get maxValue() {
      let e = null;
      for (let n of this._def.checks) {
        if (n.kind === "max") {
          if (e === null || n.value < e) {
            e = n.value;
          }
        }
      }
      return e;
    }
  };
  Sw.create = e => {
    return new Sw({
      checks: [],
      typeName: ka.ZodBigInt,
      coerce: e?.coerce ?? false,
      ...Ka(e)
    });
  };
  NL = class NL extends Xa {
    _parse(e) {
      if (this._def.coerce) {
        e.data = Boolean(e.data);
      }
      if (this._getType(e) !== Rt.boolean) {
        let t = this._getOrReturnCtx(e);
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.boolean,
          received: t.parsedType
        });
        return Ia;
      }
      return bA(e.data);
    }
  };
  NL.create = e => {
    return new NL({
      typeName: ka.ZodBoolean,
      coerce: e?.coerce || false,
      ...Ka(e)
    });
  };
  Kk = class Kk extends Xa {
    _parse(e) {
      if (this._def.coerce) {
        e.data = new Date(e.data);
      }
      if (this._getType(e) !== Rt.date) {
        let r = this._getOrReturnCtx(e);
        Lt(r, {
          code: st.invalid_type,
          expected: Rt.date,
          received: r.parsedType
        });
        return Ia;
      }
      if (isNaN(e.data.getTime())) {
        let r = this._getOrReturnCtx(e);
        Lt(r, {
          code: st.invalid_date
        });
        return Ia;
      }
      let t = new Hs();
      let a = undefined;
      for (let r of this._def.checks) {
        if (r.kind === "min") {
          if (e.data.getTime() < r.value) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.too_small,
              message: r.message,
              inclusive: true,
              exact: false,
              minimum: r.value,
              type: "date"
            });
            t.dirty();
          }
        } else if (r.kind === "max") {
          if (e.data.getTime() > r.value) {
            a = this._getOrReturnCtx(e, a);
            Lt(a, {
              code: st.too_big,
              message: r.message,
              inclusive: true,
              exact: false,
              maximum: r.value,
              type: "date"
            });
            t.dirty();
          }
        } else {
          Fi.assertNever(r);
        }
      }
      return {
        status: t.value,
        value: new Date(e.data.getTime())
      };
    }
    _addCheck(e) {
      return new Kk({
        ...this._def,
        checks: [...this._def.checks, e]
      });
    }
    min(e, n) {
      return this._addCheck({
        kind: "min",
        value: e.getTime(),
        message: oa.toString(n)
      });
    }
    max(e, n) {
      return this._addCheck({
        kind: "max",
        value: e.getTime(),
        message: oa.toString(n)
      });
    }
    get minDate() {
      let e = null;
      for (let n of this._def.checks) {
        if (n.kind === "min") {
          if (e === null || n.value > e) {
            e = n.value;
          }
        }
      }
      if (e != null) {
        return new Date(e);
      } else {
        return null;
      }
    }
    get maxDate() {
      let e = null;
      for (let n of this._def.checks) {
        if (n.kind === "max") {
          if (e === null || n.value < e) {
            e = n.value;
          }
        }
      }
      if (e != null) {
        return new Date(e);
      } else {
        return null;
      }
    }
  };
  Kk.create = e => {
    return new Kk({
      checks: [],
      coerce: e?.coerce || false,
      typeName: ka.ZodDate,
      ...Ka(e)
    });
  };
  XV = class XV extends Xa {
    _parse(e) {
      if (this._getType(e) !== Rt.symbol) {
        let t = this._getOrReturnCtx(e);
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.symbol,
          received: t.parsedType
        });
        return Ia;
      }
      return bA(e.data);
    }
  };
  XV.create = e => {
    return new XV({
      typeName: ka.ZodSymbol,
      ...Ka(e)
    });
  };
  GL = class GL extends Xa {
    _parse(e) {
      if (this._getType(e) !== Rt.undefined) {
        let t = this._getOrReturnCtx(e);
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.undefined,
          received: t.parsedType
        });
        return Ia;
      }
      return bA(e.data);
    }
  };
  GL.create = e => {
    return new GL({
      typeName: ka.ZodUndefined,
      ...Ka(e)
    });
  };
  LL = class LL extends Xa {
    _parse(e) {
      if (this._getType(e) !== Rt.null) {
        let t = this._getOrReturnCtx(e);
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.null,
          received: t.parsedType
        });
        return Ia;
      }
      return bA(e.data);
    }
  };
  LL.create = e => {
    return new LL({
      typeName: ka.ZodNull,
      ...Ka(e)
    });
  };
  Pk = class Pk extends Xa {
    constructor() {
      super(...arguments);
      this._any = true;
    }
    _parse(e) {
      return bA(e.data);
    }
  };
  Pk.create = e => {
    return new Pk({
      typeName: ka.ZodAny,
      ...Ka(e)
    });
  };
  jw = class jw extends Xa {
    constructor() {
      super(...arguments);
      this._unknown = true;
    }
    _parse(e) {
      return bA(e.data);
    }
  };
  jw.create = e => {
    return new jw({
      typeName: ka.ZodUnknown,
      ...Ka(e)
    });
  };
  Jd = class Jd extends Xa {
    _parse(e) {
      let n = this._getOrReturnCtx(e);
      Lt(n, {
        code: st.invalid_type,
        expected: Rt.never,
        received: n.parsedType
      });
      return Ia;
    }
  };
  Jd.create = e => {
    return new Jd({
      typeName: ka.ZodNever,
      ...Ka(e)
    });
  };
  VV = class VV extends Xa {
    _parse(e) {
      if (this._getType(e) !== Rt.undefined) {
        let t = this._getOrReturnCtx(e);
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.void,
          received: t.parsedType
        });
        return Ia;
      }
      return bA(e.data);
    }
  };
  VV.create = e => {
    return new VV({
      typeName: ka.ZodVoid,
      ...Ka(e)
    });
  };
  ku = class ku extends Xa {
    _parse(e) {
      let {
        ctx: n,
        status: t
      } = this._processInputParams(e);
      let a = this._def;
      if (n.parsedType !== Rt.array) {
        Lt(n, {
          code: st.invalid_type,
          expected: Rt.array,
          received: n.parsedType
        });
        return Ia;
      }
      if (a.exactLength !== null) {
        let o = n.data.length > a.exactLength.value;
        let c = n.data.length < a.exactLength.value;
        if (o || c) {
          Lt(n, {
            code: o ? st.too_big : st.too_small,
            minimum: c ? a.exactLength.value : undefined,
            maximum: o ? a.exactLength.value : undefined,
            type: "array",
            inclusive: true,
            exact: true,
            message: a.exactLength.message
          });
          t.dirty();
        }
      }
      if (a.minLength !== null) {
        if (n.data.length < a.minLength.value) {
          Lt(n, {
            code: st.too_small,
            minimum: a.minLength.value,
            type: "array",
            inclusive: true,
            exact: false,
            message: a.minLength.message
          });
          t.dirty();
        }
      }
      if (a.maxLength !== null) {
        if (n.data.length > a.maxLength.value) {
          Lt(n, {
            code: st.too_big,
            maximum: a.maxLength.value,
            type: "array",
            inclusive: true,
            exact: false,
            message: a.maxLength.message
          });
          t.dirty();
        }
      }
      if (n.common.async) {
        return Promise.all([...n.data].map((o, c) => {
          return a.type._parseAsync(new Qu(n, o, n.path, c));
        })).then(o => {
          return Hs.mergeArray(t, o);
        });
      }
      let r = [...n.data].map((o, c) => {
        return a.type._parseSync(new Qu(n, o, n.path, c));
      });
      return Hs.mergeArray(t, r);
    }
    get element() {
      return this._def.type;
    }
    min(e, n) {
      return new ku({
        ...this._def,
        minLength: {
          value: e,
          message: oa.toString(n)
        }
      });
    }
    max(e, n) {
      return new ku({
        ...this._def,
        maxLength: {
          value: e,
          message: oa.toString(n)
        }
      });
    }
    length(e, n) {
      return new ku({
        ...this._def,
        exactLength: {
          value: e,
          message: oa.toString(n)
        }
      });
    }
    nonempty(e) {
      return this.min(1, e);
    }
  };
  ku.create = (e, n) => {
    return new ku({
      type: e,
      minLength: null,
      maxLength: null,
      exactLength: null,
      typeName: ka.ZodArray,
      ...Ka(n)
    });
  };
  bo = class bo extends Xa {
    constructor() {
      super(...arguments);
      this._cached = null;
      this.nonstrict = this.passthrough;
      this.augment = this.extend;
    }
    _getCached() {
      if (this._cached !== null) {
        return this._cached;
      }
      let e = this._def.shape();
      let n = Fi.objectKeys(e);
      return this._cached = {
        shape: e,
        keys: n
      };
    }
    _parse(e) {
      if (this._getType(e) !== Rt.object) {
        let A = this._getOrReturnCtx(e);
        Lt(A, {
          code: st.invalid_type,
          expected: Rt.object,
          received: A.parsedType
        });
        return Ia;
      }
      let {
        status: t,
        ctx: a
      } = this._processInputParams(e);
      let {
        shape: r,
        keys: o
      } = this._getCached();
      let c = [];
      if (!(this._def.catchall instanceof Jd) || this._def.unknownKeys !== "strip") {
        for (let A in a.data) {
          if (!o.includes(A)) {
            c.push(A);
          }
        }
      }
      let s = [];
      for (let A of o) {
        let l = r[A];
        let p = a.data[A];
        s.push({
          key: {
            status: "valid",
            value: A
          },
          value: l._parse(new Qu(a, p, a.path, A)),
          alwaysSet: A in a.data
        });
      }
      if (this._def.catchall instanceof Jd) {
        let A = this._def.unknownKeys;
        if (A === "passthrough") {
          for (let l of c) {
            s.push({
              key: {
                status: "valid",
                value: l
              },
              value: {
                status: "valid",
                value: a.data[l]
              }
            });
          }
        } else if (A === "strict") {
          if (c.length > 0) {
            Lt(a, {
              code: st.unrecognized_keys,
              keys: c
            });
            t.dirty();
          }
        } else if (A === "strip") ;else {
          throw new Error("Internal ZodObject error: invalid unknownKeys value.");
        }
      } else {
        let A = this._def.catchall;
        for (let l of c) {
          let p = a.data[l];
          s.push({
            key: {
              status: "valid",
              value: l
            },
            value: A._parse(new Qu(a, p, a.path, l)),
            alwaysSet: l in a.data
          });
        }
      }
      if (a.common.async) {
        return Promise.resolve().then(async () => {
          let A = [];
          for (let l of s) {
            let p = await l.key;
            let g = await l.value;
            A.push({
              key: p,
              value: g,
              alwaysSet: l.alwaysSet
            });
          }
          return A;
        }).then(A => {
          return Hs.mergeObjectSync(t, A);
        });
      } else {
        return Hs.mergeObjectSync(t, s);
      }
    }
    get shape() {
      return this._def.shape();
    }
    strict(e) {
      oa.errToObj;
      return new bo({
        ...this._def,
        unknownKeys: "strict",
        ...(e !== undefined ? {
          errorMap: (n, t) => {
            var a;
            var r;
            let s = ((r = (a = this._def).errorMap) === null || r === undefined ? undefined : r.call(a, n, t).message) ?? t.defaultError;
            if (n.code === "unrecognized_keys") {
              return {
                message: oa.errToObj(e).message ?? s
              };
            }
            return {
              message: s
            };
          }
        } : {})
      });
    }
    strip() {
      return new bo({
        ...this._def,
        unknownKeys: "strip"
      });
    }
    passthrough() {
      return new bo({
        ...this._def,
        unknownKeys: "passthrough"
      });
    }
    extend(e) {
      return new bo({
        ...this._def,
        shape: () => ({
          ...this._def.shape(),
          ...e
        })
      });
    }
    merge(e) {
      return new bo({
        unknownKeys: e._def.unknownKeys,
        catchall: e._def.catchall,
        shape: () => ({
          ...this._def.shape(),
          ...e._def.shape()
        }),
        typeName: ka.ZodObject
      });
    }
    setKey(e, n) {
      return this.augment({
        [e]: n
      });
    }
    catchall(e) {
      return new bo({
        ...this._def,
        catchall: e
      });
    }
    pick(e) {
      let n = {};
      Fi.objectKeys(e).forEach(t => {
        if (e[t] && this.shape[t]) {
          n[t] = this.shape[t];
        }
      });
      return new bo({
        ...this._def,
        shape: () => n
      });
    }
    omit(e) {
      let n = {};
      Fi.objectKeys(this.shape).forEach(t => {
        if (!e[t]) {
          n[t] = this.shape[t];
        }
      });
      return new bo({
        ...this._def,
        shape: () => n
      });
    }
    deepPartial() {
      return vL(this);
    }
    partial(e) {
      let n = {};
      Fi.objectKeys(this.shape).forEach(t => {
        let a = this.shape[t];
        if (e && !e[t]) {
          n[t] = a;
        } else {
          n[t] = a.optional();
        }
      });
      return new bo({
        ...this._def,
        shape: () => n
      });
    }
    required(e) {
      let n = {};
      Fi.objectKeys(this.shape).forEach(t => {
        if (e && !e[t]) {
          n[t] = this.shape[t];
        } else {
          let r = this.shape[t];
          while (r instanceof Eu) {
            r = r._def.innerType;
          }
          n[t] = r;
        }
      });
      return new bo({
        ...this._def,
        shape: () => n
      });
    }
    keyof() {
      return Q7e(Fi.objectKeys(this.shape));
    }
  };
  bo.create = (e, n) => {
    return new bo({
      shape: () => e,
      unknownKeys: "strip",
      catchall: Jd.create(),
      typeName: ka.ZodObject,
      ...Ka(n)
    });
  };
  bo.strictCreate = (e, n) => {
    return new bo({
      shape: () => e,
      unknownKeys: "strict",
      catchall: Jd.create(),
      typeName: ka.ZodObject,
      ...Ka(n)
    });
  };
  bo.lazycreate = (e, n) => {
    return new bo({
      shape: e,
      unknownKeys: "strip",
      catchall: Jd.create(),
      typeName: ka.ZodObject,
      ...Ka(n)
    });
  };
  ML = class ML extends Xa {
    _parse(e) {
      let {
        ctx: n
      } = this._processInputParams(e);
      let t = this._def.options;
      function a(r) {
        for (let c of r) {
          if (c.result.status === "valid") {
            return c.result;
          }
        }
        for (let c of r) {
          if (c.result.status === "dirty") {
            n.common.issues.push(...c.ctx.common.issues);
            return c.result;
          }
        }
        let o = r.map(c => new Ul(c.ctx.common.issues));
        Lt(n, {
          code: st.invalid_union,
          unionErrors: o
        });
        return Ia;
      }
      if (n.common.async) {
        return Promise.all(t.map(async r => {
          let o = {
            ...n,
            common: {
              ...n.common,
              issues: []
            },
            parent: null
          };
          return {
            result: await r._parseAsync({
              data: n.data,
              path: n.path,
              parent: o
            }),
            ctx: o
          };
        })).then(a);
      } else {
        let r = undefined;
        let o = [];
        for (let s of t) {
          let A = {
            ...n,
            common: {
              ...n.common,
              issues: []
            },
            parent: null
          };
          let l = s._parseSync({
            data: n.data,
            path: n.path,
            parent: A
          });
          if (l.status === "valid") {
            return l;
          } else if (l.status === "dirty" && !r) {
            r = {
              result: l,
              ctx: A
            };
          }
          if (A.common.issues.length) {
            o.push(A.common.issues);
          }
        }
        if (r) {
          n.common.issues.push(...r.ctx.common.issues);
          return r.result;
        }
        let c = o.map(s => new Ul(s));
        Lt(n, {
          code: st.invalid_union,
          unionErrors: c
        });
        return Ia;
      }
    }
    get options() {
      return this._def.options;
    }
  };
  ML.create = (e, n) => {
    return new ML({
      options: e,
      typeName: ka.ZodUnion,
      ...Ka(n)
    });
  };
  cue = class cue extends Xa {
    _parse(e) {
      let {
        ctx: n
      } = this._processInputParams(e);
      if (n.parsedType !== Rt.object) {
        Lt(n, {
          code: st.invalid_type,
          expected: Rt.object,
          received: n.parsedType
        });
        return Ia;
      }
      let t = this.discriminator;
      let a = n.data[t];
      let r = this.optionsMap.get(a);
      if (!r) {
        Lt(n, {
          code: st.invalid_union_discriminator,
          options: Array.from(this.optionsMap.keys()),
          path: [t]
        });
        return Ia;
      }
      if (n.common.async) {
        return r._parseAsync({
          data: n.data,
          path: n.path,
          parent: n
        });
      } else {
        return r._parseSync({
          data: n.data,
          path: n.path,
          parent: n
        });
      }
    }
    get discriminator() {
      return this._def.discriminator;
    }
    get options() {
      return this._def.options;
    }
    get optionsMap() {
      return this._def.optionsMap;
    }
    static create(e, n, t) {
      let a = new Map();
      for (let r of n) {
        let o = df(r.shape[e]);
        if (!o.length) {
          throw new Error(`A discriminator value for key \`${e}\` could not be extracted from all schema options`);
        }
        for (let c of o) {
          if (a.has(c)) {
            throw new Error(`Discriminator property ${String(e)} has duplicate value ${String(c)}`);
          }
          a.set(c, r);
        }
      }
      return new cue({
        typeName: ka.ZodDiscriminatedUnion,
        discriminator: e,
        options: n,
        optionsMap: a,
        ...Ka(t)
      });
    }
  };
  qL = class qL extends Xa {
    _parse(e) {
      let {
        status: n,
        ctx: t
      } = this._processInputParams(e);
      let a = (r, o) => {
        if (tQe(r) || tQe(o)) {
          return Ia;
        }
        let c = iQe(r.value, o.value);
        if (!c.valid) {
          Lt(t, {
            code: st.invalid_intersection_types
          });
          return Ia;
        }
        if (aQe(r) || aQe(o)) {
          n.dirty();
        }
        return {
          status: n.value,
          value: c.data
        };
      };
      if (t.common.async) {
        return Promise.all([this._def.left._parseAsync({
          data: t.data,
          path: t.path,
          parent: t
        }), this._def.right._parseAsync({
          data: t.data,
          path: t.path,
          parent: t
        })]).then(([r, o]) => a(r, o));
      } else {
        return a(this._def.left._parseSync({
          data: t.data,
          path: t.path,
          parent: t
        }), this._def.right._parseSync({
          data: t.data,
          path: t.path,
          parent: t
        }));
      }
    }
  };
  qL.create = (e, n, t) => {
    return new qL({
      left: e,
      right: n,
      typeName: ka.ZodIntersection,
      ...Ka(t)
    });
  };
  Kd = class Kd extends Xa {
    _parse(e) {
      let {
        status: n,
        ctx: t
      } = this._processInputParams(e);
      if (t.parsedType !== Rt.array) {
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.array,
          received: t.parsedType
        });
        return Ia;
      }
      if (t.data.length < this._def.items.length) {
        Lt(t, {
          code: st.too_small,
          minimum: this._def.items.length,
          inclusive: true,
          exact: false,
          type: "array"
        });
        return Ia;
      }
      if (!this._def.rest && t.data.length > this._def.items.length) {
        Lt(t, {
          code: st.too_big,
          maximum: this._def.items.length,
          inclusive: true,
          exact: false,
          type: "array"
        });
        n.dirty();
      }
      let r = [...t.data].map((o, c) => {
        let s = this._def.items[c] || this._def.rest;
        if (!s) {
          return null;
        }
        return s._parse(new Qu(t, o, t.path, c));
      }).filter(o => !!o);
      if (t.common.async) {
        return Promise.all(r).then(o => {
          return Hs.mergeArray(n, o);
        });
      } else {
        return Hs.mergeArray(n, r);
      }
    }
    get items() {
      return this._def.items;
    }
    rest(e) {
      return new Kd({
        ...this._def,
        rest: e
      });
    }
  };
  Kd.create = (e, n) => {
    if (!Array.isArray(e)) {
      throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
    }
    return new Kd({
      items: e,
      typeName: ka.ZodTuple,
      rest: null,
      ...Ka(n)
    });
  };
  eee = class eee extends Xa {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      let {
        status: n,
        ctx: t
      } = this._processInputParams(e);
      if (t.parsedType !== Rt.object) {
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.object,
          received: t.parsedType
        });
        return Ia;
      }
      let a = [];
      let r = this._def.keyType;
      let o = this._def.valueType;
      for (let c in t.data) {
        a.push({
          key: r._parse(new Qu(t, c, t.path, c)),
          value: o._parse(new Qu(t, t.data[c], t.path, c)),
          alwaysSet: c in t.data
        });
      }
      if (t.common.async) {
        return Hs.mergeObjectAsync(n, a);
      } else {
        return Hs.mergeObjectSync(n, a);
      }
    }
    get element() {
      return this._def.valueType;
    }
    static create(e, n, t) {
      if (n instanceof Xa) {
        return new eee({
          keyType: e,
          valueType: n,
          typeName: ka.ZodRecord,
          ...Ka(t)
        });
      }
      return new eee({
        keyType: Cu.create(),
        valueType: e,
        typeName: ka.ZodRecord,
        ...Ka(n)
      });
    }
  };
  nee = class nee extends Xa {
    get keySchema() {
      return this._def.keyType;
    }
    get valueSchema() {
      return this._def.valueType;
    }
    _parse(e) {
      let {
        status: n,
        ctx: t
      } = this._processInputParams(e);
      if (t.parsedType !== Rt.map) {
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.map,
          received: t.parsedType
        });
        return Ia;
      }
      let a = this._def.keyType;
      let r = this._def.valueType;
      let o = [...t.data.entries()].map(([c, s], A) => {
        return {
          key: a._parse(new Qu(t, c, t.path, [A, "key"])),
          value: r._parse(new Qu(t, s, t.path, [A, "value"]))
        };
      });
      if (t.common.async) {
        let c = new Map();
        return Promise.resolve().then(async () => {
          for (let s of o) {
            let A = await s.key;
            let l = await s.value;
            if (A.status === "aborted" || l.status === "aborted") {
              return Ia;
            }
            if (A.status === "dirty" || l.status === "dirty") {
              n.dirty();
            }
            c.set(A.value, l.value);
          }
          return {
            status: n.value,
            value: c
          };
        });
      } else {
        let c = new Map();
        for (let s of o) {
          let {
            key: A,
            value: l
          } = s;
          if (A.status === "aborted" || l.status === "aborted") {
            return Ia;
          }
          if (A.status === "dirty" || l.status === "dirty") {
            n.dirty();
          }
          c.set(A.value, l.value);
        }
        return {
          status: n.value,
          value: c
        };
      }
    }
  };
  nee.create = (e, n, t) => {
    return new nee({
      valueType: n,
      keyType: e,
      typeName: ka.ZodMap,
      ...Ka(t)
    });
  };
  Tk = class Tk extends Xa {
    _parse(e) {
      let {
        status: n,
        ctx: t
      } = this._processInputParams(e);
      if (t.parsedType !== Rt.set) {
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.set,
          received: t.parsedType
        });
        return Ia;
      }
      let a = this._def;
      if (a.minSize !== null) {
        if (t.data.size < a.minSize.value) {
          Lt(t, {
            code: st.too_small,
            minimum: a.minSize.value,
            type: "set",
            inclusive: true,
            exact: false,
            message: a.minSize.message
          });
          n.dirty();
        }
      }
      if (a.maxSize !== null) {
        if (t.data.size > a.maxSize.value) {
          Lt(t, {
            code: st.too_big,
            maximum: a.maxSize.value,
            type: "set",
            inclusive: true,
            exact: false,
            message: a.maxSize.message
          });
          n.dirty();
        }
      }
      let r = this._def.valueType;
      function o(s) {
        let A = new Set();
        for (let l of s) {
          if (l.status === "aborted") {
            return Ia;
          }
          if (l.status === "dirty") {
            n.dirty();
          }
          A.add(l.value);
        }
        return {
          status: n.value,
          value: A
        };
      }
      let c = [...t.data.values()].map((s, A) => r._parse(new Qu(t, s, t.path, A)));
      if (t.common.async) {
        return Promise.all(c).then(s => o(s));
      } else {
        return o(c);
      }
    }
    min(e, n) {
      return new Tk({
        ...this._def,
        minSize: {
          value: e,
          message: oa.toString(n)
        }
      });
    }
    max(e, n) {
      return new Tk({
        ...this._def,
        maxSize: {
          value: e,
          message: oa.toString(n)
        }
      });
    }
    size(e, n) {
      return this.min(e, n).max(e, n);
    }
    nonempty(e) {
      return this.min(1, e);
    }
  };
  Tk.create = (e, n) => {
    return new Tk({
      valueType: e,
      minSize: null,
      maxSize: null,
      typeName: ka.ZodSet,
      ...Ka(n)
    });
  };
  FL = class FL extends Xa {
    constructor() {
      super(...arguments);
      this.validate = this.implement;
    }
    _parse(e) {
      let {
        ctx: n
      } = this._processInputParams(e);
      if (n.parsedType !== Rt.function) {
        Lt(n, {
          code: st.invalid_type,
          expected: Rt.function,
          received: n.parsedType
        });
        return Ia;
      }
      function t(c, s) {
        return rue({
          data: c,
          path: n.path,
          errorMaps: [n.common.contextualErrorMap, n.schemaErrorMap, iue(), $L].filter(A => A),
          issueData: {
            code: st.invalid_arguments,
            argumentsError: s
          }
        });
      }
      function a(c, s) {
        return rue({
          data: c,
          path: n.path,
          errorMaps: [n.common.contextualErrorMap, n.schemaErrorMap, iue(), $L].filter(A => A),
          issueData: {
            code: st.invalid_return_type,
            returnTypeError: s
          }
        });
      }
      let r = {
        errorMap: n.common.contextualErrorMap
      };
      let o = n.data;
      if (this._def.returns instanceof Wk) {
        let c = this;
        return bA(async function (...s) {
          let A = new Ul([]);
          let l = await c._def.args.parseAsync(s, r).catch(b => {
            A.addIssue(t(s, b));
            throw A;
          });
          let p = await Reflect.apply(o, this, l);
          return await c._def.returns._def.type.parseAsync(p, r).catch(b => {
            A.addIssue(a(p, b));
            throw A;
          });
        });
      } else {
        let c = this;
        return bA(function (...s) {
          let A = c._def.args.safeParse(s, r);
          if (!A.success) {
            throw new Ul([t(s, A.error)]);
          }
          let l = Reflect.apply(o, this, A.data);
          let p = c._def.returns.safeParse(l, r);
          if (!p.success) {
            throw new Ul([a(l, p.error)]);
          }
          return p.data;
        });
      }
    }
    parameters() {
      return this._def.args;
    }
    returnType() {
      return this._def.returns;
    }
    args(...e) {
      return new FL({
        ...this._def,
        args: Kd.create(e).rest(jw.create())
      });
    }
    returns(e) {
      return new FL({
        ...this._def,
        returns: e
      });
    }
    implement(e) {
      return this.parse(e);
    }
    strictImplement(e) {
      return this.parse(e);
    }
    static create(e, n, t) {
      return new FL({
        args: e ? e : Kd.create([]).rest(jw.create()),
        returns: n || jw.create(),
        typeName: ka.ZodFunction,
        ...Ka(t)
      });
    }
  };
  jL = class jL extends Xa {
    get schema() {
      return this._def.getter();
    }
    _parse(e) {
      let {
        ctx: n
      } = this._processInputParams(e);
      return this._def.getter()._parse({
        data: n.data,
        path: n.path,
        parent: n
      });
    }
  };
  jL.create = (e, n) => {
    return new jL({
      getter: e,
      typeName: ka.ZodLazy,
      ...Ka(n)
    });
  };
  UL = class UL extends Xa {
    _parse(e) {
      if (e.data !== this._def.value) {
        let n = this._getOrReturnCtx(e);
        Lt(n, {
          received: n.data,
          code: st.invalid_literal,
          expected: this._def.value
        });
        return Ia;
      }
      return {
        status: "valid",
        value: e.data
      };
    }
    get value() {
      return this._def.value;
    }
  };
  UL.create = (e, n) => {
    return new UL({
      value: e,
      typeName: ka.ZodLiteral,
      ...Ka(n)
    });
  };
  zw = class zw extends Xa {
    constructor() {
      super(...arguments);
      PV.set(this, undefined);
    }
    _parse(e) {
      if (typeof e.data !== "string") {
        let n = this._getOrReturnCtx(e);
        let t = this._def.values;
        Lt(n, {
          expected: Fi.joinValues(t),
          received: n.parsedType,
          code: st.invalid_type
        });
        return Ia;
      }
      if (!oue(this, PV, "f")) {
        _7e(this, PV, new Set(this._def.values), "f");
      }
      if (!oue(this, PV, "f").has(e.data)) {
        let n = this._getOrReturnCtx(e);
        let t = this._def.values;
        Lt(n, {
          received: n.data,
          code: st.invalid_enum_value,
          options: t
        });
        return Ia;
      }
      return bA(e.data);
    }
    get options() {
      return this._def.values;
    }
    get enum() {
      let e = {};
      for (let n of this._def.values) {
        e[n] = n;
      }
      return e;
    }
    get Values() {
      let e = {};
      for (let n of this._def.values) {
        e[n] = n;
      }
      return e;
    }
    get Enum() {
      let e = {};
      for (let n of this._def.values) {
        e[n] = n;
      }
      return e;
    }
    extract(e, n = this._def) {
      return zw.create(e, {
        ...this._def,
        ...n
      });
    }
    exclude(e, n = this._def) {
      return zw.create(this.options.filter(t => !e.includes(t)), {
        ...this._def,
        ...n
      });
    }
  };
  PV = new WeakMap();
  zw.create = Q7e;
  SL = class SL extends Xa {
    constructor() {
      super(...arguments);
      TV.set(this, undefined);
    }
    _parse(e) {
      let n = Fi.getValidEnumValues(this._def.values);
      let t = this._getOrReturnCtx(e);
      if (t.parsedType !== Rt.string && t.parsedType !== Rt.number) {
        let a = Fi.objectValues(n);
        Lt(t, {
          expected: Fi.joinValues(a),
          received: t.parsedType,
          code: st.invalid_type
        });
        return Ia;
      }
      if (!oue(this, TV, "f")) {
        _7e(this, TV, new Set(Fi.getValidEnumValues(this._def.values)), "f");
      }
      if (!oue(this, TV, "f").has(e.data)) {
        let a = Fi.objectValues(n);
        Lt(t, {
          received: t.data,
          code: st.invalid_enum_value,
          options: a
        });
        return Ia;
      }
      return bA(e.data);
    }
    get enum() {
      return this._def.values;
    }
  };
  TV = new WeakMap();
  SL.create = (e, n) => {
    return new SL({
      values: e,
      typeName: ka.ZodNativeEnum,
      ...Ka(n)
    });
  };
  Wk = class Wk extends Xa {
    unwrap() {
      return this._def.type;
    }
    _parse(e) {
      let {
        ctx: n
      } = this._processInputParams(e);
      if (n.parsedType !== Rt.promise && n.common.async === false) {
        Lt(n, {
          code: st.invalid_type,
          expected: Rt.promise,
          received: n.parsedType
        });
        return Ia;
      }
      let t = n.parsedType === Rt.promise ? n.data : Promise.resolve(n.data);
      return bA(t.then(a => {
        return this._def.type.parseAsync(a, {
          path: n.path,
          errorMap: n.common.contextualErrorMap
        });
      }));
    }
  };
  Wk.create = (e, n) => {
    return new Wk({
      type: e,
      typeName: ka.ZodPromise,
      ...Ka(n)
    });
  };
  Op = class Op extends Xa {
    innerType() {
      return this._def.schema;
    }
    sourceType() {
      if (this._def.schema._def.typeName === ka.ZodEffects) {
        return this._def.schema.sourceType();
      } else {
        return this._def.schema;
      }
    }
    _parse(e) {
      let {
        status: n,
        ctx: t
      } = this._processInputParams(e);
      let a = this._def.effect || null;
      let r = {
        addIssue: o => {
          Lt(t, o);
          if (o.fatal) {
            n.abort();
          } else {
            n.dirty();
          }
        },
        get path() {
          return t.path;
        }
      };
      r.addIssue = r.addIssue.bind(r);
      if (a.type === "preprocess") {
        let o = a.transform(t.data, r);
        if (t.common.async) {
          return Promise.resolve(o).then(async c => {
            if (n.value === "aborted") {
              return Ia;
            }
            let s = await this._def.schema._parseAsync({
              data: c,
              path: t.path,
              parent: t
            });
            if (s.status === "aborted") {
              return Ia;
            }
            if (s.status === "dirty") {
              return DL(s.value);
            }
            if (n.value === "dirty") {
              return DL(s.value);
            }
            return s;
          });
        } else {
          if (n.value === "aborted") {
            return Ia;
          }
          let c = this._def.schema._parseSync({
            data: o,
            path: t.path,
            parent: t
          });
          if (c.status === "aborted") {
            return Ia;
          }
          if (c.status === "dirty") {
            return DL(c.value);
          }
          if (n.value === "dirty") {
            return DL(c.value);
          }
          return c;
        }
      }
      if (a.type === "refinement") {
        let o = c => {
          let s = a.refinement(c, r);
          if (t.common.async) {
            return Promise.resolve(s);
          }
          if (s instanceof Promise) {
            throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
          }
          return c;
        };
        if (t.common.async === false) {
          let c = this._def.schema._parseSync({
            data: t.data,
            path: t.path,
            parent: t
          });
          if (c.status === "aborted") {
            return Ia;
          }
          if (c.status === "dirty") {
            n.dirty();
          }
          o(c.value);
          return {
            status: n.value,
            value: c.value
          };
        } else {
          return this._def.schema._parseAsync({
            data: t.data,
            path: t.path,
            parent: t
          }).then(c => {
            if (c.status === "aborted") {
              return Ia;
            }
            if (c.status === "dirty") {
              n.dirty();
            }
            return o(c.value).then(() => {
              return {
                status: n.value,
                value: c.value
              };
            });
          });
        }
      }
      if (a.type === "transform") {
        if (t.common.async === false) {
          let o = this._def.schema._parseSync({
            data: t.data,
            path: t.path,
            parent: t
          });
          if (!Jk(o)) {
            return o;
          }
          let c = a.transform(o.value, r);
          if (c instanceof Promise) {
            throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
          }
          return {
            status: n.value,
            value: c
          };
        } else {
          return this._def.schema._parseAsync({
            data: t.data,
            path: t.path,
            parent: t
          }).then(o => {
            if (!Jk(o)) {
              return o;
            }
            return Promise.resolve(a.transform(o.value, r)).then(c => ({
              status: n.value,
              value: c
            }));
          });
        }
      }
      Fi.assertNever(a);
    }
  };
  Op.create = (e, n, t) => {
    return new Op({
      schema: e,
      typeName: ka.ZodEffects,
      effect: n,
      ...Ka(t)
    });
  };
  Op.createWithPreprocess = (e, n, t) => {
    return new Op({
      schema: n,
      effect: {
        type: "preprocess",
        transform: e
      },
      typeName: ka.ZodEffects,
      ...Ka(t)
    });
  };
  Eu = class Eu extends Xa {
    _parse(e) {
      if (this._getType(e) === Rt.undefined) {
        return bA(undefined);
      }
      return this._def.innerType._parse(e);
    }
    unwrap() {
      return this._def.innerType;
    }
  };
  Eu.create = (e, n) => {
    return new Eu({
      innerType: e,
      typeName: ka.ZodOptional,
      ...Ka(n)
    });
  };
  bf = class bf extends Xa {
    _parse(e) {
      if (this._getType(e) === Rt.null) {
        return bA(null);
      }
      return this._def.innerType._parse(e);
    }
    unwrap() {
      return this._def.innerType;
    }
  };
  bf.create = (e, n) => {
    return new bf({
      innerType: e,
      typeName: ka.ZodNullable,
      ...Ka(n)
    });
  };
  zL = class zL extends Xa {
    _parse(e) {
      let {
        ctx: n
      } = this._processInputParams(e);
      let t = n.data;
      if (n.parsedType === Rt.undefined) {
        t = this._def.defaultValue();
      }
      return this._def.innerType._parse({
        data: t,
        path: n.path,
        parent: n
      });
    }
    removeDefault() {
      return this._def.innerType;
    }
  };
  zL.create = (e, n) => {
    return new zL({
      innerType: e,
      typeName: ka.ZodDefault,
      defaultValue: typeof n.default === "function" ? n.default : () => n.default,
      ...Ka(n)
    });
  };
  RL = class RL extends Xa {
    _parse(e) {
      let {
        ctx: n
      } = this._processInputParams(e);
      let t = {
        ...n,
        common: {
          ...n.common,
          issues: []
        }
      };
      let a = this._def.innerType._parse({
        data: t.data,
        path: t.path,
        parent: {
          ...t
        }
      });
      if (WV(a)) {
        return a.then(r => {
          return {
            status: "valid",
            value: r.status === "valid" ? r.value : this._def.catchValue({
              get error() {
                return new Ul(t.common.issues);
              },
              input: t.data
            })
          };
        });
      } else {
        return {
          status: "valid",
          value: a.status === "valid" ? a.value : this._def.catchValue({
            get error() {
              return new Ul(t.common.issues);
            },
            input: t.data
          })
        };
      }
    }
    removeCatch() {
      return this._def.innerType;
    }
  };
  RL.create = (e, n) => {
    return new RL({
      innerType: e,
      typeName: ka.ZodCatch,
      catchValue: typeof n.catch === "function" ? n.catch : () => n.catch,
      ...Ka(n)
    });
  };
  tee = class tee extends Xa {
    _parse(e) {
      if (this._getType(e) !== Rt.nan) {
        let t = this._getOrReturnCtx(e);
        Lt(t, {
          code: st.invalid_type,
          expected: Rt.nan,
          received: t.parsedType
        });
        return Ia;
      }
      return {
        status: "valid",
        value: e.data
      };
    }
  };
  tee.create = e => {
    return new tee({
      typeName: ka.ZodNaN,
      ...Ka(e)
    });
  };
  zLn = Symbol("zod_brand");
  sue = class sue extends Xa {
    _parse(e) {
      let {
        ctx: n
      } = this._processInputParams(e);
      let t = n.data;
      return this._def.type._parse({
        data: t,
        path: n.path,
        parent: n
      });
    }
    unwrap() {
      return this._def.type;
    }
  };
  aee = class aee extends Xa {
    _parse(e) {
      let {
        status: n,
        ctx: t
      } = this._processInputParams(e);
      if (t.common.async) {
        return (async () => {
          let r = await this._def.in._parseAsync({
            data: t.data,
            path: t.path,
            parent: t
          });
          if (r.status === "aborted") {
            return Ia;
          }
          if (r.status === "dirty") {
            n.dirty();
            return DL(r.value);
          } else {
            return this._def.out._parseAsync({
              data: r.value,
              path: t.path,
              parent: t
            });
          }
        })();
      } else {
        let a = this._def.in._parseSync({
          data: t.data,
          path: t.path,
          parent: t
        });
        if (a.status === "aborted") {
          return Ia;
        }
        if (a.status === "dirty") {
          n.dirty();
          return {
            status: "dirty",
            value: a.value
          };
        } else {
          return this._def.out._parseSync({
            data: a.value,
            path: t.path,
            parent: t
          });
        }
      }
    }
    static create(e, n) {
      return new aee({
        in: e,
        out: n,
        typeName: ka.ZodPipeline
      });
    }
  };
  HL = class HL extends Xa {
    _parse(e) {
      let n = this._def.innerType._parse(e);
      let t = a => {
        if (Jk(a)) {
          a.value = Object.freeze(a.value);
        }
        return a;
      };
      if (WV(n)) {
        return n.then(a => t(a));
      } else {
        return t(n);
      }
    }
    unwrap() {
      return this._def.innerType;
    }
  };
  HL.create = (e, n) => {
    return new HL({
      innerType: e,
      typeName: ka.ZodReadonly,
      ...Ka(n)
    });
  };
  RLn = {
    object: bo.lazycreate
  };
  (function (e) {
    e.ZodString = "ZodString";
    e.ZodNumber = "ZodNumber";
    e.ZodNaN = "ZodNaN";
    e.ZodBigInt = "ZodBigInt";
    e.ZodBoolean = "ZodBoolean";
    e.ZodDate = "ZodDate";
    e.ZodSymbol = "ZodSymbol";
    e.ZodUndefined = "ZodUndefined";
    e.ZodNull = "ZodNull";
    e.ZodAny = "ZodAny";
    e.ZodUnknown = "ZodUnknown";
    e.ZodNever = "ZodNever";
    e.ZodVoid = "ZodVoid";
    e.ZodArray = "ZodArray";
    e.ZodObject = "ZodObject";
    e.ZodUnion = "ZodUnion";
    e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion";
    e.ZodIntersection = "ZodIntersection";
    e.ZodTuple = "ZodTuple";
    e.ZodRecord = "ZodRecord";
    e.ZodMap = "ZodMap";
    e.ZodSet = "ZodSet";
    e.ZodFunction = "ZodFunction";
    e.ZodLazy = "ZodLazy";
    e.ZodLiteral = "ZodLiteral";
    e.ZodEnum = "ZodEnum";
    e.ZodEffects = "ZodEffects";
    e.ZodNativeEnum = "ZodNativeEnum";
    e.ZodOptional = "ZodOptional";
    e.ZodNullable = "ZodNullable";
    e.ZodDefault = "ZodDefault";
    e.ZodCatch = "ZodCatch";
    e.ZodPromise = "ZodPromise";
    e.ZodBranded = "ZodBranded";
    e.ZodPipeline = "ZodPipeline";
    e.ZodReadonly = "ZodReadonly";
  })(ka ||= {});
  x7e = Cu.create;
  v7e = Uw.create;
  YLn = tee.create;
  OLn = Sw.create;
  D7e = NL.create;
  ZLn = Kk.create;
  JLn = XV.create;
  KLn = GL.create;
  PLn = LL.create;
  TLn = Pk.create;
  WLn = jw.create;
  XLn = Jd.create;
  VLn = VV.create;
  eMn = ku.create;
  nMn = bo.create;
  tMn = bo.strictCreate;
  aMn = ML.create;
  iMn = cue.create;
  rMn = qL.create;
  oMn = Kd.create;
  cMn = eee.create;
  sMn = nee.create;
  AMn = Tk.create;
  lMn = FL.create;
  pMn = jL.create;
  mMn = UL.create;
  uMn = zw.create;
  dMn = SL.create;
  gMn = Wk.create;
  w7e = Op.create;
  bMn = Eu.create;
  fMn = bf.create;
  hMn = Op.createWithPreprocess;
  yMn = aee.create;
  CMn = {
    string: e => Cu.create({
      ...e,
      coerce: true
    }),
    number: e => Uw.create({
      ...e,
      coerce: true
    }),
    boolean: e => NL.create({
      ...e,
      coerce: true
    }),
    bigint: e => Sw.create({
      ...e,
      coerce: true
    }),
    date: e => Kk.create({
      ...e,
      coerce: true
    })
  };
  kMn = Ia;
  $ = Object.freeze({
    __proto__: null,
    defaultErrorMap: $L,
    setErrorMap: hLn,
    getErrorMap: iue,
    makeIssue: rue,
    EMPTY_PATH: yLn,
    addIssueToContext: Lt,
    ParseStatus: Hs,
    INVALID: Ia,
    DIRTY: DL,
    OK: bA,
    isAborted: tQe,
    isDirty: aQe,
    isValid: Jk,
    isAsync: WV,
    get util() {
      return Fi;
    },
    get objectUtil() {
      return nQe;
    },
    ZodParsedType: Rt,
    getParsedType: gf,
    ZodType: Xa,
    datetimeRegex: E7e,
    ZodString: Cu,
    ZodNumber: Uw,
    ZodBigInt: Sw,
    ZodBoolean: NL,
    ZodDate: Kk,
    ZodSymbol: XV,
    ZodUndefined: GL,
    ZodNull: LL,
    ZodAny: Pk,
    ZodUnknown: jw,
    ZodNever: Jd,
    ZodVoid: VV,
    ZodArray: ku,
    ZodObject: bo,
    ZodUnion: ML,
    ZodDiscriminatedUnion: cue,
    ZodIntersection: qL,
    ZodTuple: Kd,
    ZodRecord: eee,
    ZodMap: nee,
    ZodSet: Tk,
    ZodFunction: FL,
    ZodLazy: jL,
    ZodLiteral: UL,
    ZodEnum: zw,
    ZodNativeEnum: SL,
    ZodPromise: Wk,
    ZodEffects: Op,
    ZodTransformer: Op,
    ZodOptional: Eu,
    ZodNullable: bf,
    ZodDefault: zL,
    ZodCatch: RL,
    ZodNaN: tee,
    BRAND: zLn,
    ZodBranded: sue,
    ZodPipeline: aee,
    ZodReadonly: HL,
    custom: I7e,
    Schema: Xa,
    ZodSchema: Xa,
    late: RLn,
    get ZodFirstPartyTypeKind() {
      return ka;
    },
    coerce: CMn,
    any: TLn,
    array: eMn,
    bigint: OLn,
    boolean: D7e,
    date: ZLn,
    discriminatedUnion: iMn,
    effect: w7e,
    enum: uMn,
    function: lMn,
    instanceof: HLn,
    intersection: rMn,
    lazy: pMn,
    literal: mMn,
    map: sMn,
    nan: YLn,
    nativeEnum: dMn,
    never: XLn,
    null: PLn,
    nullable: fMn,
    number: v7e,
    object: nMn,
    oboolean: _Mn,
    onumber: BMn,
    optional: bMn,
    ostring: wMn,
    pipeline: yMn,
    preprocess: hMn,
    promise: gMn,
    record: cMn,
    set: AMn,
    strictObject: tMn,
    string: x7e,
    symbol: JLn,
    transformer: w7e,
    tuple: oMn,
    undefined: KLn,
    union: aMn,
    unknown: WLn,
    void: VLn,
    NEVER: kMn,
    ZodIssueCode: st,
    quotelessJson: fLn,
    ZodError: Ul
  });
});
