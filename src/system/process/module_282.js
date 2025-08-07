var Ocn = he((vea, Ycn) => {
  var Rcn = wn("path");
  var kot = Ucn();
  var Eot = zcn();
  function Hcn(e, n) {
    let t = e.options.env || process.env;
    let a = process.cwd();
    let r = e.options.cwd != null;
    let o = r && process.chdir !== undefined && !process.chdir.disabled;
    if (o) {
      try {
        process.chdir(e.options.cwd);
      } catch (s) {}
    }
    let c;
    try {
      c = kot.sync(e.command, {
        path: t[Eot({
          env: t
        })],
        pathExt: n ? Rcn.delimiter : undefined
      });
    } catch (s) {} finally {
      if (o) {
        process.chdir(a);
      }
    }
    if (c) {
      c = Rcn.resolve(r ? e.options.cwd : "", c);
    }
    return c;
  }
  function Qot(e) {
    return Hcn(e) || Hcn(e, true);
  }
  Ycn.exports = Qot;
});
