var rpn = he((Taa, u8e) => {
  var m8e = function e() {
    var n = new Int32Array([0, 1, 8, 16, 9, 2, 3, 10, 17, 24, 32, 25, 18, 11, 4, 5, 12, 19, 26, 33, 40, 48, 41, 34, 27, 20, 13, 6, 7, 14, 21, 28, 35, 42, 49, 56, 57, 50, 43, 36, 29, 22, 15, 23, 30, 37, 44, 51, 58, 59, 52, 45, 38, 31, 39, 46, 53, 60, 61, 54, 47, 55, 62, 63]);
    var t = 4017;
    var a = 799;
    var r = 3406;
    var o = 2276;
    var c = 1567;
    var s = 3784;
    var A = 5793;
    var l = 2896;
    function p() {}
    function g(Q, I) {
      var M = 0;
      var v = [];
      var F;
      var E;
      var z = 16;
      while (z > 0 && !Q[z - 1]) {
        z--;
      }
      v.push({
        children: [],
        index: 0
      });
      var U = v[0];
      var Z;
      for (F = 0; F < z; F++) {
        for (E = 0; E < Q[F]; E++) {
          U = v.pop();
          U.children[U.index] = I[M];
          while (U.index > 0) {
            if (v.length === 0) {
              throw new Error("Could not recreate Huffman Table");
            }
            U = v.pop();
          }
          U.index++;
          v.push(U);
          while (v.length <= F) {
            v.push(Z = {
              children: [],
              index: 0
            });
            U.children[U.index] = Z.children;
            U = Z;
          }
          M++;
        }
        if (F + 1 < z) {
          v.push(Z = {
            children: [],
            index: 0
          });
          U.children[U.index] = Z.children;
          U = Z;
        }
      }
      return v[0].children;
    }
    function b(Q, I, M, v, F, E, z, U, Z, Y) {
      var {
        precision: O,
        samplesPerLine: H,
        scanLines: j,
        mcusPerLine: R,
        progressive: V,
        maxH: oe,
        maxV: te
      } = M;
      var de = I;
      var Ne = 0;
      var me = 0;
      function be() {
        if (me > 0) {
          me--;
          return Ne >> me & 1;
        }
        Ne = Q[I++];
        if (Ne == 255) {
          var Bn = Q[I++];
          if (Bn) {
            throw new Error("unexpected marker: " + (Ne << 8 | Bn).toString(16));
          }
        }
        me = 7;
        return Ne >>> 7;
      }
      function ne(Bn) {
        var se = Bn;
        var Me;
        while ((Me = be()) !== null) {
          se = se[Me];
          if (typeof se === "number") {
            return se;
          }
          if (typeof se !== "object") {
            throw new Error("invalid huffman sequence");
          }
        }
        return null;
      }
      function T(Bn) {
        var se = 0;
        while (Bn > 0) {
          var Me = be();
          if (Me === null) {
            return;
          }
          se = se << 1 | Me;
          Bn--;
        }
        return se;
      }
      function ee(Bn) {
        var se = T(Bn);
        if (se >= 1 << Bn - 1) {
          return se;
        }
        return se + (-1 << Bn) + 1;
      }
      function Ge(Bn, se) {
        var Me = ne(Bn.huffmanTableDC);
        var Ye = Me === 0 ? 0 : ee(Me);
        se[0] = Bn.pred += Ye;
        var Ze = 1;
        while (Ze < 64) {
          var yn = ne(Bn.huffmanTableAC);
          var In = yn & 15;
          var nn = yn >> 4;
          if (In === 0) {
            if (nn < 15) {
              break;
            }
            Ze += 16;
            continue;
          }
          Ze += nn;
          var tn = n[Ze];
          se[tn] = ee(In);
          Ze++;
        }
      }
      function Le(Bn, se) {
        var Me = ne(Bn.huffmanTableDC);
        var Ye = Me === 0 ? 0 : ee(Me) << Z;
        se[0] = Bn.pred += Ye;
      }
      function qe(Bn, se) {
        se[0] |= be() << Z;
      }
      var _e = 0;
      function we(Bn, se) {
        if (_e > 0) {
          _e--;
          return;
        }
        var Me = E;
        var Ye = z;
        while (Me <= Ye) {
          var Ze = ne(Bn.huffmanTableAC);
          var yn = Ze & 15;
          var In = Ze >> 4;
          if (yn === 0) {
            if (In < 15) {
              _e = T(In) + (1 << In) - 1;
              break;
            }
            Me += 16;
            continue;
          }
          Me += In;
          var nn = n[Me];
          se[nn] = ee(yn) * (1 << Z);
          Me++;
        }
      }
      var ge = 0;
      var le;
      function ve(Bn, se) {
        var Me = E;
        var Ye = z;
        var Ze = 0;
        while (Me <= Ye) {
          var yn = n[Me];
          var In = se[yn] < 0 ? -1 : 1;
          switch (ge) {
            case 0:
              var nn = ne(Bn.huffmanTableAC);
              var tn = nn & 15;
              var Ze = nn >> 4;
              if (tn === 0) {
                if (Ze < 15) {
                  _e = T(Ze) + (1 << Ze);
                  ge = 4;
                } else {
                  Ze = 16;
                  ge = 1;
                }
              } else {
                if (tn !== 1) {
                  throw new Error("invalid ACn encoding");
                }
                le = ee(tn);
                ge = Ze ? 2 : 3;
              }
              continue;
            case 1:
            case 2:
              if (se[yn]) {
                se[yn] += (be() << Z) * In;
              } else {
                Ze--;
                if (Ze === 0) {
                  ge = ge == 2 ? 3 : 0;
                }
              }
              break;
            case 3:
              if (se[yn]) {
                se[yn] += (be() << Z) * In;
              } else {
                se[yn] = le << Z;
                ge = 0;
              }
              break;
            case 4:
              if (se[yn]) {
                se[yn] += (be() << Z) * In;
              }
              break;
          }
          Me++;
        }
        if (ge === 4) {
          _e--;
          if (_e === 0) {
            ge = 0;
          }
        }
      }
      function Be(Bn, se, Me, Ye, Ze) {
        var yn = Me / R | 0;
        var In = Me % R;
        var nn = yn * Bn.v + Ye;
        var tn = In * Bn.h + Ze;
        if (Bn.blocks[nn] === undefined && Y.tolerantDecoding) {
          return;
        }
        se(Bn, Bn.blocks[nn][tn]);
      }
      function K(Bn, se, Me) {
        var Ye = Me / Bn.blocksPerLine | 0;
        var Ze = Me % Bn.blocksPerLine;
        if (Bn.blocks[Ye] === undefined && Y.tolerantDecoding) {
          return;
        }
        se(Bn, Bn.blocks[Ye][Ze]);
      }
      var Ee = v.length;
      var Ke;
      var De;
      var ze;
      var je;
      var Je;
      var pn;
      if (V) {
        if (E === 0) {
          pn = U === 0 ? Le : qe;
        } else {
          pn = U === 0 ? we : ve;
        }
      } else {
        pn = Ge;
      }
      var sn = 0;
      var Qn;
      var Gn;
      if (Ee == 1) {
        Gn = v[0].blocksPerLine * v[0].blocksPerColumn;
      } else {
        Gn = R * M.mcusPerColumn;
      }
      if (!F) {
        F = Gn;
      }
      var On;
      var Pn;
      while (sn < Gn) {
        for (De = 0; De < Ee; De++) {
          v[De].pred = 0;
        }
        _e = 0;
        if (Ee == 1) {
          Ke = v[0];
          for (Je = 0; Je < F; Je++) {
            K(Ke, pn, sn);
            sn++;
          }
        } else {
          for (Je = 0; Je < F; Je++) {
            for (De = 0; De < Ee; De++) {
              Ke = v[De];
              On = Ke.h;
              Pn = Ke.v;
              for (ze = 0; ze < Pn; ze++) {
                for (je = 0; je < On; je++) {
                  Be(Ke, pn, sn, ze, je);
                }
              }
            }
            sn++;
            if (sn === Gn) {
              break;
            }
          }
        }
        if (sn === Gn) {
          do {
            if (Q[I] === 255) {
              if (Q[I + 1] !== 0) {
                break;
              }
            }
            I += 1;
          } while (I < Q.length - 2);
        }
        me = 0;
        Qn = Q[I] << 8 | Q[I + 1];
        if (Qn < 65280) {
          throw new Error("marker was not found");
        }
        if (Qn >= 65488 && Qn <= 65495) {
          I += 2;
        } else {
          break;
        }
      }
      return I - de;
    }
    function f(Q, I) {
      var M = [];
      var v = I.blocksPerLine;
      var F = I.blocksPerColumn;
      var E = v << 3;
      var z = new Int32Array(64);
      var U = new Uint8Array(64);
      function Z(de, Ne, me) {
        var be = I.quantizationTable;
        var ne;
        var T;
        var ee;
        var Ge;
        var Le;
        var qe;
        var _e;
        var we;
        var ge;
        var le = me;
        var ve;
        for (ve = 0; ve < 64; ve++) {
          le[ve] = de[ve] * be[ve];
        }
        for (ve = 0; ve < 8; ++ve) {
          var Be = ve * 8;
          if (le[1 + Be] == 0 && le[2 + Be] == 0 && le[3 + Be] == 0 && le[4 + Be] == 0 && le[5 + Be] == 0 && le[6 + Be] == 0 && le[7 + Be] == 0) {
            ge = A * le[0 + Be] + 512 >> 10;
            le[0 + Be] = ge;
            le[1 + Be] = ge;
            le[2 + Be] = ge;
            le[3 + Be] = ge;
            le[4 + Be] = ge;
            le[5 + Be] = ge;
            le[6 + Be] = ge;
            le[7 + Be] = ge;
            continue;
          }
          ne = A * le[0 + Be] + 128 >> 8;
          T = A * le[4 + Be] + 128 >> 8;
          ee = le[2 + Be];
          Ge = le[6 + Be];
          Le = l * (le[1 + Be] - le[7 + Be]) + 128 >> 8;
          we = l * (le[1 + Be] + le[7 + Be]) + 128 >> 8;
          qe = le[3 + Be] << 4;
          _e = le[5 + Be] << 4;
          ge = ne - T + 1 >> 1;
          ne = ne + T + 1 >> 1;
          T = ge;
          ge = ee * s + Ge * c + 128 >> 8;
          ee = ee * c - Ge * s + 128 >> 8;
          Ge = ge;
          ge = Le - _e + 1 >> 1;
          Le = Le + _e + 1 >> 1;
          _e = ge;
          ge = we + qe + 1 >> 1;
          qe = we - qe + 1 >> 1;
          we = ge;
          ge = ne - Ge + 1 >> 1;
          ne = ne + Ge + 1 >> 1;
          Ge = ge;
          ge = T - ee + 1 >> 1;
          T = T + ee + 1 >> 1;
          ee = ge;
          ge = Le * o + we * r + 2048 >> 12;
          Le = Le * r - we * o + 2048 >> 12;
          we = ge;
          ge = qe * a + _e * t + 2048 >> 12;
          qe = qe * t - _e * a + 2048 >> 12;
          _e = ge;
          le[0 + Be] = ne + we;
          le[7 + Be] = ne - we;
          le[1 + Be] = T + _e;
          le[6 + Be] = T - _e;
          le[2 + Be] = ee + qe;
          le[5 + Be] = ee - qe;
          le[3 + Be] = Ge + Le;
          le[4 + Be] = Ge - Le;
        }
        for (ve = 0; ve < 8; ++ve) {
          var K = ve;
          if (le[8 + K] == 0 && le[16 + K] == 0 && le[24 + K] == 0 && le[32 + K] == 0 && le[40 + K] == 0 && le[48 + K] == 0 && le[56 + K] == 0) {
            ge = A * me[ve + 0] + 8192 >> 14;
            le[0 + K] = ge;
            le[8 + K] = ge;
            le[16 + K] = ge;
            le[24 + K] = ge;
            le[32 + K] = ge;
            le[40 + K] = ge;
            le[48 + K] = ge;
            le[56 + K] = ge;
            continue;
          }
          ne = A * le[0 + K] + 2048 >> 12;
          T = A * le[32 + K] + 2048 >> 12;
          ee = le[16 + K];
          Ge = le[48 + K];
          Le = l * (le[8 + K] - le[56 + K]) + 2048 >> 12;
          we = l * (le[8 + K] + le[56 + K]) + 2048 >> 12;
          qe = le[24 + K];
          _e = le[40 + K];
          ge = ne - T + 1 >> 1;
          ne = ne + T + 1 >> 1;
          T = ge;
          ge = ee * s + Ge * c + 2048 >> 12;
          ee = ee * c - Ge * s + 2048 >> 12;
          Ge = ge;
          ge = Le - _e + 1 >> 1;
          Le = Le + _e + 1 >> 1;
          _e = ge;
          ge = we + qe + 1 >> 1;
          qe = we - qe + 1 >> 1;
          we = ge;
          ge = ne - Ge + 1 >> 1;
          ne = ne + Ge + 1 >> 1;
          Ge = ge;
          ge = T - ee + 1 >> 1;
          T = T + ee + 1 >> 1;
          ee = ge;
          ge = Le * o + we * r + 2048 >> 12;
          Le = Le * r - we * o + 2048 >> 12;
          we = ge;
          ge = qe * a + _e * t + 2048 >> 12;
          qe = qe * t - _e * a + 2048 >> 12;
          _e = ge;
          le[0 + K] = ne + we;
          le[56 + K] = ne - we;
          le[8 + K] = T + _e;
          le[48 + K] = T - _e;
          le[16 + K] = ee + qe;
          le[40 + K] = ee - qe;
          le[24 + K] = Ge + Le;
          le[32 + K] = Ge - Le;
        }
        for (ve = 0; ve < 64; ++ve) {
          var Ee = 128 + (le[ve] + 8 >> 4);
          Ne[ve] = Ee < 0 ? 0 : Ee > 255 ? 255 : Ee;
        }
      }
      C(E * F * 8);
      var Y;
      var O;
      for (var H = 0; H < F; H++) {
        var j = H << 3;
        for (Y = 0; Y < 8; Y++) {
          M.push(new Uint8Array(E));
        }
        for (var R = 0; R < v; R++) {
          Z(I.blocks[H][R], U, z);
          var V = 0;
          var oe = R << 3;
          for (O = 0; O < 8; O++) {
            var te = M[j + O];
            for (Y = 0; Y < 8; Y++) {
              te[oe + Y] = U[V++];
            }
          }
        }
      }
      return M;
    }
    function h(Q) {
      if (Q < 0) {
        return 0;
      } else if (Q > 255) {
        return 255;
      } else {
        return Q;
      }
    }
    p.prototype = {
      load: function Q(I) {
        var M = new XMLHttpRequest();
        M.open("GET", I, true);
        M.responseType = "arraybuffer";
        M.onload = function () {
          var v = new Uint8Array(M.response || M.mozResponseArrayBuffer);
          this.parse(v);
          if (this.onload) {
            this.onload();
          }
        }.bind(this);
        M.send(null);
      },
      parse: function Q(I) {
        var M = this.opts.maxResolutionInMP * 1000 * 1000;
        var v = 0;
        var F = I.length;
        function E() {
          var nn = I[v] << 8 | I[v + 1];
          v += 2;
          return nn;
        }
        function z() {
          var nn = E();
          var tn = I.subarray(v, v + nn - 2);
          v += tn.length;
          return tn;
        }
        function U(nn) {
          var tn = 1;
          var Mn = 1;
          var $n;
          var Ln;
          for (Ln in nn.components) {
            if (nn.components.hasOwnProperty(Ln)) {
              $n = nn.components[Ln];
              if (tn < $n.h) {
                tn = $n.h;
              }
              if (Mn < $n.v) {
                Mn = $n.v;
              }
            }
          }
          var fn = Math.ceil(nn.samplesPerLine / 8 / tn);
          var gn = Math.ceil(nn.scanLines / 8 / Mn);
          for (Ln in nn.components) {
            if (nn.components.hasOwnProperty(Ln)) {
              $n = nn.components[Ln];
              var Cn = Math.ceil(Math.ceil(nn.samplesPerLine / 8) * $n.h / tn);
              var jn = Math.ceil(Math.ceil(nn.scanLines / 8) * $n.v / Mn);
              var It = fn * $n.h;
              var sa = gn * $n.v;
              var Mt = sa * It;
              var Aa = [];
              C(Mt * 256);
              for (var di = 0; di < sa; di++) {
                var un = [];
                for (var pe = 0; pe < It; pe++) {
                  un.push(new Int32Array(64));
                }
                Aa.push(un);
              }
              $n.blocksPerLine = Cn;
              $n.blocksPerColumn = jn;
              $n.blocks = Aa;
            }
          }
          nn.maxH = tn;
          nn.maxV = Mn;
          nn.mcusPerLine = fn;
          nn.mcusPerColumn = gn;
        }
        var Z = null;
        var Y = null;
        var O = null;
        var H;
        var j;
        var R = [];
        var V = [];
        var oe = [];
        var te = [];
        var de = E();
        var Ne = -1;
        this.comments = [];
        if (de != 65496) {
          throw new Error("SOI not found");
        }
        de = E();
        while (de != 65497) {
          var me;
          var be;
          var ne;
          switch (de) {
            case 65280:
              break;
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
              var T = z();
              if (de === 65534) {
                var ee = String.fromCharCode.apply(null, T);
                this.comments.push(ee);
              }
              if (de === 65504) {
                if (T[0] === 74 && T[1] === 70 && T[2] === 73 && T[3] === 70 && T[4] === 0) {
                  Z = {
                    version: {
                      major: T[5],
                      minor: T[6]
                    },
                    densityUnits: T[7],
                    xDensity: T[8] << 8 | T[9],
                    yDensity: T[10] << 8 | T[11],
                    thumbWidth: T[12],
                    thumbHeight: T[13],
                    thumbData: T.subarray(14, 14 + T[12] * 3 * T[13])
                  };
                }
              }
              if (de === 65505) {
                if (T[0] === 69 && T[1] === 120 && T[2] === 105 && T[3] === 102 && T[4] === 0) {
                  this.exifBuffer = T.subarray(5, T.length);
                }
              }
              if (de === 65518) {
                if (T[0] === 65 && T[1] === 100 && T[2] === 111 && T[3] === 98 && T[4] === 101 && T[5] === 0) {
                  Y = {
                    version: T[6],
                    flags0: T[7] << 8 | T[8],
                    flags1: T[9] << 8 | T[10],
                    transformCode: T[11]
                  };
                }
              }
              break;
            case 65499:
              var Ge = E();
              var Le = Ge + v - 2;
              while (v < Le) {
                var qe = I[v++];
                C(256);
                var _e = new Int32Array(64);
                if (qe >> 4 === 0) {
                  for (be = 0; be < 64; be++) {
                    var we = n[be];
                    _e[we] = I[v++];
                  }
                } else if (qe >> 4 === 1) {
                  for (be = 0; be < 64; be++) {
                    var we = n[be];
                    _e[we] = E();
                  }
                } else {
                  throw new Error("DQT: invalid table spec");
                }
                R[qe & 15] = _e;
              }
              break;
            case 65472:
            case 65473:
            case 65474:
              E();
              H = {};
              H.extended = de === 65473;
              H.progressive = de === 65474;
              H.precision = I[v++];
              H.scanLines = E();
              H.samplesPerLine = E();
              H.components = {};
              H.componentsOrder = [];
              var ge = H.scanLines * H.samplesPerLine;
              if (ge > M) {
                var le = Math.ceil((ge - M) / 1000000);
                throw new Error(`maxResolutionInMP limit exceeded by ${le}MP`);
              }
              var ve = I[v++];
              var Be;
              var K = 0;
              var Ee = 0;
              for (me = 0; me < ve; me++) {
                Be = I[v];
                var Ke = I[v + 1] >> 4;
                var De = I[v + 1] & 15;
                var ze = I[v + 2];
                if (Ke <= 0 || De <= 0) {
                  throw new Error("Invalid sampling factor, expected values above 0");
                }
                H.componentsOrder.push(Be);
                H.components[Be] = {
                  h: Ke,
                  v: De,
                  quantizationIdx: ze
                };
                v += 3;
              }
              U(H);
              V.push(H);
              break;
            case 65476:
              var je = E();
              for (me = 2; me < je;) {
                var Je = I[v++];
                var pn = new Uint8Array(16);
                var sn = 0;
                for (be = 0; be < 16; be++, v++) {
                  sn += pn[be] = I[v];
                }
                C(16 + sn);
                var Qn = new Uint8Array(sn);
                for (be = 0; be < sn; be++, v++) {
                  Qn[be] = I[v];
                }
                me += 17 + sn;
                (Je >> 4 === 0 ? te : oe)[Je & 15] = g(pn, Qn);
              }
              break;
            case 65501:
              E();
              j = E();
              break;
            case 65500:
              E();
              E();
              break;
            case 65498:
              var Gn = E();
              var On = I[v++];
              var Pn = [];
              var Bn;
              for (me = 0; me < On; me++) {
                Bn = H.components[I[v++]];
                var se = I[v++];
                Bn.huffmanTableDC = te[se >> 4];
                Bn.huffmanTableAC = oe[se & 15];
                Pn.push(Bn);
              }
              var Me = I[v++];
              var Ye = I[v++];
              var Ze = I[v++];
              var yn = b(I, v, H, Pn, j, Me, Ye, Ze >> 4, Ze & 15, this.opts);
              v += yn;
              break;
            case 65535:
              if (I[v] !== 255) {
                v--;
              }
              break;
            default:
              if (I[v - 3] == 255 && I[v - 2] >= 192 && I[v - 2] <= 254) {
                v -= 3;
                break;
              } else if (de === 224 || de == 225) {
                if (Ne !== -1) {
                  throw new Error(`first unknown JPEG marker at offset ${Ne.toString(16)}, second unknown JPEG marker ${de.toString(16)} at offset ${(v - 1).toString(16)}`);
                }
                Ne = v - 1;
                let nn = E();
                if (I[v + nn - 2] === 255) {
                  v += nn - 2;
                  break;
                }
              }
              throw new Error("unknown JPEG marker " + de.toString(16));
          }
          de = E();
        }
        if (V.length != 1) {
          throw new Error("only single frame JPEGs supported");
        }
        for (var me = 0; me < V.length; me++) {
          var In = V[me].components;
          for (var be in In) {
            In[be].quantizationTable = R[In[be].quantizationIdx];
            delete In[be].quantizationIdx;
          }
        }
        this.width = H.samplesPerLine;
        this.height = H.scanLines;
        this.jfif = Z;
        this.adobe = Y;
        this.components = [];
        for (var me = 0; me < H.componentsOrder.length; me++) {
          var Bn = H.components[H.componentsOrder[me]];
          this.components.push({
            lines: f(H, Bn),
            scaleX: Bn.h / H.maxH,
            scaleY: Bn.v / H.maxV
          });
        }
      },
      getData: function Q(I, M) {
        var v = this.width / I;
        var F = this.height / M;
        var E;
        var z;
        var U;
        var Z;
        var Y;
        var O;
        var H;
        var j;
        var R;
        var V;
        var oe = 0;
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
        var _e = I * M * this.components.length;
        C(_e);
        var we = new Uint8Array(_e);
        switch (this.components.length) {
          case 1:
            E = this.components[0];
            for (V = 0; V < M; V++) {
              Y = E.lines[V * E.scaleY * F | 0];
              for (R = 0; R < I; R++) {
                te = Y[R * E.scaleX * v | 0];
                we[oe++] = te;
              }
            }
            break;
          case 2:
            E = this.components[0];
            z = this.components[1];
            for (V = 0; V < M; V++) {
              Y = E.lines[V * E.scaleY * F | 0];
              O = z.lines[V * z.scaleY * F | 0];
              for (R = 0; R < I; R++) {
                te = Y[R * E.scaleX * v | 0];
                we[oe++] = te;
                te = O[R * z.scaleX * v | 0];
                we[oe++] = te;
              }
            }
            break;
          case 3:
            qe = true;
            if (this.adobe && this.adobe.transformCode) {
              qe = true;
            } else if (typeof this.opts.colorTransform !== "undefined") {
              qe = !!this.opts.colorTransform;
            }
            E = this.components[0];
            z = this.components[1];
            U = this.components[2];
            for (V = 0; V < M; V++) {
              Y = E.lines[V * E.scaleY * F | 0];
              O = z.lines[V * z.scaleY * F | 0];
              H = U.lines[V * U.scaleY * F | 0];
              for (R = 0; R < I; R++) {
                if (!qe) {
                  ee = Y[R * E.scaleX * v | 0];
                  Ge = O[R * z.scaleX * v | 0];
                  Le = H[R * U.scaleX * v | 0];
                } else {
                  te = Y[R * E.scaleX * v | 0];
                  de = O[R * z.scaleX * v | 0];
                  Ne = H[R * U.scaleX * v | 0];
                  ee = h(te + (Ne - 128) * 1.402);
                  Ge = h(te - (de - 128) * 0.3441363 - (Ne - 128) * 0.71413636);
                  Le = h(te + (de - 128) * 1.772);
                }
                we[oe++] = ee;
                we[oe++] = Ge;
                we[oe++] = Le;
              }
            }
            break;
          case 4:
            if (!this.adobe) {
              throw new Error("Unsupported color mode (4 components)");
            }
            qe = false;
            if (this.adobe && this.adobe.transformCode) {
              qe = true;
            } else if (typeof this.opts.colorTransform !== "undefined") {
              qe = !!this.opts.colorTransform;
            }
            E = this.components[0];
            z = this.components[1];
            U = this.components[2];
            Z = this.components[3];
            for (V = 0; V < M; V++) {
              Y = E.lines[V * E.scaleY * F | 0];
              O = z.lines[V * z.scaleY * F | 0];
              H = U.lines[V * U.scaleY * F | 0];
              j = Z.lines[V * Z.scaleY * F | 0];
              for (R = 0; R < I; R++) {
                if (!qe) {
                  be = Y[R * E.scaleX * v | 0];
                  ne = O[R * z.scaleX * v | 0];
                  T = H[R * U.scaleX * v | 0];
                  me = j[R * Z.scaleX * v | 0];
                } else {
                  te = Y[R * E.scaleX * v | 0];
                  de = O[R * z.scaleX * v | 0];
                  Ne = H[R * U.scaleX * v | 0];
                  me = j[R * Z.scaleX * v | 0];
                  be = 255 - h(te + (Ne - 128) * 1.402);
                  ne = 255 - h(te - (de - 128) * 0.3441363 - (Ne - 128) * 0.71413636);
                  T = 255 - h(te + (de - 128) * 1.772);
                }
                we[oe++] = 255 - be;
                we[oe++] = 255 - ne;
                we[oe++] = 255 - T;
                we[oe++] = 255 - me;
              }
            }
            break;
          default:
            throw new Error("Unsupported color mode");
        }
        return we;
      },
      copyToImageData: function Q(I, M) {
        var {
          width: v,
          height: F,
          data: E
        } = I;
        var z = this.getData(v, F);
        var U = 0;
        var Z = 0;
        var Y;
        var O;
        var H;
        var j;
        var R;
        var V;
        var oe;
        var te;
        var de;
        switch (this.components.length) {
          case 1:
            for (O = 0; O < F; O++) {
              for (Y = 0; Y < v; Y++) {
                H = z[U++];
                E[Z++] = H;
                E[Z++] = H;
                E[Z++] = H;
                if (M) {
                  E[Z++] = 255;
                }
              }
            }
            break;
          case 3:
            for (O = 0; O < F; O++) {
              for (Y = 0; Y < v; Y++) {
                oe = z[U++];
                te = z[U++];
                de = z[U++];
                E[Z++] = oe;
                E[Z++] = te;
                E[Z++] = de;
                if (M) {
                  E[Z++] = 255;
                }
              }
            }
            break;
          case 4:
            for (O = 0; O < F; O++) {
              for (Y = 0; Y < v; Y++) {
                R = z[U++];
                V = z[U++];
                H = z[U++];
                j = z[U++];
                oe = 255 - h(R * (1 - j / 255) + j);
                te = 255 - h(V * (1 - j / 255) + j);
                de = 255 - h(H * (1 - j / 255) + j);
                E[Z++] = oe;
                E[Z++] = te;
                E[Z++] = de;
                if (M) {
                  E[Z++] = 255;
                }
              }
            }
            break;
          default:
            throw new Error("Unsupported color mode");
        }
      }
    };
    var y = 0;
    var w = 0;
    function C(Q = 0) {
      var I = y + Q;
      if (I > w) {
        var M = Math.ceil((I - w) / 1024 / 1024);
        throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${M}MB`);
      }
      y = I;
    }
    p.resetMaxMemoryUsage = function (Q) {
      y = 0;
      w = Q;
    };
    p.getBytesAllocated = function () {
      return y;
    };
    p.requestMemoryAllocation = C;
    return p;
  }();
  if (typeof u8e !== "undefined") {
    u8e.exports = ipn;
  } else if (typeof window !== "undefined") {
    window["jpeg-js"] = window["jpeg-js"] || {};
    window["jpeg-js"].decode = ipn;
  }
  function ipn(e, n = {}) {
    var t = {
      colorTransform: undefined,
      useTArray: false,
      formatAsRGBA: true,
      tolerantDecoding: true,
      maxResolutionInMP: 100,
      maxMemoryUsageInMB: 512
    };
    var a = {
      ...t,
      ...n
    };
    var r = new Uint8Array(e);
    var o = new m8e();
    o.opts = a;
    m8e.resetMaxMemoryUsage(a.maxMemoryUsageInMB * 1024 * 1024);
    o.parse(r);
    var c = a.formatAsRGBA ? 4 : 3;
    var s = o.width * o.height * c;
    try {
      m8e.requestMemoryAllocation(s);
      var A = {
        width: o.width,
        height: o.height,
        exifBuffer: o.exifBuffer,
        data: a.useTArray ? new Uint8Array(s) : Buffer.alloc(s)
      };
      if (o.comments.length > 0) {
        A.comments = o.comments;
      }
    } catch (l) {
      if (l instanceof RangeError) {
        throw new Error("Could not allocate enough memory for the image. Required: " + s);
      }
      if (l instanceof ReferenceError) {
        if (l.message === "Buffer is not defined") {
          throw new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true");
        }
      }
      throw l;
    }
    o.copyToImageData(A, a.formatAsRGBA);
    return A;
  }
});
