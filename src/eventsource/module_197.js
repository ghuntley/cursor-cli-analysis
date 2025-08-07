var lve = he((b7t, lXe) => {
  function hTn(e) {
    return e.indexOf("\0") === -1;
  }
  function yTn(e) {
    if (e.length === 0) {
      return false;
    }
    for (let n = 0; n < e.length; n++) {
      if (e.charCodeAt(n) < 48 || e.charCodeAt(n) > 57) {
        return false;
      }
    }
    return true;
  }
  function wTn(e) {
    return new Promise(n => {
      setTimeout(n, e).unref();
    });
  }
  lXe.exports = {
    isValidLastEventId: hTn,
    isASCIINumber: yTn,
    delay: wTn
  };
});
