var Odn = he((lwe, Ydn) => {
  (function (e, n) {
    if (typeof lwe === "object" && typeof Ydn !== "undefined") {
      n(lwe);
    } else if (typeof define === "function" && define.amd) {
      define(["exports"], n);
    } else {
      n(e.awaitToJs = {});
    }
  })(lwe, function (e) {
    function n(t, a) {
      return t.then(function (r) {
        return [null, r];
      }).catch(function (r) {
        if (a) {
          Object.assign(r, a);
        }
        return [r, undefined];
      });
    }
    e.to = n;
    e.default = n;
    Object.defineProperty(e, "__esModule", {
      value: true
    });
  });
});
import { promises as Zdn } from "fs";
import { existsSync as Pdn } from "fs";
var Jdn;
var Kdn;
var Tdn = G(() => {
  Jdn = Zdn.readFile;
  Kdn = Zdn.writeFile;
});
