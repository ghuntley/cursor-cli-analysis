var qdn = he(xbt => {
  xbt.stringToBytes = e => [...e].map(n => n.charCodeAt(0));
  xbt.tarHeaderChecksumMatches = (e, n = 0) => {
    let t = parseInt(e.toString("utf8", 148, 154).replace(/\0.*$/, "").trim(), 8);
    if (isNaN(t)) {
      return false;
    }
    let a = 256;
    for (let r = n; r < n + 148; r++) {
      a += e[r];
    }
    for (let r = n + 156; r < n + 512; r++) {
      a += e[r];
    }
    return t === a;
  };
  xbt.uint32SyncSafeToken = {
    get: (e, n) => {
      return e[n + 3] & 127 | e[n + 2] << 7 | e[n + 1] << 14 | e[n] << 21;
    },
    len: 4
  };
});
