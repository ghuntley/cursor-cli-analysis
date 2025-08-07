var iwe = he(udn => {
  Object.defineProperty(udn, "__esModule", {
    value: true
  });
  udn.EndOfStreamError = udn.defaultMessages = undefined;
  udn.defaultMessages = "End-Of-Stream";
  class mdn extends Error {
    constructor() {
      super(udn.defaultMessages);
    }
  }
  udn.EndOfStreamError = mdn;
});
