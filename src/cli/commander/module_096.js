var Aue = he(LMn => {
  var {
    InvalidArgumentError: NMn
  } = iee();
  class j7e {
    constructor(e, n) {
      this.description = n || "";
      this.variadic = false;
      this.parseArg = undefined;
      this.defaultValue = undefined;
      this.defaultValueDescription = undefined;
      this.argChoices = undefined;
      switch (e[0]) {
        case "<":
          this.required = true;
          this._name = e.slice(1, -1);
          break;
        case "[":
          this.required = false;
          this._name = e.slice(1, -1);
          break;
        default:
          this.required = true;
          this._name = e;
          break;
      }
      if (this._name.length > 3 && this._name.slice(-3) === "...") {
        this.variadic = true;
        this._name = this._name.slice(0, -3);
      }
    }
    name() {
      return this._name;
    }
    _concatValue(e, n) {
      if (n === this.defaultValue || !Array.isArray(n)) {
        return [e];
      }
      return n.concat(e);
    }
    default(e, n) {
      this.defaultValue = e;
      this.defaultValueDescription = n;
      return this;
    }
    argParser(e) {
      this.parseArg = e;
      return this;
    }
    choices(e) {
      this.argChoices = e.slice();
      this.parseArg = (n, t) => {
        if (!this.argChoices.includes(n)) {
          throw new NMn(`Allowed choices are ${this.argChoices.join(", ")}.`);
        }
        if (this.variadic) {
          return this._concatValue(n, t);
        }
        return n;
      };
      return this;
    }
    argRequired() {
      this.required = true;
      return this;
    }
    argOptional() {
      this.required = false;
      return this;
    }
  }
  function GMn(e) {
    let n = e.name() + (e.variadic === true ? "..." : "");
    if (e.required) {
      return "<" + n + ">";
    } else {
      return "[" + n + "]";
    }
  }
  LMn.Argument = j7e;
  LMn.humanReadableArgName = GMn;
});
