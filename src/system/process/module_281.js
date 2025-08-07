var zcn = he((xea, KFe) => {
  var Scn = (e = {}) => {
    let n = e.env || process.env;
    if ((e.platform || process.platform) !== "win32") {
      return "PATH";
    }
    return Object.keys(n).reverse().find(a => a.toUpperCase() === "PATH") || "Path";
  };
  KFe.exports = Scn;
  KFe.exports.default = Scn;
});
