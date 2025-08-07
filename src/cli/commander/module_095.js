var iee = he(DMn => {
  class cQe extends Error {
    constructor(e, n, t) {
      super(t);
      Error.captureStackTrace(this, this.constructor);
      this.name = this.constructor.name;
      this.code = n;
      this.exitCode = e;
      this.nestedError = undefined;
    }
  }
  class q7e extends cQe {
    constructor(e) {
      super(1, "commander.invalidArgument", e);
      Error.captureStackTrace(this, this.constructor);
      this.name = this.constructor.name;
    }
  }
  DMn.CommanderError = cQe;
  DMn.InvalidArgumentError = q7e;
});
