var Rie = he((wzt, HJe) => {
  var {
    addAbortListener: Q5n
  } = za();
  var {
    RequestAbortedError: I5n
  } = hi();
  var S5 = Symbol("kListener");
  var tb = Symbol("kSignal");
  function zJe(e) {
    if (e.abort) {
      e.abort(e[tb]?.reason);
    } else {
      e.reason = e[tb]?.reason ?? new I5n();
    }
    RJe(e);
  }
  function x5n(e, n) {
    e.reason = null;
    e[tb] = null;
    e[S5] = null;
    if (!n) {
      return;
    }
    if (n.aborted) {
      zJe(e);
      return;
    }
    e[tb] = n;
    e[S5] = () => {
      zJe(e);
    };
    Q5n(e[tb], e[S5]);
  }
  function RJe(e) {
    if (!e[tb]) {
      return;
    }
    if ("removeEventListener" in e[tb]) {
      e[tb].removeEventListener("abort", e[S5]);
    } else {
      e[tb].removeListener("abort", e[S5]);
    }
    e[tb] = null;
    e[S5] = null;
  }
  HJe.exports = {
    addSignal: x5n,
    removeSignal: RJe
  };
});
