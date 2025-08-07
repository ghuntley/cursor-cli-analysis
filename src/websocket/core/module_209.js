var mT = he((EKt, pfe) => {
  var {
    isUtf8: ynn
  } = wn("buffer");
  var {
    hasBlob: net
  } = hy();
  var tet = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0];
  function aet(e) {
    return e >= 1000 && e <= 1014 && e !== 1004 && e !== 1005 && e !== 1006 || e >= 3000 && e <= 4999;
  }
  function t1e(e) {
    let n = e.length;
    let t = 0;
    while (t < n) {
      if ((e[t] & 128) === 0) {
        t++;
      } else if ((e[t] & 224) === 192) {
        if (t + 1 === n || (e[t + 1] & 192) !== 128 || (e[t] & 254) === 192) {
          return false;
        }
        t += 2;
      } else if ((e[t] & 240) === 224) {
        if (t + 2 >= n || (e[t + 1] & 192) !== 128 || (e[t + 2] & 192) !== 128 || e[t] === 224 && (e[t + 1] & 224) === 128 || e[t] === 237 && (e[t + 1] & 224) === 160) {
          return false;
        }
        t += 3;
      } else if ((e[t] & 248) === 240) {
        if (t + 3 >= n || (e[t + 1] & 192) !== 128 || (e[t + 2] & 192) !== 128 || (e[t + 3] & 192) !== 128 || e[t] === 240 && (e[t + 1] & 240) === 128 || e[t] === 244 && e[t + 1] > 143 || e[t] > 244) {
          return false;
        }
        t += 4;
      } else {
        return false;
      }
    }
    return true;
  }
  function iet(e) {
    return net && typeof e === "object" && typeof e.arrayBuffer === "function" && typeof e.type === "string" && typeof e.stream === "function" && (e[Symbol.toStringTag] === "Blob" || e[Symbol.toStringTag] === "File");
  }
  pfe.exports = {
    isBlob: iet,
    isValidStatusCode: aet,
    isValidUTF8: t1e,
    tokenChars: tet
  };
  if (ynn) {
    pfe.exports.isValidUTF8 = function (e) {
      if (e.length < 24) {
        return t1e(e);
      } else {
        return ynn(e);
      }
    };
  } else if (!process.env.WS_NO_UTF_8_VALIDATE) {
    try {
      let e = (() => {
        throw new Error("Cannot require module utf-8-validate");
      })();
      pfe.exports.isValidUTF8 = function (n) {
        if (n.length < 32) {
          return t1e(n);
        } else {
          return e(n);
        }
      };
    } catch (e) {}
  }
});
