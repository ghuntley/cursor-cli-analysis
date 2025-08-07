var Qan = he((FTt, Ean) => {
  var ptt = /[|\\{}()[\]^$+*?.-]/g;
  Ean.exports = e => {
    if (typeof e !== "string") {
      throw new TypeError("Expected a string");
    }
    return e.replace(ptt, "\\$&");
  };
});
