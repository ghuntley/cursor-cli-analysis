var tsn = he((Nea, nsn) => {
  var Lot = wn("path");
  var Vcn = Ocn();
  var esn = Zcn();
  var Mot = Xcn();
  var qot = process.platform === "win32";
  var jot = /\.(?:com|exe)$/i;
  var Uot = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
  function Sot(e) {
    e.file = Vcn(e);
    let n = e.file && Mot(e.file);
    if (n) {
      e.args.unshift(e.file);
      e.command = n;
      return Vcn(e);
    }
    return e.file;
  }
  function zot(e) {
    if (!qot) {
      return e;
    }
    let n = Sot(e);
    let t = !jot.test(n);
    if (e.options.forceShell || t) {
      let a = Uot.test(n);
      e.command = Lot.normalize(e.command);
      e.command = esn.command(e.command);
      e.args = e.args.map(o => esn.argument(o, a));
      let r = [e.command].concat(e.args).join(" ");
      e.args = ["/d", "/s", "/c", `"${r}"`];
      e.command = process.env.comspec || "cmd.exe";
      e.options.windowsVerbatimArguments = true;
    }
    return e;
  }
  function Rot(e, n, t) {
    if (n && !Array.isArray(n)) {
      t = n;
      n = null;
    }
    n = n ? n.slice(0) : [];
    t = Object.assign({}, t);
    let a = {
      command: e,
      args: n,
      options: t,
      file: undefined,
      original: {
        command: e,
        args: n
      }
    };
    if (t.shell) {
      return a;
    } else {
      return zot(a);
    }
  }
  nsn.exports = Rot;
});
