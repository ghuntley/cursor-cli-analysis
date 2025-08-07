var Yun = he((zia, p9e) => {
  (function () {
    var e = {};
    if (typeof p9e == "object") {
      p9e.exports = e;
    } else {
      self.UTIF = e;
    }
    var n = Hun();
    function t() {
      if (typeof process == "undefined") {
        console.log.apply(console, arguments);
      }
    }
    (function (a, r) {
      (function () {
        var o = function p() {
          function g(b) {
            this.message = "JPEG error: " + b;
          }
          g.prototype = new Error();
          g.prototype.name = "JpegError";
          g.constructor = g;
          return g;
        }();
        var c = function p() {
          var g = new Uint8Array([0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63]);
          var b = 4017;
          var f = 799;
          var h = 3406;
          var y = 2276;
          var w = 1567;
          var C = 3784;
          var Q = 5793;
          var I = 2896;
          function M(Y) {
            if (Y == null) {
              Y = {};
            }
            if (Y.w == null) {
              Y.w = -1;
            }
            this.V = Y.n;
            this.N = Y.w;
          }
          function v(Y, O) {
            var H = 0;
            var j = [];
            var R;
            var V;
            var oe = 16;
            var te;
            while (oe > 0 && !Y[oe - 1]) {
              oe--;
            }
            j.push({
              children: [],
              index: 0
            });
            var de = j[0];
            for (R = 0; R < oe; R++) {
              for (V = 0; V < Y[R]; V++) {
                de = j.pop();
                de.children[de.index] = O[H];
                while (de.index > 0) {
                  de = j.pop();
                }
                de.index++;
                j.push(de);
                while (j.length <= R) {
                  j.push(te = {
                    children: [],
                    index: 0
                  });
                  de.children[de.index] = te.children;
                  de = te;
                }
                H++;
              }
              if (R + 1 < oe) {
                j.push(te = {
                  children: [],
                  index: 0
                });
                de.children[de.index] = te.children;
                de = te;
              }
            }
            return j[0].children;
          }
          function F(Y, O, H) {
            return ((Y.P + 1) * O + H) * 64;
          }
          function E(Y, O, H, j, R, V, oe, te, de, Ne) {
            if (Ne == null) {
              Ne = false;
            }
            var {
              m: me,
              Z: be
            } = H;
            var ne = O;
            var T = 0;
            var ee = 0;
            var Ge = 0;
            var Le = 0;
            var qe;
            var _e = 0;
            var we;
            var ge;
            var le;
            var ve;
            var Be;
            var K;
            var Ee = 0;
            var Ke;
            var De;
            var ze;
            var je;
            function Je() {
              if (ee > 0) {
                ee--;
                return T >> ee & 1;
              }
              T = Y[O++];
              if (T === 255) {
                var nn = Y[O++];
                if (nn) {
                  if (nn === 220 && Ne) {
                    O += 2;
                    var tn = A(Y, O);
                    O += 2;
                    if (tn > 0 && tn !== H.s) {
                      throw new DNLMarkerError("Found DNL marker (0xFFDC) while parsing scan data", tn);
                    }
                  } else if (nn === 217) {
                    if (Ne) {
                      var Mn = _e * 8;
                      if (Mn > 0 && Mn < H.s / 10) {
                        throw new DNLMarkerError("Found EOI marker (0xFFD9) while parsing scan data, possibly caused by incorrect `scanLines` parameter", Mn);
                      }
                    }
                    throw new EOIMarkerError("Found EOI marker (0xFFD9) while parsing scan data");
                  }
                  throw new o("unexpected marker");
                }
              }
              ee = 7;
              return T >>> 7;
            }
            function pn(nn) {
              var tn = nn;
              while (true) {
                tn = tn[Je()];
                switch (typeof tn) {
                  case "number":
                    return tn;
                  case "object":
                    continue;
                }
                throw new o("invalid huffman sequence");
              }
            }
            function sn(nn) {
              var tn = 0;
              while (nn > 0) {
                tn = tn << 1 | Je();
                nn--;
              }
              return tn;
            }
            function Qn(nn) {
              if (nn === 1) {
                if (Je() === 1) {
                  return 1;
                } else {
                  return -1;
                }
              }
              var tn = sn(nn);
              if (tn >= 1 << nn - 1) {
                return tn;
              }
              return tn + (-1 << nn) + 1;
            }
            function Gn(nn, tn) {
              var Mn = pn(nn.J);
              var $n = Mn === 0 ? 0 : Qn(Mn);
              var Ln = 1;
              nn.D[tn] = nn.Q += $n;
              while (Ln < 64) {
                var fn = pn(nn.i);
                var gn = fn & 15;
                var Cn = fn >> 4;
                if (gn === 0) {
                  if (Cn < 15) {
                    break;
                  }
                  Ln += 16;
                  continue;
                }
                Ln += Cn;
                var jn = g[Ln];
                nn.D[tn + jn] = Qn(gn);
                Ln++;
              }
            }
            function On(nn, tn) {
              var Mn = pn(nn.J);
              var $n = Mn === 0 ? 0 : Qn(Mn) << de;
              nn.D[tn] = nn.Q += $n;
            }
            function Pn(nn, tn) {
              nn.D[tn] |= Je() << de;
            }
            function Bn(nn, tn) {
              if (Ge > 0) {
                Ge--;
                return;
              }
              var Mn = V;
              var $n = oe;
              while (Mn <= $n) {
                var Ln = pn(nn.i);
                var fn = Ln & 15;
                var gn = Ln >> 4;
                if (fn === 0) {
                  if (gn < 15) {
                    Ge = sn(gn) + (1 << gn) - 1;
                    break;
                  }
                  Mn += 16;
                  continue;
                }
                Mn += gn;
                var Cn = g[Mn];
                nn.D[tn + Cn] = Qn(fn) * (1 << de);
                Mn++;
              }
            }
            function se(nn, tn) {
              var Mn = V;
              var $n = oe;
              var Ln = 0;
              var fn;
              var gn;
              while (Mn <= $n) {
                var Cn = tn + g[Mn];
                var jn = nn.D[Cn] < 0 ? -1 : 1;
                switch (Le) {
                  case 0:
                    gn = pn(nn.i);
                    fn = gn & 15;
                    Ln = gn >> 4;
                    if (fn === 0) {
                      if (Ln < 15) {
                        Ge = sn(Ln) + (1 << Ln);
                        Le = 4;
                      } else {
                        Ln = 16;
                        Le = 1;
                      }
                    } else {
                      if (fn !== 1) {
                        throw new o("invalid ACn encoding");
                      }
                      qe = Qn(fn);
                      Le = Ln ? 2 : 3;
                    }
                    continue;
                  case 1:
                  case 2:
                    if (nn.D[Cn]) {
                      nn.D[Cn] += jn * (Je() << de);
                    } else {
                      Ln--;
                      if (Ln === 0) {
                        Le = Le === 2 ? 3 : 0;
                      }
                    }
                    break;
                  case 3:
                    if (nn.D[Cn]) {
                      nn.D[Cn] += jn * (Je() << de);
                    } else {
                      nn.D[Cn] = qe << de;
                      Le = 0;
                    }
                    break;
                  case 4:
                    if (nn.D[Cn]) {
                      nn.D[Cn] += jn * (Je() << de);
                    }
                    break;
                }
                Mn++;
              }
              if (Le === 4) {
                Ge--;
                if (Ge === 0) {
                  Le = 0;
                }
              }
            }
            function Me(nn, tn, Mn, $n, Ln) {
              var fn = Mn / me | 0;
              var gn = Mn % me;
              _e = fn * nn.A + $n;
              var Cn = gn * nn.h + Ln;
              var jn = F(nn, _e, Cn);
              tn(nn, jn);
            }
            function Ye(nn, tn, Mn) {
              _e = Mn / nn.P | 0;
              var $n = Mn % nn.P;
              var Ln = F(nn, _e, $n);
              tn(nn, Ln);
            }
            var Ze = j.length;
            if (be) {
              if (V === 0) {
                K = te === 0 ? On : Pn;
              } else {
                K = te === 0 ? Bn : se;
              }
            } else {
              K = Gn;
            }
            if (Ze === 1) {
              De = j[0].P * j[0].c;
            } else {
              De = me * H.R;
            }
            while (Ee <= De) {
              var yn = R ? Math.min(De - Ee, R) : De;
              if (yn > 0) {
                for (ge = 0; ge < Ze; ge++) {
                  j[ge].Q = 0;
                }
                Ge = 0;
                if (Ze === 1) {
                  we = j[0];
                  for (Be = 0; Be < yn; Be++) {
                    Ye(we, K, Ee);
                    Ee++;
                  }
                } else {
                  for (Be = 0; Be < yn; Be++) {
                    for (ge = 0; ge < Ze; ge++) {
                      we = j[ge];
                      ze = we.h;
                      je = we.A;
                      for (le = 0; le < je; le++) {
                        for (ve = 0; ve < ze; ve++) {
                          Me(we, K, Ee, le, ve);
                        }
                      }
                    }
                    Ee++;
                  }
                }
              }
              ee = 0;
              Ke = Z(Y, O);
              if (!Ke) {
                break;
              }
              if (Ke.u) {
                var In = yn > 0 ? "unexpected" : "excessive";
                O = Ke.offset;
              }
              if (Ke.M >= 65488 && Ke.M <= 65495) {
                O += 2;
              } else {
                break;
              }
            }
            return O - ne;
          }
          function z(Y, O, H) {
            var {
              $: j,
              D: R
            } = Y;
            var V;
            var oe;
            var te;
            var de;
            var Ne;
            var me;
            var be;
            var ne;
            var T;
            var ee;
            var Ge;
            var Le;
            var qe;
            var _e;
            var we;
            var ge;
            var le;
            if (!j) {
              throw new o("missing required Quantization Table.");
            }
            for (var ve = 0; ve < 64; ve += 8) {
              T = R[O + ve];
              ee = R[O + ve + 1];
              Ge = R[O + ve + 2];
              Le = R[O + ve + 3];
              qe = R[O + ve + 4];
              _e = R[O + ve + 5];
              we = R[O + ve + 6];
              ge = R[O + ve + 7];
              T *= j[ve];
              if ((ee | Ge | Le | qe | _e | we | ge) === 0) {
                le = Q * T + 512 >> 10;
                H[ve] = le;
                H[ve + 1] = le;
                H[ve + 2] = le;
                H[ve + 3] = le;
                H[ve + 4] = le;
                H[ve + 5] = le;
                H[ve + 6] = le;
                H[ve + 7] = le;
                continue;
              }
              ee *= j[ve + 1];
              Ge *= j[ve + 2];
              Le *= j[ve + 3];
              qe *= j[ve + 4];
              _e *= j[ve + 5];
              we *= j[ve + 6];
              ge *= j[ve + 7];
              V = Q * T + 128 >> 8;
              oe = Q * qe + 128 >> 8;
              te = Ge;
              de = we;
              Ne = I * (ee - ge) + 128 >> 8;
              ne = I * (ee + ge) + 128 >> 8;
              me = Le << 4;
              be = _e << 4;
              V = V + oe + 1 >> 1;
              oe = V - oe;
              le = te * C + de * w + 128 >> 8;
              te = te * w - de * C + 128 >> 8;
              de = le;
              Ne = Ne + be + 1 >> 1;
              be = Ne - be;
              ne = ne + me + 1 >> 1;
              me = ne - me;
              V = V + de + 1 >> 1;
              de = V - de;
              oe = oe + te + 1 >> 1;
              te = oe - te;
              le = Ne * y + ne * h + 2048 >> 12;
              Ne = Ne * h - ne * y + 2048 >> 12;
              ne = le;
              le = me * f + be * b + 2048 >> 12;
              me = me * b - be * f + 2048 >> 12;
              be = le;
              H[ve] = V + ne;
              H[ve + 7] = V - ne;
              H[ve + 1] = oe + be;
              H[ve + 6] = oe - be;
              H[ve + 2] = te + me;
              H[ve + 5] = te - me;
              H[ve + 3] = de + Ne;
              H[ve + 4] = de - Ne;
            }
            for (var Be = 0; Be < 8; ++Be) {
              T = H[Be];
              ee = H[Be + 8];
              Ge = H[Be + 16];
              Le = H[Be + 24];
              qe = H[Be + 32];
              _e = H[Be + 40];
              we = H[Be + 48];
              ge = H[Be + 56];
              if ((ee | Ge | Le | qe | _e | we | ge) === 0) {
                le = Q * T + 8192 >> 14;
                if (le < -2040) {
                  le = 0;
                } else if (le >= 2024) {
                  le = 255;
                } else {
                  le = le + 2056 >> 4;
                }
                R[O + Be] = le;
                R[O + Be + 8] = le;
                R[O + Be + 16] = le;
                R[O + Be + 24] = le;
                R[O + Be + 32] = le;
                R[O + Be + 40] = le;
                R[O + Be + 48] = le;
                R[O + Be + 56] = le;
                continue;
              }
              V = Q * T + 2048 >> 12;
              oe = Q * qe + 2048 >> 12;
              te = Ge;
              de = we;
              Ne = I * (ee - ge) + 2048 >> 12;
              ne = I * (ee + ge) + 2048 >> 12;
              me = Le;
              be = _e;
              V = (V + oe + 1 >> 1) + 4112;
              oe = V - oe;
              le = te * C + de * w + 2048 >> 12;
              te = te * w - de * C + 2048 >> 12;
              de = le;
              Ne = Ne + be + 1 >> 1;
              be = Ne - be;
              ne = ne + me + 1 >> 1;
              me = ne - me;
              V = V + de + 1 >> 1;
              de = V - de;
              oe = oe + te + 1 >> 1;
              te = oe - te;
              le = Ne * y + ne * h + 2048 >> 12;
              Ne = Ne * h - ne * y + 2048 >> 12;
              ne = le;
              le = me * f + be * b + 2048 >> 12;
              me = me * b - be * f + 2048 >> 12;
              be = le;
              T = V + ne;
              ge = V - ne;
              ee = oe + be;
              we = oe - be;
              Ge = te + me;
              _e = te - me;
              Le = de + Ne;
              qe = de - Ne;
              if (T < 16) {
                T = 0;
              } else if (T >= 4080) {
                T = 255;
              } else {
                T >>= 4;
              }
              if (ee < 16) {
                ee = 0;
              } else if (ee >= 4080) {
                ee = 255;
              } else {
                ee >>= 4;
              }
              if (Ge < 16) {
                Ge = 0;
              } else if (Ge >= 4080) {
                Ge = 255;
              } else {
                Ge >>= 4;
              }
              if (Le < 16) {
                Le = 0;
              } else if (Le >= 4080) {
                Le = 255;
              } else {
                Le >>= 4;
              }
              if (qe < 16) {
                qe = 0;
              } else if (qe >= 4080) {
                qe = 255;
              } else {
                qe >>= 4;
              }
              if (_e < 16) {
                _e = 0;
              } else if (_e >= 4080) {
                _e = 255;
              } else {
                _e >>= 4;
              }
              if (we < 16) {
                we = 0;
              } else if (we >= 4080) {
                we = 255;
              } else {
                we >>= 4;
              }
              if (ge < 16) {
                ge = 0;
              } else if (ge >= 4080) {
                ge = 255;
              } else {
                ge >>= 4;
              }
              R[O + Be] = T;
              R[O + Be + 8] = ee;
              R[O + Be + 16] = Ge;
              R[O + Be + 24] = Le;
              R[O + Be + 32] = qe;
              R[O + Be + 40] = _e;
              R[O + Be + 48] = we;
              R[O + Be + 56] = ge;
            }
          }
          function U(Y, O) {
            var {
              P: H,
              c: j
            } = O;
            var R = new Int16Array(64);
            for (var V = 0; V < j; V++) {
              for (var oe = 0; oe < H; oe++) {
                var te = F(O, V, oe);
                z(O, te, R);
              }
            }
            return O.D;
          }
          function Z(Y, O, H) {
            if (H == null) {
              H = O;
            }
            var j = Y.length - 1;
            var R = H < O ? H : O;
            if (O >= j) {
              return null;
            }
            var V = A(Y, O);
            if (V >= 65472 && V <= 65534) {
              return {
                u: null,
                M: V,
                offset: O
              };
            }
            var oe = A(Y, R);
            while (!(oe >= 65472) || !(oe <= 65534)) {
              if (++R >= j) {
                return null;
              }
              oe = A(Y, R);
            }
            return {
              u: V.toString(16),
              M: oe,
              offset: R
            };
          }
          M.prototype = {
            parse(Y, O) {
              if (O == null) {
                O = {};
              }
              var H = O.F;
              var j = 0;
              var R = null;
              var V = null;
              var oe;
              var te;
              var de = 0;
              function Ne() {
                var gn = A(Y, j);
                j += 2;
                var Cn = j + gn - 2;
                var jn = Z(Y, Cn, j);
                if (jn && jn.u) {
                  Cn = jn.offset;
                }
                var It = Y.subarray(j, Cn);
                j += It.length;
                return It;
              }
              function me(gn) {
                var Cn = Math.ceil(gn.o / 8 / gn.X);
                var jn = Math.ceil(gn.s / 8 / gn.B);
                for (var It = 0; It < gn.W.length; It++) {
                  se = gn.W[It];
                  var sa = Math.ceil(Math.ceil(gn.o / 8) * se.h / gn.X);
                  var Mt = Math.ceil(Math.ceil(gn.s / 8) * se.A / gn.B);
                  var Aa = Cn * se.h;
                  var di = jn * se.A;
                  var un = di * 64 * (Aa + 1);
                  se.D = new Int16Array(un);
                  se.P = sa;
                  se.c = Mt;
                }
                gn.m = Cn;
                gn.R = jn;
              }
              var be = [];
              var ne = [];
              var T = [];
              var ee = A(Y, j);
              j += 2;
              if (ee !== 65496) {
                throw new o("SOI not found");
              }
              ee = A(Y, j);
              j += 2;
              e: while (ee !== 65497) {
                var Ge;
                var Le;
                var qe;
                switch (ee) {
                  case 65504:
                  case 65505:
                  case 65506:
                  case 65507:
                  case 65508:
                  case 65509:
                  case 65510:
                  case 65511:
                  case 65512:
                  case 65513:
                  case 65514:
                  case 65515:
                  case 65516:
                  case 65517:
                  case 65518:
                  case 65519:
                  case 65534:
                    var _e = Ne();
                    if (ee === 65504) {
                      if (_e[0] === 74 && _e[1] === 70 && _e[2] === 73 && _e[3] === 70 && _e[4] === 0) {
                        R = {
                          version: {
                            d: _e[5],
                            T: _e[6]
                          },
                          K: _e[7],
                          j: _e[8] << 8 | _e[9],
                          H: _e[10] << 8 | _e[11],
                          S: _e[12],
                          I: _e[13],
                          C: _e.subarray(14, 14 + _e[12] * 3 * _e[13])
                        };
                      }
                    }
                    if (ee === 65518) {
                      if (_e[0] === 65 && _e[1] === 100 && _e[2] === 111 && _e[3] === 98 && _e[4] === 101) {
                        V = {
                          version: _e[5] << 8 | _e[6],
                          k: _e[7] << 8 | _e[8],
                          q: _e[9] << 8 | _e[10],
                          a: _e[11]
                        };
                      }
                    }
                    break;
                  case 65499:
                    var we = A(Y, j);
                    var ge;
                    j += 2;
                    var le = we + j - 2;
                    while (j < le) {
                      var ve = Y[j++];
                      var Be = new Uint16Array(64);
                      if (ve >> 4 === 0) {
                        for (Le = 0; Le < 64; Le++) {
                          ge = g[Le];
                          Be[ge] = Y[j++];
                        }
                      } else if (ve >> 4 === 1) {
                        for (Le = 0; Le < 64; Le++) {
                          ge = g[Le];
                          Be[ge] = A(Y, j);
                          j += 2;
                        }
                      } else {
                        throw new o("DQT - invalid table spec");
                      }
                      be[ve & 15] = Be;
                    }
                    break;
                  case 65472:
                  case 65473:
                  case 65474:
                    if (oe) {
                      throw new o("Only single frame JPEGs supported");
                    }
                    j += 2;
                    oe = {};
                    oe.G = ee === 65473;
                    oe.Z = ee === 65474;
                    oe.precision = Y[j++];
                    var K = A(Y, j);
                    var Ee;
                    var Ke = 0;
                    var De = 0;
                    j += 2;
                    oe.s = H || K;
                    oe.o = A(Y, j);
                    j += 2;
                    oe.W = [];
                    oe._ = {};
                    var ze = Y[j++];
                    for (Ge = 0; Ge < ze; Ge++) {
                      Ee = Y[j];
                      var je = Y[j + 1] >> 4;
                      var Je = Y[j + 1] & 15;
                      if (Ke < je) {
                        Ke = je;
                      }
                      if (De < Je) {
                        De = Je;
                      }
                      var pn = Y[j + 2];
                      qe = oe.W.push({
                        h: je,
                        A: Je,
                        L: pn,
                        $: null
                      });
                      oe._[Ee] = qe - 1;
                      j += 3;
                    }
                    oe.X = Ke;
                    oe.B = De;
                    me(oe);
                    break;
                  case 65476:
                    var sn = A(Y, j);
                    j += 2;
                    for (Ge = 2; Ge < sn;) {
                      var Qn = Y[j++];
                      var Gn = new Uint8Array(16);
                      var On = 0;
                      for (Le = 0; Le < 16; Le++, j++) {
                        On += Gn[Le] = Y[j];
                      }
                      var Pn = new Uint8Array(On);
                      for (Le = 0; Le < On; Le++, j++) {
                        Pn[Le] = Y[j];
                      }
                      Ge += 17 + On;
                      (Qn >> 4 === 0 ? T : ne)[Qn & 15] = v(Gn, Pn);
                    }
                    break;
                  case 65501:
                    j += 2;
                    te = A(Y, j);
                    j += 2;
                    break;
                  case 65498:
                    var Bn = ++de === 1 && !H;
                    var se;
                    j += 2;
                    var Me = Y[j++];
                    var Ye = [];
                    for (Ge = 0; Ge < Me; Ge++) {
                      var Ze = Y[j++];
                      var yn = oe._[Ze];
                      se = oe.W[yn];
                      se.index = Ze;
                      var In = Y[j++];
                      se.J = T[In >> 4];
                      se.i = ne[In & 15];
                      Ye.push(se);
                    }
                    var nn = Y[j++];
                    var tn = Y[j++];
                    var Mn = Y[j++];
                    try {
                      var $n = E(Y, j, oe, Ye, te, nn, tn, Mn >> 4, Mn & 15, Bn);
                      j += $n;
                    } catch (gn) {
                      if (gn instanceof DNLMarkerError) {
                        return this.parse(Y, {
                          F: gn.s
                        });
                      } else if (gn instanceof EOIMarkerError) {
                        break e;
                      }
                      throw gn;
                    }
                    break;
                  case 65500:
                    j += 4;
                    break;
                  case 65535:
                    if (Y[j] !== 255) {
                      j--;
                    }
                    break;
                  default:
                    var Ln = Z(Y, j - 2, j - 3);
                    if (Ln && Ln.u) {
                      j = Ln.offset;
                      break;
                    }
                    if (j >= Y.length - 1) {
                      break e;
                    }
                    throw new o("JpegImage.parse - unknown marker: " + ee.toString(16));
                }
                ee = A(Y, j);
                j += 2;
              }
              this.width = oe.o;
              this.height = oe.s;
              this.g = R;
              this.b = V;
              this.W = [];
              for (Ge = 0; Ge < oe.W.length; Ge++) {
                se = oe.W[Ge];
                var fn = be[se.L];
                if (fn) {
                  se.$ = fn;
                }
                this.W.push({
                  index: se.index,
                  e: U(oe, se),
                  l: se.h / oe.X,
                  t: se.A / oe.B,
                  P: se.P,
                  c: se.c
                });
              }
              this.p = this.W.length;
              return;
            },
            Y(Y, O, H) {
              if (H == null) {
                H = false;
              }
              var j = this.width / Y;
              var R = this.height / O;
              var V;
              var oe;
              var te;
              var de;
              var Ne;
              var me;
              var be;
              var ne;
              var T;
              var ee;
              var Ge = 0;
              var Le;
              var qe = this.W.length;
              var _e = Y * O * qe;
              var we = new Uint8ClampedArray(_e);
              var ge = new Uint32Array(Y);
              var le = 4294967288;
              var ve;
              for (be = 0; be < qe; be++) {
                V = this.W[be];
                oe = V.l * j;
                te = V.t * R;
                Ge = be;
                Le = V.e;
                de = V.P + 1 << 3;
                if (oe !== ve) {
                  for (Ne = 0; Ne < Y; Ne++) {
                    ne = Ne * oe | 0;
                    ge[Ne] = (ne & le) << 3 | ne & 7;
                  }
                  ve = oe;
                }
                for (me = 0; me < O; me++) {
                  ne = me * te | 0;
                  ee = de * (ne & le) | (ne & 7) << 3;
                  for (Ne = 0; Ne < Y; Ne++) {
                    we[Ge] = Le[ee + ge[Ne]];
                    Ge += qe;
                  }
                }
              }
              var Be = this.V;
              if (!H && qe === 4 && !Be) {
                Be = new Int32Array([-256, 255, -256, 255, -256, 255, -256, 255]);
              }
              if (Be) {
                for (be = 0; be < _e;) {
                  ne = 0;
                  T = 0;
                  for (; ne < qe; ne++, be++, T += 2) {
                    we[be] = (we[be] * Be[T] >> 8) + Be[T + 1];
                  }
                }
              }
              return we;
            },
            get f() {
              if (this.b) {
                return !!this.b.a;
              }
              if (this.p === 3) {
                if (this.N === 0) {
                  return false;
                } else if (this.W[0].index === 82 && this.W[1].index === 71 && this.W[2].index === 66) {
                  return false;
                }
                return true;
              }
              if (this.N === 1) {
                return true;
              }
              return false;
            },
            z: function Y(O) {
              var H;
              var j;
              var R;
              for (var V = 0, oe = O.length; V < oe; V += 3) {
                H = O[V];
                j = O[V + 1];
                R = O[V + 2];
                O[V] = H - 179.456 + R * 1.402;
                O[V + 1] = H + 135.459 - j * 0.344 - R * 0.714;
                O[V + 2] = H - 226.816 + j * 1.772;
              }
              return O;
            },
            O: function Y(O) {
              var H;
              var j;
              var R;
              var V;
              var oe = 0;
              for (var te = 0, de = O.length; te < de; te += 4) {
                H = O[te];
                j = O[te + 1];
                R = O[te + 2];
                V = O[te + 3];
                O[oe++] = -122.67195406894 + j * (j * -0.0000660635669420364 + R * 0.000437130475926232 - H * 0.000054080610064599 + V * 0.00048449797120281 - 0.154362151871126) + R * (R * -0.000957964378445773 + H * 0.000817076911346625 - V * 0.00477271405408747 + 1.53380253221734) + H * (H * 0.000961250184130688 - V * 0.00266257332283933 + 0.48357088451265) + V * (V * -0.000336197177618394 + 0.484791561490776);
                O[oe++] = 107.268039397724 + j * (j * 0.0000219927104525741 - R * 0.000640992018297945 + H * 0.000659397001245577 + V * 0.000426105652938837 - 0.176491792462875) + R * (R * -0.000778269941513683 + H * 0.00130872261408275 + V * 0.000770482631801132 - 0.151051492775562) + H * (H * 0.00126935368114843 - V * 0.00265090189010898 + 0.25802910206845) + V * (V * -0.000318913117588328 - 0.213742400323665);
                O[oe++] = -20.810012546947 + j * (j * -0.000570115196973677 - R * 0.0000263409051004589 + H * 0.0020741088115012 - V * 0.00288260236853442 + 0.814272968359295) + R * (R * -0.0000153496057440975 - H * 0.000132689043961446 + V * 0.000560833691242812 - 0.195152027534049) + H * (H * 0.00174418132927582 - V * 0.00255243321439347 + 0.116935020465145) + V * (V * -0.000343531996510555 + 0.24165260232407);
              }
              return O.subarray(0, oe);
            },
            r: function Y(O) {
              var H;
              var j;
              var R;
              for (var V = 0, oe = O.length; V < oe; V += 4) {
                H = O[V];
                j = O[V + 1];
                R = O[V + 2];
                O[V] = 434.456 - H - R * 1.402;
                O[V + 1] = 119.541 - H + j * 0.344 + R * 0.714;
                O[V + 2] = 481.816 - H - j * 1.772;
              }
              return O;
            },
            U: function Y(O) {
              var H;
              var j;
              var R;
              var V;
              var oe = 0;
              for (var te = 0, de = O.length; te < de; te += 4) {
                H = O[te];
                j = O[te + 1];
                R = O[te + 2];
                V = O[te + 3];
                O[oe++] = 255 + H * (H * -0.00006747147073602441 + j * 0.0008379262121013727 + R * 0.0002894718188643294 + V * 0.003264231057537806 - 1.1185611867203937) + j * (j * 0.000026374107616089405 - R * 0.00008626949158638572 - V * 0.0002748769067499491 - 0.02155688794978967) + R * (R * -0.00003878099212869363 - V * 0.0003267808279485286 + 0.0686742238595345) - V * (V * 0.0003361971776183937 + 0.7430659151342254);
                O[oe++] = 255 + H * (H * 0.00013596372813588848 + j * 0.000924537132573585 + R * 0.00010567359618683593 + V * 0.0004791864687436512 - 0.3109689587515875) + j * (j * -0.00023545346108370344 + R * 0.0002702845253534714 + V * 0.0020200308977307156 - 0.7488052167015494) + R * (R * 0.00006834815998235662 + V * 0.00015168452363460973 - 0.09751927774728933) - V * (V * 0.0003189131175883281 + 0.7364883807733168);
                O[oe++] = 255 + H * (H * 0.000013598650411385307 + j * 0.00012423956175490851 + R * 0.0004751985097583589 - V * 0.0000036729317476630422 - 0.05562186980264034) + j * (j * 0.00016141380598724676 + R * 0.0009692239130725186 + V * 0.0007782692450036253 - 0.44015232367526463) + R * (R * 5.068882914068769e-7 + V * 0.0017778369011375071 - 0.7591454649749609) - V * (V * 0.0003435319965105553 + 0.7063770186160144);
              }
              return O.subarray(0, oe);
            },
            getData: function (Y) {
              var {
                width: O,
                height: H,
                forceRGB: j,
                isSourcePDF: R
              } = Y;
              if (this.p > 4) {
                throw new o("Unsupported color mode");
              }
              var V = this.Y(O, H, R);
              if (this.p === 1 && j) {
                var oe = V.length;
                var te = new Uint8ClampedArray(oe * 3);
                var de = 0;
                for (var Ne = 0; Ne < oe; Ne++) {
                  var me = V[Ne];
                  te[de++] = me;
                  te[de++] = me;
                  te[de++] = me;
                }
                return te;
              } else if (this.p === 3 && this.f) {
                return this.z(V);
              } else if (this.p === 4) {
                if (this.f) {
                  if (j) {
                    return this.O(V);
                  }
                  return this.r(V);
                } else if (j) {
                  return this.U(V);
                }
              }
              return V;
            }
          };
          return M;
        }();
        function s(p, g) {
          return p[g] << 24 >> 24;
        }
        function A(p, g) {
          return p[g] << 8 | p[g + 1];
        }
        function l(p, g) {
          return (p[g] << 24 | p[g + 1] << 16 | p[g + 2] << 8 | p[g + 3]) >>> 0;
        }
        a.JpegDecoder = c;
      })();
      a.encodeImage = function (o, c, s, A) {
        var l = {
          t256: [c],
          t257: [s],
          t258: [8, 8, 8, 8],
          t259: [1],
          t262: [2],
          t273: [1000],
          t277: [4],
          t278: [s],
          t279: [c * s * 4],
          t282: [[72, 1]],
          t283: [[72, 1]],
          t284: [1],
          t286: [[0, 1]],
          t287: [[0, 1]],
          t296: [1],
          t305: ["Photopea (UTIF.js)"],
          t338: [1]
        };
        if (A) {
          for (var p in A) {
            l[p] = A[p];
          }
        }
        var g = new Uint8Array(a.encode([l]));
        var b = new Uint8Array(o);
        var f = new Uint8Array(1000 + c * s * 4);
        for (var p = 0; p < g.length; p++) {
          f[p] = g[p];
        }
        for (var p = 0; p < b.length; p++) {
          f[1000 + p] = b[p];
        }
        return f.buffer;
      };
      a.encode = function (o) {
        var c = false;
        var s = new Uint8Array(20000);
        var A = 4;
        var l = c ? a._binLE : a._binBE;
        s[0] = s[1] = c ? 73 : 77;
        l.writeUshort(s, 2, 42);
        var p = 8;
        l.writeUint(s, A, p);
        A += 4;
        for (var g = 0; g < o.length; g++) {
          var b = a._writeIFD(l, a._types.basic, s, p, o[g]);
          p = b[1];
          if (g < o.length - 1) {
            if ((p & 3) != 0) {
              p += 4 - (p & 3);
            }
            l.writeUint(s, b[0], p);
          }
        }
        return s.slice(0, p).buffer;
      };
      a.decode = function (o, c) {
        if (c == null) {
          c = {
            parseMN: true,
            debug: false
          };
        }
        var s = new Uint8Array(o);
        var A = 0;
        var l = a._binBE.readASCII(s, A, 2);
        A += 2;
        var p = l == "II" ? a._binLE : a._binBE;
        var g = p.readUshort(s, A);
        A += 2;
        var b = p.readUint(s, A);
        A += 4;
        var f = [];
        while (true) {
          var h = p.readUshort(s, b);
          var y = p.readUshort(s, b + 4);
          if (h != 0) {
            if (y < 1 || y > 13) {
              t("error in TIFF");
              break;
            }
          }
          a._readIFD(p, s, b, f, 0, c);
          b = p.readUint(s, b + 2 + h * 12);
          if (b == 0) {
            break;
          }
        }
        return f;
      };
      a.decodeImage = function (o, c, s) {
        if (c.data) {
          return;
        }
        var A = new Uint8Array(o);
        var l = a._binBE.readASCII(A, 0, 2);
        if (c.t256 == null) {
          return;
        }
        c.isLE = l == "II";
        c.width = c.t256[0];
        c.height = c.t257[0];
        var p = c.t259 ? c.t259[0] : 1;
        var g = c.t266 ? c.t266[0] : 1;
        if (c.t284 && c.t284[0] == 2) {
          t("PlanarConfiguration 2 should not be used!");
        }
        if (p == 7 && c.t258 && c.t258.length > 3) {
          c.t258 = c.t258.slice(0, 3);
        }
        var b = c.t277 ? c.t277[0] : 1;
        var f = c.t258 ? c.t258[0] : 1;
        var h = f * b;
        if (p == 1 && c.t279 != null && c.t278 && c.t262[0] == 32803) {
          h = Math.round(c.t279[0] * 8 / (c.width * c.t278[0]));
        }
        if (c.t50885 && c.t50885[0] == 4) {
          h = c.t258[0] * 3;
        }
        var y = Math.ceil(c.width * h / 8) * 8;
        var w = c.t273;
        if (w == null || c.t322) {
          w = c.t324;
        }
        var C = c.t279;
        if (p == 1 && w.length == 1) {
          C = [c.height * (y >>> 3)];
        }
        if (C == null || c.t322) {
          C = c.t325;
        }
        var Q = new Uint8Array(c.height * (y >>> 3));
        var I = 0;
        if (c.t322 != null) {
          var M = c.t322[0];
          var v = c.t323[0];
          var F = Math.floor((c.width + M - 1) / M);
          var E = Math.floor((c.height + v - 1) / v);
          var z = new Uint8Array(Math.ceil(M * v * h / 8) | 0);
          console.log("====", F, E);
          for (var U = 0; U < E; U++) {
            for (var Z = 0; Z < F; Z++) {
              var Y = U * F + Z;
              z.fill(0);
              a.decode._decompress(c, s, A, w[Y], C[Y], p, z, 0, g, M, v);
              if (p == 6) {
                Q = z;
              } else {
                a._copyTile(z, Math.ceil(M * h / 8) | 0, v, Q, Math.ceil(c.width * h / 8) | 0, c.height, Math.ceil(Z * M * h / 8) | 0, U * v);
              }
            }
          }
          I = Q.length * 8;
        } else {
          if (w == null) {
            return;
          }
          var O = c.t278 ? c.t278[0] : c.height;
          O = Math.min(O, c.height);
          for (var Y = 0; Y < w.length; Y++) {
            a.decode._decompress(c, s, A, w[Y], C[Y], p, Q, Math.ceil(I / 8) | 0, g, c.width, O);
            I += y * O;
          }
          I = Math.min(I, Q.length * 8);
        }
        c.data = new Uint8Array(Q.buffer, 0, Math.ceil(I / 8) | 0);
      };
      a.decode._decompress = function (o, c, s, A, l, p, g, b, f, h, y) {
        if (o.t271 && o.t271[0] == "Panasonic" && o.t45 && o.t45[0] == 6) {
          p = 34316;
        }
        if (p == 1) {
          for (var w = 0; w < l; w++) {
            g[b + w] = s[A + w];
          }
        } else if (p == 2) {
          a.decode._decodeG2(s, A, l, g, b, h, f);
        } else if (p == 3) {
          a.decode._decodeG3(s, A, l, g, b, h, f, o.t292 ? (o.t292[0] & 1) == 1 : false);
        } else if (p == 4) {
          a.decode._decodeG4(s, A, l, g, b, h, f);
        } else if (p == 5) {
          a.decode._decodeLZW(s, A, l, g, b, 8);
        } else if (p == 6) {
          a.decode._decodeOldJPEG(o, s, A, l, g, b);
        } else if (p == 7 || p == 34892) {
          a.decode._decodeNewJPEG(o, s, A, l, g, b);
        } else if (p == 8 || p == 32946) {
          var C = new Uint8Array(s.buffer, A + 2, l - 6);
          var Q = r.inflateRaw(C);
          if (b + Q.length <= g.length) {
            g.set(Q, b);
          }
        } else if (p == 9) {
          a.decode._decodeVC5(s, A, l, g, b, o.t33422);
        } else if (p == 32767) {
          a.decode._decodeARW(o, s, A, l, g, b);
        } else if (p == 32773) {
          a.decode._decodePackBits(s, A, l, g, b);
        } else if (p == 32809) {
          a.decode._decodeThunder(s, A, l, g, b);
        } else if (p == 34316) {
          a.decode._decodePanasonic(o, s, A, l, g, b);
        } else if (p == 34713) {
          a.decode._decodeNikon(o, c, s, A, l, g, b);
        } else if (p == 34676) {
          a.decode._decodeLogLuv32(o, s, A, l, g, b);
        } else {
          t("Unknown compression", p);
        }
        var I = o.t258 ? Math.min(32, o.t258[0]) : 1;
        var M = o.t277 ? o.t277[0] : 1;
        var v = I * M >>> 3;
        var F = Math.ceil(I * M * h / 8);
        if (I == 16 && !o.isLE && o.t33422 == null) {
          for (var E = 0; E < y; E++) {
            var z = b + E * F;
            for (var U = 1; U < F; U += 2) {
              var Z = g[z + U];
              g[z + U] = g[z + U - 1];
              g[z + U - 1] = Z;
            }
          }
        }
        if (o.t317 && o.t317[0] == 2) {
          for (var E = 0; E < y; E++) {
            var Y = b + E * F;
            if (I == 16) {
              for (var w = v; w < F; w += 2) {
                var O = (g[Y + w + 1] << 8 | g[Y + w]) + (g[Y + w - v + 1] << 8 | g[Y + w - v]);
                g[Y + w] = O & 255;
                g[Y + w + 1] = O >>> 8 & 255;
              }
            } else if (M == 3) {
              for (var w = 3; w < F; w += 3) {
                g[Y + w] = g[Y + w] + g[Y + w - 3] & 255;
                g[Y + w + 1] = g[Y + w + 1] + g[Y + w - 2] & 255;
                g[Y + w + 2] = g[Y + w + 2] + g[Y + w - 1] & 255;
              }
            } else {
              for (var w = v; w < F; w++) {
                g[Y + w] = g[Y + w] + g[Y + w - v] & 255;
              }
            }
          }
        }
      };
      a.decode._decodePanasonic = function (o, c, s, A, l, p) {
        var g = c.buffer;
        var b = o.t2[0];
        var f = o.t3[0];
        var h = o.t10[0];
        var y = o.t45[0];
        var w = 0;
        var C = 0;
        var Q = 0;
        var I = 0;
        var M;
        var v;
        var F = y == 6 ? new Uint32Array(18) : new Uint8Array(16);
        var E;
        var z;
        var U;
        var Z = [0, 0];
        var Y = [0, 0];
        var O;
        var H = 0;
        var j;
        var R;
        var V;
        var oe;
        var te = new Uint8Array(16384);
        var de = new Uint16Array(l.buffer);
        function Ne(Je) {
          if (Q == 0) {
            var pn = new Uint8Array(g, s + C + 8184, 8200);
            var sn = new Uint8Array(g, s + C, 8184);
            te.set(pn);
            te.set(sn, pn.length);
            C += 16384;
          }
          if (y == 5) {
            for (E = 0; E < 16; E++) {
              F[E] = te[Q++];
              Q &= 16383;
            }
          } else {
            Q = Q - Je & 131071;
            I = Q >> 3 ^ 16368;
            return (te[I] | te[I + 1] << 8) >> (Q & 7) & ~(-1 << Je);
          }
        }
        function me(Je) {
          return te[Q + 15 - Je];
        }
        function be() {
          F[0] = me(0) << 6 | me(1) >> 2;
          F[1] = ((me(1) & 3) << 12 | me(2) << 4 | me(3) >> 4) & 16383;
          F[2] = me(3) >> 2 & 3;
          F[3] = (me(3) & 3) << 8 | me(4);
          F[4] = me(5) << 2 | me(6) >> 6;
          F[5] = (me(6) & 63) << 4 | me(7) >> 4;
          F[6] = me(7) >> 2 & 3;
          F[7] = (me(7) & 3) << 8 | me(8);
          F[8] = me(9) << 2 & 1020 | me(10) >> 6;
          F[9] = (me(10) << 4 | me(11) >> 4) & 1023;
          F[10] = me(11) >> 2 & 3;
          F[11] = (me(11) & 3) << 8 | me(12);
          F[12] = (me(13) << 2 & 1020 | me(14) >> 6) & 1023;
          F[13] = (me(14) << 4 | me(15) >> 4) & 1023;
          Q += 16;
          I = 0;
        }
        function ne() {
          F[0] = me(0) << 4 | me(1) >> 4;
          F[1] = ((me(1) & 15) << 8 | me(2)) & 4095;
          F[2] = me(3) >> 6 & 3;
          F[3] = (me(3) & 63) << 2 | me(4) >> 6;
          F[4] = (me(4) & 63) << 2 | me(5) >> 6;
          F[5] = (me(5) & 63) << 2 | me(6) >> 6;
          F[6] = me(6) >> 4 & 3;
          F[7] = (me(6) & 15) << 4 | me(7) >> 4;
          F[8] = (me(7) & 15) << 4 | me(8) >> 4;
          F[9] = (me(8) & 15) << 4 | me(9) >> 4;
          F[10] = me(9) >> 2 & 3;
          F[11] = (me(9) & 3) << 6 | me(10) >> 2;
          F[12] = (me(10) & 3) << 6 | me(11) >> 2;
          F[13] = (me(11) & 3) << 6 | me(12) >> 2;
          F[14] = me(12) & 3;
          F[15] = me(13);
          F[16] = me(14);
          F[17] = me(15);
          Q += 16;
          I = 0;
        }
        function T() {
          Z[0] = 0;
          Z[1] = 0;
          Y[0] = 0;
          Y[1] = 0;
        }
        if (y == 7) {
          throw y;
        } else if (y == 6) {
          var ee = h == 12;
          var Ge = ee ? ne : be;
          var Le = ee ? 14 : 11;
          var qe = ee ? 128 : 512;
          var _e = ee ? 2048 : 8192;
          var we = ee ? 16383 : 65535;
          var ge = ee ? 4095 : 16383;
          var le = b / Le;
          var ve = le * 16;
          var Be = ee ? 18 : 14;
          for (R = 0; R < f - 15; R += 16) {
            var K = Math.min(16, f - R);
            var Ee = ve * K;
            te = new Uint8Array(g, s + w, Ee);
            Q = 0;
            w += Ee;
            oe = 0;
            V = 0;
            for (; oe < K; oe++, V = 0) {
              H = (R + oe) * b;
              for (var Ke = 0; Ke < le; Ke++) {
                Ge();
                T();
                U = 0;
                j = 0;
                for (E = 0; E < Le; E++) {
                  O = E & 1;
                  if (E % 3 == 2) {
                    var De = I < Be ? F[I++] : 0;
                    if (De == 3) {
                      De = 4;
                    }
                    j = qe << De;
                    U = 1 << De;
                  }
                  var ze = I < Be ? F[I++] : 0;
                  if (Z[O]) {
                    ze *= U;
                    if (j < _e && Y[O] > j) {
                      ze += Y[O] - j;
                    }
                    Y[O] = ze;
                  } else {
                    Z[O] = ze;
                    if (ze) {
                      Y[O] = ze;
                    } else {
                      ze = Y[O];
                    }
                  }
                  de[H + V++] = ze - 15 <= we ? ze - 15 & we : ze + 2147483633 >> 31 & ge;
                }
              }
            }
          }
        } else if (y == 5) {
          var je = h == 12 ? 10 : 9;
          for (R = 0; R < f; R++) {
            for (V = 0; V < b; V += je) {
              Ne(0);
              if (h == 12) {
                de[H++] = ((F[1] & 15) << 8) + F[0];
                de[H++] = F[2] * 16 + (F[1] >> 4);
                de[H++] = ((F[4] & 15) << 8) + F[3];
                de[H++] = F[5] * 16 + (F[4] >> 4);
                de[H++] = ((F[7] & 15) << 8) + F[6];
                de[H++] = F[8] * 16 + (F[7] >> 4);
                de[H++] = ((F[10] & 15) << 8) + F[9];
                de[H++] = F[11] * 16 + (F[10] >> 4);
                de[H++] = ((F[13] & 15) << 8) + F[12];
                de[H++] = F[14] * 16 + (F[13] >> 4);
              } else if (h == 14) {
                de[H++] = F[0] + ((F[1] & 63) << 8);
                de[H++] = (F[1] >> 6) + F[2] * 4 + ((F[3] & 15) << 10);
                de[H++] = (F[3] >> 4) + F[4] * 16 + ((F[5] & 3) << 12);
                de[H++] = ((F[5] & 252) >> 2) + (F[6] << 6);
                de[H++] = F[7] + ((F[8] & 63) << 8);
                de[H++] = (F[8] >> 6) + F[9] * 4 + ((F[10] & 15) << 10);
                de[H++] = (F[10] >> 4) + F[11] * 16 + ((F[12] & 3) << 12);
                de[H++] = ((F[12] & 252) >> 2) + (F[13] << 6);
                de[H++] = F[14] + ((F[15] & 63) << 8);
              }
            }
          }
        } else if (y == 4) {
          for (R = 0; R < f; R++) {
            for (V = 0; V < b; V++) {
              E = V % 14;
              O = E & 1;
              if (E == 0) {
                T();
              }
              if (E % 3 == 2) {
                U = 4 >> 3 - Ne(2);
              }
              if (Y[O]) {
                z = Ne(8);
                if (z != 0) {
                  Z[O] -= 128 << U;
                  if (Z[O] < 0 || U == 4) {
                    Z[O] &= ~(-1 << U);
                  }
                  Z[O] += z << U;
                }
              } else {
                Y[O] = Ne(8);
                if (Y[O] || E > 11) {
                  Z[O] = Y[O] << 4 | Ne(4);
                }
              }
              de[H++] = Z[V & 1];
            }
          }
        } else {
          throw y;
        }
      };
      a.decode._decodeVC5 = function () {
        var o = [1, 0, 1, 0, 2, 2, 1, 1, 3, 7, 1, 2, 5, 25, 1, 3, 6, 48, 1, 4, 6, 54, 1, 5, 7, 111, 1, 8, 7, 99, 1, 6, 7, 105, 12, 0, 7, 107, 1, 7, 8, 209, 20, 0, 8, 212, 1, 9, 8, 220, 1, 10, 9, 393, 1, 11, 9, 394, 32, 0, 9, 416, 1, 12, 9, 427, 1, 13, 10, 887, 1, 18, 10, 784, 1, 14, 10, 790, 1, 15, 10, 835, 60, 0, 10, 852, 1, 16, 10, 885, 1, 17, 11, 1571, 1, 19, 11, 1668, 1, 20, 11, 1669, 100, 0, 11, 1707, 1, 21, 11, 1772, 1, 22, 12, 3547, 1, 29, 12, 3164, 1, 24, 12, 3166, 1, 25, 12, 3140, 1, 23, 12, 3413, 1, 26, 12, 3537, 1, 27, 12, 3539, 1, 28, 13, 7093, 1, 35, 13, 6283, 1, 30, 13, 6331, 1, 31, 13, 6335, 180, 0, 13, 6824, 1, 32, 13, 7072, 1, 33, 13, 7077, 320, 0, 13, 7076, 1, 34, 14, 12565, 1, 36, 14, 12661, 1, 37, 14, 12669, 1, 38, 14, 13651, 1, 39, 14, 14184, 1, 40, 15, 28295, 1, 46, 15, 28371, 1, 47, 15, 25320, 1, 42, 15, 25336, 1, 43, 15, 25128, 1, 41, 15, 27300, 1, 44, 15, 28293, 1, 45, 16, 50259, 1, 48, 16, 50643, 1, 49, 16, 50675, 1, 50, 16, 56740, 1, 53, 16, 56584, 1, 51, 16, 56588, 1, 52, 17, 113483, 1, 61, 17, 113482, 1, 60, 17, 101285, 1, 55, 17, 101349, 1, 56, 17, 109205, 1, 57, 17, 109207, 1, 58, 17, 100516, 1, 54, 17, 113171, 1, 59, 18, 202568, 1, 62, 18, 202696, 1, 63, 18, 218408, 1, 64, 18, 218412, 1, 65, 18, 226340, 1, 66, 18, 226356, 1, 67, 18, 226358, 1, 68, 19, 402068, 1, 69, 19, 405138, 1, 70, 19, 405394, 1, 71, 19, 436818, 1, 72, 19, 436826, 1, 73, 19, 452714, 1, 75, 19, 452718, 1, 76, 19, 452682, 1, 74, 20, 804138, 1, 77, 20, 810279, 1, 78, 20, 810790, 1, 79, 20, 873638, 1, 80, 20, 873654, 1, 81, 20, 905366, 1, 82, 20, 905430, 1, 83, 20, 905438, 1, 84, 21, 1608278, 1, 85, 21, 1620557, 1, 86, 21, 1621582, 1, 87, 21, 1621583, 1, 88, 21, 1747310, 1, 89, 21, 1810734, 1, 90, 21, 1810735, 1, 91, 21, 1810863, 1, 92, 21, 1810879, 1, 93, 22, 3621725, 1, 99, 22, 3621757, 1, 100, 22, 3241112, 1, 94, 22, 3494556, 1, 95, 22, 3494557, 1, 96, 22, 3494622, 1, 97, 22, 3494623, 1, 98, 23, 6482227, 1, 102, 23, 6433117, 1, 101, 23, 6989117, 1, 103, 23, 6989119, 1, 105, 23, 6989118, 1, 104, 23, 7243449, 1, 106, 23, 7243512, 1, 107, 24, 13978233, 1, 111, 24, 12964453, 1, 109, 24, 12866232, 1, 108, 24, 14486897, 1, 113, 24, 13978232, 1, 110, 24, 14486896, 1, 112, 24, 14487026, 1, 114, 24, 14487027, 1, 115, 25, 25732598, 1, 225, 25, 25732597, 1, 189, 25, 25732596, 1, 188, 25, 25732595, 1, 203, 25, 25732594, 1, 202, 25, 25732593, 1, 197, 25, 25732592, 1, 207, 25, 25732591, 1, 169, 25, 25732590, 1, 223, 25, 25732589, 1, 159, 25, 25732522, 1, 235, 25, 25732579, 1, 152, 25, 25732575, 1, 192, 25, 25732489, 1, 179, 25, 25732573, 1, 201, 25, 25732472, 1, 172, 25, 25732576, 1, 149, 25, 25732488, 1, 178, 25, 25732566, 1, 120, 25, 25732571, 1, 219, 25, 25732577, 1, 150, 25, 25732487, 1, 127, 25, 25732506, 1, 211, 25, 25732548, 1, 125, 25, 25732588, 1, 158, 25, 25732486, 1, 247, 25, 25732467, 1, 238, 25, 25732508, 1, 163, 25, 25732552, 1, 228, 25, 25732603, 1, 183, 25, 25732513, 1, 217, 25, 25732587, 1, 168, 25, 25732520, 1, 122, 25, 25732484, 1, 128, 25, 25732562, 1, 249, 25, 25732505, 1, 187, 25, 25732504, 1, 186, 25, 25732483, 1, 136, 25, 25928905, 1, 181, 25, 25732560, 1, 255, 25, 25732500, 1, 230, 25, 25732482, 1, 135, 25, 25732555, 1, 233, 25, 25732568, 1, 222, 25, 25732583, 1, 145, 25, 25732481, 1, 134, 25, 25732586, 1, 167, 25, 25732521, 1, 248, 25, 25732518, 1, 209, 25, 25732480, 1, 243, 25, 25732512, 1, 216, 25, 25732509, 1, 164, 25, 25732547, 1, 140, 25, 25732479, 1, 157, 25, 25732544, 1, 239, 25, 25732574, 1, 191, 25, 25732564, 1, 251, 25, 25732478, 1, 156, 25, 25732546, 1, 139, 25, 25732498, 1, 242, 25, 25732557, 1, 133, 25, 25732477, 1, 162, 25, 25732515, 1, 213, 25, 25732584, 1, 165, 25, 25732514, 1, 212, 25, 25732476, 1, 227, 25, 25732494, 1, 198, 25, 25732531, 1, 236, 25, 25732530, 1, 234, 25, 25732529, 1, 117, 25, 25732528, 1, 215, 25, 25732527, 1, 124, 25, 25732526, 1, 123, 25, 25732525, 1, 254, 25, 25732524, 1, 253, 25, 25732523, 1, 148, 25, 25732570, 1, 218, 25, 25732580, 1, 146, 25, 25732581, 1, 147, 25, 25732569, 1, 224, 25, 25732533, 1, 143, 25, 25732540, 1, 184, 25, 25732541, 1, 185, 25, 25732585, 1, 166, 25, 25732556, 1, 132, 25, 25732485, 1, 129, 25, 25732563, 1, 250, 25, 25732578, 1, 151, 25, 25732501, 1, 119, 25, 25732502, 1, 193, 25, 25732536, 1, 176, 25, 25732496, 1, 245, 25, 25732553, 1, 229, 25, 25732516, 1, 206, 25, 25732582, 1, 144, 25, 25732517, 1, 208, 25, 25732558, 1, 137, 25, 25732543, 1, 241, 25, 25732466, 1, 237, 25, 25732507, 1, 190, 25, 25732542, 1, 240, 25, 25732551, 1, 131, 25, 25732554, 1, 232, 25, 25732565, 1, 252, 25, 25732475, 1, 171, 25, 25732493, 1, 205, 25, 25732492, 1, 204, 25, 25732491, 1, 118, 25, 25732490, 1, 214, 25, 25928904, 1, 180, 25, 25732549, 1, 126, 25, 25732602, 1, 182, 25, 25732539, 1, 175, 25, 25732545, 1, 141, 25, 25732559, 1, 138, 25, 25732537, 1, 177, 25, 25732534, 1, 153, 25, 25732503, 1, 194, 25, 25732606, 1, 160, 25, 25732567, 1, 121, 25, 25732538, 1, 174, 25, 25732497, 1, 246, 25, 25732550, 1, 130, 25, 25732572, 1, 200, 25, 25732474, 1, 170, 25, 25732511, 1, 221, 25, 25732601, 1, 196, 25, 25732532, 1, 142, 25, 25732519, 1, 210, 25, 25732495, 1, 199, 25, 25732605, 1, 155, 25, 25732535, 1, 154, 25, 25732499, 1, 244, 25, 25732510, 1, 220, 25, 25732600, 1, 195, 25, 25732607, 1, 161, 25, 25732604, 1, 231, 25, 25732473, 1, 173, 25, 25732599, 1, 226, 26, 51465122, 1, 116, 26, 51465123, 0, 1];
        var c;
        var s;
        var A;
        var l = [3, 3, 3, 3, 2, 2, 2, 1, 1, 1];
        var p = 24576;
        var g = 16384;
        var b = 8192;
        var f = g | b;
        function h(E) {
          var z = E[1];
          var U = E[0][z >>> 3] >>> 7 - (z & 7) & 1;
          E[1]++;
          return U;
        }
        function y(E, z) {
          if (c == null) {
            c = {};
            for (var U = 0; U < o.length; U += 4) {
              c[o[U + 1]] = o.slice(U, U + 4);
            }
          }
          var Z = h(E);
          var Y = c[Z];
          while (Y == null) {
            Z = Z << 1 | h(E);
            Y = c[Z];
          }
          var O = Y[3];
          if (O != 0) {
            O = h(E) == 0 ? O : -O;
          }
          z[0] = Y[2];
          z[1] = O;
        }
        function w(E, z) {
          for (var U = 0; U < z; U++) {
            if ((E & 1) == 1) {
              E++;
            }
            E = E >>> 1;
          }
          return E;
        }
        function C(E, z) {
          return E >> z;
        }
        function Q(E, z, U, Z, Y, O) {
          z[U] = C(C(E[Y] * 11 - E[Y + O] * 4 + E[Y + O + O] + 4, 3) + E[Z], 1);
          z[U + O] = C(C(E[Y] * 5 + E[Y + O] * 4 - E[Y + O + O] + 4, 3) - E[Z], 1);
        }
        function I(E, z, U, Z, Y, O) {
          var H = E[Y - O] - E[Y + O];
          var j = E[Y];
          var R = E[Z];
          z[U] = C(C(H + 4, 3) + j + R, 1);
          z[U + O] = C(C(-H + 4, 3) + j - R, 1);
        }
        function M(E, z, U, Z, Y, O) {
          z[U] = C(C(E[Y] * 5 + E[Y - O] * 4 - E[Y - O - O] + 4, 3) + E[Z], 1);
          z[U + O] = C(C(E[Y] * 11 - E[Y - O] * 4 + E[Y - O - O] + 4, 3) - E[Z], 1);
        }
        function v(E) {
          E = E < 0 ? 0 : E > 4095 ? 4095 : E;
          E = A[E] >>> 2;
          return E;
        }
        function F(E, z, U, Z, Y, O) {
          Z = new Uint16Array(Z.buffer);
          var H = Date.now();
          var j = a._binBE;
          var R = z + U;
          var V;
          var oe;
          var te;
          var de;
          var Ne;
          var me;
          var be;
          var ne;
          var T;
          var ee;
          var Ge;
          var Le;
          var qe;
          var _e;
          var we;
          var ge;
          var le;
          var ve;
          z += 4;
          var Be = O[0] == 1;
          while (z < R) {
            var K = j.readShort(E, z);
            var Ee = j.readUshort(E, z + 2);
            z += 4;
            if (K == 12) {
              V = Ee;
            } else if (K == 20) {
              oe = Ee;
            } else if (K == 21) {
              te = Ee;
            } else if (K == 48) {
              de = Ee;
            } else if (K == 53) {
              Ne = Ee;
            } else if (K == 35) {
              me = Ee;
            } else if (K == 62) {
              be = Ee;
            } else if (K == 101) {
              ne = Ee;
            } else if (K == 109) {
              T = Ee;
            } else if (K == 84) {
              ee = Ee;
            } else if (K == 106) {
              Ge = Ee;
            } else if (K == 107) {
              Le = Ee;
            } else if (K == 108) {
              qe = Ee;
            } else if (K == 102) {
              _e = Ee;
            } else if (K == 104) {
              we = Ee;
            } else if (K == 105) {
              ge = Ee;
            } else {
              var Ke = K < 0 ? -K : K;
              var De = Ke & 65280;
              var ze = 0;
              if (Ke & f) {
                if (Ke & b) {
                  ze = Ee & 65535;
                  ze += (Ke & 255) << 16;
                } else {
                  ze = Ee & 65535;
                }
              }
              if ((Ke & p) == p) {
                if (le == null) {
                  le = [];
                  for (var je = 0; je < 4; je++) {
                    le[je] = new Int16Array((oe >>> 1) * (te >>> 1));
                  }
                  ve = new Int16Array((oe >>> 1) * (te >>> 1));
                  s = new Int16Array(1024);
                  for (var je = 0; je < 1024; je++) {
                    var Je = je - 512;
                    var pn = Math.abs(Je);
                    var V = Math.floor(pn * 768 * pn * pn / 16581375) + pn;
                    s[je] = Math.sign(Je) * V;
                  }
                  A = new Uint16Array(4096);
                  var sn = 65535;
                  for (var je = 0; je < 4096; je++) {
                    var Qn = je;
                    var Gn = sn * (Math.pow(113, Qn / 4095) - 1) / 112;
                    A[je] = Math.min(Gn, sn);
                  }
                }
                var On = le[be];
                var Pn = w(oe, 1 + l[de]);
                var Bn = w(te, 1 + l[de]);
                if (de == 0) {
                  for (var se = 0; se < Bn; se++) {
                    for (var Me = 0; Me < Pn; Me++) {
                      var Ye = z + (se * Pn + Me) * 2;
                      On[se * (oe >>> 1) + Me] = E[Ye] << 8 | E[Ye + 1];
                    }
                  }
                } else {
                  var Ze = [E, z * 8];
                  var yn = [];
                  var In = 0;
                  var nn = Pn * Bn;
                  var tn = [0, 0];
                  var Mn = 0;
                  var Ee = 0;
                  while (In < nn) {
                    y(Ze, tn);
                    Mn = tn[0];
                    Ee = tn[1];
                    while (Mn > 0) {
                      yn[In++] = Ee;
                      Mn--;
                    }
                  }
                  var $n = (de - 1) % 3;
                  var Ln = $n != 1 ? Pn : 0;
                  var fn = $n != 0 ? Bn : 0;
                  for (var se = 0; se < Bn; se++) {
                    var gn = (se + fn) * (oe >>> 1) + Ln;
                    var Cn = se * Pn;
                    for (var Me = 0; Me < Pn; Me++) {
                      On[gn + Me] = s[yn[Cn + Me] + 512] * Ne;
                    }
                  }
                  if ($n == 2) {
                    var we = oe >>> 1;
                    var jn = Pn * 2;
                    var It = Bn * 2;
                    for (var se = 0; se < Bn; se++) {
                      for (var Me = 0; Me < jn; Me++) {
                        var je = se * 2 * we + Me;
                        var sa = se * we + Me;
                        var Mt = Bn * we + sa;
                        if (se == 0) {
                          Q(On, ve, je, Mt, sa, we);
                        } else if (se == Bn - 1) {
                          M(On, ve, je, Mt, sa, we);
                        } else {
                          I(On, ve, je, Mt, sa, we);
                        }
                      }
                    }
                    var Aa = On;
                    On = ve;
                    ve = Aa;
                    for (var se = 0; se < It; se++) {
                      for (var Me = 0; Me < Pn; Me++) {
                        var je = se * we + Me * 2;
                        var sa = se * we + Me;
                        var Mt = Pn + sa;
                        if (Me == 0) {
                          Q(On, ve, je, Mt, sa, 1);
                        } else if (Me == Pn - 1) {
                          M(On, ve, je, Mt, sa, 1);
                        } else {
                          I(On, ve, je, Mt, sa, 1);
                        }
                      }
                    }
                    var Aa = On;
                    On = ve;
                    ve = Aa;
                    var di = [];
                    var un = 2 - ~~((de - 1) / 3);
                    for (var pe = 0; pe < 3; pe++) {
                      di[pe] = T >> 14 - pe * 2 & 3;
                    }
                    var We = di[un];
                    if (We != 0) {
                      for (var se = 0; se < It; se++) {
                        for (var Me = 0; Me < jn; Me++) {
                          var je = se * we + Me;
                          On[je] = On[je] << We;
                        }
                      }
                    }
                  }
                }
                if (de == 9 && be == 3) {
                  var Xe = le[0];
                  var J = le[1];
                  var q = le[2];
                  var fe = le[3];
                  for (var se = 0; se < te; se += 2) {
                    for (var Me = 0; Me < oe; Me += 2) {
                      var Fe = se * oe + Me;
                      var Ye = (se >>> 1) * (oe >>> 1) + (Me >>> 1);
                      var cn = Xe[Ye];
                      var Hn = J[Ye] - 2048;
                      var Xn = q[Ye] - 2048;
                      var jt = fe[Ye] - 2048;
                      var ra = (Hn << 1) + cn;
                      var _a = (Xn << 1) + cn;
                      var Bt = cn + jt;
                      var da = cn - jt;
                      if (Be) {
                        Z[Fe] = v(Bt);
                        Z[Fe + 1] = v(_a);
                        Z[Fe + oe] = v(ra);
                        Z[Fe + oe + 1] = v(da);
                      } else {
                        Z[Fe] = v(ra);
                        Z[Fe + 1] = v(Bt);
                        Z[Fe + oe] = v(da);
                        Z[Fe + oe + 1] = v(_a);
                      }
                    }
                  }
                }
                z += ze * 4;
              } else if (Ke == 16388) {
                z += ze * 4;
              } else if (De == 8192 || De == 8448 || De == 9216) ;else {
                throw Ke.toString(16);
              }
            }
          }
          console.log(Date.now() - H);
        }
        return F;
      }();
      a.decode._decodeLogLuv32 = function (o, c, s, A, l, p) {
        var g = o.width;
        var b = g * 4;
        var f = 0;
        var h = new Uint8Array(b);
        while (f < A) {
          var y = 0;
          while (y < b) {
            var w = c[s + f];
            f++;
            if (w < 128) {
              for (var C = 0; C < w; C++) {
                h[y + C] = c[s + f + C];
              }
              y += w;
              f += w;
            } else {
              w = w - 126;
              for (var C = 0; C < w; C++) {
                h[y + C] = c[s + f];
              }
              y += w;
              f++;
            }
          }
          for (var Q = 0; Q < g; Q++) {
            l[p + 0] = h[Q];
            l[p + 1] = h[Q + g];
            l[p + 2] = h[Q + g * 2];
            l[p + 4] = h[Q + g * 3];
            p += 6;
          }
        }
      };
      a.decode._ljpeg_diff = function (o, c, s) {
        var A = a.decode._getbithuff;
        var l;
        var p;
        l = A(o, c, s[0], s);
        p = A(o, c, l, 0);
        if ((p & 1 << l - 1) == 0) {
          p -= (1 << l) - 1;
        }
        return p;
      };
      a.decode._decodeARW = function (o, c, s, A, l, p) {
        var g = o.t256[0];
        var b = o.t257[0];
        var f = o.t258[0];
        var h = o.isLE ? a._binLE : a._binBE;
        var y = g * b == A || g * b * 1.5 == A;
        if (!y) {
          b += 8;
          var w = [s, 0, 0, 0];
          var C = new Uint16Array(32770);
          var Q = [3857, 3856, 3599, 3342, 3085, 2828, 2571, 2314, 2057, 1800, 1543, 1286, 1029, 772, 771, 768, 514, 513];
          var be;
          var I;
          var M;
          var j;
          var H;
          var v = 0;
          var F = a.decode._ljpeg_diff;
          C[0] = 15;
          for (M = be = 0; be < 18; be++) {
            var E = 32768 >>> (Q[be] >>> 8);
            for (var I = 0; I < E; I++) {
              C[++M] = Q[be];
            }
          }
          for (j = g; j--;) {
            for (H = 0; H < b + 1; H += 2) {
              if (H == b) {
                H = 1;
              }
              v += F(c, w, C);
              if (H < b) {
                var z = v & 4095;
                a.decode._putsF(l, (H * g + j) * f, z << 16 - f);
              }
            }
          }
          return;
        }
        if (g * b * 1.5 == A) {
          for (var be = 0; be < A; be += 3) {
            var U = c[s + be + 0];
            var Z = c[s + be + 1];
            var Y = c[s + be + 2];
            l[p + be] = Z << 4 | U >>> 4;
            l[p + be + 1] = U << 4 | Y >>> 4;
            l[p + be + 2] = Y << 4 | Z >>> 4;
          }
          return;
        }
        var O = new Uint16Array(16);
        var H;
        var j;
        var R;
        var V;
        var oe;
        var te;
        var de;
        var Ne;
        var me;
        var be;
        var ne;
        var T = new Uint8Array(g + 1);
        for (H = 0; H < b; H++) {
          for (var ee = 0; ee < g; ee++) {
            T[ee] = c[s++];
          }
          ne = 0;
          j = 0;
          for (; j < g - 30; ne += 16) {
            V = (R = h.readUint(T, ne)) & 2047;
            oe = R >>> 11 & 2047;
            te = R >>> 22 & 15;
            de = R >>> 26 & 15;
            for (Ne = 0; Ne < 4 && 128 << Ne <= V - oe; Ne++);
            me = 30;
            be = 0;
            for (; be < 16; be++) {
              if (be == te) {
                O[be] = V;
              } else if (be == de) {
                O[be] = oe;
              } else {
                O[be] = ((h.readUshort(T, ne + (me >> 3)) >>> (me & 7) & 127) << Ne) + oe;
                if (O[be] > 2047) {
                  O[be] = 2047;
                }
                me += 7;
              }
            }
            for (be = 0; be < 16; be++, j += 2) {
              var z = O[be] << 1;
              a.decode._putsF(l, (H * g + j) * f, z << 16 - f);
            }
            j -= j & 1 ? 1 : 31;
          }
        }
      };
      a.decode._decodeNikon = function (o, c, s, A, l, p, g) {
        var b = [[0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 5, 4, 3, 6, 2, 7, 1, 0, 8, 9, 11, 10, 12], [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 57, 90, 56, 39, 22, 5, 4, 3, 2, 1, 0, 11, 12, 12], [0, 0, 1, 4, 2, 3, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 5, 4, 6, 3, 7, 2, 8, 1, 9, 0, 10, 11, 12], [0, 0, 1, 4, 3, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 0, 5, 6, 4, 7, 8, 3, 9, 2, 1, 0, 10, 11, 12, 13, 14], [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 1, 2, 0, 0, 0, 0, 0, 8, 92, 75, 58, 41, 7, 6, 5, 4, 3, 2, 1, 0, 13, 14], [0, 0, 1, 4, 2, 2, 3, 1, 2, 0, 0, 0, 0, 0, 0, 0, 0, 7, 6, 8, 5, 9, 4, 10, 3, 11, 12, 2, 0, 1, 13, 14]];
        var f = o.t256[0];
        var h = o.t257[0];
        var y = o.t258[0];
        var w = 0;
        var C = 0;
        var Q = a.decode._make_decoder;
        var I = a.decode._getbithuff;
        var M = c[0].exifIFD.makerNote;
        var v = M.t150 ? M.t150 : M.t140;
        var F = 0;
        var E = v[F++];
        var z = v[F++];
        if (E == 73 || z == 88) {
          F += 2110;
        }
        if (E == 70) {
          w = 2;
        }
        if (y == 14) {
          w += 3;
        }
        var U = [[0, 0], [0, 0]];
        var Z = o.isLE ? a._binLE : a._binBE;
        for (var R = 0; R < 2; R++) {
          for (var Y = 0; Y < 2; Y++) {
            U[R][Y] = Z.readShort(v, F);
            F += 2;
          }
        }
        var O = 1 << y & 32767;
        var H = 0;
        var j = Z.readShort(v, F);
        F += 2;
        if (j > 1) {
          H = Math.floor(O / (j - 1));
        }
        if (E == 68 && z == 32 && H > 0) {
          C = Z.readShort(v, 562);
        }
        var R;
        var V;
        var oe;
        var te;
        var de;
        var Ne;
        var me = 0;
        var be = [0, 0];
        var ne = Q(b[w]);
        var T = [A, 0, 0, 0];
        for (me = V = 0; V < h; V++) {
          if (C && V == C) {
            ne = Q(b[w + 1]);
          }
          for (oe = 0; oe < f; oe++) {
            R = I(s, T, ne[0], ne);
            te = R & 15;
            de = R >>> 4;
            Ne = (I(s, T, te - de, 0) << 1) + 1 << de >>> 1;
            if ((Ne & 1 << te - 1) == 0) {
              Ne -= (1 << te) - (de == 0 ? 1 : 0);
            }
            if (oe < 2) {
              be[oe] = U[V & 1][oe] += Ne;
            } else {
              be[oe & 1] += Ne;
            }
            var ee = Math.min(Math.max(be[oe & 1], 0), (1 << y) - 1);
            var Ge = (V * f + oe) * y;
            a.decode._putsF(p, Ge, ee << 16 - y);
          }
        }
      };
      a.decode._putsF = function (o, c, s) {
        s = s << 8 - (c & 7);
        var A = c >>> 3;
        o[A] |= s >>> 16;
        o[A + 1] |= s >>> 8;
        o[A + 2] |= s;
      };
      a.decode._getbithuff = function (o, c, s, A) {
        var l = 0;
        var p = a.decode._get_byte;
        var g;
        var b = c[0];
        var f = c[1];
        var h = c[2];
        var y = c[3];
        if (s == 0 || h < 0) {
          return 0;
        }
        while (!y && h < s && (g = o[b++]) != -1 && !(y = l && g == 255 && o[b++])) {
          f = (f << 8) + g;
          h += 8;
        }
        g = f << 32 - h >>> 32 - s;
        if (A) {
          h -= A[g + 1] >>> 8;
          g = A[g + 1] & 255;
        } else {
          h -= s;
        }
        if (h < 0) {
          throw "e";
        }
        c[0] = b;
        c[1] = f;
        c[2] = h;
        c[3] = y;
        return g;
      };
      a.decode._make_decoder = function (o) {
        var c;
        var s;
        var A;
        var l;
        var p;
        var g = [];
        for (c = 16; c != 0 && !o[c]; c--);
        var b = 17;
        g[0] = c;
        for (A = s = 1; s <= c; s++) {
          for (l = 0; l < o[s]; l++, ++b) {
            for (p = 0; p < 1 << c - s; p++) {
              if (A <= 1 << c) {
                g[A++] = s << 8 | o[b];
              }
            }
          }
        }
        return g;
      };
      a.decode._decodeNewJPEG = function (o, c, s, A, l, p) {
        A = Math.min(A, c.length - s);
        var g = o.t347;
        var b = g ? g.length : 0;
        var f = new Uint8Array(b + A);
        if (g) {
          var h = 216;
          var y = 217;
          var w = 0;
          for (var C = 0; C < b - 1; C++) {
            if (g[C] == 255 && g[C + 1] == y) {
              break;
            }
            f[w++] = g[C];
          }
          var Q = c[s];
          var I = c[s + 1];
          if (Q != 255 || I != h) {
            f[w++] = Q;
            f[w++] = I;
          }
          for (var C = 2; C < A; C++) {
            f[w++] = c[s + C];
          }
        } else {
          for (var C = 0; C < A; C++) {
            f[C] = c[s + C];
          }
        }
        if (o.t262[0] == 32803 || o.t259[0] == 7 && o.t262[0] == 34892) {
          var M = o.t258[0];
          var v = a.LosslessJpegDecode(f);
          var F = v.length;
          if (M == 16) {
            if (o.isLE) {
              for (var C = 0; C < F; C++) {
                l[p + (C << 1)] = v[C] & 255;
                l[p + (C << 1) + 1] = v[C] >>> 8;
              }
            } else {
              for (var C = 0; C < F; C++) {
                l[p + (C << 1)] = v[C] >>> 8;
                l[p + (C << 1) + 1] = v[C] & 255;
              }
            }
          } else if (M == 14 || M == 12 || M == 10) {
            var E = 16 - M;
            for (var C = 0; C < F; C++) {
              a.decode._putsF(l, C * M, v[C] << E);
            }
          } else if (M == 8) {
            for (var C = 0; C < F; C++) {
              l[p + C] = v[C];
            }
          } else {
            throw new Error("unsupported bit depth " + M);
          }
        } else {
          var z = new a.JpegDecoder();
          z.parse(f);
          var U = z.getData({
            width: z.width,
            height: z.height,
            forceRGB: true,
            isSourcePDF: false
          });
          for (var C = 0; C < U.length; C++) {
            l[p + C] = U[C];
          }
        }
        if (o.t262[0] == 6) {
          o.t262[0] = 2;
        }
      };
      a.decode._decodeOldJPEGInit = function (o, c, s, A) {
        var l = 216;
        var p = 217;
        var g = 219;
        var b = 196;
        var f = 221;
        var h = 192;
        var y = 218;
        var w = 0;
        var C = 0;
        var Q;
        var I;
        var M = false;
        var v;
        var F;
        var E;
        var z = o.t513;
        var U = z ? z[0] : 0;
        var Z = o.t514;
        var Y = Z ? Z[0] : 0;
        var O = o.t324 || o.t273 || z;
        var H = o.t530;
        var j = 0;
        var R = 0;
        var V = o.t277 ? o.t277[0] : 1;
        var oe = o.t515;
        if (O) {
          C = O[0];
          M = O.length > 1;
        }
        if (!M) {
          if (c[s] == 255 && c[s + 1] == l) {
            return {
              jpegOffset: s
            };
          }
          if (z != null) {
            if (c[s + U] == 255 && c[s + U + 1] == l) {
              w = s + U;
            } else {
              t("JPEGInterchangeFormat does not point to SOI");
            }
            if (Z == null) {
              t("JPEGInterchangeFormatLength field is missing");
            } else if (U >= C || U + Y <= C) {
              t("JPEGInterchangeFormatLength field value is invalid");
            }
            if (w != null) {
              return {
                jpegOffset: w
              };
            }
          }
        }
        if (H != null) {
          j = H[0];
          R = H[1];
        }
        if (z != null) {
          if (Z != null) {
            if (Y >= 2 && U + Y <= C) {
              if (c[s + U + Y - 2] == 255 && c[s + U + Y - 1] == l) {
                Q = new Uint8Array(Y - 2);
              } else {
                Q = new Uint8Array(Y);
              }
              for (v = 0; v < Q.length; v++) {
                Q[v] = c[s + U + v];
              }
              t("Incorrect JPEG interchange format: using JPEGInterchangeFormat offset to derive tables");
            } else {
              t("JPEGInterchangeFormat+JPEGInterchangeFormatLength > offset to first strip or tile");
            }
          }
        }
        if (Q == null) {
          var te = 0;
          var de = [];
          de[te++] = 255;
          de[te++] = l;
          var Ne = o.t519;
          if (Ne == null) {
            throw new Error("JPEGQTables tag is missing");
          }
          for (v = 0; v < Ne.length; v++) {
            de[te++] = 255;
            de[te++] = g;
            de[te++] = 0;
            de[te++] = 67;
            de[te++] = v;
            for (F = 0; F < 64; F++) {
              de[te++] = c[s + Ne[v] + F];
            }
          }
          for (E = 0; E < 2; E++) {
            var me = o[E == 0 ? "t520" : "t521"];
            if (me == null) {
              throw new Error((E == 0 ? "JPEGDCTables" : "JPEGACTables") + " tag is missing");
            }
            for (v = 0; v < me.length; v++) {
              de[te++] = 255;
              de[te++] = b;
              var be = 19;
              for (F = 0; F < 16; F++) {
                be += c[s + me[v] + F];
              }
              de[te++] = be >>> 8;
              de[te++] = be & 255;
              de[te++] = v | E << 4;
              for (F = 0; F < 16; F++) {
                de[te++] = c[s + me[v] + F];
              }
              for (F = 0; F < be; F++) {
                de[te++] = c[s + me[v] + 16 + F];
              }
            }
          }
          de[te++] = 255;
          de[te++] = h;
          de[te++] = 0;
          de[te++] = 8 + V * 3;
          de[te++] = 8;
          de[te++] = o.height >>> 8 & 255;
          de[te++] = o.height & 255;
          de[te++] = o.width >>> 8 & 255;
          de[te++] = o.width & 255;
          de[te++] = V;
          if (V == 1) {
            de[te++] = 1;
            de[te++] = 17;
            de[te++] = 0;
          } else {
            for (v = 0; v < 3; v++) {
              de[te++] = v + 1;
              de[te++] = v != 0 ? 17 : (j & 15) << 4 | R & 15;
              de[te++] = v;
            }
          }
          if (oe != null && oe[0] != 0) {
            de[te++] = 255;
            de[te++] = f;
            de[te++] = 0;
            de[te++] = 4;
            de[te++] = oe[0] >>> 8 & 255;
            de[te++] = oe[0] & 255;
          }
          Q = new Uint8Array(de);
        }
        var ne = -1;
        v = 0;
        while (v < Q.length - 1) {
          if (Q[v] == 255 && Q[v + 1] == h) {
            ne = v;
            break;
          }
          v++;
        }
        if (ne == -1) {
          var T = new Uint8Array(Q.length + 10 + V * 3);
          T.set(Q);
          var ee = Q.length;
          ne = Q.length;
          Q = T;
          Q[ee++] = 255;
          Q[ee++] = h;
          Q[ee++] = 0;
          Q[ee++] = 8 + V * 3;
          Q[ee++] = 8;
          Q[ee++] = o.height >>> 8 & 255;
          Q[ee++] = o.height & 255;
          Q[ee++] = o.width >>> 8 & 255;
          Q[ee++] = o.width & 255;
          Q[ee++] = V;
          if (V == 1) {
            Q[ee++] = 1;
            Q[ee++] = 17;
            Q[ee++] = 0;
          } else {
            for (v = 0; v < 3; v++) {
              Q[ee++] = v + 1;
              Q[ee++] = v != 0 ? 17 : (j & 15) << 4 | R & 15;
              Q[ee++] = v;
            }
          }
        }
        if (c[C] == 255 && c[C + 1] == y) {
          var Ge = c[C + 2] << 8 | c[C + 3];
          I = new Uint8Array(Ge + 2);
          I[0] = c[C];
          I[1] = c[C + 1];
          I[2] = c[C + 2];
          I[3] = c[C + 3];
          for (v = 0; v < Ge - 2; v++) {
            I[v + 4] = c[C + v + 4];
          }
        } else {
          I = new Uint8Array(8 + V * 2);
          var Le = 0;
          I[Le++] = 255;
          I[Le++] = y;
          I[Le++] = 0;
          I[Le++] = 6 + V * 2;
          I[Le++] = V;
          if (V == 1) {
            I[Le++] = 1;
            I[Le++] = 0;
          } else {
            for (v = 0; v < 3; v++) {
              I[Le++] = v + 1;
              I[Le++] = v << 4 | v;
            }
          }
          I[Le++] = 0;
          I[Le++] = 63;
          I[Le++] = 0;
        }
        return {
          jpegOffset: s,
          tables: Q,
          sosMarker: I,
          sofPosition: ne
        };
      };
      a.decode._decodeOldJPEG = function (o, c, s, A, l, p) {
        var g;
        var b;
        var f;
        var h;
        var y;
        var w = a.decode._decodeOldJPEGInit(o, c, s, A);
        if (w.jpegOffset != null) {
          b = s + A - w.jpegOffset;
          h = new Uint8Array(b);
          for (g = 0; g < b; g++) {
            h[g] = c[w.jpegOffset + g];
          }
        } else {
          f = w.tables.length;
          h = new Uint8Array(f + w.sosMarker.length + A + 2);
          h.set(w.tables);
          y = f;
          h[w.sofPosition + 5] = o.height >>> 8 & 255;
          h[w.sofPosition + 6] = o.height & 255;
          h[w.sofPosition + 7] = o.width >>> 8 & 255;
          h[w.sofPosition + 8] = o.width & 255;
          if (c[s] != 255 || c[s + 1] != SOS) {
            h.set(w.sosMarker, y);
            y += sosMarker.length;
          }
          for (g = 0; g < A; g++) {
            h[y++] = c[s + g];
          }
          h[y++] = 255;
          h[y++] = EOI;
        }
        var C = new a.JpegDecoder();
        C.parse(h);
        var Q = C.getData({
          width: C.width,
          height: C.height,
          forceRGB: true,
          isSourcePDF: false
        });
        for (var g = 0; g < Q.length; g++) {
          l[p + g] = Q[g];
        }
        if (o.t262 && o.t262[0] == 6) {
          o.t262[0] = 2;
        }
      };
      a.decode._decodePackBits = function (o, c, s, A, l) {
        var p = new Int8Array(o.buffer);
        var g = new Int8Array(A.buffer);
        var b = c + s;
        while (c < b) {
          var f = p[c];
          c++;
          if (f >= 0 && f < 128) {
            for (var h = 0; h < f + 1; h++) {
              g[l] = p[c];
              l++;
              c++;
            }
          }
          if (f >= -127 && f < 0) {
            for (var h = 0; h < -f + 1; h++) {
              g[l] = p[c];
              l++;
            }
            c++;
          }
        }
        return l;
      };
      a.decode._decodeThunder = function (o, c, s, A, l) {
        var p = [0, 1, 0, -1];
        var g = [0, 1, 2, 3, 0, -3, -2, -1];
        var b = c + s;
        var f = l * 2;
        var h = 0;
        while (c < b) {
          var y = o[c];
          var w = y >>> 6;
          var C = y & 63;
          c++;
          if (w == 3) {
            h = C & 15;
            A[f >>> 1] |= h << (1 - f & 1) * 4;
            f++;
          }
          if (w == 0) {
            for (var Q = 0; Q < C; Q++) {
              A[f >>> 1] |= h << (1 - f & 1) * 4;
              f++;
            }
          }
          if (w == 2) {
            for (var Q = 0; Q < 2; Q++) {
              var I = C >>> (1 - Q) * 3 & 7;
              if (I != 4) {
                h += g[I];
                A[f >>> 1] |= h << (1 - f & 1) * 4;
                f++;
              }
            }
          }
          if (w == 1) {
            for (var Q = 0; Q < 3; Q++) {
              var I = C >>> (2 - Q) * 2 & 3;
              if (I != 2) {
                h += p[I];
                A[f >>> 1] |= h << (1 - f & 1) * 4;
                f++;
              }
            }
          }
        }
      };
      a.decode._dmap = {
        "1": 0,
        "011": 1,
        "000011": 2,
        "0000011": 3,
        "010": -1,
        "000010": -2,
        "0000010": -3
      };
      a.decode._lens = function () {
        function o(f, h, y, w) {
          for (var C = 0; C < h.length; C++) {
            f[h[C]] = y + C * w;
          }
        }
        var c = "00110101,000111,0111,1000,1011,1100,1110,1111,10011,10100,00111,01000,001000,000011,110100,110101,101010,101011,0100111,0001100,0001000,0010111,0000011,0000100,0101000,0101011,0010011,0100100,0011000,00000010,00000011,00011010,00011011,00010010,00010011,00010100,00010101,00010110,00010111,00101000,00101001,00101010,00101011,00101100,00101101,00000100,00000101,00001010,00001011,01010010,01010011,01010100,01010101,00100100,00100101,01011000,01011001,01011010,01011011,01001010,01001011,00110010,00110011,00110100";
        var s = "0000110111,010,11,10,011,0011,0010,00011,000101,000100,0000100,0000101,0000111,00000100,00000111,000011000,0000010111,0000011000,0000001000,00001100111,00001101000,00001101100,00000110111,00000101000,00000010111,00000011000,000011001010,000011001011,000011001100,000011001101,000001101000,000001101001,000001101010,000001101011,000011010010,000011010011,000011010100,000011010101,000011010110,000011010111,000001101100,000001101101,000011011010,000011011011,000001010100,000001010101,000001010110,000001010111,000001100100,000001100101,000001010010,000001010011,000000100100,000000110111,000000111000,000000100111,000000101000,000001011000,000001011001,000000101011,000000101100,000001011010,000001100110,000001100111";
        var A = "11011,10010,010111,0110111,00110110,00110111,01100100,01100101,01101000,01100111,011001100,011001101,011010010,011010011,011010100,011010101,011010110,011010111,011011000,011011001,011011010,011011011,010011000,010011001,010011010,011000,010011011";
        var l = "0000001111,000011001000,000011001001,000001011011,000000110011,000000110100,000000110101,0000001101100,0000001101101,0000001001010,0000001001011,0000001001100,0000001001101,0000001110010,0000001110011,0000001110100,0000001110101,0000001110110,0000001110111,0000001010010,0000001010011,0000001010100,0000001010101,0000001011010,0000001011011,0000001100100,0000001100101";
        var p = "00000001000,00000001100,00000001101,000000010010,000000010011,000000010100,000000010101,000000010110,000000010111,000000011100,000000011101,000000011110,000000011111";
        c = c.split(",");
        s = s.split(",");
        A = A.split(",");
        l = l.split(",");
        p = p.split(",");
        var g = {};
        var b = {};
        o(g, c, 0, 1);
        o(g, A, 64, 64);
        o(g, p, 1792, 64);
        o(b, s, 0, 1);
        o(b, l, 64, 64);
        o(b, p, 1792, 64);
        return [g, b];
      }();
      a.decode._decodeG4 = function (o, c, s, A, l, p, g) {
        var b = a.decode;
        var f = c << 3;
        var h = 0;
        var y = "";
        var w = [];
        var C = [];
        for (var Q = 0; Q < p; Q++) {
          C.push(0);
        }
        C = b._makeDiff(C);
        var I = 0;
        var M = 0;
        var v = 0;
        var F = 0;
        var E = 0;
        var z = 0;
        var U = 0;
        var Z = "";
        var Y = 0;
        var O = Math.ceil(p / 8) * 8;
        while (f >>> 3 < c + s) {
          F = b._findDiff(C, I + (I == 0 ? 0 : 1), 1 - z);
          E = b._findDiff(C, F, z);
          var H = 0;
          if (g == 1) {
            H = o[f >>> 3] >>> 7 - (f & 7) & 1;
          }
          if (g == 2) {
            H = o[f >>> 3] >>> (f & 7) & 1;
          }
          f++;
          y += H;
          if (Z == "H") {
            if (b._lens[z][y] != null) {
              var j = b._lens[z][y];
              y = "";
              h += j;
              if (j < 64) {
                b._addNtimes(w, h, z);
                I += h;
                z = 1 - z;
                h = 0;
                Y--;
                if (Y == 0) {
                  Z = "";
                }
              }
            }
          } else {
            if (y == "0001") {
              y = "";
              b._addNtimes(w, E - I, z);
              I = E;
            }
            if (y == "001") {
              y = "";
              Z = "H";
              Y = 2;
            }
            if (b._dmap[y] != null) {
              M = F + b._dmap[y];
              b._addNtimes(w, M - I, z);
              I = M;
              y = "";
              z = 1 - z;
            }
          }
          if (w.length == p && Z == "") {
            b._writeBits(w, A, l * 8 + U * O);
            z = 0;
            U++;
            I = 0;
            C = b._makeDiff(w);
            w = [];
          }
        }
      };
      a.decode._findDiff = function (o, c, s) {
        for (var A = 0; A < o.length; A += 2) {
          if (o[A] >= c && o[A + 1] == s) {
            return o[A];
          }
        }
      };
      a.decode._makeDiff = function (o) {
        var c = [];
        if (o[0] == 1) {
          c.push(0, 1);
        }
        for (var s = 1; s < o.length; s++) {
          if (o[s - 1] != o[s]) {
            c.push(s, o[s]);
          }
        }
        c.push(o.length, 0, o.length, 1);
        return c;
      };
      a.decode._decodeG2 = function (o, c, s, A, l, p, g) {
        var b = a.decode;
        var f = c << 3;
        var h = 0;
        var y = "";
        var w = [];
        var C = 0;
        var Q = 0;
        var I = Math.ceil(p / 8) * 8;
        while (f >>> 3 < c + s) {
          var M = 0;
          if (g == 1) {
            M = o[f >>> 3] >>> 7 - (f & 7) & 1;
          }
          if (g == 2) {
            M = o[f >>> 3] >>> (f & 7) & 1;
          }
          f++;
          y += M;
          h = b._lens[C][y];
          if (h != null) {
            b._addNtimes(w, h, C);
            y = "";
            if (h < 64) {
              C = 1 - C;
            }
            if (w.length == p) {
              b._writeBits(w, A, l * 8 + Q * I);
              w = [];
              Q++;
              C = 0;
              if ((f & 7) != 0) {
                f += 8 - (f & 7);
              }
              if (h >= 64) {
                f += 8;
              }
            }
          }
        }
      };
      a.decode._decodeG3 = function (o, c, s, A, l, p, g, b) {
        var f = a.decode;
        var h = c << 3;
        var y = 0;
        var w = "";
        var C = [];
        var Q = [];
        for (var I = 0; I < p; I++) {
          C.push(0);
        }
        var M = 0;
        var v = 0;
        var F = 0;
        var E = 0;
        var z = 0;
        var U = 0;
        var Z = -1;
        var Y = "";
        var O = 0;
        var H = true;
        var j = Math.ceil(p / 8) * 8;
        while (h >>> 3 < c + s) {
          E = f._findDiff(Q, M + (M == 0 ? 0 : 1), 1 - U);
          z = f._findDiff(Q, E, U);
          var R = 0;
          if (g == 1) {
            R = o[h >>> 3] >>> 7 - (h & 7) & 1;
          }
          if (g == 2) {
            R = o[h >>> 3] >>> (h & 7) & 1;
          }
          h++;
          w += R;
          if (H) {
            if (f._lens[U][w] != null) {
              var V = f._lens[U][w];
              w = "";
              y += V;
              if (V < 64) {
                f._addNtimes(C, y, U);
                U = 1 - U;
                y = 0;
              }
            }
          } else if (Y == "H") {
            if (f._lens[U][w] != null) {
              var V = f._lens[U][w];
              w = "";
              y += V;
              if (V < 64) {
                f._addNtimes(C, y, U);
                M += y;
                U = 1 - U;
                y = 0;
                O--;
                if (O == 0) {
                  Y = "";
                }
              }
            }
          } else {
            if (w == "0001") {
              w = "";
              f._addNtimes(C, z - M, U);
              M = z;
            }
            if (w == "001") {
              w = "";
              Y = "H";
              O = 2;
            }
            if (f._dmap[w] != null) {
              v = E + f._dmap[w];
              f._addNtimes(C, v - M, U);
              M = v;
              w = "";
              U = 1 - U;
            }
          }
          if (w.endsWith("000000000001")) {
            if (Z >= 0) {
              f._writeBits(C, A, l * 8 + Z * j);
            }
            if (b) {
              if (g == 1) {
                H = (o[h >>> 3] >>> 7 - (h & 7) & 1) == 1;
              }
              if (g == 2) {
                H = (o[h >>> 3] >>> (h & 7) & 1) == 1;
              }
              h++;
            }
            w = "";
            U = 0;
            Z++;
            M = 0;
            Q = f._makeDiff(C);
            C = [];
          }
        }
        if (C.length == p) {
          f._writeBits(C, A, l * 8 + Z * j);
        }
      };
      a.decode._addNtimes = function (o, c, s) {
        for (var A = 0; A < c; A++) {
          o.push(s);
        }
      };
      a.decode._writeBits = function (o, c, s) {
        for (var A = 0; A < o.length; A++) {
          c[s + A >>> 3] |= o[A] << 7 - (s + A & 7);
        }
      };
      a.decode._decodeLZW = a.decode._decodeLZW = function () {
        var o;
        var c;
        var s;
        var A;
        var l = 0;
        var p = 0;
        var g = 0;
        var b = 0;
        function f() {
          var v = o >>> 3;
          var F = c[v] << 16 | c[v + 1] << 8 | c[v + 2];
          var E = F >>> 24 - (o & 7) - p & (1 << p) - 1;
          o += p;
          return E;
        }
        var h = new Uint32Array(16384);
        var y = 0;
        function w(v) {
          if (v == y) {
            return;
          }
          y = v;
          g = 1 << v;
          b = g + 1;
          for (var F = 0; F < b + 1; F++) {
            h[F * 4] = h[F * 4 + 3] = F;
            h[F * 4 + 1] = 65535;
            h[F * 4 + 2] = 1;
          }
        }
        function C(v) {
          p = v + 1;
          l = b + 1;
        }
        function Q(v) {
          var F = v << 2;
          var E = h[F + 2];
          var z = A + E - 1;
          while (F != 65535) {
            s[z--] = h[F];
            F = h[F + 1];
          }
          A += E;
        }
        function I(v, F) {
          var E = l << 2;
          var z = v << 2;
          h[E] = h[(F << 2) + 3];
          h[E + 1] = z;
          h[E + 2] = h[z + 2] + 1;
          h[E + 3] = h[z + 3];
          l++;
          if (l + 1 == 1 << p && p != 12) {
            p++;
          }
        }
        function M(v, F, E, z, U, Z) {
          o = F << 3;
          c = v;
          s = z;
          A = U;
          var Y = F + E << 3;
          var O = 0;
          var H = 0;
          w(Z);
          C(Z);
          while (o < Y && (O = f()) != b) {
            if (O == g) {
              C(Z);
              O = f();
              if (O == b) {
                break;
              }
              Q(O);
            } else if (O < l) {
              Q(O);
              I(H, O);
            } else {
              I(H, H);
              Q(l - 1);
            }
            H = O;
          }
          return A;
        }
        return M;
      }();
      a.tags = {};
      a._types = function () {
        var o = new Array(250);
        o.fill(0);
        o = o.concat([0, 0, 0, 0, 4, 3, 3, 3, 3, 3, 0, 0, 3, 0, 0, 0, 3, 0, 0, 2, 2, 2, 2, 4, 3, 0, 0, 3, 4, 4, 3, 3, 5, 5, 3, 2, 5, 5, 0, 0, 0, 0, 4, 4, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0, 2, 2, 0, 0, 0, 0, 0, 0, 0, 0, 2, 2, 3, 5, 5, 3, 0, 3, 3, 4, 4, 4, 3, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 3, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]);
        var c = {
          33432: 2,
          33434: 5,
          33437: 5,
          34665: 4,
          34850: 3,
          34853: 4,
          34855: 3,
          34864: 3,
          34866: 4,
          36864: 7,
          36867: 2,
          36868: 2,
          37121: 7,
          37377: 10,
          37378: 5,
          37380: 10,
          37381: 5,
          37383: 3,
          37384: 3,
          37385: 3,
          37386: 5,
          37510: 7,
          37520: 2,
          37521: 2,
          37522: 2,
          40960: 7,
          40961: 3,
          40962: 4,
          40963: 4,
          40965: 4,
          41486: 5,
          41487: 5,
          41488: 3,
          41985: 3,
          41986: 3,
          41987: 3,
          41988: 5,
          41989: 3,
          41990: 3,
          41993: 3,
          41994: 3,
          41995: 7,
          41996: 3,
          42032: 2,
          42033: 2,
          42034: 5,
          42036: 2,
          42037: 2,
          59932: 7
        };
        return {
          basic: {
            main: o,
            rest: c
          },
          gps: {
            main: [1, 2, 5, 2, 5, 1, 5, 5, 0, 9],
            rest: {
              18: 2,
              29: 2
            }
          }
        };
      }();
      a._readIFD = function (o, c, s, A, l, p) {
        var g = o.readUshort(c, s);
        s += 2;
        var b = {};
        if (p.debug) {
          t("   ".repeat(l), A.length - 1, ">>>----------------");
        }
        for (var f = 0; f < g; f++) {
          var h = o.readUshort(c, s);
          s += 2;
          var y = o.readUshort(c, s);
          s += 2;
          var w = o.readUint(c, s);
          s += 4;
          var C = o.readUint(c, s);
          s += 4;
          var Q = [];
          if (y == 1 || y == 7) {
            var I = w < 5 ? s - 4 : C;
            if (I + w > c.buffer.byteLength) {
              w = c.buffer.byteLength - I;
            }
            Q = new Uint8Array(c.buffer, I, w);
          }
          if (y == 2) {
            var M = w < 5 ? s - 4 : C;
            var v = c[M];
            var F = Math.max(0, Math.min(w - 1, c.length - M));
            if (v < 128 || F == 0) {
              Q.push(o.readASCII(c, M, F));
            } else {
              Q = new Uint8Array(c.buffer, M, F);
            }
          }
          if (y == 3) {
            for (var E = 0; E < w; E++) {
              Q.push(o.readUshort(c, (w < 3 ? s - 4 : C) + E * 2));
            }
          }
          if (y == 4 || y == 13) {
            for (var E = 0; E < w; E++) {
              Q.push(o.readUint(c, (w < 2 ? s - 4 : C) + E * 4));
            }
          }
          if (y == 5 || y == 10) {
            var z = y == 5 ? o.readUint : o.readInt;
            for (var E = 0; E < w; E++) {
              Q.push([z(c, C + E * 8), z(c, C + E * 8 + 4)]);
            }
          }
          if (y == 8) {
            for (var E = 0; E < w; E++) {
              Q.push(o.readShort(c, (w < 3 ? s - 4 : C) + E * 2));
            }
          }
          if (y == 9) {
            for (var E = 0; E < w; E++) {
              Q.push(o.readInt(c, (w < 2 ? s - 4 : C) + E * 4));
            }
          }
          if (y == 11) {
            for (var E = 0; E < w; E++) {
              Q.push(o.readFloat(c, C + E * 4));
            }
          }
          if (y == 12) {
            for (var E = 0; E < w; E++) {
              Q.push(o.readDouble(c, C + E * 8));
            }
          }
          if (w != 0 && Q.length == 0) {
            t(h, "unknown TIFF tag type: ", y, "num:", w);
            if (f == 0) {
              return;
            }
            continue;
          }
          if (p.debug) {
            t("   ".repeat(l), h, y, a.tags[h], Q);
          }
          b["t" + h] = Q;
          if (h == 330 && b.t272 && b.t272[0] == "DSLR-A100") ;else if (h == 330 || h == 34665 || h == 34853 || h == 50740 && o.readUshort(c, o.readUint(Q, 0)) < 300 || h == 61440) {
            var U = h == 50740 ? [o.readUint(Q, 0)] : Q;
            var Z = [];
            for (var E = 0; E < U.length; E++) {
              a._readIFD(o, c, U[E], Z, l + 1, p);
            }
            if (h == 330) {
              b.subIFD = Z;
            }
            if (h == 34665) {
              b.exifIFD = Z[0];
            }
            if (h == 34853) {
              b.gpsiIFD = Z[0];
            }
            if (h == 50740) {
              b.dngPrvt = Z[0];
            }
            if (h == 61440) {
              b.fujiIFD = Z[0];
            }
          }
          if (h == 37500 && p.parseMN) {
            var Y = Q;
            if (o.readASCII(Y, 0, 5) == "Nikon") {
              b.makerNote = a.decode(Y.slice(10).buffer)[0];
            } else if (o.readASCII(Y, 0, 5) == "OLYMP" || o.readASCII(Y, 0, 9) == "OM SYSTEM") {
              var O = [8208, 8224, 8240, 8256, 8272];
              var H = [];
              a._readIFD(o, Y, Y[1] == 77 ? 16 : Y[5] == 85 ? 12 : 8, H, l + 1, p);
              var j = b.makerNote = H.pop();
              for (var E = 0; E < O.length; E++) {
                var R = "t" + O[E];
                if (j[R] == null) {
                  continue;
                }
                a._readIFD(o, Y, j[R][0], H, l + 1, p);
                j[R] = H.pop();
              }
              if (j.t12288) {
                a._readIFD(o, j.t12288, 0, H, l + 1, p);
                j.t12288 = H.pop();
              }
            } else if (o.readUshort(c, C) < 300 && o.readUshort(c, C + 4) <= 12) {
              var H = [];
              a._readIFD(o, c, C, H, l + 1, p);
              b.makerNote = H[0];
            }
          }
        }
        A.push(b);
        if (p.debug) {
          t("   ".repeat(l), "<<<---------------");
        }
        return s;
      };
      a._writeIFD = function (o, c, s, A, l) {
        var p = Object.keys(l);
        var g = p.length;
        if (l.exifIFD) {
          g--;
        }
        if (l.gpsiIFD) {
          g--;
        }
        o.writeUshort(s, A, g);
        A += 2;
        var b = A + g * 12 + 4;
        for (var f = 0; f < p.length; f++) {
          var h = p[f];
          if (h == "t34665" || h == "t34853") {
            continue;
          }
          if (h == "exifIFD") {
            h = "t34665";
          }
          if (h == "gpsiIFD") {
            h = "t34853";
          }
          var y = parseInt(h.slice(1));
          var w = c.main[y];
          if (w == null) {
            w = c.rest[y];
          }
          if (w == null || w == 0) {
            throw new Error("unknown type of tag: " + y);
          }
          var C = l[h];
          if (y == 34665) {
            var Q = a._writeIFD(o, c, s, b, l.exifIFD);
            C = [b];
            b = Q[1];
          }
          if (y == 34853) {
            var Q = a._writeIFD(o, a._types.gps, s, b, l.gpsiIFD);
            C = [b];
            b = Q[1];
          }
          if (w == 2) {
            C = C[0] + "\0";
          }
          var I = C.length;
          o.writeUshort(s, A, y);
          A += 2;
          o.writeUshort(s, A, w);
          A += 2;
          o.writeUint(s, A, I);
          A += 4;
          var M = [-1, 1, 1, 2, 4, 8, 0, 1, 0, 4, 8, 0, 8][w] * I;
          var v = A;
          if (M > 4) {
            o.writeUint(s, A, b);
            v = b;
          }
          if (w == 1 || w == 7) {
            for (var F = 0; F < I; F++) {
              s[v + F] = C[F];
            }
          } else if (w == 2) {
            o.writeASCII(s, v, C);
          } else if (w == 3) {
            for (var F = 0; F < I; F++) {
              o.writeUshort(s, v + F * 2, C[F]);
            }
          } else if (w == 4) {
            for (var F = 0; F < I; F++) {
              o.writeUint(s, v + F * 4, C[F]);
            }
          } else if (w == 5 || w == 10) {
            var E = w == 5 ? o.writeUint : o.writeInt;
            for (var F = 0; F < I; F++) {
              var z = C[F];
              var U = z[0];
              var Z = z[1];
              if (U == null) {
                throw "e";
              }
              E(s, v + F * 8, U);
              E(s, v + F * 8 + 4, Z);
            }
          } else if (w == 9) {
            for (var F = 0; F < I; F++) {
              o.writeInt(s, v + F * 4, C[F]);
            }
          } else if (w == 12) {
            for (var F = 0; F < I; F++) {
              o.writeDouble(s, v + F * 8, C[F]);
            }
          } else {
            throw w;
          }
          if (M > 4) {
            M += M & 1;
            b += M;
          }
          A += 4;
        }
        return [A, b];
      };
      a.toRGBA8 = function (o, c) {
        function s(On) {
          if (On < 0.0031308) {
            return On * 12.92;
          } else {
            return Math.pow(On, 0.4166666666666667) * 1.055 - 0.055;
          }
        }
        var {
          width: A,
          height: l
        } = o;
        var p = A * l;
        var g = p * 4;
        var b = o.data;
        var f = new Uint8Array(p * 4);
        var h = o.t262 ? o.t262[0] : 2;
        var y = o.t258 ? Math.min(32, o.t258[0]) : 1;
        if (o.t262 == null && y == 1) {
          h = 0;
        }
        var w = o.t277 ? o.t277[0] : o.t258 ? o.t258.length : [1, 1, 3, 1, 1, 4, 3][h];
        var C = o.t339 ? o.t339[0] : null;
        if (h == 1 && y == 32 && C != 3) {
          throw "e";
        }
        var Q = Math.ceil(w * y * A / 8);
        if (h == 0) {
          c = 0.00390625;
          for (var I = 0; I < l; I++) {
            var M = I * Q;
            var v = I * A;
            if (y == 1) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var z = b[M + (F >> 3)] >> 7 - (F & 7) & 1;
                f[E] = f[E + 1] = f[E + 2] = (1 - z) * 255;
                f[E + 3] = 255;
              }
            }
            if (y == 4) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var z = b[M + (F >> 1)] >> 4 - (F & 1) * 4 & 15;
                f[E] = f[E + 1] = f[E + 2] = (15 - z) * 17;
                f[E + 3] = 255;
              }
            }
            if (y == 8) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var z = b[M + F];
                f[E] = f[E + 1] = f[E + 2] = 255 - z;
                f[E + 3] = 255;
              }
            }
            if (y == 16) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var U = M + F * 2;
                var z = b[U + 1] << 8 | b[U];
                f[E] = f[E + 1] = f[E + 2] = Math.min(255, 255 - ~~(z * c));
                f[E + 3] = 255;
              }
            }
          }
        } else if (h == 1) {
          if (c == null) {
            c = 0.00390625;
          }
          var Z = (b.length & 3) == 0 ? new Float32Array(b.buffer) : null;
          for (var I = 0; I < l; I++) {
            var M = I * Q;
            var v = I * A;
            if (y == 1) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var z = b[M + (F >> 3)] >> 7 - (F & 7) & 1;
                f[E] = f[E + 1] = f[E + 2] = z * 255;
                f[E + 3] = 255;
              }
            }
            if (y == 2) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var z = b[M + (F >> 2)] >> 6 - (F & 3) * 2 & 3;
                f[E] = f[E + 1] = f[E + 2] = z * 85;
                f[E + 3] = 255;
              }
            }
            if (y == 8) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var z = b[M + F * w];
                f[E] = f[E + 1] = f[E + 2] = z;
                f[E + 3] = 255;
              }
            }
            if (y == 16) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var U = M + F * 2;
                var z = b[U + 1] << 8 | b[U];
                f[E] = f[E + 1] = f[E + 2] = Math.min(255, ~~(z * c));
                f[E + 3] = 255;
              }
            }
            if (y == 32) {
              for (var F = 0; F < A; F++) {
                var E = v + F << 2;
                var U = (M >>> 2) + F;
                var z = Z[U];
                f[E] = f[E + 1] = f[E + 2] = ~~(0.5 + z * 255);
                f[E + 3] = 255;
              }
            }
          }
        } else if (h == 2) {
          if (y == 8) {
            if (w == 1) {
              for (var F = 0; F < p; F++) {
                f[F * 4] = f[F * 4 + 1] = f[F * 4 + 2] = b[F];
                f[F * 4 + 3] = 255;
              }
            }
            if (w == 3) {
              for (var F = 0; F < p; F++) {
                var E = F << 2;
                var Y = F * 3;
                f[E] = b[Y];
                f[E + 1] = b[Y + 1];
                f[E + 2] = b[Y + 2];
                f[E + 3] = 255;
              }
            }
            if (w >= 4) {
              for (var F = 0; F < p; F++) {
                var E = F << 2;
                var Y = F * w;
                f[E] = b[Y];
                f[E + 1] = b[Y + 1];
                f[E + 2] = b[Y + 2];
                f[E + 3] = b[Y + 3];
              }
            }
          } else if (y == 16) {
            if (w == 4) {
              for (var F = 0; F < p; F++) {
                var E = F << 2;
                var Y = F * 8 + 1;
                f[E] = b[Y];
                f[E + 1] = b[Y + 2];
                f[E + 2] = b[Y + 4];
                f[E + 3] = b[Y + 6];
              }
            }
            if (w == 3) {
              for (var F = 0; F < p; F++) {
                var E = F << 2;
                var Y = F * 6 + 1;
                f[E] = b[Y];
                f[E + 1] = b[Y + 2];
                f[E + 2] = b[Y + 4];
                f[E + 3] = 255;
              }
            }
          } else if (y == 32) {
            var O = new Float32Array(b.buffer);
            var H = 0;
            for (var F = 0; F < O.length; F++) {
              H = Math.min(H, O[F]);
            }
            if (H < 0) {
              for (var F = 0; F < b.length; F += 4) {
                var j = b[F];
                b[F] = b[F + 3];
                b[F + 3] = j;
                j = b[F + 1];
                b[F + 1] = b[F + 2];
                b[F + 2] = j;
              }
            }
            var R = [];
            for (var F = 0; F < 65536; F++) {
              R.push(s(F / 65535));
            }
            for (var F = 0; F < O.length; F++) {
              var V = Math.max(0, Math.min(1, O[F]));
              O[F] = R[~~(0.5 + V * 65535)];
            }
            if (w == 3) {
              for (var F = 0; F < p; F++) {
                var E = F << 2;
                var Y = F * 3;
                f[E] = ~~(0.5 + O[Y] * 255);
                f[E + 1] = ~~(0.5 + O[Y + 1] * 255);
                f[E + 2] = ~~(0.5 + O[Y + 2] * 255);
                f[E + 3] = 255;
              }
            } else if (w == 4) {
              for (var F = 0; F < p; F++) {
                var E = F << 2;
                var Y = F * 4;
                f[E] = ~~(0.5 + O[Y] * 255);
                f[E + 1] = ~~(0.5 + O[Y + 1] * 255);
                f[E + 2] = ~~(0.5 + O[Y + 2] * 255);
                f[E + 3] = ~~(0.5 + O[Y + 3] * 255);
              }
            } else {
              throw w;
            }
          } else {
            throw y;
          }
        } else if (h == 3) {
          var oe = o.t320;
          var te = 1 << y;
          var de = y == 8 && w > 1 && o.t338 && o.t338[0] != 0;
          for (var I = 0; I < l; I++) {
            for (var Ne = 0; Ne < A; Ne++) {
              var F = I * A + Ne;
              var E = F << 2;
              var me = 0;
              var be = I * Q;
              if (y == 1) {
                me = b[be + (Ne >>> 3)] >>> 7 - (Ne & 7) & 1;
              } else if (y == 2) {
                me = b[be + (Ne >>> 2)] >>> 6 - (Ne & 3) * 2 & 3;
              } else if (y == 4) {
                me = b[be + (Ne >>> 1)] >>> 4 - (Ne & 1) * 4 & 15;
              } else if (y == 8) {
                me = b[be + Ne * w];
              } else {
                throw y;
              }
              f[E] = oe[me] >> 8;
              f[E + 1] = oe[te + me] >> 8;
              f[E + 2] = oe[te + te + me] >> 8;
              f[E + 3] = de ? b[be + Ne * w + 1] : 255;
            }
          }
        } else if (h == 5) {
          var ne = w > 4 ? 1 : 0;
          for (var F = 0; F < p; F++) {
            var E = F << 2;
            var T = F * w;
            if (window.UDOC) {
              var ee = b[T];
              var Ge = b[T + 1];
              var Le = b[T + 2];
              var qe = b[T + 3];
              var _e = UDOC.C.cmykToRgb([ee * 0.00392156862745098, Ge * 0.00392156862745098, Le * 0.00392156862745098, qe * 0.00392156862745098]);
              f[E] = ~~(0.5 + _e[0] * 255);
              f[E + 1] = ~~(0.5 + _e[1] * 255);
              f[E + 2] = ~~(0.5 + _e[2] * 255);
            } else {
              var ee = 255 - b[T];
              var Ge = 255 - b[T + 1];
              var Le = 255 - b[T + 2];
              var qe = (255 - b[T + 3]) * 0.00392156862745098;
              f[E] = ~~(ee * qe + 0.5);
              f[E + 1] = ~~(Ge * qe + 0.5);
              f[E + 2] = ~~(Le * qe + 0.5);
            }
            f[E + 3] = (1 - ne) * 255 + b[T + 4] * ne;
          }
        } else if (h == 6 && o.t278) {
          var we = o.t278[0];
          for (var I = 0; I < l; I += we) {
            var F = I * A;
            var ge = we * A;
            for (var le = 0; le < ge; le++) {
              var E = (F + le) * 4;
              var T = F * 3 + (le >>> 1) * 4;
              var Le = b[T + (le & 1)];
              var ve = b[T + 2] - 128;
              var Be = b[T + 3] - 128;
              var K = Le + ((Be >> 2) + (Be >> 3) + (Be >> 5));
              var Ee = Le - ((ve >> 2) + (ve >> 4) + (ve >> 5)) - ((Be >> 1) + (Be >> 3) + (Be >> 4) + (Be >> 5));
              var Ke = Le + (ve + (ve >> 1) + (ve >> 2) + (ve >> 6));
              f[E] = Math.max(0, Math.min(255, K));
              f[E + 1] = Math.max(0, Math.min(255, Ee));
              f[E + 2] = Math.max(0, Math.min(255, Ke));
              f[E + 3] = 255;
            }
          }
        } else if (h == 32845) {
          for (var I = 0; I < l; I++) {
            for (var Ne = 0; Ne < A; Ne++) {
              var T = (I * A + Ne) * 6;
              var E = (I * A + Ne) * 4;
              var De = b[T + 1] << 8 | b[T];
              var De = Math.pow(2, (De + 0.5) / 256 - 64);
              var ze = (b[T + 3] + 0.5) / 410;
              var je = (b[T + 5] + 0.5) / 410;
              var Je = ze * 9 / (ze * 6 - je * 16 + 12);
              var pn = je * 4 / (ze * 6 - je * 16 + 12);
              var sn = De;
              var Qn = Je * sn / pn;
              var Le = sn;
              var Gn = (1 - Je - pn) * sn / pn;
              var K = Qn * 2.69 - Le * 1.276 - Gn * 0.414;
              var Ee = Qn * -1.022 + Le * 1.978 + Gn * 0.044;
              var Ke = Qn * 0.061 - Le * 0.224 + Gn * 1.163;
              f[E] = s(Math.min(K, 1)) * 255;
              f[E + 1] = s(Math.min(Ee, 1)) * 255;
              f[E + 2] = s(Math.min(Ke, 1)) * 255;
              f[E + 3] = 255;
            }
          }
        } else {
          t("Unknown Photometric interpretation: " + h);
        }
        return f;
      };
      a.replaceIMG = function (o) {
        if (o == null) {
          o = document.getElementsByTagName("img");
        }
        var c = ["tif", "tiff", "dng", "cr2", "nef"];
        for (var s = 0; s < o.length; s++) {
          var A = o[s];
          var l = A.getAttribute("src");
          if (l == null) {
            continue;
          }
          var p = l.split(".").pop().toLowerCase();
          if (c.indexOf(p) == -1) {
            continue;
          }
          var g = new XMLHttpRequest();
          a._xhrs.push(g);
          a._imgs.push(A);
          g.open("GET", l);
          g.responseType = "arraybuffer";
          g.onload = a._imgLoaded;
          g.send();
        }
      };
      a._xhrs = [];
      a._imgs = [];
      a._imgLoaded = function (o) {
        var c = a._xhrs.indexOf(o.target);
        var s = a._imgs[c];
        a._xhrs.splice(c, 1);
        a._imgs.splice(c, 1);
        s.setAttribute("src", a.bufferToURI(o.target.response));
      };
      a.bufferToURI = function (o) {
        var c = a.decode(o);
        var s = c;
        var A = 0;
        var l = s[0];
        if (c[0].subIFD) {
          s = s.concat(c[0].subIFD);
        }
        for (var p = 0; p < s.length; p++) {
          var g = s[p];
          if (g.t258 == null || g.t258.length < 3) {
            continue;
          }
          var b = g.t256 * g.t257;
          if (b > A) {
            A = b;
            l = g;
          }
        }
        a.decodeImage(o, l, c);
        var f = a.toRGBA8(l);
        var h = l.width;
        var y = l.height;
        var w = document.createElement("canvas");
        w.width = h;
        w.height = y;
        var C = w.getContext("2d");
        var Q = new ImageData(new Uint8ClampedArray(f.buffer), h, y);
        C.putImageData(Q, 0, 0);
        return w.toDataURL();
      };
      a._binBE = {
        nextZero: function (o, c) {
          while (o[c] != 0) {
            c++;
          }
          return c;
        },
        readUshort: function (o, c) {
          return o[c] << 8 | o[c + 1];
        },
        readShort: function (o, c) {
          var s = a._binBE.ui8;
          s[0] = o[c + 1];
          s[1] = o[c + 0];
          return a._binBE.i16[0];
        },
        readInt: function (o, c) {
          var s = a._binBE.ui8;
          s[0] = o[c + 3];
          s[1] = o[c + 2];
          s[2] = o[c + 1];
          s[3] = o[c + 0];
          return a._binBE.i32[0];
        },
        readUint: function (o, c) {
          var s = a._binBE.ui8;
          s[0] = o[c + 3];
          s[1] = o[c + 2];
          s[2] = o[c + 1];
          s[3] = o[c + 0];
          return a._binBE.ui32[0];
        },
        readASCII: function (o, c, s) {
          var A = "";
          for (var l = 0; l < s; l++) {
            A += String.fromCharCode(o[c + l]);
          }
          return A;
        },
        readFloat: function (o, c) {
          var s = a._binBE.ui8;
          for (var A = 0; A < 4; A++) {
            s[A] = o[c + 3 - A];
          }
          return a._binBE.fl32[0];
        },
        readDouble: function (o, c) {
          var s = a._binBE.ui8;
          for (var A = 0; A < 8; A++) {
            s[A] = o[c + 7 - A];
          }
          return a._binBE.fl64[0];
        },
        writeUshort: function (o, c, s) {
          o[c] = s >> 8 & 255;
          o[c + 1] = s & 255;
        },
        writeInt: function (o, c, s) {
          var A = a._binBE.ui8;
          a._binBE.i32[0] = s;
          o[c + 3] = A[0];
          o[c + 2] = A[1];
          o[c + 1] = A[2];
          o[c + 0] = A[3];
        },
        writeUint: function (o, c, s) {
          o[c] = s >> 24 & 255;
          o[c + 1] = s >> 16 & 255;
          o[c + 2] = s >> 8 & 255;
          o[c + 3] = s >> 0 & 255;
        },
        writeASCII: function (o, c, s) {
          for (var A = 0; A < s.length; A++) {
            o[c + A] = s.charCodeAt(A);
          }
        },
        writeDouble: function (o, c, s) {
          a._binBE.fl64[0] = s;
          for (var A = 0; A < 8; A++) {
            o[c + A] = a._binBE.ui8[7 - A];
          }
        }
      };
      a._binBE.ui8 = new Uint8Array(8);
      a._binBE.i16 = new Int16Array(a._binBE.ui8.buffer);
      a._binBE.i32 = new Int32Array(a._binBE.ui8.buffer);
      a._binBE.ui32 = new Uint32Array(a._binBE.ui8.buffer);
      a._binBE.fl32 = new Float32Array(a._binBE.ui8.buffer);
      a._binBE.fl64 = new Float64Array(a._binBE.ui8.buffer);
      a._binLE = {
        nextZero: a._binBE.nextZero,
        readUshort: function (o, c) {
          return o[c + 1] << 8 | o[c];
        },
        readShort: function (o, c) {
          var s = a._binBE.ui8;
          s[0] = o[c + 0];
          s[1] = o[c + 1];
          return a._binBE.i16[0];
        },
        readInt: function (o, c) {
          var s = a._binBE.ui8;
          s[0] = o[c + 0];
          s[1] = o[c + 1];
          s[2] = o[c + 2];
          s[3] = o[c + 3];
          return a._binBE.i32[0];
        },
        readUint: function (o, c) {
          var s = a._binBE.ui8;
          s[0] = o[c + 0];
          s[1] = o[c + 1];
          s[2] = o[c + 2];
          s[3] = o[c + 3];
          return a._binBE.ui32[0];
        },
        readASCII: a._binBE.readASCII,
        readFloat: function (o, c) {
          var s = a._binBE.ui8;
          for (var A = 0; A < 4; A++) {
            s[A] = o[c + A];
          }
          return a._binBE.fl32[0];
        },
        readDouble: function (o, c) {
          var s = a._binBE.ui8;
          for (var A = 0; A < 8; A++) {
            s[A] = o[c + A];
          }
          return a._binBE.fl64[0];
        },
        writeUshort: function (o, c, s) {
          o[c] = s & 255;
          o[c + 1] = s >> 8 & 255;
        },
        writeInt: function (o, c, s) {
          var A = a._binBE.ui8;
          a._binBE.i32[0] = s;
          o[c + 0] = A[0];
          o[c + 1] = A[1];
          o[c + 2] = A[2];
          o[c + 3] = A[3];
        },
        writeUint: function (o, c, s) {
          o[c] = s >>> 0 & 255;
          o[c + 1] = s >>> 8 & 255;
          o[c + 2] = s >>> 16 & 255;
          o[c + 3] = s >>> 24 & 255;
        },
        writeASCII: a._binBE.writeASCII
      };
      a._copyTile = function (o, c, s, A, l, p, g, b) {
        var f = Math.min(c, l - g);
        var h = Math.min(s, p - b);
        for (var y = 0; y < h; y++) {
          var w = (b + y) * l + g;
          var C = y * c;
          for (var Q = 0; Q < f; Q++) {
            A[w + Q] = o[C + Q];
          }
        }
      };
      a.LosslessJpegDecode = function () {
        var o;
        var c;
        function s() {
          return o[c++];
        }
        function A() {
          return o[c++] << 8 | o[c++];
        }
        function l(v) {
          var F = s();
          var E = [0, 0, 0, 255];
          var z = [];
          var U = 8;
          for (var Z = 0; Z < 16; Z++) {
            z[Z] = s();
          }
          for (var Z = 0; Z < 16; Z++) {
            for (var Y = 0; Y < z[Z]; Y++) {
              var O = p(E, 0, Z + 1, 1);
              E[O + 3] = s();
            }
          }
          var H = new Uint8Array(1 << U);
          v[F] = [new Uint8Array(E), H];
          for (var Z = 0; Z < 1 << U; Z++) {
            var j = U;
            var R = Z;
            var V = 0;
            var oe = 0;
            while (E[V + 3] == 255 && j != 0) {
              oe = R >> --j & 1;
              V = E[V + oe];
            }
            H[Z] = V;
          }
        }
        function p(v, F, E, z) {
          if (v[F + 3] != 255) {
            return 0;
          }
          if (E == 0) {
            return F;
          }
          for (var U = 0; U < 2; U++) {
            if (v[F + U] == 0) {
              v[F + U] = v.length;
              v.push(0, 0, z, 255);
            }
            var Z = p(v, v[F + U], E - 1, z + 1);
            if (Z != 0) {
              return Z;
            }
          }
          return 0;
        }
        function g(v) {
          var {
            b: F,
            f: E
          } = v;
          while (F < 25 && v.a < v.d) {
            var z = v.data[v.a++];
            if (z == 255 && !v.c) {
              v.a++;
            }
            E = E << 8 | z;
            F += 8;
          }
          if (F < 0) {
            throw "e";
          }
          v.b = F;
          v.f = E;
        }
        function b(v, F) {
          if (F.b < v) {
            g(F);
          }
          return F.f >> (F.b -= v) & 65535 >> 16 - v;
        }
        function f(v, F) {
          var E = v[0];
          var z = 0;
          var U = 255;
          var Z = 0;
          if (F.b < 16) {
            g(F);
          }
          var Y = F.f >> F.b - 8 & 255;
          z = v[1][Y];
          U = E[z + 3];
          F.b -= E[z + 2];
          while (U == 255) {
            Z = F.f >> --F.b & 1;
            z = E[z + Z];
            U = E[z + 3];
          }
          return U;
        }
        function h(v, F) {
          if (v < 32768 >> 16 - F) {
            v += -(1 << F) + 1;
          }
          return v;
        }
        function y(v, F) {
          var E = f(v, F);
          if (E == 0) {
            return 0;
          }
          if (E == 16) {
            return -32768;
          }
          var z = b(E, F);
          return h(z, E);
        }
        function w(v, F, E, z, U, Z) {
          var Y = 0;
          for (var O = 0; O < Z; O++) {
            var H = O * F;
            for (var j = 0; j < F; j += U) {
              Y++;
              for (var R = 0; R < U; R++) {
                v[H + j + R] = y(z[R], E);
              }
            }
            if (E.e != 0 && Y % E.e == 0 && O != 0) {
              var {
                a: V,
                data: oe
              } = E;
              while (oe[V] != 255 || !(oe[V + 1] >= 208) || !(oe[V + 1] <= 215)) {
                V--;
              }
              E.a = V + 2;
              E.f = 0;
              E.b = 0;
            }
          }
        }
        function C(v, F) {
          return h(b(v, F), v);
        }
        function Q(v, F, E, z, U) {
          var Z = o.length - c;
          for (var Y = 0; Y < Z; Y += 4) {
            var O = o[c + Y];
            o[c + Y] = o[c + Y + 3];
            o[c + Y + 3] = O;
            var O = o[c + Y + 1];
            o[c + Y + 1] = o[c + Y + 2];
            o[c + Y + 2] = O;
          }
          for (var H = 0; H < U; H++) {
            var j = 32768;
            var R = 32768;
            for (var V = 0; V < F; V += 2) {
              var oe = f(z, E);
              var te = f(z, E);
              if (oe != 0) {
                j += C(oe, E);
              }
              if (te != 0) {
                R += C(te, E);
              }
              v[H * F + V] = j & 65535;
              v[H * F + V + 1] = R & 65535;
            }
          }
        }
        function I(v) {
          o = v;
          c = 0;
          if (A() != 65496) {
            throw "e";
          }
          var F = [];
          var E = 0;
          var z = 0;
          var U = 0;
          var Z = [];
          var Y = [];
          var O = [];
          var H = 0;
          var j = 0;
          var R = 0;
          while (true) {
            var V = A();
            if (V == 65535) {
              c--;
              continue;
            }
            var oe = A();
            if (V == 65475) {
              z = s();
              j = A();
              R = A();
              H = s();
              for (var te = 0; te < H; te++) {
                var de = s();
                var Ne = s();
                var me = s();
                if (me != 0) {
                  throw "e";
                }
                F[de] = [te, Ne >> 4, Ne & 15];
              }
            } else if (V == 65476) {
              var be = c + oe - 2;
              while (c < be) {
                l(Y);
              }
            } else if (V == 65498) {
              c++;
              for (var te = 0; te < H; te++) {
                var ne = s();
                var T = F[ne];
                O[T[0]] = Y[s() >>> 4];
                Z[T[0]] = T.slice(1);
              }
              E = s();
              c += 2;
              break;
            } else if (V == 65501) {
              U = A();
            } else {
              c += oe - 2;
            }
          }
          var ee = z > 8 ? Uint16Array : Uint8Array;
          var Ge = new ee(j * R * H);
          var Le = {
            b: 0,
            f: 0,
            c: E == 8,
            a: c,
            data: o,
            d: o.length,
            e: U
          };
          if (Le.c) {
            Q(Ge, R * H, Le, O[0], j);
          } else {
            var qe = [];
            var _e = 0;
            var we = 0;
            for (var te = 0; te < H; te++) {
              var ge = Z[te];
              var le = ge[0];
              var ve = ge[1];
              if (le > _e) {
                _e = le;
              }
              if (ve > we) {
                we = ve;
              }
              qe.push(le * ve);
            }
            if (_e != 1 || we != 1) {
              if (H != 3 || qe[1] != 1 || qe[2] != 1) {
                throw "e";
              }
              if (_e != 2 || we != 1 && we != 2) {
                throw "e";
              }
              var Be = [];
              var K = 0;
              for (var te = 0; te < H; te++) {
                for (var Ee = 0; Ee < qe[te]; Ee++) {
                  Be.push(O[te]);
                }
                K += qe[te];
              }
              var Ke = R / _e;
              var De = j / we;
              var ze = Ke * De;
              w(Ge, Ke * K, Le, Be, K, De);
              M(Ge, E, Ke, De, K - 2, K, K, z);
              var je = new Uint16Array(ze * qe[0]);
              if (_e == 2 && we == 2) {
                for (var te = 0; te < ze; te++) {
                  je[te * 4] = Ge[te * 6];
                  je[te * 4 + 1] = Ge[te * 6 + 1];
                  je[te * 4 + 2] = Ge[te * 6 + 2];
                  je[te * 4 + 3] = Ge[te * 6 + 3];
                }
                M(je, E, Ke * 4, De, 0, 1, 1, z);
                for (var te = 0; te < ze; te++) {
                  Ge[te * 6] = je[te * 4];
                  Ge[te * 6 + 1] = je[te * 4 + 1];
                  Ge[te * 6 + 2] = je[te * 4 + 2];
                  Ge[te * 6 + 3] = je[te * 4 + 3];
                }
              }
              if (_e == 2 && we == 1) {
                for (var te = 0; te < ze; te++) {
                  je[te * 2] = Ge[te * 4];
                  je[te * 2 + 1] = Ge[te * 4 + 1];
                }
                M(je, E, Ke * 2, De, 0, 1, 1, z);
                for (var te = 0; te < ze; te++) {
                  Ge[te * 4] = je[te * 2];
                  Ge[te * 4 + 1] = je[te * 2 + 1];
                }
              }
              var Je = Ge.slice(0);
              for (var ve = 0; ve < j; ve++) {
                if (we == 2) {
                  for (var le = 0; le < R; le++) {
                    var pn = (ve * R + le) * H;
                    var sn = ((ve >>> 1) * Ke + (le >>> 1)) * K;
                    var Qn = (ve & 1) * 2 + (le & 1);
                    Ge[pn] = Je[sn + Qn];
                    Ge[pn + 1] = Je[sn + 4];
                    Ge[pn + 2] = Je[sn + 5];
                  }
                } else {
                  for (var le = 0; le < R; le++) {
                    var pn = (ve * R + le) * H;
                    var sn = (ve * Ke + (le >>> 1)) * K;
                    var Qn = le & 1;
                    Ge[pn] = Je[sn + Qn];
                    Ge[pn + 1] = Je[sn + 2];
                    Ge[pn + 2] = Je[sn + 3];
                  }
                }
              }
            } else {
              w(Ge, R * H, Le, O, H, j);
              if (U == 0) {
                M(Ge, E, R, j, 0, H, H, z);
              } else {
                var Gn = Math.floor(U / R);
                for (var ve = 0; ve < j; ve += Gn) {
                  var On = Ge.slice(ve * R * H, (ve + Gn) * R * H);
                  M(On, E, R, Gn, 0, H, H, z);
                  Ge.set(On, ve * R * H);
                }
              }
            }
          }
          return Ge;
        }
        function M(v, F, E, z, U, Z, Y, O) {
          var H = E * Y;
          for (var j = U; j < Z; j++) {
            v[j] += 1 << O - 1;
          }
          for (var R = Y; R < H; R += Y) {
            for (var j = U; j < Z; j++) {
              v[R + j] += v[R + j - Y];
            }
          }
          for (var V = 1; V < z; V++) {
            var oe = V * H;
            for (var j = U; j < Z; j++) {
              v[oe + j] += v[oe + j - H];
            }
            for (var R = Y; R < H; R += Y) {
              for (var j = U; j < Z; j++) {
                var te = oe + R + j;
                var de = te - H;
                var Ne = v[te - Y];
                var me = 0;
                if (F == 0) {
                  me = 0;
                } else if (F == 1) {
                  me = Ne;
                } else if (F == 2) {
                  me = v[de];
                } else if (F == 3) {
                  me = v[de - Y];
                } else if (F == 4) {
                  me = Ne + (v[de] - v[de - Y]);
                } else if (F == 5) {
                  me = Ne + (v[de] - v[de - Y] >>> 1);
                } else if (F == 6) {
                  me = v[de] + (Ne - v[de - Y] >>> 1);
                } else if (F == 7) {
                  me = Ne + v[de] >>> 1;
                } else {
                  throw F;
                }
                v[te] += me;
              }
            }
          }
        }
        return I;
      }();
      (function () {
        var o = 0;
        var c = 1;
        var s = 2;
        var A = 3;
        var l = 4;
        var p = 5;
        var g = 6;
        var b = 7;
        var f = 8;
        var h = 9;
        var y = 10;
        var w = 11;
        var C = 12;
        var Q = 13;
        var I = 14;
        var M = 15;
        var v = 16;
        var F = 17;
        var E = 18;
        function z(ne) {
          var T = a._binBE.readUshort;
          var ee = {
            b: T(ne, 0),
            i: ne[2],
            C: ne[3],
            u: ne[4],
            q: T(ne, 5),
            k: T(ne, 7),
            e: T(ne, 9),
            l: T(ne, 11),
            s: ne[13],
            d: T(ne, 14)
          };
          if (ee.b != 18771 || ee.i > 1 || ee.q < 6 || ee.q % 6 || ee.e < 768 || ee.e % 24 || ee.l != 768 || ee.k < ee.l || ee.k % ee.l || ee.k - ee.e >= ee.l || ee.s > 16 || ee.s != ee.k / ee.l || ee.s != Math.ceil(ee.e / ee.l) || ee.d != ee.q / 6 || ee.u != 12 && ee.u != 14 && ee.u != 16 || ee.C != 16 && ee.C != 0) {
            throw "Invalid data";
          }
          if (ee.i == 0) {
            throw "Not implemented. We need this file!";
          }
          ee.h = ee.C == 16;
          ee.m = (ee.h ? ee.l * 2 / 3 : ee.l >>> 1) | 0;
          ee.A = ee.m + 2;
          ee.f = 64;
          ee.g = (1 << ee.u) - 1;
          ee.n = ee.u * 4;
          return ee;
        }
        function U(ne, T) {
          var ee = new Array(T.s);
          var Ge = T.s * 4;
          var Le = 16 + Ge;
          if (Ge & 12) {
            Le += 16 - (Ge & 12);
          }
          for (var qe = 0, _e = 16; qe < T.s; _e += 4) {
            var we = a._binBE.readUint(ne, _e);
            ee[qe] = ne.slice(Le, Le + we);
            ee[qe].j = 0;
            ee[qe].a = 0;
            Le += we;
            qe++;
          }
          if (Le != ne.length) {
            throw "Invalid data";
          }
          return ee;
        }
        function Z(ne, T) {
          for (var ee = -T[4], Ge = 0; ee <= T[4]; Ge++, ee++) {
            ne[Ge] = ee <= -T[3] ? -4 : ee <= -T[2] ? -3 : ee <= -T[1] ? -2 : ee < -T[0] ? -1 : ee <= T[0] ? 0 : ee < T[1] ? 1 : ee < T[2] ? 2 : ee < T[3] ? 3 : 4;
          }
        }
        function Y(ne, T, ee) {
          var Ge = [T, T * 3 + 18, T * 5 + 67, T * 7 + 276, ee];
          ne.o = T;
          ne.w = (Ge[4] + T * 2) / (T * 2 + 1) + 1 | 0;
          ne.v = Math.ceil(Math.log2(ne.w));
          ne.t = 9;
          Z(ne.c, Ge);
        }
        function O(ne) {
          var T = {
            c: new Int8Array(2 << ne.u)
          };
          Y(T, 0, ne.g);
          return T;
        }
        function H(ne) {
          var T = [[], [], []];
          var ee = Math.max(2, ne.w + 32 >>> 6);
          for (var Ge = 0; Ge < 3; Ge++) {
            for (var Le = 0; Le < 41; Le++) {
              T[Ge][Le] = [ee, 1];
            }
          }
          return T;
        }
        function j(ne) {
          for (var T = -1, ee = 0; !ee; T++) {
            ee = ne[ne.j] >>> 7 - ne.a & 1;
            ne.a++;
            ne.a &= 7;
            if (!ne.a) {
              ne.j++;
            }
          }
          return T;
        }
        function R(ne, T) {
          var ee = 0;
          var Ge = 8 - ne.a;
          var Le = ne.j;
          var qe = ne.a;
          if (T) {
            if (T >= Ge) {
              do {
                ee <<= Ge;
                T -= Ge;
                ee |= ne[ne.j] & (1 << Ge) - 1;
                ne.j++;
                Ge = 8;
              } while (T >= 8);
            }
            if (T) {
              ee <<= T;
              Ge -= T;
              ee |= ne[ne.j] >>> Ge & (1 << T) - 1;
            }
            ne.a = 8 - Ge;
          }
          return ee;
        }
        function V(ne, T) {
          var ee = 0;
          if (T < ne) {
            while (ee <= 14 && T << ++ee < ne);
          }
          return ee;
        }
        function oe(ne, T, ee, Ge, Le, qe, _e, we) {
          if (we == null) {
            we = 0;
          }
          var ge = qe + 1;
          var le = ge % 2;
          var ve = 0;
          var Be = 0;
          var K = 0;
          var Ee;
          var Ke;
          var De = Ge[Le];
          var ze = Ge[Le - 1];
          var je = Ge[Le - 2][ge];
          var Je = ze[ge - 1];
          var pn = ze[ge];
          var sn = ze[ge + 1];
          var Qn = De[ge - 1];
          var Gn = De[ge + 1];
          var On = Math.abs;
          var Pn;
          var Bn;
          var se;
          var Me;
          if (le) {
            Pn = On(sn - pn);
            Bn = On(je - pn);
            se = On(Je - pn);
          }
          if (le) {
            Me = Pn > se && Bn < Pn ? je + Je : Pn < se && Bn < se ? je + sn : sn + Je;
            Me = Me + pn * 2 >>> 2;
            if (we) {
              De[ge] = Me;
              return;
            }
            Ee = T.t * T.c[ne.g + pn - je] + T.c[ne.g + Je - pn];
          } else {
            Me = pn > Je && pn > sn || pn < Je && pn < sn ? Gn + Qn + pn * 2 >>> 2 : Qn + Gn >>> 1;
            Ee = T.t * T.c[ne.g + pn - Je] + T.c[ne.g + Je - Qn];
          }
          Ke = On(Ee);
          var Ye = j(ee);
          if (Ye < ne.n - T.v - 1) {
            var Ze = V(_e[Ke][0], _e[Ke][1]);
            K = R(ee, Ze) + (Ye << Ze);
          } else {
            K = R(ee, T.v) + 1;
          }
          K = K & 1 ? -1 - (K >>> 1) : K >>> 1;
          _e[Ke][0] += On(K);
          if (_e[Ke][1] == ne.f) {
            _e[Ke][0] >>>= 1;
            _e[Ke][1] >>>= 1;
          }
          _e[Ke][1]++;
          Me = Ee < 0 ? Me - K : Me + K;
          if (ne.i) {
            if (Me < 0) {
              Me += T.w;
            } else if (Me > ne.g) {
              Me -= T.w;
            }
          }
          De[ge] = Me >= 0 ? Math.min(Me, ne.g) : 0;
        }
        function te(ne, T, ee) {
          var Ge = ne[0].length;
          for (var Le = T; Le <= ee; Le++) {
            ne[Le][0] = ne[Le - 1][1];
            ne[Le][Ge - 1] = ne[Le - 1][Ge - 2];
          }
        }
        function de(ne) {
          te(ne, b, C);
          te(ne, s, l);
          te(ne, M, F);
        }
        function Ne(ne, T, ee, Ge, Le, qe, _e, we, ge, le, ve, Be, K) {
          var Ee = 0;
          var Ke = 1;
          var De = Le < Q && Le > l;
          while (Ke < ne.m) {
            if (Ee < ne.m) {
              oe(ne, T, ee, Ge, Le, Ee, _e[ge], ne.h && (De && le || !De && (ve || (Ee & Be) == K)));
              oe(ne, T, ee, Ge, qe, Ee, _e[ge], ne.h && (!De && le || De && (ve || (Ee & Be) == K)));
              Ee += 2;
            }
            if (Ee > 8) {
              oe(ne, T, ee, Ge, Le, Ke, we[ge]);
              oe(ne, T, ee, Ge, qe, Ke, we[ge]);
              Ke += 2;
            }
          }
          de(Ge);
        }
        function me(ne, T, ee, Ge, Le, qe) {
          Ne(ne, T, ee, Ge, s, b, Le, qe, 0, 0, 1, 0, 8);
          Ne(ne, T, ee, Ge, f, M, Le, qe, 1, 0, 1, 0, 8);
          Ne(ne, T, ee, Ge, A, h, Le, qe, 2, 1, 0, 3, 0);
          Ne(ne, T, ee, Ge, y, v, Le, qe, 0, 0, 0, 3, 2);
          Ne(ne, T, ee, Ge, l, w, Le, qe, 1, 0, 0, 3, 2);
          Ne(ne, T, ee, Ge, C, F, Le, qe, 2, 1, 0, 3, 0);
        }
        function be(ne, T, ee, Ge, Le, qe) {
          var _e = qe.length;
          var we = ne.l;
          if (Le + 1 == ne.s) {
            we = ne.e - Le * ne.l;
          }
          var ge = ne.e * 6 * Ge + Le * ne.l;
          for (var le = 0; le < 6; le++) {
            for (var ve = 0; ve < we; ve++) {
              var Be = qe[le % _e][ve % _e];
              var K;
              if (Be == 0) {
                K = s + (le >>> 1);
              } else if (Be == 2) {
                K = M + (le >>> 1);
              } else {
                K = b + le;
              }
              var Ee = ne.h ? (ve * 2 / 3 & 2147483646 | ve % 3 & 1) + (ve % 3 >>> 1) : ve >>> 1;
              T[ge + ve] = ee[K][Ee + 1];
            }
            ge += ne.e;
          }
        }
        a._decompressRAF = function (ne, T) {
          var ee = z(ne);
          var Ge = U(ne, ee);
          var Le = O(ee);
          var qe = new Int16Array(ee.e * ee.q);
          if (T == null) {
            T = ee.h ? [[1, 1, 0, 1, 1, 2], [1, 1, 2, 1, 1, 0], [2, 0, 1, 0, 2, 1], [1, 1, 2, 1, 1, 0], [1, 1, 0, 1, 1, 2], [0, 2, 1, 2, 0, 1]] : [[0, 1], [3, 2]];
          }
          var _e = [[o, A], [c, l], [p, w], [g, C], [Q, v], [I, F]];
          var we = [];
          for (var ge = 0; ge < E; ge++) {
            we[ge] = new Uint16Array(ee.A);
          }
          for (var le = 0; le < ee.s; le++) {
            var ve = H(Le);
            var Be = H(Le);
            for (var ge = 0; ge < E; ge++) {
              for (var K = 0; K < ee.A; K++) {
                we[ge][K] = 0;
              }
            }
            for (var Ee = 0; Ee < ee.d; Ee++) {
              me(ee, Le, Ge[le], we, ve, Be);
              for (var ge = 0; ge < 6; ge++) {
                for (var K = 0; K < ee.A; K++) {
                  we[_e[ge][0]][K] = we[_e[ge][1]][K];
                }
              }
              be(ee, qe, we, Ee, le, T);
              for (var ge = s; ge < E; ge++) {
                if ([p, g, Q, I].indexOf(ge) == -1) {
                  for (var K = 0; K < ee.A; K++) {
                    we[ge][K] = 0;
                  }
                }
              }
              de(we);
            }
          }
          return qe;
        };
      })();
    })(e, n);
  })();
});
function Oun(e) {
  if (typeof e === "number") {
    return e;
  }
  if (e instanceof Uint8Array) {
    return e[0];
  }
  if (typeof e[0] === "string") {
    return parseInt(e[0]);
  }
  return e[0];
}
function ewe() {
  return {
    mime: "image/tiff",
    encode: e => {
      let n = fAe.default.encodeImage(e.data, e.width, e.height);
      return Buffer.from(n);
    },
    decode: e => {
      let n = fAe.default.decode(e);
      let t = n[0];
      if (!t) {
        throw new Error("No page found in TIFF");
      }
      if (!t.t256) {
        throw new Error("No image width found in TIFF");
      }
      if (!t.t257) {
        throw new Error("No image height found in TIFF");
      }
      n.forEach(r => {
        fAe.default.decodeImage(e, r);
      });
      let a = fAe.default.toRGBA8(t);
      return {
        data: Buffer.from(a),
        width: Oun(t.t256),
        height: Oun(t.t257)
      };
    }
  };
}
var fAe;
var Zun = G(() => {
  fAe = nt(Yun(), 1);
});
var fd;
var RC;
var _6 = G(() => {
  Kr();
  (function (e) {
    e[e.EXTEND = 1] = "EXTEND";
    e[e.WRAP = 2] = "WRAP";
    e[e.CROP = 3] = "CROP";
  })(fd ||= {});
  RC = $.object({
    bitmap: $.object({
      data: $.union([$.instanceof(Buffer), $.instanceof(Uint8Array)]),
      width: $.number(),
      height: $.number()
    })
  });
});
var rgt;
var ogt;
var lW;
var nwe = G(() => {
  _6();
  hl();
  Kr();
  rgt = $.object({
    src: RC,
    x: $.number().optional(),
    y: $.number().optional(),
    srcX: $.number().optional(),
    srcY: $.number().optional(),
    srcW: $.number().optional(),
    srcH: $.number().optional()
  });
  ogt = $.union([RC, rgt]);
  lW = {
    blit(e, n) {
      let t = ogt.parse(n);
      let {
        src: a,
        x: r = 0,
        y: o = 0,
        srcX: c = 0,
        srcY: s = 0,
        srcW: A = a.bitmap.width,
        srcH: l = a.bitmap.height
      } = "bitmap" in t ? {
        src: t
      } : t;
      if (!("bitmap" in a)) {
        throw new Error("The source must be a Jimp image");
      }
      if (typeof r !== "number" || typeof o !== "number") {
        throw new Error("x and y must be numbers");
      }
      r = Math.round(r);
      o = Math.round(o);
      c = Math.round(c);
      s = Math.round(s);
      A = Math.round(A);
      l = Math.round(l);
      let p = e.bitmap.width;
      let g = e.bitmap.height;
      qm(a, c, s, A, l, function (b, f, h) {
        let y = r + b - c;
        let w = o + f - s;
        if (y >= 0 && w >= 0 && p - y > 0 && g - w > 0) {
          let C = e.getPixelIndex(y, w);
          let Q = {
            r: a.bitmap.data[h] || 0,
            g: a.bitmap.data[h + 1] || 0,
            b: a.bitmap.data[h + 2] || 0,
            a: a.bitmap.data[h + 3] || 0
          };
          let I = {
            r: e.bitmap.data[C] || 0,
            g: e.bitmap.data[C + 1] || 0,
            b: e.bitmap.data[C + 2] || 0,
            a: e.bitmap.data[C + 3] || 0
          };
          e.bitmap.data[C] = (Q.a * (Q.r - I.r) - I.r + 255 >> 8) + I.r;
          e.bitmap.data[C + 1] = (Q.a * (Q.g - I.g) - I.g + 255 >> 8) + I.g;
          e.bitmap.data[C + 2] = (Q.a * (Q.b - I.b) - I.b + 255 >> 8) + I.b;
          e.bitmap.data[C + 3] = io(I.a + Q.a);
        }
      });
      return e;
    }
  };
});
var Jun;
var Kun;
var Pun = G(() => {
  Jun = [1, 57, 41, 21, 203, 34, 97, 73, 227, 91, 149, 62, 105, 45, 39, 137, 241, 107, 3, 173, 39, 71, 65, 238, 219, 101, 187, 87, 81, 151, 141, 133, 249, 117, 221, 209, 197, 187, 177, 169, 5, 153, 73, 139, 133, 127, 243, 233, 223, 107, 103, 99, 191, 23, 177, 171, 165, 159, 77, 149, 9, 139, 135, 131, 253, 245, 119, 231, 224, 109, 211, 103, 25, 195, 189, 23, 45, 175, 171, 83, 81, 79, 155, 151, 147, 9, 141, 137, 67, 131, 129, 251, 123, 30, 235, 115, 113, 221, 217, 53, 13, 51, 50, 49, 193, 189, 185, 91, 179, 175, 43, 169, 83, 163, 5, 79, 155, 19, 75, 147, 145, 143, 35, 69, 17, 67, 33, 65, 255, 251, 247, 243, 239, 59, 29, 229, 113, 111, 219, 27, 213, 105, 207, 51, 201, 199, 49, 193, 191, 47, 93, 183, 181, 179, 11, 87, 43, 85, 167, 165, 163, 161, 159, 157, 155, 77, 19, 75, 37, 73, 145, 143, 141, 35, 138, 137, 135, 67, 33, 131, 129, 255, 63, 250, 247, 61, 121, 239, 237, 117, 29, 229, 227, 225, 111, 55, 109, 216, 213, 211, 209, 207, 205, 203, 201, 199, 197, 195, 193, 48, 190, 47, 93, 185, 183, 181, 179, 178, 176, 175, 173, 171, 85, 21, 167, 165, 41, 163, 161, 5, 79, 157, 78, 154, 153, 19, 75, 149, 74, 147, 73, 144, 143, 71, 141, 140, 139, 137, 17, 135, 134, 133, 66, 131, 65, 129, 1];
  Kun = [0, 9, 10, 10, 14, 12, 14, 14, 16, 15, 16, 15, 16, 15, 15, 17, 18, 17, 12, 18, 16, 17, 17, 19, 19, 18, 19, 18, 18, 19, 19, 19, 20, 19, 20, 20, 20, 20, 20, 20, 15, 20, 19, 20, 20, 20, 21, 21, 21, 20, 20, 20, 21, 18, 21, 21, 21, 21, 20, 21, 17, 21, 21, 21, 22, 22, 21, 22, 22, 21, 22, 21, 19, 22, 22, 19, 20, 22, 22, 21, 21, 21, 22, 22, 22, 18, 22, 22, 21, 22, 22, 23, 22, 20, 23, 22, 22, 23, 23, 21, 19, 21, 21, 21, 23, 23, 23, 22, 23, 23, 21, 23, 22, 23, 18, 22, 23, 20, 22, 23, 23, 23, 21, 22, 20, 22, 21, 22, 24, 24, 24, 24, 24, 22, 21, 24, 23, 23, 24, 21, 24, 23, 24, 22, 24, 24, 22, 24, 24, 22, 23, 24, 24, 24, 20, 23, 22, 23, 24, 24, 24, 24, 24, 24, 24, 23, 21, 23, 22, 23, 24, 24, 24, 22, 24, 24, 24, 23, 22, 24, 24, 25, 23, 25, 25, 23, 24, 25, 25, 24, 22, 25, 25, 25, 24, 23, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 25, 23, 25, 23, 24, 25, 25, 25, 25, 25, 25, 25, 25, 25, 24, 22, 25, 25, 23, 25, 25, 20, 24, 25, 24, 25, 25, 22, 24, 25, 24, 25, 24, 25, 25, 24, 25, 25, 25, 25, 22, 25, 25, 25, 24, 25, 24, 25, 18];
});
var Tun;
var Wun = G(() => {
  Pun();
  hl();
  Tun = {
    blur(e, n) {
      if (typeof n !== "number") {
        throw new Error("r must be a number");
      }
      if (n < 1) {
        throw new Error("r must be greater than 0");
      }
      let t;
      let a;
      let r;
      let o;
      let c;
      let s;
      let A;
      let l;
      let p;
      let g;
      let b;
      let f;
      let h;
      let y = e.bitmap.width - 1;
      let w = e.bitmap.height - 1;
      let C = n + 1;
      let Q = Jun[n];
      let I = Kun[n];
      let M = [];
      let v = [];
      let F = [];
      let E = [];
      let z = [];
      let U = [];
      let Z = 2;
      while (Z-- > 0) {
        f = 0;
        h = 0;
        for (s = 0; s < e.bitmap.height; s++) {
          t = e.bitmap.data[h] * C;
          a = e.bitmap.data[h + 1] * C;
          r = e.bitmap.data[h + 2] * C;
          o = e.bitmap.data[h + 3] * C;
          for (A = 1; A <= n; A++) {
            l = h + ((A > y ? y : A) << 2);
            t += e.bitmap.data[l++];
            a += e.bitmap.data[l++];
            r += e.bitmap.data[l++];
            o += e.bitmap.data[l];
          }
          for (c = 0; c < e.bitmap.width; c++) {
            M[f] = t;
            v[f] = a;
            F[f] = r;
            E[f] = o;
            if (s === 0) {
              z[c] = ((l = c + C) < y ? l : y) << 2;
              U[c] = (l = c - n) > 0 ? l << 2 : 0;
            }
            p = h + z[c];
            g = h + U[c];
            t += e.bitmap.data[p++] - e.bitmap.data[g++];
            a += e.bitmap.data[p++] - e.bitmap.data[g++];
            r += e.bitmap.data[p++] - e.bitmap.data[g++];
            o += e.bitmap.data[p] - e.bitmap.data[g++];
            f++;
          }
          h += e.bitmap.width << 2;
        }
        for (c = 0; c < e.bitmap.width; c++) {
          b = c;
          t = M[b] * C;
          a = v[b] * C;
          r = F[b] * C;
          o = E[b] * C;
          for (A = 1; A <= n; A++) {
            b += A > w ? 0 : e.bitmap.width;
            t += M[b];
            a += v[b];
            r += F[b];
            o += E[b];
          }
          f = c << 2;
          for (s = 0; s < e.bitmap.height; s++) {
            e.bitmap.data[f] = io(t * Q >>> I);
            e.bitmap.data[f + 1] = io(a * Q >>> I);
            e.bitmap.data[f + 2] = io(r * Q >>> I);
            e.bitmap.data[f + 3] = io(o * Q >>> I);
            if (c === 0) {
              z[s] = ((l = s + C) < w ? l : w) * e.bitmap.width;
              U[s] = (l = s - n) > 0 ? l * e.bitmap.width : 0;
            }
            p = c + z[s];
            g = c + U[s];
            t += M[p] - M[g];
            a += v[p] - v[g];
            r += F[p] - F[g];
            o += E[p] - E[g];
            f += e.bitmap.width << 2;
          }
        }
      }
      return e;
    },
    gaussian(e, n) {
      if (typeof n !== "number") {
        throw new Error("r must be a number");
      }
      if (n < 1) {
        throw new Error("r must be greater than 0");
      }
      let t = Math.ceil(n * 2.57);
      let a = t * 2 + 1;
      let r = n * n * 2;
      let o = r * Math.PI;
      let c = [];
      for (let s = 0; s < a; s++) {
        let A = [];
        for (let l = 0; l < a; l++) {
          let p = (l - t) ** 2 + (s - t) ** 2;
          A[l] = Math.exp(-p / r) / o;
        }
        c.push(A);
      }
      for (let s = 0; s < e.bitmap.height; s++) {
        for (let A = 0; A < e.bitmap.width; A++) {
          let l = 0;
          let p = 0;
          let g = 0;
          let b = 0;
          let f = 0;
          for (let h = 0; h < a; h++) {
            for (let w = 0; w < a; w++) {
              let C = Math.min(e.bitmap.width - 1, Math.max(0, w + A - t));
              let Q = Math.min(e.bitmap.height - 1, Math.max(0, h + s - t));
              let I = c[h][w];
              let M = Q * e.bitmap.width + C << 2;
              l += e.bitmap.data[M] * I;
              p += e.bitmap.data[M + 1] * I;
              g += e.bitmap.data[M + 2] * I;
              b += e.bitmap.data[M + 3] * I;
              f += I;
            }
            let y = s * e.bitmap.width + A << 2;
            e.bitmap.data[y] = Math.round(l / f);
            e.bitmap.data[y + 1] = Math.round(p / f);
            e.bitmap.data[y + 2] = Math.round(g / f);
            e.bitmap.data[y + 3] = Math.round(b / f);
          }
        }
      }
      return e;
    }
  };
});
var Agt;
var Xun;
var Vun = G(() => {
  Kr();
  Agt = $.object({
    x: $.number().optional(),
    y: $.number().optional(),
    radius: $.number().min(0).optional()
  });
  Xun = {
    circle(e, n = {}) {
      let t = Agt.parse(n);
      let a = t.radius || (e.bitmap.width > e.bitmap.height ? e.bitmap.height : e.bitmap.width) / 2;
      let r = {
        x: typeof t.x === "number" ? t.x : e.bitmap.width / 2,
        y: typeof t.y === "number" ? t.y : e.bitmap.height / 2
      };
      e.scan((o, c, s) => {
        let A = Math.sqrt(Math.pow(o - r.x, 2) + Math.pow(c - r.y, 2));
        if (a - A <= 0) {
          e.bitmap.data[s + 3] = 0;
        } else if (a - A < 1) {
          e.bitmap.data[s + 3] = (a - A) * 255;
        }
      });
      return e;
    }
  };
});
function edn(e, n, t, a) {
  let r = [0, 0, 0, 0];
  let o = (n.length - 1) / 2;
  for (let c = 0; c < n.length; c += 1) {
    for (let s = 0; s < n[c].length; s += 1) {
      let A = e.getPixelIndex(t + c - o, a + s - o);
      r[0] += e.bitmap.data[A] * n[c][s];
      r[1] += e.bitmap.data[A + 1] * n[c][s];
      r[2] += e.bitmap.data[A + 2] * n[c][s];
      r[3] += e.bitmap.data[A + 3] * n[c][s];
    }
  }
  return r;
}
function m9e(e, n, t = 50) {
  return {
    r: (n.r - e.r) * (t / 100) + e.r,
    g: (n.g - e.g) * (t / 100) + e.g,
    b: (n.b - e.b) * (t / 100) + e.b
  };
}
function Ngt(e) {
  let n = {
    r: new Array(256).fill(0),
    g: new Array(256).fill(0),
    b: new Array(256).fill(0)
  };
  e.scan((t, a, r) => {
    n.r[e.bitmap.data[r + 0]]++;
    n.g[e.bitmap.data[r + 1]]++;
    n.b[e.bitmap.data[r + 2]]++;
  });
  return n;
}
var twe;
var pgt;
var mgt;
var ugt;
var dgt;
var ndn;
var ggt;
var bgt;
var fgt;
var hgt;
var ygt;
var g9e;
var wgt;
var Bgt;
var _gt;
var Cgt;
var kgt;
var Egt;
var Qgt;
var Igt;
var xgt;
var vgt;
var Dgt;
var Fgt;
var $gt;
var ara;
function u9e(e, n, t) {
  return (e - n) * 255 / (t - n);
}
function d9e(e) {
  return [e.findIndex(n => n > 0), 255 - e.slice().reverse().findIndex(n => n > 0)];
}
var pW;
var awe = G(() => {
  V2e();
  hl();
  _6();
  Kr();
  twe = $.array($.number()).min(1).array();
  pgt = $.object({
    kernel: twe,
    edgeHandling: $.nativeEnum(fd).optional()
  });
  mgt = $.union([twe, pgt]);
  ugt = $.object({
    kernel: twe,
    x: $.number().optional(),
    y: $.number().optional(),
    w: $.number().optional(),
    h: $.number().optional()
  });
  dgt = $.union([twe, ugt]);
  ndn = $.number().min(1).max(Infinity);
  ggt = $.object({
    size: ndn,
    x: $.number().optional(),
    y: $.number().optional(),
    w: $.number().optional(),
    h: $.number().optional()
  });
  bgt = $.union([ndn, ggt]);
  fgt = $.object({
    apply: $.literal("hue"),
    params: $.tuple([$.number().min(-360).max(360)])
  });
  hgt = $.object({
    apply: $.literal("spin"),
    params: $.tuple([$.number().min(-360).max(360)])
  });
  ygt = $.object({
    apply: $.literal("lighten"),
    params: $.tuple([$.number().min(0).max(100)]).optional()
  });
  g9e = $.object({
    r: $.number().min(0).max(255),
    g: $.number().min(0).max(255),
    b: $.number().min(0).max(255)
  });
  wgt = $.object({
    apply: $.literal("mix"),
    params: $.union([$.tuple([g9e]), $.tuple([g9e, $.number().min(0).max(100)])])
  });
  Bgt = $.object({
    apply: $.literal("tint"),
    params: $.tuple([$.number().min(0).max(100)]).optional()
  });
  _gt = $.object({
    apply: $.literal("shade"),
    params: $.tuple([$.number().min(0).max(100)]).optional()
  });
  Cgt = $.object({
    apply: $.literal("xor"),
    params: $.tuple([g9e])
  });
  kgt = $.object({
    apply: $.literal("red"),
    params: $.tuple([$.number().min(-255).max(255)])
  });
  Egt = $.object({
    apply: $.literal("green"),
    params: $.tuple([$.number().min(-255).max(255)])
  });
  Qgt = $.object({
    apply: $.literal("blue"),
    params: $.tuple([$.number().min(-255).max(255)])
  });
  Igt = $.object({
    apply: $.literal("brighten"),
    params: $.tuple([$.number().min(0).max(100)]).optional()
  });
  xgt = $.object({
    apply: $.literal("darken"),
    params: $.tuple([$.number().min(0).max(100)]).optional()
  });
  vgt = $.object({
    apply: $.literal("desaturate"),
    params: $.tuple([$.number().min(0).max(100)]).optional()
  });
  Dgt = $.object({
    apply: $.literal("saturate"),
    params: $.tuple([$.number().min(0).max(100)]).optional()
  });
  Fgt = $.object({
    apply: $.literal("greyscale"),
    params: $.tuple([]).optional()
  });
  $gt = $.union([fgt, hgt, ygt, wgt, Bgt, _gt, Cgt, kgt, Egt, Qgt, Igt, xgt, vgt, Dgt, Fgt]);
  ara = Object.freeze({
    LIGHTEN: "lighten",
    BRIGHTEN: "brighten",
    DARKEN: "darken",
    DESATURATE: "desaturate",
    SATURATE: "saturate",
    GREYSCALE: "greyscale",
    SPIN: "spin",
    HUE: "hue",
    MIX: "mix",
    TINT: "tint",
    SHADE: "shade",
    XOR: "xor",
    RED: "red",
    GREEN: "green",
    BLUE: "blue"
  });
  pW = {
    normalize(e) {
      let n = Ngt(e);
      let t = {
        r: d9e(n.r),
        g: d9e(n.g),
        b: d9e(n.b)
      };
      e.scan((a, r, o) => {
        let c = e.bitmap.data[o + 0];
        let s = e.bitmap.data[o + 1];
        let A = e.bitmap.data[o + 2];
        e.bitmap.data[o + 0] = u9e(c, t.r[0], t.r[1]);
        e.bitmap.data[o + 1] = u9e(s, t.g[0], t.g[1]);
        e.bitmap.data[o + 2] = u9e(A, t.b[0], t.b[1]);
      });
      return e;
    },
    invert(e) {
      e.scan((n, t, a) => {
        e.bitmap.data[a] = 255 - e.bitmap.data[a];
        e.bitmap.data[a + 1] = 255 - e.bitmap.data[a + 1];
        e.bitmap.data[a + 2] = 255 - e.bitmap.data[a + 2];
      });
      return e;
    },
    brightness(e, n) {
      if (typeof n !== "number") {
        throw new Error("val must be numbers");
      }
      e.scan((t, a, r) => {
        e.bitmap.data[r] = io(e.bitmap.data[r] * n);
        e.bitmap.data[r + 1] = io(e.bitmap.data[r + 1] * n);
        e.bitmap.data[r + 2] = io(e.bitmap.data[r + 2] * n);
      });
      return e;
    },
    contrast(e, n) {
      if (typeof n !== "number") {
        throw new Error("val must be numbers");
      }
      if (n < -1 || n > 1) {
        throw new Error("val must be a number between -1 and +1");
      }
      let t = (n + 1) / (1 - n);
      function a(r) {
        r = Math.floor(t * (r - 127) + 127);
        if (r < 0) {
          return 0;
        } else if (r > 255) {
          return 255;
        } else {
          return r;
        }
      }
      e.scan((r, o, c) => {
        e.bitmap.data[c] = a(e.bitmap.data[c]);
        e.bitmap.data[c + 1] = a(e.bitmap.data[c + 1]);
        e.bitmap.data[c + 2] = a(e.bitmap.data[c + 2]);
      });
      return e;
    },
    posterize(e, n) {
      if (typeof n !== "number") {
        throw new Error("n must be numbers");
      }
      if (n < 2) {
        n = 2;
      }
      e.scan((t, a, r) => {
        let o = e.bitmap.data[r];
        let c = e.bitmap.data[r + 1];
        let s = e.bitmap.data[r + 2];
        e.bitmap.data[r] = Math.floor(o / 255 * (n - 1)) / (n - 1) * 255;
        e.bitmap.data[r + 1] = Math.floor(c / 255 * (n - 1)) / (n - 1) * 255;
        e.bitmap.data[r + 2] = Math.floor(s / 255 * (n - 1)) / (n - 1) * 255;
      });
      return e;
    },
    greyscale(e) {
      e.scan((n, t, a) => {
        let r = e.bitmap.data[a] * 0.2126 + e.bitmap.data[a + 1] * 0.7152 + e.bitmap.data[a + 2] * 0.0722;
        e.bitmap.data[a] = r;
        e.bitmap.data[a + 1] = r;
        e.bitmap.data[a + 2] = r;
      });
      return e;
    },
    opacity(e, n) {
      if (typeof n !== "number") {
        throw new Error("f must be a number");
      }
      if (n < 0 || n > 1) {
        throw new Error("f must be a number from 0 to 1");
      }
      e.scan((t, a, r) => {
        let o = e.bitmap.data[r + 3] * n;
        e.bitmap.data[r + 3] = o;
      });
      return e;
    },
    sepia(e) {
      e.scan((n, t, a) => {
        let r = e.bitmap.data[a];
        let o = e.bitmap.data[a + 1];
        let c = e.bitmap.data[a + 2];
        r = r * 0.393 + o * 0.769 + c * 0.189;
        o = r * 0.349 + o * 0.686 + c * 0.168;
        c = r * 0.272 + o * 0.534 + c * 0.131;
        e.bitmap.data[a] = r < 255 ? r : 255;
        e.bitmap.data[a + 1] = o < 255 ? o : 255;
        e.bitmap.data[a + 2] = c < 255 ? c : 255;
      });
      return e;
    },
    fade(e, n) {
      if (typeof n !== "number") {
        throw new Error("f must be a number");
      }
      if (n < 0 || n > 1) {
        throw new Error("f must be a number from 0 to 1");
      }
      return this.opacity(e, 1 - n);
    },
    convolution(e, n) {
      let t = mgt.parse(n);
      let {
        kernel: a,
        edgeHandling: r = fd.EXTEND
      } = "kernel" in t ? t : {
        kernel: t,
        edgeHandling: undefined
      };
      if (!a[0]) {
        throw new Error("kernel must be a matrix");
      }
      let o = Buffer.from(e.bitmap.data);
      let c = a.length;
      let s = a[0].length;
      let A = Math.floor(c / 2);
      let l = Math.floor(s / 2);
      let p = -A;
      let g = -l;
      let b;
      let f;
      let h;
      let y;
      let w;
      let C;
      let Q;
      let I;
      let M;
      let v;
      e.scan((F, E, z) => {
        y = 0;
        h = 0;
        f = 0;
        for (let U = p; U <= A; U++) {
          for (let Z = g; Z <= l; Z++) {
            I = F + Z;
            M = E + U;
            b = a[U + A][Z + l];
            v = e.getPixelIndex(I, M, r);
            if (v === -1) {
              Q = 0;
              C = 0;
              w = 0;
            } else {
              w = e.bitmap.data[v + 0];
              C = e.bitmap.data[v + 1];
              Q = e.bitmap.data[v + 2];
            }
            f += b * w;
            h += b * C;
            y += b * Q;
          }
        }
        if (f < 0) {
          f = 0;
        }
        if (h < 0) {
          h = 0;
        }
        if (y < 0) {
          y = 0;
        }
        if (f > 255) {
          f = 255;
        }
        if (h > 255) {
          h = 255;
        }
        if (y > 255) {
          y = 255;
        }
        o[z + 0] = f;
        o[z + 1] = h;
        o[z + 2] = y;
      });
      e.bitmap.data = o;
      return e;
    },
    opaque(e) {
      e.scan((n, t, a) => {
        e.bitmap.data[a + 3] = 255;
      });
      return e;
    },
    pixelate(e, n) {
      let t = bgt.parse(n);
      let {
        size: a,
        x: r = 0,
        y: o = 0,
        w: c = e.bitmap.width - r,
        h: s = e.bitmap.height - o
      } = typeof t === "number" ? {
        size: t
      } : t;
      let A = [[0.0625, 0.125, 0.0625], [0.125, 0.25, 0.125], [0.0625, 0.125, 0.0625]];
      let l = pp(e);
      qm(l, r, o, c, s, (p, g, b) => {
        p = a * Math.floor(p / a);
        g = a * Math.floor(g / a);
        let f = edn(l, A, p, g);
        e.bitmap.data[b] = f[0];
        e.bitmap.data[b + 1] = f[1];
        e.bitmap.data[b + 2] = f[2];
        e.bitmap.data[b + 3] = f[3];
      });
      return e;
    },
    convolute(e, n) {
      let t = dgt.parse(n);
      let {
        kernel: a,
        x: r = 0,
        y: o = 0,
        w: c = e.bitmap.width - r,
        h: s = e.bitmap.height - o
      } = "kernel" in t ? t : {
        kernel: t
      };
      let A = pp(e);
      qm(A, r, o, c, s, (l, p, g) => {
        let b = edn(A, a, l, p);
        e.bitmap.data[g] = io(b[0]);
        e.bitmap.data[g + 1] = io(b[1]);
        e.bitmap.data[g + 2] = io(b[2]);
        e.bitmap.data[g + 3] = io(b[3]);
      });
      return e;
    },
    color(e, n) {
      if (!n || !Array.isArray(n)) {
        throw new Error("actions must be an array");
      }
      n.forEach(t => $gt.parse(t));
      n = n.map(t => {
        if (t.apply === "xor" || t.apply === "mix") {
          t.params[0] = ia(t.params[0]).toRgb();
        }
        return t;
      });
      e.scan((t, a, r) => {
        let o = {
          r: e.bitmap.data[r],
          g: e.bitmap.data[r + 1],
          b: e.bitmap.data[r + 2]
        };
        let c = (s, A) => io(o[s] + A);
        n.forEach(s => {
          if (s.apply === "mix") {
            o = m9e(o, s.params[0], s.params[1]);
          } else if (s.apply === "tint") {
            o = m9e(o, {
              r: 255,
              g: 255,
              b: 255
            }, s.params?.[0]);
          } else if (s.apply === "shade") {
            o = m9e(o, {
              r: 0,
              g: 0,
              b: 0
            }, s.params?.[0]);
          } else if (s.apply === "xor") {
            o = {
              r: o.r ^ s.params[0].r,
              g: o.g ^ s.params[0].g,
              b: o.b ^ s.params[0].b
            };
          } else if (s.apply === "red") {
            o.r = c("r", s.params[0]);
          } else if (s.apply === "green") {
            o.g = c("g", s.params[0]);
          } else if (s.apply === "blue") {
            o.b = c("b", s.params[0]);
          } else {
            if (s.apply === "hue") {
              s.apply = "spin";
            }
            let A = ia(o);
            let l = A[s.apply].bind(A);
            if (!l) {
              throw new Error("action " + s.apply + " not supported");
            }
            o = l(...(s.params || [])).toRgb();
          }
        });
        e.bitmap.data[r] = o.r;
        e.bitmap.data[r + 1] = o.g;
        e.bitmap.data[r + 2] = o.b;
      });
      return e;
    }
  };
});
