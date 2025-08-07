var rsn = he((Gea, isn) => {
  var XFe = process.platform === "win32";
  function VFe(e, n) {
    return Object.assign(new Error(`${n} ${e.command} ENOENT`), {
      code: "ENOENT",
      errno: "ENOENT",
      syscall: `${n} ${e.command}`,
      path: e.command,
      spawnargs: e.args
    });
  }
  function Hot(e, n) {
    if (!XFe) {
      return;
    }
    let t = e.emit;
    e.emit = function (a, r) {
      if (a === "exit") {
        let o = asn(r, n);
        if (o) {
          return t.call(e, "error", o);
        }
      }
      return t.apply(e, arguments);
    };
  }
  function asn(e, n) {
    if (XFe && e === 1 && !n.file) {
      return VFe(n.original, "spawn");
    }
    return null;
  }
  function Yot(e, n) {
    if (XFe && e === 1 && !n.file) {
      return VFe(n.original, "spawnSync");
    }
    return null;
  }
  isn.exports = {
    hookChildProcess: Hot,
    verifyENOENT: asn,
    verifyENOENTSync: Yot,
    notFoundError: VFe
  };
});
