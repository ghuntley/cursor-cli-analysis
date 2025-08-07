var Tcn = he((Fea, Pcn) => {
  var $ot = Kcn();
  Pcn.exports = (e = "") => {
    let n = e.match($ot);
    if (!n) {
      return null;
    }
    let [t, a] = n[0].replace(/#! ?/, "").split(" ");
    let r = t.split("/").pop();
    if (r === "env") {
      return a;
    }
    if (a) {
      return `${r} ${a}`;
    } else {
      return r;
    }
  };
});
