var ydn = he(fdn => {
  Object.defineProperty(fdn, "__esModule", {
    value: true
  });
  fdn.Deferred = undefined;
  class bdn {
    constructor() {
      this.resolve = () => null;
      this.reject = () => null;
      this.promise = new Promise((e, n) => {
        this.reject = n;
        this.resolve = e;
      });
    }
  }
  fdn.Deferred = bdn;
});
