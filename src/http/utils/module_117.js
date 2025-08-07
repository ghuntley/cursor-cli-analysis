var UYe = he(qYe => {
  Object.defineProperty(qYe, "__esModule", {
    value: true
  });
  qYe.enumToMap = undefined;
  function UUn(e, n = [], t = []) {
    let o = (n?.length ?? 0) === 0;
    let c = (t?.length ?? 0) === 0;
    return Object.fromEntries(Object.entries(e).filter(([, s]) => {
      return typeof s === "number" && (o || n.includes(s)) && (c || !t.includes(s));
    }));
  }
  qYe.enumToMap = UUn;
});
