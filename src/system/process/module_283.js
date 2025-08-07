var Zcn = he((vot, TFe) => {
  var PFe = /([()\][%!^"`<>&|;, *?])/g;
  function Iot(e) {
    e = e.replace(PFe, "^$1");
    return e;
  }
  function xot(e, n) {
    e = `${e}`;
    e = e.replace(/(?=(\\+?)?)\1"/g, "$1$1\\\"");
    e = e.replace(/(?=(\\+?)?)\1$/, "$1$1");
    e = `"${e}"`;
    e = e.replace(PFe, "^$1");
    if (n) {
      e = e.replace(PFe, "^$1");
    }
    return e;
  }
  vot.command = Iot;
  vot.argument = xot;
});
