var AQe = he(YMn => {
  var {
    InvalidArgumentError: RMn
  } = iee();
  class R7e {
    constructor(e, n) {
      this.flags = e;
      this.description = n || "";
      this.required = e.includes("<");
      this.optional = e.includes("[");
      this.variadic = /\w\.\.\.[>\]]$/.test(e);
      this.mandatory = false;
      let t = HMn(e);
      this.short = t.shortFlag;
      this.long = t.longFlag;
      this.negate = false;
      if (this.long) {
        this.negate = this.long.startsWith("--no-");
      }
      this.defaultValue = undefined;
      this.defaultValueDescription = undefined;
      this.presetArg = undefined;
      this.envVar = undefined;
      this.parseArg = undefined;
      this.hidden = false;
      this.argChoices = undefined;
      this.conflictsWith = [];
      this.implied = undefined;
      this.helpGroupHeading = undefined;
    }
    default(e, n) {
      this.defaultValue = e;
      this.defaultValueDescription = n;
      return this;
    }
    preset(e) {
      this.presetArg = e;
      return this;
    }
    conflicts(e) {
      this.conflictsWith = this.conflictsWith.concat(e);
      return this;
    }
    implies(e) {
      let n = e;
      if (typeof e === "string") {
        n = {
          [e]: true
        };
      }
      this.implied = Object.assign(this.implied || {}, n);
      return this;
    }
    env(e) {
      this.envVar = e;
      return this;
    }
    argParser(e) {
      this.parseArg = e;
      return this;
    }
    makeOptionMandatory(e = true) {
      this.mandatory = !!e;
      return this;
    }
    hideHelp(e = true) {
      this.hidden = !!e;
      return this;
    }
    _concatValue(e, n) {
      if (n === this.defaultValue || !Array.isArray(n)) {
        return [e];
      }
      return n.concat(e);
    }
    choices(e) {
      this.argChoices = e.slice();
      this.parseArg = (n, t) => {
        if (!this.argChoices.includes(n)) {
          throw new RMn(`Allowed choices are ${this.argChoices.join(", ")}.`);
        }
        if (this.variadic) {
          return this._concatValue(n, t);
        }
        return n;
      };
      return this;
    }
    name() {
      if (this.long) {
        return this.long.replace(/^--/, "");
      }
      return this.short.replace(/^-/, "");
    }
    attributeName() {
      if (this.negate) {
        return z7e(this.name().replace(/^no-/, ""));
      }
      return z7e(this.name());
    }
    helpGroup(e) {
      this.helpGroupHeading = e;
      return this;
    }
    is(e) {
      return this.short === e || this.long === e;
    }
    isBoolean() {
      return !this.required && !this.optional && !this.negate;
    }
  }
  class H7e {
    constructor(e) {
      this.positiveOptions = new Map();
      this.negativeOptions = new Map();
      this.dualOptions = new Set();
      e.forEach(n => {
        if (n.negate) {
          this.negativeOptions.set(n.attributeName(), n);
        } else {
          this.positiveOptions.set(n.attributeName(), n);
        }
      });
      this.negativeOptions.forEach((n, t) => {
        if (this.positiveOptions.has(t)) {
          this.dualOptions.add(t);
        }
      });
    }
    valueFromOption(e, n) {
      let t = n.attributeName();
      if (!this.dualOptions.has(t)) {
        return true;
      }
      let a = this.negativeOptions.get(t).presetArg;
      let r = a !== undefined ? a : false;
      return n.negate === (r === e);
    }
  }
  function z7e(e) {
    return e.split("-").reduce((n, t) => {
      return n + t[0].toUpperCase() + t.slice(1);
    });
  }
  function HMn(e) {
    let n;
    let t;
    let a = /^-[^-]$/;
    let r = /^--[^-]/;
    let o = e.split(/[ |,]+/).concat("guard");
    if (a.test(o[0])) {
      n = o.shift();
    }
    if (r.test(o[0])) {
      t = o.shift();
    }
    if (!n && a.test(o[0])) {
      n = o.shift();
    }
    if (!n && r.test(o[0])) {
      n = t;
      t = o.shift();
    }
    if (o[0].startsWith("-")) {
      let c = o[0];
      let s = `option creation failed due to '${c}' in option flags '${e}'`;
      if (/^-[^-][^-]/.test(c)) {
        throw new Error(`${s}
- a short flag is a single dash and a single character
  - either use a single dash and a single character (for a short flag)
  - or use a double dash for a long option (and can have two, like '--ws, --workspace')`);
      }
      if (a.test(c)) {
        throw new Error(`${s}
- too many short flags`);
      }
      if (r.test(c)) {
        throw new Error(`${s}
- too many long flags`);
      }
      throw new Error(`${s}
- unrecognised flag format`);
    }
    if (n === undefined && t === undefined) {
      throw new Error(`option creation failed due to no flags found in '${e}'.`);
    }
    return {
      shortFlag: n,
      longFlag: t
    };
  }
  YMn.Option = R7e;
  YMn.DualOptions = H7e;
});
