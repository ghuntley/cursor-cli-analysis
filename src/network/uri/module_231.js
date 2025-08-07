var yrn = he((uhe, hrn) => {
  (function (e, n) {
    if (typeof uhe === "object" && typeof hrn !== "undefined") {
      n(uhe);
    } else if (typeof define === "function" && define.amd) {
      define(["exports"], n);
    } else {
      n(e.URI = e.URI || {});
    }
  })(uhe, function (e) {
    function n() {
      for (var J = arguments.length, q = Array(J), fe = 0; fe < J; fe++) {
        q[fe] = arguments[fe];
      }
      if (q.length > 1) {
        q[0] = q[0].slice(0, -1);
        var Fe = q.length - 1;
        for (var cn = 1; cn < Fe; ++cn) {
          q[cn] = q[cn].slice(1, -1);
        }
        q[Fe] = q[Fe].slice(1);
        return q.join("");
      } else {
        return q[0];
      }
    }
    function t(J) {
      return "(?:" + J + ")";
    }
    function a(J) {
      if (J === undefined) {
        return "undefined";
      } else if (J === null) {
        return "null";
      } else {
        return Object.prototype.toString.call(J).split(" ").pop().split("]").shift().toLowerCase();
      }
    }
    function r(J) {
      return J.toUpperCase();
    }
    function o(J) {
      if (J !== undefined && J !== null) {
        if (J instanceof Array) {
          return J;
        } else if (typeof J.length !== "number" || J.split || J.setInterval || J.call) {
          return [J];
        } else {
          return Array.prototype.slice.call(J);
        }
      } else {
        return [];
      }
    }
    function c(J, q) {
      var fe = J;
      if (q) {
        for (var Fe in q) {
          fe[Fe] = q[Fe];
        }
      }
      return fe;
    }
    function s(J) {
      var q = "[A-Za-z]";
      var fe = "[\\x0D]";
      var Fe = "[0-9]";
      var cn = "[\\x22]";
      var Hn = n(Fe, "[A-Fa-f]");
      var Xn = "[\\x0A]";
      var jt = "[\\x20]";
      var ra = t(t("%[EFef]" + Hn + "%" + Hn + Hn + "%" + Hn + Hn) + "|" + t("%[89A-Fa-f]" + Hn + "%" + Hn + Hn) + "|" + t("%" + Hn + Hn));
      var _a = "[\\:\\/\\?\\#\\[\\]\\@]";
      var Bt = "[\\!\\$\\&\\'\\(\\)\\*\\+\\,\\;\\=]";
      var da = n(_a, Bt);
      var Ua = J ? "[\\xA0-\\u200D\\u2010-\\u2029\\u202F-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF]" : "[]";
      var na = J ? "[\\uE000-\\uF8FF]" : "[]";
      var Na = n(q, Fe, "[\\-\\.\\_\\~]", Ua);
      var gi = t(q + n(q, Fe, "[\\+\\-\\.]") + "*");
      var Ya = t(t(ra + "|" + n(Na, Bt, "[\\:]")) + "*");
      var or = t(t("25[0-5]") + "|" + t("2[0-4]" + Fe) + "|" + t("1" + Fe + Fe) + "|" + t("[1-9]" + Fe) + "|" + Fe);
      var Ao = t(t("25[0-5]") + "|" + t("2[0-4]" + Fe) + "|" + t("1" + Fe + Fe) + "|" + t("0?[1-9]" + Fe) + "|0?0?" + Fe);
      var Br = t(Ao + "\\." + Ao + "\\." + Ao + "\\." + Ao);
      var Va = t(Hn + "{1,4}");
      var mr = t(t(Va + "\\:" + Va) + "|" + Br);
      var Ci = t(t(Va + "\\:") + "{6}" + mr);
      var $a = t("\\:\\:" + t(Va + "\\:") + "{5}" + mr);
      var ic = t(t(Va) + "?\\:\\:" + t(Va + "\\:") + "{4}" + mr);
      var hn = t(t(t(Va + "\\:") + "{0,1}" + Va) + "?\\:\\:" + t(Va + "\\:") + "{3}" + mr);
      var _n = t(t(t(Va + "\\:") + "{0,2}" + Va) + "?\\:\\:" + t(Va + "\\:") + "{2}" + mr);
      var at = t(t(t(Va + "\\:") + "{0,3}" + Va) + "?\\:\\:" + Va + "\\:" + mr);
      var it = t(t(t(Va + "\\:") + "{0,4}" + Va) + "?\\:\\:" + mr);
      var pt = t(t(t(Va + "\\:") + "{0,5}" + Va) + "?\\:\\:" + Va);
      var gt = t(t(t(Va + "\\:") + "{0,6}" + Va) + "?\\:\\:");
      var ie = t([Ci, $a, ic, hn, _n, at, it, pt, gt].join("|"));
      var ue = t(t(Na + "|" + ra) + "+");
      var ae = t(ie + "\\%25" + ue);
      var ye = t(ie + t("\\%25|\\%(?!" + Hn + "{2})") + ue);
      var Ue = t("[vV]" + Hn + "+\\." + n(Na, Bt, "[\\:]") + "+");
      var mn = t("\\[" + t(ye + "|" + ie + "|" + Ue) + "\\]");
      var An = t(t(ra + "|" + n(Na, Bt)) + "*");
      var an = t(mn + "|" + Br + "(?!" + An + ")|" + An);
      var Dn = t(Fe + "*");
      var Fn = t(t(Ya + "@") + "?" + an + t("\\:" + Dn) + "?");
      var Kn = t(ra + "|" + n(Na, Bt, "[\\:\\@]"));
      var At = t(Kn + "*");
      var kt = t(Kn + "+");
      var ft = t(t(ra + "|" + n(Na, Bt, "[\\@]")) + "+");
      var ct = t(t("\\/" + At) + "*");
      var Pt = t("\\/" + t(kt + ct) + "?");
      var xt = t(ft + ct);
      var St = t(kt + ct);
      var Xt = "(?!" + Kn + ")";
      var oi = t(ct + "|" + Pt + "|" + xt + "|" + St + "|" + Xt);
      var Ni = t(t(Kn + "|" + n("[\\/\\?]", na)) + "*");
      var Gi = t(t(Kn + "|[\\/\\?]") + "*");
      var _t = t(t("\\/\\/" + Fn + ct) + "|" + Pt + "|" + St + "|" + Xt);
      var ur = t(gi + "\\:" + _t + t("\\?" + Ni) + "?" + t("\\#" + Gi) + "?");
      var Qt = t(t("\\/\\/" + Fn + ct) + "|" + Pt + "|" + xt + "|" + Xt);
      var Ma = t(Qt + t("\\?" + Ni) + "?" + t("\\#" + Gi) + "?");
      var dr = t(ur + "|" + Ma);
      var qA = t(gi + "\\:" + _t + t("\\?" + Ni) + "?");
      var lo = "^(" + gi + ")\\:" + t(t("\\/\\/(" + t("(" + Ya + ")@") + "?(" + an + ")" + t("\\:(" + Dn + ")") + "?)") + "?(" + ct + "|" + Pt + "|" + St + "|" + Xt + ")") + t("\\?(" + Ni + ")") + "?" + t("\\#(" + Gi + ")") + "?$";
      var bi = "^(){0}" + t(t("\\/\\/(" + t("(" + Ya + ")@") + "?(" + an + ")" + t("\\:(" + Dn + ")") + "?)") + "?(" + ct + "|" + Pt + "|" + xt + "|" + Xt + ")") + t("\\?(" + Ni + ")") + "?" + t("\\#(" + Gi + ")") + "?$";
      var Lo = "^(" + gi + ")\\:" + t(t("\\/\\/(" + t("(" + Ya + ")@") + "?(" + an + ")" + t("\\:(" + Dn + ")") + "?)") + "?(" + ct + "|" + Pt + "|" + St + "|" + Xt + ")") + t("\\?(" + Ni + ")") + "?$";
      var Fs = "^" + t("\\#(" + Gi + ")") + "?$";
      var cA = "^" + t("(" + Ya + ")@") + "?(" + an + ")" + t("\\:(" + Dn + ")") + "?$";
      return {
        NOT_SCHEME: new RegExp(n("[^]", q, Fe, "[\\+\\-\\.]"), "g"),
        NOT_USERINFO: new RegExp(n("[^\\%\\:]", Na, Bt), "g"),
        NOT_HOST: new RegExp(n("[^\\%\\[\\]\\:]", Na, Bt), "g"),
        NOT_PATH: new RegExp(n("[^\\%\\/\\:\\@]", Na, Bt), "g"),
        NOT_PATH_NOSCHEME: new RegExp(n("[^\\%\\/\\@]", Na, Bt), "g"),
        NOT_QUERY: new RegExp(n("[^\\%]", Na, Bt, "[\\:\\@\\/\\?]", na), "g"),
        NOT_FRAGMENT: new RegExp(n("[^\\%]", Na, Bt, "[\\:\\@\\/\\?]"), "g"),
        ESCAPE: new RegExp(n("[^]", Na, Bt), "g"),
        UNRESERVED: new RegExp(Na, "g"),
        OTHER_CHARS: new RegExp(n("[^\\%]", Na, da), "g"),
        PCT_ENCODED: new RegExp(ra, "g"),
        IPV4ADDRESS: new RegExp("^(" + Br + ")$"),
        IPV6ADDRESS: new RegExp("^\\[?(" + ie + ")" + t(t("\\%25|\\%(?!" + Hn + "{2})") + "(" + ue + ")") + "?\\]?$")
      };
    }
    var A = s(false);
    var l = s(true);
    var p = function () {
      function J(q, fe) {
        var Fe = [];
        var cn = true;
        var Hn = false;
        var Xn = undefined;
        try {
          for (var jt = q[Symbol.iterator](), ra; !(cn = (ra = jt.next()).done); cn = true) {
            Fe.push(ra.value);
            if (fe && Fe.length === fe) {
              break;
            }
          }
        } catch (_a) {
          Hn = true;
          Xn = _a;
        } finally {
          try {
            if (!cn && jt.return) {
              jt.return();
            }
          } finally {
            if (Hn) {
              throw Xn;
            }
          }
        }
        return Fe;
      }
      return function (q, fe) {
        if (Array.isArray(q)) {
          return q;
        } else if (Symbol.iterator in Object(q)) {
          return J(q, fe);
        } else {
          throw new TypeError("Invalid attempt to destructure non-iterable instance");
        }
      };
    }();
    function g(J) {
      if (Array.isArray(J)) {
        for (var q = 0, fe = Array(J.length); q < J.length; q++) {
          fe[q] = J[q];
        }
        return fe;
      } else {
        return Array.from(J);
      }
    }
    var b = 2147483647;
    var f = 36;
    var h = 1;
    var y = 26;
    var w = 38;
    var C = 700;
    var Q = 72;
    var I = 128;
    var M = "-";
    var v = /^xn--/;
    var F = /[^\0-\x7E]/;
    var E = /[\x2E\u3002\uFF0E\uFF61]/g;
    var z = {
      overflow: "Overflow: input needs wider integers to process",
      "not-basic": "Illegal input >= 0x80 (not a basic code point)",
      "invalid-input": "Invalid input"
    };
    var U = f - h;
    var Z = Math.floor;
    var Y = String.fromCharCode;
    function O(J) {
      throw new RangeError(z[J]);
    }
    function H(J, q) {
      var fe = [];
      var Fe = J.length;
      while (Fe--) {
        fe[Fe] = q(J[Fe]);
      }
      return fe;
    }
    function j(J, q) {
      var fe = J.split("@");
      var Fe = "";
      if (fe.length > 1) {
        Fe = fe[0] + "@";
        J = fe[1];
      }
      J = J.replace(E, ".");
      var cn = J.split(".");
      var Hn = H(cn, q).join(".");
      return Fe + Hn;
    }
    function R(J) {
      var q = [];
      var fe = 0;
      var Fe = J.length;
      while (fe < Fe) {
        var cn = J.charCodeAt(fe++);
        if (cn >= 55296 && cn <= 56319 && fe < Fe) {
          var Hn = J.charCodeAt(fe++);
          if ((Hn & 64512) == 56320) {
            q.push(((cn & 1023) << 10) + (Hn & 1023) + 65536);
          } else {
            q.push(cn);
            fe--;
          }
        } else {
          q.push(cn);
        }
      }
      return q;
    }
    var V = function J(q) {
      return String.fromCodePoint.apply(String, g(q));
    };
    var oe = function J(q) {
      if (q - 48 < 10) {
        return q - 22;
      }
      if (q - 65 < 26) {
        return q - 65;
      }
      if (q - 97 < 26) {
        return q - 97;
      }
      return f;
    };
    var te = function J(q, fe) {
      return q + 22 + (q < 26) * 75 - ((fe != 0) << 5);
    };
    var de = function J(q, fe, Fe) {
      var cn = 0;
      q = Fe ? Z(q / C) : q >> 1;
      q += Z(q / fe);
      for (; q > U * y >> 1; cn += f) {
        q = Z(q / U);
      }
      return Z(cn + (U + 1) * q / (q + w));
    };
    var Ne = function J(q) {
      var fe = [];
      var Fe = q.length;
      var cn = 0;
      var Hn = I;
      var Xn = Q;
      var jt = q.lastIndexOf(M);
      if (jt < 0) {
        jt = 0;
      }
      for (var ra = 0; ra < jt; ++ra) {
        if (q.charCodeAt(ra) >= 128) {
          O("not-basic");
        }
        fe.push(q.charCodeAt(ra));
      }
      for (var _a = jt > 0 ? jt + 1 : 0; _a < Fe;) {
        var Bt = cn;
        var da = 1;
        for (var Ua = f;; Ua += f) {
          if (_a >= Fe) {
            O("invalid-input");
          }
          var na = oe(q.charCodeAt(_a++));
          if (na >= f || na > Z((b - cn) / da)) {
            O("overflow");
          }
          cn += na * da;
          var Na = Ua <= Xn ? h : Ua >= Xn + y ? y : Ua - Xn;
          if (na < Na) {
            break;
          }
          var gi = f - Na;
          if (da > Z(b / gi)) {
            O("overflow");
          }
          da *= gi;
        }
        var Ya = fe.length + 1;
        Xn = de(cn - Bt, Ya, Bt == 0);
        if (Z(cn / Ya) > b - Hn) {
          O("overflow");
        }
        Hn += Z(cn / Ya);
        cn %= Ya;
        fe.splice(cn++, 0, Hn);
      }
      return String.fromCodePoint.apply(String, fe);
    };
    var me = function J(q) {
      var fe = [];
      q = R(q);
      var Fe = q.length;
      var cn = I;
      var Hn = 0;
      var Xn = Q;
      var jt = true;
      var ra = false;
      var _a = undefined;
      try {
        for (var Bt = q[Symbol.iterator](), da; !(jt = (da = Bt.next()).done); jt = true) {
          var Ua = da.value;
          if (Ua < 128) {
            fe.push(Y(Ua));
          }
        }
      } catch (ye) {
        ra = true;
        _a = ye;
      } finally {
        try {
          if (!jt && Bt.return) {
            Bt.return();
          }
        } finally {
          if (ra) {
            throw _a;
          }
        }
      }
      var na = fe.length;
      var Na = na;
      if (na) {
        fe.push(M);
      }
      while (Na < Fe) {
        var gi = b;
        var Ya = true;
        var or = false;
        var Ao = undefined;
        try {
          for (var Br = q[Symbol.iterator](), Va; !(Ya = (Va = Br.next()).done); Ya = true) {
            var mr = Va.value;
            if (mr >= cn && mr < gi) {
              gi = mr;
            }
          }
        } catch (ye) {
          or = true;
          Ao = ye;
        } finally {
          try {
            if (!Ya && Br.return) {
              Br.return();
            }
          } finally {
            if (or) {
              throw Ao;
            }
          }
        }
        var Ci = Na + 1;
        if (gi - cn > Z((b - Hn) / Ci)) {
          O("overflow");
        }
        Hn += (gi - cn) * Ci;
        cn = gi;
        var $a = true;
        var ic = false;
        var hn = undefined;
        try {
          for (var _n = q[Symbol.iterator](), at; !($a = (at = _n.next()).done); $a = true) {
            var it = at.value;
            if (it < cn && ++Hn > b) {
              O("overflow");
            }
            if (it == cn) {
              var pt = Hn;
              for (var gt = f;; gt += f) {
                var ie = gt <= Xn ? h : gt >= Xn + y ? y : gt - Xn;
                if (pt < ie) {
                  break;
                }
                var ue = pt - ie;
                var ae = f - ie;
                fe.push(Y(te(ie + ue % ae, 0)));
                pt = Z(ue / ae);
              }
              fe.push(Y(te(pt, 0)));
              Xn = de(Hn, Ci, Na == na);
              Hn = 0;
              ++Na;
            }
          }
        } catch (ye) {
          ic = true;
          hn = ye;
        } finally {
          try {
            if (!$a && _n.return) {
              _n.return();
            }
          } finally {
            if (ic) {
              throw hn;
            }
          }
        }
        ++Hn;
        ++cn;
      }
      return fe.join("");
    };
    var be = function J(q) {
      return j(q, function (fe) {
        if (v.test(fe)) {
          return Ne(fe.slice(4).toLowerCase());
        } else {
          return fe;
        }
      });
    };
    var ne = function J(q) {
      return j(q, function (fe) {
        if (F.test(fe)) {
          return "xn--" + me(fe);
        } else {
          return fe;
        }
      });
    };
    var T = {
      version: "2.1.0",
      ucs2: {
        decode: R,
        encode: V
      },
      decode: Ne,
      encode: me,
      toASCII: ne,
      toUnicode: be
    };
    var ee = {};
    function Ge(J) {
      var q = J.charCodeAt(0);
      var fe = undefined;
      if (q < 16) {
        fe = "%0" + q.toString(16).toUpperCase();
      } else if (q < 128) {
        fe = "%" + q.toString(16).toUpperCase();
      } else if (q < 2048) {
        fe = "%" + (q >> 6 | 192).toString(16).toUpperCase() + "%" + (q & 63 | 128).toString(16).toUpperCase();
      } else {
        fe = "%" + (q >> 12 | 224).toString(16).toUpperCase() + "%" + (q >> 6 & 63 | 128).toString(16).toUpperCase() + "%" + (q & 63 | 128).toString(16).toUpperCase();
      }
      return fe;
    }
    function Le(J) {
      var q = "";
      var fe = 0;
      var Fe = J.length;
      while (fe < Fe) {
        var cn = parseInt(J.substr(fe + 1, 2), 16);
        if (cn < 128) {
          q += String.fromCharCode(cn);
          fe += 3;
        } else if (cn >= 194 && cn < 224) {
          if (Fe - fe >= 6) {
            var Hn = parseInt(J.substr(fe + 4, 2), 16);
            q += String.fromCharCode((cn & 31) << 6 | Hn & 63);
          } else {
            q += J.substr(fe, 6);
          }
          fe += 6;
        } else if (cn >= 224) {
          if (Fe - fe >= 9) {
            var Xn = parseInt(J.substr(fe + 4, 2), 16);
            var jt = parseInt(J.substr(fe + 7, 2), 16);
            q += String.fromCharCode((cn & 15) << 12 | (Xn & 63) << 6 | jt & 63);
          } else {
            q += J.substr(fe, 9);
          }
          fe += 9;
        } else {
          q += J.substr(fe, 3);
          fe += 3;
        }
      }
      return q;
    }
    function qe(J, q) {
      function fe(Fe) {
        var cn = Le(Fe);
        if (!cn.match(q.UNRESERVED)) {
          return Fe;
        } else {
          return cn;
        }
      }
      if (J.scheme) {
        J.scheme = String(J.scheme).replace(q.PCT_ENCODED, fe).toLowerCase().replace(q.NOT_SCHEME, "");
      }
      if (J.userinfo !== undefined) {
        J.userinfo = String(J.userinfo).replace(q.PCT_ENCODED, fe).replace(q.NOT_USERINFO, Ge).replace(q.PCT_ENCODED, r);
      }
      if (J.host !== undefined) {
        J.host = String(J.host).replace(q.PCT_ENCODED, fe).toLowerCase().replace(q.NOT_HOST, Ge).replace(q.PCT_ENCODED, r);
      }
      if (J.path !== undefined) {
        J.path = String(J.path).replace(q.PCT_ENCODED, fe).replace(J.scheme ? q.NOT_PATH : q.NOT_PATH_NOSCHEME, Ge).replace(q.PCT_ENCODED, r);
      }
      if (J.query !== undefined) {
        J.query = String(J.query).replace(q.PCT_ENCODED, fe).replace(q.NOT_QUERY, Ge).replace(q.PCT_ENCODED, r);
      }
      if (J.fragment !== undefined) {
        J.fragment = String(J.fragment).replace(q.PCT_ENCODED, fe).replace(q.NOT_FRAGMENT, Ge).replace(q.PCT_ENCODED, r);
      }
      return J;
    }
    function _e(J) {
      return J.replace(/^0*(.*)/, "$1") || "0";
    }
    function we(J, q) {
      var fe = J.match(q.IPV4ADDRESS) || [];
      var Fe = p(fe, 2);
      var cn = Fe[1];
      if (cn) {
        return cn.split(".").map(_e).join(".");
      } else {
        return J;
      }
    }
    function ge(J, q) {
      var fe = J.match(q.IPV6ADDRESS) || [];
      var Fe = p(fe, 3);
      var cn = Fe[1];
      var Hn = Fe[2];
      if (cn) {
        var Xn = cn.toLowerCase().split("::").reverse();
        var jt = p(Xn, 2);
        var ra = jt[0];
        var _a = jt[1];
        var Bt = _a ? _a.split(":").map(_e) : [];
        var da = ra.split(":").map(_e);
        var Ua = q.IPV4ADDRESS.test(da[da.length - 1]);
        var na = Ua ? 7 : 8;
        var Na = da.length - na;
        var gi = Array(na);
        for (var Ya = 0; Ya < na; ++Ya) {
          gi[Ya] = Bt[Ya] || da[Na + Ya] || "";
        }
        if (Ua) {
          gi[na - 1] = we(gi[na - 1], q);
        }
        var or = gi.reduce(function (Ci, $a, ic) {
          if (!$a || $a === "0") {
            var hn = Ci[Ci.length - 1];
            if (hn && hn.index + hn.length === ic) {
              hn.length++;
            } else {
              Ci.push({
                index: ic,
                length: 1
              });
            }
          }
          return Ci;
        }, []);
        var Ao = or.sort(function (Ci, $a) {
          return $a.length - Ci.length;
        })[0];
        var Br = undefined;
        if (Ao && Ao.length > 1) {
          var Va = gi.slice(0, Ao.index);
          var mr = gi.slice(Ao.index + Ao.length);
          Br = Va.join(":") + "::" + mr.join(":");
        } else {
          Br = gi.join(":");
        }
        if (Hn) {
          Br += "%" + Hn;
        }
        return Br;
      } else {
        return J;
      }
    }
    var le = /^(?:([^:\/?#]+):)?(?:\/\/((?:([^\/?#@]*)@)?(\[[^\/?#\]]+\]|[^\/?#:]*)(?:\:(\d*))?))?([^?#]*)(?:\?([^#]*))?(?:#((?:.|\n|\r)*))?/i;
    var ve = "".match(/(){0}/)[1] === undefined;
    function Be(J, q = {}) {
      var fe = {};
      var Fe = q.iri !== false ? l : A;
      if (q.reference === "suffix") {
        J = (q.scheme ? q.scheme + ":" : "") + "//" + J;
      }
      var cn = J.match(le);
      if (cn) {
        if (ve) {
          fe.scheme = cn[1];
          fe.userinfo = cn[3];
          fe.host = cn[4];
          fe.port = parseInt(cn[5], 10);
          fe.path = cn[6] || "";
          fe.query = cn[7];
          fe.fragment = cn[8];
          if (isNaN(fe.port)) {
            fe.port = cn[5];
          }
        } else {
          fe.scheme = cn[1] || undefined;
          fe.userinfo = J.indexOf("@") !== -1 ? cn[3] : undefined;
          fe.host = J.indexOf("//") !== -1 ? cn[4] : undefined;
          fe.port = parseInt(cn[5], 10);
          fe.path = cn[6] || "";
          fe.query = J.indexOf("?") !== -1 ? cn[7] : undefined;
          fe.fragment = J.indexOf("#") !== -1 ? cn[8] : undefined;
          if (isNaN(fe.port)) {
            fe.port = J.match(/\/\/(?:.|\n)*\:(?:\/|\?|\#|$)/) ? cn[4] : undefined;
          }
        }
        if (fe.host) {
          fe.host = ge(we(fe.host, Fe), Fe);
        }
        if (fe.scheme === undefined && fe.userinfo === undefined && fe.host === undefined && fe.port === undefined && !fe.path && fe.query === undefined) {
          fe.reference = "same-document";
        } else if (fe.scheme === undefined) {
          fe.reference = "relative";
        } else if (fe.fragment === undefined) {
          fe.reference = "absolute";
        } else {
          fe.reference = "uri";
        }
        if (q.reference && q.reference !== "suffix" && q.reference !== fe.reference) {
          fe.error = fe.error || "URI is not a " + q.reference + " reference.";
        }
        var Hn = ee[(q.scheme || fe.scheme || "").toLowerCase()];
        if (!q.unicodeSupport && (!Hn || !Hn.unicodeSupport)) {
          if (fe.host && (q.domainHost || Hn && Hn.domainHost)) {
            try {
              fe.host = T.toASCII(fe.host.replace(Fe.PCT_ENCODED, Le).toLowerCase());
            } catch (Xn) {
              fe.error = fe.error || "Host's domain name can not be converted to ASCII via punycode: " + Xn;
            }
          }
          qe(fe, A);
        } else {
          qe(fe, Fe);
        }
        if (Hn && Hn.parse) {
          Hn.parse(fe, q);
        }
      } else {
        fe.error = fe.error || "URI can not be parsed.";
      }
      return fe;
    }
    function K(J, q) {
      var fe = q.iri !== false ? l : A;
      var Fe = [];
      if (J.userinfo !== undefined) {
        Fe.push(J.userinfo);
        Fe.push("@");
      }
      if (J.host !== undefined) {
        Fe.push(ge(we(String(J.host), fe), fe).replace(fe.IPV6ADDRESS, function (cn, Hn, Xn) {
          return "[" + Hn + (Xn ? "%25" + Xn : "") + "]";
        }));
      }
      if (typeof J.port === "number" || typeof J.port === "string") {
        Fe.push(":");
        Fe.push(String(J.port));
      }
      if (Fe.length) {
        return Fe.join("");
      } else {
        return undefined;
      }
    }
    var Ee = /^\.\.?\//;
    var Ke = /^\/\.(\/|$)/;
    var De = /^\/\.\.(\/|$)/;
    var ze = /^\/?(?:.|\n)*?(?=\/|$)/;
    function je(J) {
      var q = [];
      while (J.length) {
        if (J.match(Ee)) {
          J = J.replace(Ee, "");
        } else if (J.match(Ke)) {
          J = J.replace(Ke, "/");
        } else if (J.match(De)) {
          J = J.replace(De, "/");
          q.pop();
        } else if (J === "." || J === "..") {
          J = "";
        } else {
          var fe = J.match(ze);
          if (fe) {
            var Fe = fe[0];
            J = J.slice(Fe.length);
            q.push(Fe);
          } else {
            throw new Error("Unexpected dot segment condition");
          }
        }
      }
      return q.join("");
    }
    function Je(J, q = {}) {
      var fe = q.iri ? l : A;
      var Fe = [];
      var cn = ee[(q.scheme || J.scheme || "").toLowerCase()];
      if (cn && cn.serialize) {
        cn.serialize(J, q);
      }
      if (J.host) {
        if (fe.IPV6ADDRESS.test(J.host)) ;else if (q.domainHost || cn && cn.domainHost) {
          try {
            J.host = !q.iri ? T.toASCII(J.host.replace(fe.PCT_ENCODED, Le).toLowerCase()) : T.toUnicode(J.host);
          } catch (jt) {
            J.error = J.error || "Host's domain name can not be converted to " + (!q.iri ? "ASCII" : "Unicode") + " via punycode: " + jt;
          }
        }
      }
      qe(J, fe);
      if (q.reference !== "suffix" && J.scheme) {
        Fe.push(J.scheme);
        Fe.push(":");
      }
      var Hn = K(J, q);
      if (Hn !== undefined) {
        if (q.reference !== "suffix") {
          Fe.push("//");
        }
        Fe.push(Hn);
        if (J.path && J.path.charAt(0) !== "/") {
          Fe.push("/");
        }
      }
      if (J.path !== undefined) {
        var Xn = J.path;
        if (!q.absolutePath && (!cn || !cn.absolutePath)) {
          Xn = je(Xn);
        }
        if (Hn === undefined) {
          Xn = Xn.replace(/^\/\//, "/%2F");
        }
        Fe.push(Xn);
      }
      if (J.query !== undefined) {
        Fe.push("?");
        Fe.push(J.query);
      }
      if (J.fragment !== undefined) {
        Fe.push("#");
        Fe.push(J.fragment);
      }
      return Fe.join("");
    }
    function pn(J, q, fe = {}) {
      var Fe = arguments[3];
      var cn = {};
      if (!Fe) {
        J = Be(Je(J, fe), fe);
        q = Be(Je(q, fe), fe);
      }
      fe = fe || {};
      if (!fe.tolerant && q.scheme) {
        cn.scheme = q.scheme;
        cn.userinfo = q.userinfo;
        cn.host = q.host;
        cn.port = q.port;
        cn.path = je(q.path || "");
        cn.query = q.query;
      } else {
        if (q.userinfo !== undefined || q.host !== undefined || q.port !== undefined) {
          cn.userinfo = q.userinfo;
          cn.host = q.host;
          cn.port = q.port;
          cn.path = je(q.path || "");
          cn.query = q.query;
        } else {
          if (!q.path) {
            cn.path = J.path;
            if (q.query !== undefined) {
              cn.query = q.query;
            } else {
              cn.query = J.query;
            }
          } else {
            if (q.path.charAt(0) === "/") {
              cn.path = je(q.path);
            } else {
              if ((J.userinfo !== undefined || J.host !== undefined || J.port !== undefined) && !J.path) {
                cn.path = "/" + q.path;
              } else if (!J.path) {
                cn.path = q.path;
              } else {
                cn.path = J.path.slice(0, J.path.lastIndexOf("/") + 1) + q.path;
              }
              cn.path = je(cn.path);
            }
            cn.query = q.query;
          }
          cn.userinfo = J.userinfo;
          cn.host = J.host;
          cn.port = J.port;
        }
        cn.scheme = J.scheme;
      }
      cn.fragment = q.fragment;
      return cn;
    }
    function sn(J, q, fe) {
      var Fe = c({
        scheme: "null"
      }, fe);
      return Je(pn(Be(J, Fe), Be(q, Fe), Fe, true), Fe);
    }
    function Qn(J, q) {
      if (typeof J === "string") {
        J = Je(Be(J, q), q);
      } else if (a(J) === "object") {
        J = Be(Je(J, q), q);
      }
      return J;
    }
    function Gn(J, q, fe) {
      if (typeof J === "string") {
        J = Je(Be(J, fe), fe);
      } else if (a(J) === "object") {
        J = Je(J, fe);
      }
      if (typeof q === "string") {
        q = Je(Be(q, fe), fe);
      } else if (a(q) === "object") {
        q = Je(q, fe);
      }
      return J === q;
    }
    function On(J, q) {
      return J && J.toString().replace(!q || !q.iri ? A.ESCAPE : l.ESCAPE, Ge);
    }
    function Pn(J, q) {
      return J && J.toString().replace(!q || !q.iri ? A.PCT_ENCODED : l.PCT_ENCODED, Le);
    }
    var Bn = {
      scheme: "http",
      domainHost: true,
      parse: function J(q, fe) {
        if (!q.host) {
          q.error = q.error || "HTTP URIs must have a host.";
        }
        return q;
      },
      serialize: function J(q, fe) {
        var Fe = String(q.scheme).toLowerCase() === "https";
        if (q.port === (Fe ? 443 : 80) || q.port === "") {
          q.port = undefined;
        }
        if (!q.path) {
          q.path = "/";
        }
        return q;
      }
    };
    var se = {
      scheme: "https",
      domainHost: Bn.domainHost,
      parse: Bn.parse,
      serialize: Bn.serialize
    };
    function Me(J) {
      if (typeof J.secure === "boolean") {
        return J.secure;
      } else {
        return String(J.scheme).toLowerCase() === "wss";
      }
    }
    var Ye = {
      scheme: "ws",
      domainHost: true,
      parse: function J(q, fe) {
        var Fe = q;
        Fe.secure = Me(Fe);
        Fe.resourceName = (Fe.path || "/") + (Fe.query ? "?" + Fe.query : "");
        Fe.path = undefined;
        Fe.query = undefined;
        return Fe;
      },
      serialize: function J(q, fe) {
        if (q.port === (Me(q) ? 443 : 80) || q.port === "") {
          q.port = undefined;
        }
        if (typeof q.secure === "boolean") {
          q.scheme = q.secure ? "wss" : "ws";
          q.secure = undefined;
        }
        if (q.resourceName) {
          var Fe = q.resourceName.split("?");
          var cn = p(Fe, 2);
          var Hn = cn[0];
          var Xn = cn[1];
          q.path = Hn && Hn !== "/" ? Hn : undefined;
          q.query = Xn;
          q.resourceName = undefined;
        }
        q.fragment = undefined;
        return q;
      }
    };
    var Ze = {
      scheme: "wss",
      domainHost: Ye.domainHost,
      parse: Ye.parse,
      serialize: Ye.serialize
    };
    var yn = {};
    var In = true;
    var nn = "[A-Za-z0-9\\-\\.\\_\\~" + (In ? "\\xA0-\\u200D\\u2010-\\u2029\\u202F-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFEF" : "") + "]";
    var tn = "[0-9A-Fa-f]";
    var Mn = t(t("%[EFef]" + tn + "%" + tn + tn + "%" + tn + tn) + "|" + t("%[89A-Fa-f]" + tn + "%" + tn + tn) + "|" + t("%" + tn + tn));
    var $n = "[A-Za-z0-9\\!\\$\\%\\'\\*\\+\\-\\^\\_\\`\\{\\|\\}\\~]";
    var Ln = "[\\!\\$\\%\\'\\(\\)\\*\\+\\,\\-\\.0-9\\<\\>A-Z\\x5E-\\x7E]";
    var fn = n(Ln, "[\\\"\\\\]");
    var gn = "[\\!\\$\\'\\(\\)\\*\\+\\,\\;\\:\\@]";
    var Cn = new RegExp(nn, "g");
    var jn = new RegExp(Mn, "g");
    var It = new RegExp(n("[^]", $n, "[\\.]", "[\\\"]", fn), "g");
    var sa = new RegExp(n("[^]", nn, gn), "g");
    var Mt = sa;
    function Aa(J) {
      var q = Le(J);
      if (!q.match(Cn)) {
        return J;
      } else {
        return q;
      }
    }
    var di = {
      scheme: "mailto",
      parse: function J(q, fe) {
        var Fe = q;
        var cn = Fe.to = Fe.path ? Fe.path.split(",") : [];
        Fe.path = undefined;
        if (Fe.query) {
          var Hn = false;
          var Xn = {};
          var jt = Fe.query.split("&");
          for (var ra = 0, _a = jt.length; ra < _a; ++ra) {
            var Bt = jt[ra].split("=");
            switch (Bt[0]) {
              case "to":
                var da = Bt[1].split(",");
                for (var Ua = 0, na = da.length; Ua < na; ++Ua) {
                  cn.push(da[Ua]);
                }
                break;
              case "subject":
                Fe.subject = Pn(Bt[1], fe);
                break;
              case "body":
                Fe.body = Pn(Bt[1], fe);
                break;
              default:
                Hn = true;
                Xn[Pn(Bt[0], fe)] = Pn(Bt[1], fe);
                break;
            }
          }
          if (Hn) {
            Fe.headers = Xn;
          }
        }
        Fe.query = undefined;
        for (var Na = 0, gi = cn.length; Na < gi; ++Na) {
          var Ya = cn[Na].split("@");
          Ya[0] = Pn(Ya[0]);
          if (!fe.unicodeSupport) {
            try {
              Ya[1] = T.toASCII(Pn(Ya[1], fe).toLowerCase());
            } catch (or) {
              Fe.error = Fe.error || "Email address's domain name can not be converted to ASCII via punycode: " + or;
            }
          } else {
            Ya[1] = Pn(Ya[1], fe).toLowerCase();
          }
          cn[Na] = Ya.join("@");
        }
        return Fe;
      },
      serialize: function J(q, fe) {
        var Fe = q;
        var cn = o(q.to);
        if (cn) {
          for (var Hn = 0, Xn = cn.length; Hn < Xn; ++Hn) {
            var jt = String(cn[Hn]);
            var ra = jt.lastIndexOf("@");
            var _a = jt.slice(0, ra).replace(jn, Aa).replace(jn, r).replace(It, Ge);
            var Bt = jt.slice(ra + 1);
            try {
              Bt = !fe.iri ? T.toASCII(Pn(Bt, fe).toLowerCase()) : T.toUnicode(Bt);
            } catch (Na) {
              Fe.error = Fe.error || "Email address's domain name can not be converted to " + (!fe.iri ? "ASCII" : "Unicode") + " via punycode: " + Na;
            }
            cn[Hn] = _a + "@" + Bt;
          }
          Fe.path = cn.join(",");
        }
        var da = q.headers = q.headers || {};
        if (q.subject) {
          da.subject = q.subject;
        }
        if (q.body) {
          da.body = q.body;
        }
        var Ua = [];
        for (var na in da) {
          if (da[na] !== yn[na]) {
            Ua.push(na.replace(jn, Aa).replace(jn, r).replace(sa, Ge) + "=" + da[na].replace(jn, Aa).replace(jn, r).replace(Mt, Ge));
          }
        }
        if (Ua.length) {
          Fe.query = Ua.join("&");
        }
        return Fe;
      }
    };
    var un = /^([^\:]+)\:(.*)/;
    var pe = {
      scheme: "urn",
      parse: function J(q, fe) {
        var Fe = q.path && q.path.match(un);
        var cn = q;
        if (Fe) {
          var Hn = fe.scheme || cn.scheme || "urn";
          var Xn = Fe[1].toLowerCase();
          var jt = Fe[2];
          var ra = Hn + ":" + (fe.nid || Xn);
          var _a = ee[ra];
          cn.nid = Xn;
          cn.nss = jt;
          cn.path = undefined;
          if (_a) {
            cn = _a.parse(cn, fe);
          }
        } else {
          cn.error = cn.error || "URN can not be parsed.";
        }
        return cn;
      },
      serialize: function J(q, fe) {
        var Fe = fe.scheme || q.scheme || "urn";
        var cn = q.nid;
        var Hn = Fe + ":" + (fe.nid || cn);
        var Xn = ee[Hn];
        if (Xn) {
          q = Xn.serialize(q, fe);
        }
        var jt = q;
        var ra = q.nss;
        jt.path = (cn || fe.nid) + ":" + ra;
        return jt;
      }
    };
    var We = /^[0-9A-Fa-f]{8}(?:\-[0-9A-Fa-f]{4}){3}\-[0-9A-Fa-f]{12}$/;
    var Xe = {
      scheme: "urn:uuid",
      parse: function J(q, fe) {
        var Fe = q;
        Fe.uuid = Fe.nss;
        Fe.nss = undefined;
        if (!fe.tolerant && (!Fe.uuid || !Fe.uuid.match(We))) {
          Fe.error = Fe.error || "UUID is not valid.";
        }
        return Fe;
      },
      serialize: function J(q, fe) {
        var Fe = q;
        Fe.nss = (q.uuid || "").toLowerCase();
        return Fe;
      }
    };
    ee[Bn.scheme] = Bn;
    ee[se.scheme] = se;
    ee[Ye.scheme] = Ye;
    ee[Ze.scheme] = Ze;
    ee[di.scheme] = di;
    ee[pe.scheme] = pe;
    ee[Xe.scheme] = Xe;
    e.SCHEMES = ee;
    e.pctEncChar = Ge;
    e.pctDecChars = Le;
    e.parse = Be;
    e.removeDotSegments = je;
    e.serialize = Je;
    e.resolveComponents = pn;
    e.resolve = sn;
    e.normalize = Qn;
    e.equal = Gn;
    e.escapeComponent = On;
    e.unescapeComponent = Pn;
    Object.defineProperty(e, "__esModule", {
      value: true
    });
  });
});
