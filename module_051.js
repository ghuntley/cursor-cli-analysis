var uL = he(DMe => {
  Object.defineProperty(DMe, "__esModule", {
    value: true
  });
  DMe.stringArray = DMe.array = DMe.func = DMe.error = DMe.number = DMe.string = DMe.boolean = undefined;
  function TNn(e) {
    return e === true || e === false;
  }
  DMe.boolean = TNn;
  function xMe(e) {
    return typeof e === "string" || e instanceof String;
  }
  DMe.string = xMe;
  function WNn(e) {
    return typeof e === "number" || e instanceof Number;
  }
  DMe.number = WNn;
  function XNn(e) {
    return e instanceof Error;
  }
  DMe.error = XNn;
  function VNn(e) {
    return typeof e === "function";
  }
  DMe.func = VNn;
  function vMe(e) {
    return Array.isArray(e);
  }
  DMe.array = vMe;
  function e4n(e) {
    return vMe(e) && e.every(n => xMe(n));
  }
  DMe.stringArray = e4n;
});
