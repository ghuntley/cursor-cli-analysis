var apn = he((Paa, Nye) => {
  var tpn = tpn || function (e) {
    return Buffer.from(e).toString("base64");
  };
  function tpt(e) {
    var n = this;
    var t = Math.round;
    var a = Math.floor;
    var r = new Array(64);
    var o = new Array(64);
    var c = new Array(64);
    var s = new Array(64);
    var A;
    var l;
    var p;
    var g;
    var b = new Array(65535);
    var f = new Array(65535);
    var h = new Array(64);
    var y = new Array(64);
    var w = [];
    var C = 0;
    var Q = 7;
    var I = new Array(64);
    var M = new Array(64);
    var v = new Array(64);
    var F = new Array(256);
    var E = new Array(2048);
    var z;
    var U = [0, 1, 5, 6, 14, 15, 27, 28, 2, 4, 7, 13, 16, 26, 29, 42, 3, 8, 12, 17, 25, 30, 41, 43, 9, 11, 18, 24, 31, 40, 44, 53, 10, 19, 23, 32, 39, 45, 52, 54, 20, 22, 33, 38, 46, 51, 55, 60, 21, 34, 37, 47, 50, 56, 59, 61, 35, 36, 48, 49, 57, 58, 62, 63];
    var Z = [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
    var Y = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    var O = [0, 0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 125];
    var H = [1, 2, 3, 0, 4, 17, 5, 18, 33, 49, 65, 6, 19, 81, 97, 7, 34, 113, 20, 50, 129, 145, 161, 8, 35, 66, 177, 193, 21, 82, 209, 240, 36, 51, 98, 114, 130, 9, 10, 22, 23, 24, 25, 26, 37, 38, 39, 40, 41, 42, 52, 53, 54, 55, 56, 57, 58, 67, 68, 69, 70, 71, 72, 73, 74, 83, 84, 85, 86, 87, 88, 89, 90, 99, 100, 101, 102, 103, 104, 105, 106, 115, 116, 117, 118, 119, 120, 121, 122, 131, 132, 133, 134, 135, 136, 137, 138, 146, 147, 148, 149, 150, 151, 152, 153, 154, 162, 163, 164, 165, 166, 167, 168, 169, 170, 178, 179, 180, 181, 182, 183, 184, 185, 186, 194, 195, 196, 197, 198, 199, 200, 201, 202, 210, 211, 212, 213, 214, 215, 216, 217, 218, 225, 226, 227, 228, 229, 230, 231, 232, 233, 234, 241, 242, 243, 244, 245, 246, 247, 248, 249, 250];
    var j = [0, 0, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
    var R = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    var V = [0, 0, 2, 1, 2, 4, 4, 3, 4, 7, 5, 4, 4, 0, 1, 2, 119];
    var oe = [0, 1, 2, 3, 17, 4, 5, 33, 49, 6, 18, 65, 81, 7, 97, 113, 19, 34, 50, 129, 8, 20, 66, 145, 161, 177, 193, 9, 35, 51, 82, 240, 21, 98, 114, 209, 10, 22, 36, 52, 225, 37, 241, 23, 24, 25, 26, 38, 39, 40, 41, 42, 53, 54, 55, 56, 57, 58, 67, 68, 69, 70, 71, 72, 73, 74, 83, 84, 85, 86, 87, 88, 89, 90, 99, 100, 101, 102, 103, 104, 105, 106, 115, 116, 117, 118, 119, 120, 121, 122, 130, 131, 132, 133, 134, 135, 136, 137, 138, 146, 147, 148, 149, 150, 151, 152, 153, 154, 162, 163, 164, 165, 166, 167, 168, 169, 170, 178, 179, 180, 181, 182, 183, 184, 185, 186, 194, 195, 196, 197, 198, 199, 200, 201, 202, 210, 211, 212, 213, 214, 215, 216, 217, 218, 226, 227, 228, 229, 230, 231, 232, 233, 234, 242, 243, 244, 245, 246, 247, 248, 249, 250];
    function te(De) {
      var ze = [16, 11, 10, 16, 24, 40, 51, 61, 12, 12, 14, 19, 26, 58, 60, 55, 14, 13, 16, 24, 40, 57, 69, 56, 14, 17, 22, 29, 51, 87, 80, 62, 18, 22, 37, 56, 68, 109, 103, 77, 24, 35, 55, 64, 81, 104, 113, 92, 49, 64, 78, 87, 103, 121, 120, 101, 72, 92, 95, 98, 112, 100, 103, 99];
      for (var je = 0; je < 64; je++) {
        var Je = a((ze[je] * De + 50) / 100);
        if (Je < 1) {
          Je = 1;
        } else if (Je > 255) {
          Je = 255;
        }
        r[U[je]] = Je;
      }
      var pn = [17, 18, 24, 47, 99, 99, 99, 99, 18, 21, 26, 66, 99, 99, 99, 99, 24, 26, 56, 99, 99, 99, 99, 99, 47, 66, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99, 99];
      for (var sn = 0; sn < 64; sn++) {
        var Qn = a((pn[sn] * De + 50) / 100);
        if (Qn < 1) {
          Qn = 1;
        } else if (Qn > 255) {
          Qn = 255;
        }
        o[U[sn]] = Qn;
      }
      var Gn = [1, 1.387039845, 1.306562965, 1.175875602, 1, 0.785694958, 0.5411961, 0.275899379];
      var On = 0;
      for (var Pn = 0; Pn < 8; Pn++) {
        for (var Bn = 0; Bn < 8; Bn++) {
          c[On] = 1 / (r[U[On]] * Gn[Pn] * Gn[Bn] * 8);
          s[On] = 1 / (o[U[On]] * Gn[Pn] * Gn[Bn] * 8);
          On++;
        }
      }
    }
    function de(De, ze) {
      var je = 0;
      var Je = 0;
      var pn = new Array();
      for (var sn = 1; sn <= 16; sn++) {
        for (var Qn = 1; Qn <= De[sn]; Qn++) {
          pn[ze[Je]] = [];
          pn[ze[Je]][0] = je;
          pn[ze[Je]][1] = sn;
          Je++;
          je++;
        }
        je *= 2;
      }
      return pn;
    }
    function Ne() {
      A = de(Z, Y);
      l = de(j, R);
      p = de(O, H);
      g = de(V, oe);
    }
    function me() {
      var De = 1;
      var ze = 2;
      for (var je = 1; je <= 15; je++) {
        for (var Je = De; Je < ze; Je++) {
          f[32767 + Je] = je;
          b[32767 + Je] = [];
          b[32767 + Je][1] = je;
          b[32767 + Je][0] = Je;
        }
        for (var pn = -(ze - 1); pn <= -De; pn++) {
          f[32767 + pn] = je;
          b[32767 + pn] = [];
          b[32767 + pn][1] = je;
          b[32767 + pn][0] = ze - 1 + pn;
        }
        De <<= 1;
        ze <<= 1;
      }
    }
    function be() {
      for (var De = 0; De < 256; De++) {
        E[De] = De * 19595;
        E[De + 256 >> 0] = De * 38470;
        E[De + 512 >> 0] = De * 7471 + 32768;
        E[De + 768 >> 0] = De * -11059;
        E[De + 1024 >> 0] = De * -21709;
        E[De + 1280 >> 0] = De * 32768 + 8421375;
        E[De + 1536 >> 0] = De * -27439;
        E[De + 1792 >> 0] = De * -5329;
      }
    }
    function ne(De) {
      var ze = De[0];
      var je = De[1] - 1;
      while (je >= 0) {
        if (ze & 1 << je) {
          C |= 1 << Q;
        }
        je--;
        Q--;
        if (Q < 0) {
          if (C == 255) {
            T(255);
            T(0);
          } else {
            T(C);
          }
          Q = 7;
          C = 0;
        }
      }
    }
    function T(De) {
      w.push(De);
    }
    function ee(De) {
      T(De >> 8 & 255);
      T(De & 255);
    }
    function Ge(De, ze) {
      var je;
      var Je;
      var pn;
      var sn;
      var Qn;
      var Gn;
      var On;
      var Pn;
      var Bn = 0;
      var se;
      var Me = 8;
      var Ye = 64;
      for (se = 0; se < Me; ++se) {
        je = De[Bn];
        Je = De[Bn + 1];
        pn = De[Bn + 2];
        sn = De[Bn + 3];
        Qn = De[Bn + 4];
        Gn = De[Bn + 5];
        On = De[Bn + 6];
        Pn = De[Bn + 7];
        var Ze = je + Pn;
        var yn = je - Pn;
        var In = Je + On;
        var nn = Je - On;
        var tn = pn + Gn;
        var Mn = pn - Gn;
        var $n = sn + Qn;
        var Ln = sn - Qn;
        var fn = Ze + $n;
        var gn = Ze - $n;
        var Cn = In + tn;
        var jn = In - tn;
        De[Bn] = fn + Cn;
        De[Bn + 4] = fn - Cn;
        var It = (jn + gn) * 0.707106781;
        De[Bn + 2] = gn + It;
        De[Bn + 6] = gn - It;
        fn = Ln + Mn;
        Cn = Mn + nn;
        jn = nn + yn;
        var sa = (fn - jn) * 0.382683433;
        var Mt = fn * 0.5411961 + sa;
        var Aa = jn * 1.306562965 + sa;
        var di = Cn * 0.707106781;
        var un = yn + di;
        var pe = yn - di;
        De[Bn + 5] = pe + Mt;
        De[Bn + 3] = pe - Mt;
        De[Bn + 1] = un + Aa;
        De[Bn + 7] = un - Aa;
        Bn += 8;
      }
      Bn = 0;
      for (se = 0; se < Me; ++se) {
        je = De[Bn];
        Je = De[Bn + 8];
        pn = De[Bn + 16];
        sn = De[Bn + 24];
        Qn = De[Bn + 32];
        Gn = De[Bn + 40];
        On = De[Bn + 48];
        Pn = De[Bn + 56];
        var We = je + Pn;
        var Xe = je - Pn;
        var J = Je + On;
        var q = Je - On;
        var fe = pn + Gn;
        var Fe = pn - Gn;
        var cn = sn + Qn;
        var Hn = sn - Qn;
        var Xn = We + cn;
        var jt = We - cn;
        var ra = J + fe;
        var _a = J - fe;
        De[Bn] = Xn + ra;
        De[Bn + 32] = Xn - ra;
        var Bt = (_a + jt) * 0.707106781;
        De[Bn + 16] = jt + Bt;
        De[Bn + 48] = jt - Bt;
        Xn = Hn + Fe;
        ra = Fe + q;
        _a = q + Xe;
        var da = (Xn - _a) * 0.382683433;
        var Ua = Xn * 0.5411961 + da;
        var na = _a * 1.306562965 + da;
        var Na = ra * 0.707106781;
        var gi = Xe + Na;
        var Ya = Xe - Na;
        De[Bn + 40] = Ya + Ua;
        De[Bn + 24] = Ya - Ua;
        De[Bn + 8] = gi + na;
        De[Bn + 56] = gi - na;
        Bn++;
      }
      var or;
      for (se = 0; se < Ye; ++se) {
        or = De[se] * ze[se];
        h[se] = or > 0 ? or + 0.5 | 0 : or - 0.5 | 0;
      }
      return h;
    }
    function Le() {
      ee(65504);
      ee(16);
      T(74);
      T(70);
      T(73);
      T(70);
      T(0);
      T(1);
      T(1);
      T(0);
      ee(1);
      ee(1);
      T(0);
      T(0);
    }
    function qe(De) {
      if (!De) {
        return;
      }
      ee(65505);
      if (De[0] === 69 && De[1] === 120 && De[2] === 105 && De[3] === 102) {
        ee(De.length + 2);
      } else {
        ee(De.length + 5 + 2);
        T(69);
        T(120);
        T(105);
        T(102);
        T(0);
      }
      for (var ze = 0; ze < De.length; ze++) {
        T(De[ze]);
      }
    }
    function _e(De, ze) {
      ee(65472);
      ee(17);
      T(8);
      ee(ze);
      ee(De);
      T(3);
      T(1);
      T(17);
      T(0);
      T(2);
      T(17);
      T(1);
      T(3);
      T(17);
      T(1);
    }
    function we() {
      ee(65499);
      ee(132);
      T(0);
      for (var De = 0; De < 64; De++) {
        T(r[De]);
      }
      T(1);
      for (var ze = 0; ze < 64; ze++) {
        T(o[ze]);
      }
    }
    function ge() {
      ee(65476);
      ee(418);
      T(0);
      for (var De = 0; De < 16; De++) {
        T(Z[De + 1]);
      }
      for (var ze = 0; ze <= 11; ze++) {
        T(Y[ze]);
      }
      T(16);
      for (var je = 0; je < 16; je++) {
        T(O[je + 1]);
      }
      for (var Je = 0; Je <= 161; Je++) {
        T(H[Je]);
      }
      T(1);
      for (var pn = 0; pn < 16; pn++) {
        T(j[pn + 1]);
      }
      for (var sn = 0; sn <= 11; sn++) {
        T(R[sn]);
      }
      T(17);
      for (var Qn = 0; Qn < 16; Qn++) {
        T(V[Qn + 1]);
      }
      for (var Gn = 0; Gn <= 161; Gn++) {
        T(oe[Gn]);
      }
    }
    function le(De) {
      if (typeof De === "undefined" || De.constructor !== Array) {
        return;
      }
      De.forEach(ze => {
        if (typeof ze !== "string") {
          return;
        }
        ee(65534);
        var je = ze.length;
        ee(je + 2);
        var Je;
        for (Je = 0; Je < je; Je++) {
          T(ze.charCodeAt(Je));
        }
      });
    }
    function ve() {
      ee(65498);
      ee(12);
      T(3);
      T(1);
      T(0);
      T(2);
      T(17);
      T(3);
      T(17);
      T(0);
      T(63);
      T(0);
    }
    function Be(De, ze, je, Je, pn) {
      var sn = pn[0];
      var Qn = pn[240];
      var Gn;
      var On = 16;
      var Pn = 63;
      var Bn = 64;
      var se = Ge(De, ze);
      for (var Me = 0; Me < Bn; ++Me) {
        y[U[Me]] = se[Me];
      }
      var Ye = y[0] - je;
      je = y[0];
      if (Ye == 0) {
        ne(Je[0]);
      } else {
        Gn = 32767 + Ye;
        ne(Je[f[Gn]]);
        ne(b[Gn]);
      }
      var Ze = 63;
      for (; Ze > 0 && y[Ze] == 0; Ze--);
      if (Ze == 0) {
        ne(sn);
        return je;
      }
      var yn = 1;
      var In;
      while (yn <= Ze) {
        var nn = yn;
        for (; y[yn] == 0 && yn <= Ze; ++yn);
        var tn = yn - nn;
        if (tn >= On) {
          In = tn >> 4;
          for (var Mn = 1; Mn <= In; ++Mn) {
            ne(Qn);
          }
          tn = tn & 15;
        }
        Gn = 32767 + y[yn];
        ne(pn[(tn << 4) + f[Gn]]);
        ne(b[Gn]);
        yn++;
      }
      if (Ze != Pn) {
        ne(sn);
      }
      return je;
    }
    function K() {
      var De = String.fromCharCode;
      for (var ze = 0; ze < 256; ze++) {
        F[ze] = De(ze);
      }
    }
    this.encode = function (De, ze) {
      var je = new Date().getTime();
      if (ze) {
        Ee(ze);
      }
      w = new Array();
      C = 0;
      Q = 7;
      ee(65496);
      Le();
      le(De.comments);
      qe(De.exifBuffer);
      we();
      _e(De.width, De.height);
      ge();
      ve();
      var Je = 0;
      var pn = 0;
      var sn = 0;
      C = 0;
      Q = 7;
      this.encode.displayName = "_encode_";
      var {
        data: Qn,
        width: Gn,
        height: On
      } = De;
      var Pn = Gn * 4;
      var Bn = Gn * 3;
      var se;
      var Me = 0;
      var Ye;
      var Ze;
      var yn;
      var In;
      var nn;
      var tn;
      var Mn;
      var $n;
      while (Me < On) {
        se = 0;
        while (se < Pn) {
          In = Pn * Me + se;
          nn = In;
          tn = -1;
          Mn = 0;
          for ($n = 0; $n < 64; $n++) {
            Mn = $n >> 3;
            tn = ($n & 7) * 4;
            nn = In + Mn * Pn + tn;
            if (Me + Mn >= On) {
              nn -= Pn * (Me + 1 + Mn - On);
            }
            if (se + tn >= Pn) {
              nn -= se + tn - Pn + 4;
            }
            Ye = Qn[nn++];
            Ze = Qn[nn++];
            yn = Qn[nn++];
            I[$n] = (E[Ye] + E[Ze + 256 >> 0] + E[yn + 512 >> 0] >> 16) - 128;
            M[$n] = (E[Ye + 768 >> 0] + E[Ze + 1024 >> 0] + E[yn + 1280 >> 0] >> 16) - 128;
            v[$n] = (E[Ye + 1280 >> 0] + E[Ze + 1536 >> 0] + E[yn + 1792 >> 0] >> 16) - 128;
          }
          Je = Be(I, c, Je, A, p);
          pn = Be(M, s, pn, l, g);
          sn = Be(v, s, sn, l, g);
          se += 32;
        }
        Me += 8;
      }
      if (Q >= 0) {
        var Ln = [];
        Ln[1] = Q + 1;
        Ln[0] = (1 << Q + 1) - 1;
        ne(Ln);
      }
      ee(65497);
      if (typeof Nye === "undefined") {
        return new Uint8Array(w);
      }
      return Buffer.from(w);
      var fn;
      var gn;
    };
    function Ee(De) {
      if (De <= 0) {
        De = 1;
      }
      if (De > 100) {
        De = 100;
      }
      if (z == De) {
        return;
      }
      var ze = 0;
      if (De < 50) {
        ze = Math.floor(5000 / De);
      } else {
        ze = Math.floor(200 - De * 2);
      }
      te(ze);
      z = De;
    }
    function Ke() {
      var De = new Date().getTime();
      if (!e) {
        e = 50;
      }
      K();
      Ne();
      me();
      be();
      Ee(e);
      var ze = new Date().getTime() - De;
    }
    Ke();
  }
  if (typeof Nye !== "undefined") {
    Nye.exports = npn;
  } else if (typeof window !== "undefined") {
    window["jpeg-js"] = window["jpeg-js"] || {};
    window["jpeg-js"].encode = npn;
  }
  function npn(e, n) {
    if (typeof n === "undefined") {
      n = 50;
    }
    var t = new tpt(n);
    var a = t.encode(e, n);
    return {
      data: a,
      width: e.width,
      height: e.height
    };
  }
});
