var Pme = he(vje => {
  Object.defineProperty(vje, "__esModule", {
    value: true
  });
  vje.objectLiteral = vje.typedArray = vje.stringArray = vje.array = vje.func = vje.error = vje.number = vje.string = vje.boolean = undefined;
  function R3n(e) {
    return e === true || e === false;
  }
  vje.boolean = R3n;
  function Ije(e) {
    return typeof e === "string" || e instanceof String;
  }
  vje.string = Ije;
  function H3n(e) {
    return typeof e === "number" || e instanceof Number;
  }
  vje.number = H3n;
  function Y3n(e) {
    return e instanceof Error;
  }
  vje.error = Y3n;
  function O3n(e) {
    return typeof e === "function";
  }
  vje.func = O3n;
  function xje(e) {
    return Array.isArray(e);
  }
  vje.array = xje;
  function Z3n(e) {
    return xje(e) && e.every(n => Ije(n));
  }
  vje.stringArray = Z3n;
  function J3n(e, n) {
    return Array.isArray(e) && e.every(n);
  }
  vje.typedArray = J3n;
  function K3n(e) {
    return e !== null && typeof e === "object";
  }
  vje.objectLiteral = K3n;
});
