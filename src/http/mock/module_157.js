var XKe = he((Dzt, WKe) => {
  var {
    Transform: SYn
  } = wn("node:stream");
  var {
    Console: zYn
  } = wn("node:console");
  var RYn = process.versions.icu ? "✅" : "Y ";
  var HYn = process.versions.icu ? "❌" : "N ";
  WKe.exports = class e {
    constructor({
      disableColors: n
    } = {}) {
      this.transform = new SYn({
        transform(t, a, r) {
          r(null, t);
        }
      });
      this.logger = new zYn({
        stdout: this.transform,
        inspectOptions: {
          colors: !n && !process.env.CI
        }
      });
    }
    format(n) {
      let t = n.map(({
        method: a,
        path: r,
        data: {
          statusCode: o
        },
        persist: c,
        times: s,
        timesInvoked: A,
        origin: l
      }) => ({
        Method: a,
        Origin: l,
        Path: r,
        "Status code": o,
        Persistent: c ? RYn : HYn,
        Invocations: A,
        Remaining: c ? Infinity : s - A
      }));
      this.logger.table(t);
      return this.transform.read().toString();
    }
  };
});
