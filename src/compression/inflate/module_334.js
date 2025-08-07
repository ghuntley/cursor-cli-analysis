var Lun = he(Ldt => {
  var gp = Ny();
  var r9e = z8e();
  var qb = R8e();
  var fdt = Jmn();
  var gAe = eun();
  var hdt = 0;
  var Qun = 1;
  var Iun = 2;
  var nun = 4;
  var ydt = 5;
  var Pye = 6;
  var w6 = 0;
  var wdt = 1;
  var Bdt = 2;
  var Rm = -2;
  var xun = -3;
  var o9e = -4;
  var _dt = -5;
  var tun = 8;
  var vun = 1;
  var aun = 2;
  var iun = 3;
  var run = 4;
  var oun = 5;
  var cun = 6;
  var sun = 7;
  var Aun = 8;
  var lun = 9;
  var pun = 10;
  var Xye = 11;
  var Ly = 12;
  var e9e = 13;
  var mun = 14;
  var n9e = 15;
  var uun = 16;
  var dun = 17;
  var gun = 18;
  var bun = 19;
  var Tye = 20;
  var Wye = 21;
  var fun = 22;
  var hun = 23;
  var yun = 24;
  var wun = 25;
  var Bun = 26;
  var t9e = 27;
  var _un = 28;
  var Cun = 29;
  var oo = 30;
  var c9e = 31;
  var Cdt = 32;
  var kdt = 852;
  var Edt = 592;
  var Qdt = 15;
  var Idt = Qdt;
  function kun(e) {
    return (e >>> 24 & 255) + (e >>> 8 & 65280) + ((e & 65280) << 8) + ((e & 255) << 24);
  }
  function xdt() {
    this.mode = 0;
    this.last = false;
    this.wrap = 0;
    this.havedict = false;
    this.flags = 0;
    this.dmax = 0;
    this.check = 0;
    this.total = 0;
    this.head = null;
    this.wbits = 0;
    this.wsize = 0;
    this.whave = 0;
    this.wnext = 0;
    this.window = null;
    this.hold = 0;
    this.bits = 0;
    this.length = 0;
    this.offset = 0;
    this.extra = 0;
    this.lencode = null;
    this.distcode = null;
    this.lenbits = 0;
    this.distbits = 0;
    this.ncode = 0;
    this.nlen = 0;
    this.ndist = 0;
    this.have = 0;
    this.next = null;
    this.lens = new gp.Buf16(320);
    this.work = new gp.Buf16(288);
    this.lendyn = null;
    this.distdyn = null;
    this.sane = 0;
    this.back = 0;
    this.was = 0;
  }
  function Dun(e) {
    var n;
    if (!e || !e.state) {
      return Rm;
    }
    n = e.state;
    e.total_in = e.total_out = n.total = 0;
    e.msg = "";
    if (n.wrap) {
      e.adler = n.wrap & 1;
    }
    n.mode = vun;
    n.last = 0;
    n.havedict = 0;
    n.dmax = 32768;
    n.head = null;
    n.hold = 0;
    n.bits = 0;
    n.lencode = n.lendyn = new gp.Buf32(kdt);
    n.distcode = n.distdyn = new gp.Buf32(Edt);
    n.sane = 1;
    n.back = -1;
    return w6;
  }
  function Fun(e) {
    var n;
    if (!e || !e.state) {
      return Rm;
    }
    n = e.state;
    n.wsize = 0;
    n.whave = 0;
    n.wnext = 0;
    return Dun(e);
  }
  function $un(e, n) {
    var t;
    var a;
    if (!e || !e.state) {
      return Rm;
    }
    a = e.state;
    if (n < 0) {
      t = 0;
      n = -n;
    } else {
      t = (n >> 4) + 1;
      if (n < 48) {
        n &= 15;
      }
    }
    if (n && (n < 8 || n > 15)) {
      return Rm;
    }
    if (a.window !== null && a.wbits !== n) {
      a.window = null;
    }
    a.wrap = t;
    a.wbits = n;
    return Fun(e);
  }
  function Nun(e, n) {
    var t;
    var a;
    if (!e) {
      return Rm;
    }
    a = new xdt();
    e.state = a;
    a.window = null;
    t = $un(e, n);
    if (t !== w6) {
      e.state = null;
    }
    return t;
  }
  function vdt(e) {
    return Nun(e, Idt);
  }
  var Eun = true;
  var a9e;
  var i9e;
  function Ddt(e) {
    if (Eun) {
      var n;
      a9e = new gp.Buf32(512);
      i9e = new gp.Buf32(32);
      n = 0;
      while (n < 144) {
        e.lens[n++] = 8;
      }
      while (n < 256) {
        e.lens[n++] = 9;
      }
      while (n < 280) {
        e.lens[n++] = 7;
      }
      while (n < 288) {
        e.lens[n++] = 8;
      }
      gAe(Qun, e.lens, 0, 288, a9e, 0, e.work, {
        bits: 9
      });
      n = 0;
      while (n < 32) {
        e.lens[n++] = 5;
      }
      gAe(Iun, e.lens, 0, 32, i9e, 0, e.work, {
        bits: 5
      });
      Eun = false;
    }
    e.lencode = a9e;
    e.lenbits = 9;
    e.distcode = i9e;
    e.distbits = 5;
  }
  function Gun(e, n, t, a) {
    var r;
    var o = e.state;
    if (o.window === null) {
      o.wsize = 1 << o.wbits;
      o.wnext = 0;
      o.whave = 0;
      o.window = new gp.Buf8(o.wsize);
    }
    if (a >= o.wsize) {
      gp.arraySet(o.window, n, t - o.wsize, o.wsize, 0);
      o.wnext = 0;
      o.whave = o.wsize;
    } else {
      r = o.wsize - o.wnext;
      if (r > a) {
        r = a;
      }
      gp.arraySet(o.window, n, t - a, r, o.wnext);
      a -= r;
      if (a) {
        gp.arraySet(o.window, n, t - a, a, 0);
        o.wnext = a;
        o.whave = o.wsize;
      } else {
        o.wnext += r;
        if (o.wnext === o.wsize) {
          o.wnext = 0;
        }
        if (o.whave < o.wsize) {
          o.whave += r;
        }
      }
    }
    return 0;
  }
  function Fdt(e, n) {
    var t;
    var a;
    var r;
    var o;
    var c;
    var s;
    var A;
    var l;
    var p;
    var g;
    var b;
    var f;
    var h;
    var y;
    var w = 0;
    var C;
    var Q;
    var I;
    var M;
    var v;
    var F;
    var E;
    var z;
    var U = new gp.Buf8(4);
    var Z;
    var Y;
    var O = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
    if (!e || !e.state || !e.output || !e.input && e.avail_in !== 0) {
      return Rm;
    }
    t = e.state;
    if (t.mode === Ly) {
      t.mode = e9e;
    }
    c = e.next_out;
    r = e.output;
    A = e.avail_out;
    o = e.next_in;
    a = e.input;
    s = e.avail_in;
    l = t.hold;
    p = t.bits;
    g = s;
    b = A;
    z = w6;
    e: while (true) {
      switch (t.mode) {
        case vun:
          if (t.wrap === 0) {
            t.mode = e9e;
            break;
          }
          while (p < 16) {
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          if (t.wrap & 2 && l === 35615) {
            t.check = 0;
            U[0] = l & 255;
            U[1] = l >>> 8 & 255;
            t.check = qb(t.check, U, 2, 0);
            l = 0;
            p = 0;
            t.mode = aun;
            break;
          }
          t.flags = 0;
          if (t.head) {
            t.head.done = false;
          }
          if (!(t.wrap & 1) || (((l & 255) << 8) + (l >> 8)) % 31) {
            e.msg = "incorrect header check";
            t.mode = oo;
            break;
          }
          if ((l & 15) !== tun) {
            e.msg = "unknown compression method";
            t.mode = oo;
            break;
          }
          l >>>= 4;
          p -= 4;
          E = (l & 15) + 8;
          if (t.wbits === 0) {
            t.wbits = E;
          } else if (E > t.wbits) {
            e.msg = "invalid window size";
            t.mode = oo;
            break;
          }
          t.dmax = 1 << E;
          e.adler = t.check = 1;
          t.mode = l & 512 ? pun : Ly;
          l = 0;
          p = 0;
          break;
        case aun:
          while (p < 16) {
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          t.flags = l;
          if ((t.flags & 255) !== tun) {
            e.msg = "unknown compression method";
            t.mode = oo;
            break;
          }
          if (t.flags & 57344) {
            e.msg = "unknown header flags set";
            t.mode = oo;
            break;
          }
          if (t.head) {
            t.head.text = l >> 8 & 1;
          }
          if (t.flags & 512) {
            U[0] = l & 255;
            U[1] = l >>> 8 & 255;
            t.check = qb(t.check, U, 2, 0);
          }
          l = 0;
          p = 0;
          t.mode = iun;
        case iun:
          while (p < 32) {
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          if (t.head) {
            t.head.time = l;
          }
          if (t.flags & 512) {
            U[0] = l & 255;
            U[1] = l >>> 8 & 255;
            U[2] = l >>> 16 & 255;
            U[3] = l >>> 24 & 255;
            t.check = qb(t.check, U, 4, 0);
          }
          l = 0;
          p = 0;
          t.mode = run;
        case run:
          while (p < 16) {
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          if (t.head) {
            t.head.xflags = l & 255;
            t.head.os = l >> 8;
          }
          if (t.flags & 512) {
            U[0] = l & 255;
            U[1] = l >>> 8 & 255;
            t.check = qb(t.check, U, 2, 0);
          }
          l = 0;
          p = 0;
          t.mode = oun;
        case oun:
          if (t.flags & 1024) {
            while (p < 16) {
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            t.length = l;
            if (t.head) {
              t.head.extra_len = l;
            }
            if (t.flags & 512) {
              U[0] = l & 255;
              U[1] = l >>> 8 & 255;
              t.check = qb(t.check, U, 2, 0);
            }
            l = 0;
            p = 0;
          } else if (t.head) {
            t.head.extra = null;
          }
          t.mode = cun;
        case cun:
          if (t.flags & 1024) {
            f = t.length;
            if (f > s) {
              f = s;
            }
            if (f) {
              if (t.head) {
                E = t.head.extra_len - t.length;
                if (!t.head.extra) {
                  t.head.extra = new Array(t.head.extra_len);
                }
                gp.arraySet(t.head.extra, a, o, f, E);
              }
              if (t.flags & 512) {
                t.check = qb(t.check, a, f, o);
              }
              s -= f;
              o += f;
              t.length -= f;
            }
            if (t.length) {
              break e;
            }
          }
          t.length = 0;
          t.mode = sun;
        case sun:
          if (t.flags & 2048) {
            if (s === 0) {
              break e;
            }
            f = 0;
            do {
              E = a[o + f++];
              if (t.head && E && t.length < 65536) {
                t.head.name += String.fromCharCode(E);
              }
            } while (E && f < s);
            if (t.flags & 512) {
              t.check = qb(t.check, a, f, o);
            }
            s -= f;
            o += f;
            if (E) {
              break e;
            }
          } else if (t.head) {
            t.head.name = null;
          }
          t.length = 0;
          t.mode = Aun;
        case Aun:
          if (t.flags & 4096) {
            if (s === 0) {
              break e;
            }
            f = 0;
            do {
              E = a[o + f++];
              if (t.head && E && t.length < 65536) {
                t.head.comment += String.fromCharCode(E);
              }
            } while (E && f < s);
            if (t.flags & 512) {
              t.check = qb(t.check, a, f, o);
            }
            s -= f;
            o += f;
            if (E) {
              break e;
            }
          } else if (t.head) {
            t.head.comment = null;
          }
          t.mode = lun;
        case lun:
          if (t.flags & 512) {
            while (p < 16) {
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            if (l !== (t.check & 65535)) {
              e.msg = "header crc mismatch";
              t.mode = oo;
              break;
            }
            l = 0;
            p = 0;
          }
          if (t.head) {
            t.head.hcrc = t.flags >> 9 & 1;
            t.head.done = true;
          }
          e.adler = t.check = 0;
          t.mode = Ly;
          break;
        case pun:
          while (p < 32) {
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          e.adler = t.check = kun(l);
          l = 0;
          p = 0;
          t.mode = Xye;
        case Xye:
          if (t.havedict === 0) {
            e.next_out = c;
            e.avail_out = A;
            e.next_in = o;
            e.avail_in = s;
            t.hold = l;
            t.bits = p;
            return Bdt;
          }
          e.adler = t.check = 1;
          t.mode = Ly;
        case Ly:
          if (n === ydt || n === Pye) {
            break e;
          }
        case e9e:
          if (t.last) {
            l >>>= p & 7;
            p -= p & 7;
            t.mode = t9e;
            break;
          }
          while (p < 3) {
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          t.last = l & 1;
          l >>>= 1;
          p -= 1;
          switch (l & 3) {
            case 0:
              t.mode = mun;
              break;
            case 1:
              Ddt(t);
              t.mode = Tye;
              if (n === Pye) {
                l >>>= 2;
                p -= 2;
                break e;
              }
              break;
            case 2:
              t.mode = dun;
              break;
            case 3:
              e.msg = "invalid block type";
              t.mode = oo;
          }
          l >>>= 2;
          p -= 2;
          break;
        case mun:
          l >>>= p & 7;
          p -= p & 7;
          while (p < 32) {
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          if ((l & 65535) !== (l >>> 16 ^ 65535)) {
            e.msg = "invalid stored block lengths";
            t.mode = oo;
            break;
          }
          t.length = l & 65535;
          l = 0;
          p = 0;
          t.mode = n9e;
          if (n === Pye) {
            break e;
          }
        case n9e:
          t.mode = uun;
        case uun:
          f = t.length;
          if (f) {
            if (f > s) {
              f = s;
            }
            if (f > A) {
              f = A;
            }
            if (f === 0) {
              break e;
            }
            gp.arraySet(r, a, o, f, c);
            s -= f;
            o += f;
            A -= f;
            c += f;
            t.length -= f;
            break;
          }
          t.mode = Ly;
          break;
        case dun:
          while (p < 14) {
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          t.nlen = (l & 31) + 257;
          l >>>= 5;
          p -= 5;
          t.ndist = (l & 31) + 1;
          l >>>= 5;
          p -= 5;
          t.ncode = (l & 15) + 4;
          l >>>= 4;
          p -= 4;
          if (t.nlen > 286 || t.ndist > 30) {
            e.msg = "too many length or distance symbols";
            t.mode = oo;
            break;
          }
          t.have = 0;
          t.mode = gun;
        case gun:
          while (t.have < t.ncode) {
            while (p < 3) {
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            t.lens[O[t.have++]] = l & 7;
            l >>>= 3;
            p -= 3;
          }
          while (t.have < 19) {
            t.lens[O[t.have++]] = 0;
          }
          t.lencode = t.lendyn;
          t.lenbits = 7;
          Z = {
            bits: t.lenbits
          };
          z = gAe(hdt, t.lens, 0, 19, t.lencode, 0, t.work, Z);
          t.lenbits = Z.bits;
          if (z) {
            e.msg = "invalid code lengths set";
            t.mode = oo;
            break;
          }
          t.have = 0;
          t.mode = bun;
        case bun:
          while (t.have < t.nlen + t.ndist) {
            while (true) {
              w = t.lencode[l & (1 << t.lenbits) - 1];
              C = w >>> 24;
              Q = w >>> 16 & 255;
              I = w & 65535;
              if (C <= p) {
                break;
              }
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            if (I < 16) {
              l >>>= C;
              p -= C;
              t.lens[t.have++] = I;
            } else {
              if (I === 16) {
                Y = C + 2;
                while (p < Y) {
                  if (s === 0) {
                    break e;
                  }
                  s--;
                  l += a[o++] << p;
                  p += 8;
                }
                l >>>= C;
                p -= C;
                if (t.have === 0) {
                  e.msg = "invalid bit length repeat";
                  t.mode = oo;
                  break;
                }
                E = t.lens[t.have - 1];
                f = 3 + (l & 3);
                l >>>= 2;
                p -= 2;
              } else if (I === 17) {
                Y = C + 3;
                while (p < Y) {
                  if (s === 0) {
                    break e;
                  }
                  s--;
                  l += a[o++] << p;
                  p += 8;
                }
                l >>>= C;
                p -= C;
                E = 0;
                f = 3 + (l & 7);
                l >>>= 3;
                p -= 3;
              } else {
                Y = C + 7;
                while (p < Y) {
                  if (s === 0) {
                    break e;
                  }
                  s--;
                  l += a[o++] << p;
                  p += 8;
                }
                l >>>= C;
                p -= C;
                E = 0;
                f = 11 + (l & 127);
                l >>>= 7;
                p -= 7;
              }
              if (t.have + f > t.nlen + t.ndist) {
                e.msg = "invalid bit length repeat";
                t.mode = oo;
                break;
              }
              while (f--) {
                t.lens[t.have++] = E;
              }
            }
          }
          if (t.mode === oo) {
            break;
          }
          if (t.lens[256] === 0) {
            e.msg = "invalid code -- missing end-of-block";
            t.mode = oo;
            break;
          }
          t.lenbits = 9;
          Z = {
            bits: t.lenbits
          };
          z = gAe(Qun, t.lens, 0, t.nlen, t.lencode, 0, t.work, Z);
          t.lenbits = Z.bits;
          if (z) {
            e.msg = "invalid literal/lengths set";
            t.mode = oo;
            break;
          }
          t.distbits = 6;
          t.distcode = t.distdyn;
          Z = {
            bits: t.distbits
          };
          z = gAe(Iun, t.lens, t.nlen, t.ndist, t.distcode, 0, t.work, Z);
          t.distbits = Z.bits;
          if (z) {
            e.msg = "invalid distances set";
            t.mode = oo;
            break;
          }
          t.mode = Tye;
          if (n === Pye) {
            break e;
          }
        case Tye:
          t.mode = Wye;
        case Wye:
          if (s >= 6 && A >= 258) {
            e.next_out = c;
            e.avail_out = A;
            e.next_in = o;
            e.avail_in = s;
            t.hold = l;
            t.bits = p;
            fdt(e, b);
            c = e.next_out;
            r = e.output;
            A = e.avail_out;
            o = e.next_in;
            a = e.input;
            s = e.avail_in;
            l = t.hold;
            p = t.bits;
            if (t.mode === Ly) {
              t.back = -1;
            }
            break;
          }
          t.back = 0;
          while (true) {
            w = t.lencode[l & (1 << t.lenbits) - 1];
            C = w >>> 24;
            Q = w >>> 16 & 255;
            I = w & 65535;
            if (C <= p) {
              break;
            }
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          if (Q && (Q & 240) === 0) {
            M = C;
            v = Q;
            F = I;
            while (true) {
              w = t.lencode[F + ((l & (1 << M + v) - 1) >> M)];
              C = w >>> 24;
              Q = w >>> 16 & 255;
              I = w & 65535;
              if (M + C <= p) {
                break;
              }
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            l >>>= M;
            p -= M;
            t.back += M;
          }
          l >>>= C;
          p -= C;
          t.back += C;
          t.length = I;
          if (Q === 0) {
            t.mode = Bun;
            break;
          }
          if (Q & 32) {
            t.back = -1;
            t.mode = Ly;
            break;
          }
          if (Q & 64) {
            e.msg = "invalid literal/length code";
            t.mode = oo;
            break;
          }
          t.extra = Q & 15;
          t.mode = fun;
        case fun:
          if (t.extra) {
            Y = t.extra;
            while (p < Y) {
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            t.length += l & (1 << t.extra) - 1;
            l >>>= t.extra;
            p -= t.extra;
            t.back += t.extra;
          }
          t.was = t.length;
          t.mode = hun;
        case hun:
          while (true) {
            w = t.distcode[l & (1 << t.distbits) - 1];
            C = w >>> 24;
            Q = w >>> 16 & 255;
            I = w & 65535;
            if (C <= p) {
              break;
            }
            if (s === 0) {
              break e;
            }
            s--;
            l += a[o++] << p;
            p += 8;
          }
          if ((Q & 240) === 0) {
            M = C;
            v = Q;
            F = I;
            while (true) {
              w = t.distcode[F + ((l & (1 << M + v) - 1) >> M)];
              C = w >>> 24;
              Q = w >>> 16 & 255;
              I = w & 65535;
              if (M + C <= p) {
                break;
              }
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            l >>>= M;
            p -= M;
            t.back += M;
          }
          l >>>= C;
          p -= C;
          t.back += C;
          if (Q & 64) {
            e.msg = "invalid distance code";
            t.mode = oo;
            break;
          }
          t.offset = I;
          t.extra = Q & 15;
          t.mode = yun;
        case yun:
          if (t.extra) {
            Y = t.extra;
            while (p < Y) {
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            t.offset += l & (1 << t.extra) - 1;
            l >>>= t.extra;
            p -= t.extra;
            t.back += t.extra;
          }
          if (t.offset > t.dmax) {
            e.msg = "invalid distance too far back";
            t.mode = oo;
            break;
          }
          t.mode = wun;
        case wun:
          if (A === 0) {
            break e;
          }
          f = b - A;
          if (t.offset > f) {
            f = t.offset - f;
            if (f > t.whave) {
              if (t.sane) {
                e.msg = "invalid distance too far back";
                t.mode = oo;
                break;
              }
            }
            if (f > t.wnext) {
              f -= t.wnext;
              h = t.wsize - f;
            } else {
              h = t.wnext - f;
            }
            if (f > t.length) {
              f = t.length;
            }
            y = t.window;
          } else {
            y = r;
            h = c - t.offset;
            f = t.length;
          }
          if (f > A) {
            f = A;
          }
          A -= f;
          t.length -= f;
          do {
            r[c++] = y[h++];
          } while (--f);
          if (t.length === 0) {
            t.mode = Wye;
          }
          break;
        case Bun:
          if (A === 0) {
            break e;
          }
          r[c++] = t.length;
          A--;
          t.mode = Wye;
          break;
        case t9e:
          if (t.wrap) {
            while (p < 32) {
              if (s === 0) {
                break e;
              }
              s--;
              l |= a[o++] << p;
              p += 8;
            }
            b -= A;
            e.total_out += b;
            t.total += b;
            if (b) {
              e.adler = t.check = t.flags ? qb(t.check, r, b, c - b) : r9e(t.check, r, b, c - b);
            }
            b = A;
            if ((t.flags ? l : kun(l)) !== t.check) {
              e.msg = "incorrect data check";
              t.mode = oo;
              break;
            }
            l = 0;
            p = 0;
          }
          t.mode = _un;
        case _un:
          if (t.wrap && t.flags) {
            while (p < 32) {
              if (s === 0) {
                break e;
              }
              s--;
              l += a[o++] << p;
              p += 8;
            }
            if (l !== (t.total & 4294967295)) {
              e.msg = "incorrect length check";
              t.mode = oo;
              break;
            }
            l = 0;
            p = 0;
          }
          t.mode = Cun;
        case Cun:
          z = wdt;
          break e;
        case oo:
          z = xun;
          break e;
        case c9e:
          return o9e;
        case Cdt:
        default:
          return Rm;
      }
    }
    e.next_out = c;
    e.avail_out = A;
    e.next_in = o;
    e.avail_in = s;
    t.hold = l;
    t.bits = p;
    if (t.wsize || b !== e.avail_out && t.mode < oo && (t.mode < t9e || n !== nun)) {
      if (Gun(e, e.output, e.next_out, b - e.avail_out)) {
        t.mode = c9e;
        return o9e;
      }
    }
    g -= e.avail_in;
    b -= e.avail_out;
    e.total_in += g;
    e.total_out += b;
    t.total += b;
    if (t.wrap && b) {
      e.adler = t.check = t.flags ? qb(t.check, r, b, e.next_out - b) : r9e(t.check, r, b, e.next_out - b);
    }
    e.data_type = t.bits + (t.last ? 64 : 0) + (t.mode === Ly ? 128 : 0) + (t.mode === Tye || t.mode === n9e ? 256 : 0);
    if ((g === 0 && b === 0 || n === nun) && z === w6) {
      z = _dt;
    }
    return z;
  }
  function $dt(e) {
    if (!e || !e.state) {
      return Rm;
    }
    var n = e.state;
    if (n.window) {
      n.window = null;
    }
    e.state = null;
    return w6;
  }
  function Ndt(e, n) {
    var t;
    if (!e || !e.state) {
      return Rm;
    }
    t = e.state;
    if ((t.wrap & 2) === 0) {
      return Rm;
    }
    t.head = n;
    n.done = false;
    return w6;
  }
  function Gdt(e, n) {
    var t = n.length;
    var a;
    var r;
    var o;
    if (!e || !e.state) {
      return Rm;
    }
    a = e.state;
    if (a.wrap !== 0 && a.mode !== Xye) {
      return Rm;
    }
    if (a.mode === Xye) {
      r = 1;
      r = r9e(r, n, t, 0);
      if (r !== a.check) {
        return xun;
      }
    }
    o = Gun(e, n, t, t);
    if (o) {
      a.mode = c9e;
      return o9e;
    }
    a.havedict = 1;
    return w6;
  }
  Ldt.inflateReset = Fun;
  Ldt.inflateReset2 = $un;
  Ldt.inflateResetKeep = Dun;
  Ldt.inflateInit = vdt;
  Ldt.inflateInit2 = Nun;
  Ldt.inflate = Fdt;
  Ldt.inflateEnd = $dt;
  Ldt.inflateGetHeader = Ndt;
  Ldt.inflateSetDictionary = Gdt;
  Ldt.inflateInfo = "pako inflate (from Nodeca project)";
});
