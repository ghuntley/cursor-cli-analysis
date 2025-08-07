var qmn = he(qut => {
  var $A = Ny();
  var Sm = Emn();
  var $mn = z8e();
  var MC = R8e();
  var rut = Sye();
  var h6 = 0;
  var out = 1;
  var cut = 3;
  var zC = 4;
  var vmn = 5;
  var Lb = 0;
  var Dmn = 1;
  var zm = -2;
  var sut = -3;
  var H8e = -5;
  var Aut = -1;
  var lut = 1;
  var zye = 2;
  var put = 3;
  var mut = 4;
  var uut = 0;
  var dut = 2;
  var Oye = 8;
  var gut = 9;
  var but = 15;
  var fut = 8;
  var hut = 29;
  var yut = 256;
  var O8e = yut + 1 + hut;
  var wut = 30;
  var But = 19;
  var _ut = O8e * 2 + 1;
  var Cut = 15;
  var xi = 3;
  var UC = 258;
  var bd = UC + xi + 1;
  var kut = 32;
  var Zye = 42;
  var Z8e = 69;
  var Rye = 73;
  var Hye = 91;
  var Yye = 103;
  var g6 = 113;
  var lAe = 666;
  var Mc = 1;
  var pAe = 2;
  var b6 = 3;
  var oW = 4;
  var Eut = 3;
  function SC(e, n) {
    e.msg = rut[n];
    return n;
  }
  function Fmn(e) {
    return (e << 1) - (e > 4 ? 9 : 0);
  }
  function jC(e) {
    var n = e.length;
    while (--n >= 0) {
      e[n] = 0;
    }
  }
  function qC(e) {
    var n = e.state;
    var t = n.pending;
    if (t > e.avail_out) {
      t = e.avail_out;
    }
    if (t === 0) {
      return;
    }
    $A.arraySet(e.output, n.pending_buf, n.pending_out, t, e.next_out);
    e.next_out += t;
    n.pending_out += t;
    e.total_out += t;
    e.avail_out -= t;
    n.pending -= t;
    if (n.pending === 0) {
      n.pending_out = 0;
    }
  }
  function Is(e, n) {
    Sm._tr_flush_block(e, e.block_start >= 0 ? e.block_start : -1, e.strstart - e.block_start, n);
    e.block_start = e.strstart;
    qC(e.strm);
  }
  function Zi(e, n) {
    e.pending_buf[e.pending++] = n;
  }
  function AAe(e, n) {
    e.pending_buf[e.pending++] = n >>> 8 & 255;
    e.pending_buf[e.pending++] = n & 255;
  }
  function Qut(e, n, t, a) {
    var r = e.avail_in;
    if (r > a) {
      r = a;
    }
    if (r === 0) {
      return 0;
    }
    e.avail_in -= r;
    $A.arraySet(n, e.input, e.next_in, r, t);
    if (e.state.wrap === 1) {
      e.adler = $mn(e.adler, n, r, t);
    } else if (e.state.wrap === 2) {
      e.adler = MC(e.adler, n, r, t);
    }
    e.next_in += r;
    e.total_in += r;
    return r;
  }
  function Nmn(e, n) {
    var {
      max_chain_length: t,
      strstart: a
    } = e;
    var r;
    var o;
    var c = e.prev_length;
    var s = e.nice_match;
    var A = e.strstart > e.w_size - bd ? e.strstart - (e.w_size - bd) : 0;
    var l = e.window;
    var p = e.w_mask;
    var g = e.prev;
    var b = e.strstart + UC;
    var f = l[a + c - 1];
    var h = l[a + c];
    if (e.prev_length >= e.good_match) {
      t >>= 2;
    }
    if (s > e.lookahead) {
      s = e.lookahead;
    }
    do {
      r = n;
      if (l[r + c] !== h || l[r + c - 1] !== f || l[r] !== l[a] || l[++r] !== l[a + 1]) {
        continue;
      }
      a += 2;
      r++;
      do ; while (l[++a] === l[++r] && l[++a] === l[++r] && l[++a] === l[++r] && l[++a] === l[++r] && l[++a] === l[++r] && l[++a] === l[++r] && l[++a] === l[++r] && l[++a] === l[++r] && a < b);
      o = UC - (b - a);
      a = b - UC;
      if (o > c) {
        e.match_start = n;
        c = o;
        if (o >= s) {
          break;
        }
        f = l[a + c - 1];
        h = l[a + c];
      }
    } while ((n = g[n & p]) > A && --t !== 0);
    if (c <= e.lookahead) {
      return c;
    }
    return e.lookahead;
  }
  function f6(e) {
    var n = e.w_size;
    var t;
    var a;
    var r;
    var o;
    var c;
    do {
      o = e.window_size - e.lookahead - e.strstart;
      if (e.strstart >= n + (n - bd)) {
        $A.arraySet(e.window, e.window, n, n, 0);
        e.match_start -= n;
        e.strstart -= n;
        e.block_start -= n;
        a = e.hash_size;
        t = a;
        do {
          r = e.head[--t];
          e.head[t] = r >= n ? r - n : 0;
        } while (--a);
        a = n;
        t = a;
        do {
          r = e.prev[--t];
          e.prev[t] = r >= n ? r - n : 0;
        } while (--a);
        o += n;
      }
      if (e.strm.avail_in === 0) {
        break;
      }
      a = Qut(e.strm, e.window, e.strstart + e.lookahead, o);
      e.lookahead += a;
      if (e.lookahead + e.insert >= xi) {
        c = e.strstart - e.insert;
        e.ins_h = e.window[c];
        e.ins_h = (e.ins_h << e.hash_shift ^ e.window[c + 1]) & e.hash_mask;
        while (e.insert) {
          e.ins_h = (e.ins_h << e.hash_shift ^ e.window[c + xi - 1]) & e.hash_mask;
          e.prev[c & e.w_mask] = e.head[e.ins_h];
          e.head[e.ins_h] = c;
          c++;
          e.insert--;
          if (e.lookahead + e.insert < xi) {
            break;
          }
        }
      }
    } while (e.lookahead < bd && e.strm.avail_in !== 0);
  }
  function Iut(e, n) {
    var t = 65535;
    if (t > e.pending_buf_size - 5) {
      t = e.pending_buf_size - 5;
    }
    while (true) {
      if (e.lookahead <= 1) {
        f6(e);
        if (e.lookahead === 0 && n === h6) {
          return Mc;
        }
        if (e.lookahead === 0) {
          break;
        }
      }
      e.strstart += e.lookahead;
      e.lookahead = 0;
      var a = e.block_start + t;
      if (e.strstart === 0 || e.strstart >= a) {
        e.lookahead = e.strstart - a;
        e.strstart = a;
        Is(e, false);
        if (e.strm.avail_out === 0) {
          return Mc;
        }
      }
      if (e.strstart - e.block_start >= e.w_size - bd) {
        Is(e, false);
        if (e.strm.avail_out === 0) {
          return Mc;
        }
      }
    }
    e.insert = 0;
    if (n === zC) {
      Is(e, true);
      if (e.strm.avail_out === 0) {
        return b6;
      }
      return oW;
    }
    if (e.strstart > e.block_start) {
      Is(e, false);
      if (e.strm.avail_out === 0) {
        return Mc;
      }
    }
    return Mc;
  }
  function Y8e(e, n) {
    var t;
    var a;
    while (true) {
      if (e.lookahead < bd) {
        f6(e);
        if (e.lookahead < bd && n === h6) {
          return Mc;
        }
        if (e.lookahead === 0) {
          break;
        }
      }
      t = 0;
      if (e.lookahead >= xi) {
        e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + xi - 1]) & e.hash_mask;
        t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h];
        e.head[e.ins_h] = e.strstart;
      }
      if (t !== 0 && e.strstart - t <= e.w_size - bd) {
        e.match_length = Nmn(e, t);
      }
      if (e.match_length >= xi) {
        a = Sm._tr_tally(e, e.strstart - e.match_start, e.match_length - xi);
        e.lookahead -= e.match_length;
        if (e.match_length <= e.max_lazy_match && e.lookahead >= xi) {
          e.match_length--;
          do {
            e.strstart++;
            e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + xi - 1]) & e.hash_mask;
            t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h];
            e.head[e.ins_h] = e.strstart;
          } while (--e.match_length !== 0);
          e.strstart++;
        } else {
          e.strstart += e.match_length;
          e.match_length = 0;
          e.ins_h = e.window[e.strstart];
          e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + 1]) & e.hash_mask;
        }
      } else {
        a = Sm._tr_tally(e, 0, e.window[e.strstart]);
        e.lookahead--;
        e.strstart++;
      }
      if (a) {
        Is(e, false);
        if (e.strm.avail_out === 0) {
          return Mc;
        }
      }
    }
    e.insert = e.strstart < xi - 1 ? e.strstart : xi - 1;
    if (n === zC) {
      Is(e, true);
      if (e.strm.avail_out === 0) {
        return b6;
      }
      return oW;
    }
    if (e.last_lit) {
      Is(e, false);
      if (e.strm.avail_out === 0) {
        return Mc;
      }
    }
    return pAe;
  }
  function iW(e, n) {
    var t;
    var a;
    var r;
    while (true) {
      if (e.lookahead < bd) {
        f6(e);
        if (e.lookahead < bd && n === h6) {
          return Mc;
        }
        if (e.lookahead === 0) {
          break;
        }
      }
      t = 0;
      if (e.lookahead >= xi) {
        e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + xi - 1]) & e.hash_mask;
        t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h];
        e.head[e.ins_h] = e.strstart;
      }
      e.prev_length = e.match_length;
      e.prev_match = e.match_start;
      e.match_length = xi - 1;
      if (t !== 0 && e.prev_length < e.max_lazy_match && e.strstart - t <= e.w_size - bd) {
        e.match_length = Nmn(e, t);
        if (e.match_length <= 5 && (e.strategy === lut || e.match_length === xi && e.strstart - e.match_start > 4096)) {
          e.match_length = xi - 1;
        }
      }
      if (e.prev_length >= xi && e.match_length <= e.prev_length) {
        r = e.strstart + e.lookahead - xi;
        a = Sm._tr_tally(e, e.strstart - 1 - e.prev_match, e.prev_length - xi);
        e.lookahead -= e.prev_length - 1;
        e.prev_length -= 2;
        do {
          if (++e.strstart <= r) {
            e.ins_h = (e.ins_h << e.hash_shift ^ e.window[e.strstart + xi - 1]) & e.hash_mask;
            t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h];
            e.head[e.ins_h] = e.strstart;
          }
        } while (--e.prev_length !== 0);
        e.match_available = 0;
        e.match_length = xi - 1;
        e.strstart++;
        if (a) {
          Is(e, false);
          if (e.strm.avail_out === 0) {
            return Mc;
          }
        }
      } else if (e.match_available) {
        a = Sm._tr_tally(e, 0, e.window[e.strstart - 1]);
        if (a) {
          Is(e, false);
        }
        e.strstart++;
        e.lookahead--;
        if (e.strm.avail_out === 0) {
          return Mc;
        }
      } else {
        e.match_available = 1;
        e.strstart++;
        e.lookahead--;
      }
    }
    if (e.match_available) {
      a = Sm._tr_tally(e, 0, e.window[e.strstart - 1]);
      e.match_available = 0;
    }
    e.insert = e.strstart < xi - 1 ? e.strstart : xi - 1;
    if (n === zC) {
      Is(e, true);
      if (e.strm.avail_out === 0) {
        return b6;
      }
      return oW;
    }
    if (e.last_lit) {
      Is(e, false);
      if (e.strm.avail_out === 0) {
        return Mc;
      }
    }
    return pAe;
  }
  function xut(e, n) {
    var t;
    var a;
    var r;
    var o;
    var c = e.window;
    while (true) {
      if (e.lookahead <= UC) {
        f6(e);
        if (e.lookahead <= UC && n === h6) {
          return Mc;
        }
        if (e.lookahead === 0) {
          break;
        }
      }
      e.match_length = 0;
      if (e.lookahead >= xi && e.strstart > 0) {
        r = e.strstart - 1;
        a = c[r];
        if (a === c[++r] && a === c[++r] && a === c[++r]) {
          o = e.strstart + UC;
          do ; while (a === c[++r] && a === c[++r] && a === c[++r] && a === c[++r] && a === c[++r] && a === c[++r] && a === c[++r] && a === c[++r] && r < o);
          e.match_length = UC - (o - r);
          if (e.match_length > e.lookahead) {
            e.match_length = e.lookahead;
          }
        }
      }
      if (e.match_length >= xi) {
        t = Sm._tr_tally(e, 1, e.match_length - xi);
        e.lookahead -= e.match_length;
        e.strstart += e.match_length;
        e.match_length = 0;
      } else {
        t = Sm._tr_tally(e, 0, e.window[e.strstart]);
        e.lookahead--;
        e.strstart++;
      }
      if (t) {
        Is(e, false);
        if (e.strm.avail_out === 0) {
          return Mc;
        }
      }
    }
    e.insert = 0;
    if (n === zC) {
      Is(e, true);
      if (e.strm.avail_out === 0) {
        return b6;
      }
      return oW;
    }
    if (e.last_lit) {
      Is(e, false);
      if (e.strm.avail_out === 0) {
        return Mc;
      }
    }
    return pAe;
  }
  function vut(e, n) {
    var t;
    while (true) {
      if (e.lookahead === 0) {
        f6(e);
        if (e.lookahead === 0) {
          if (n === h6) {
            return Mc;
          }
          break;
        }
      }
      e.match_length = 0;
      t = Sm._tr_tally(e, 0, e.window[e.strstart]);
      e.lookahead--;
      e.strstart++;
      if (t) {
        Is(e, false);
        if (e.strm.avail_out === 0) {
          return Mc;
        }
      }
    }
    e.insert = 0;
    if (n === zC) {
      Is(e, true);
      if (e.strm.avail_out === 0) {
        return b6;
      }
      return oW;
    }
    if (e.last_lit) {
      Is(e, false);
      if (e.strm.avail_out === 0) {
        return Mc;
      }
    }
    return pAe;
  }
  function Gb(e, n, t, a, r) {
    this.good_length = e;
    this.max_lazy = n;
    this.nice_length = t;
    this.max_chain = a;
    this.func = r;
  }
  var rW;
  rW = [new Gb(0, 0, 0, 0, Iut), new Gb(4, 4, 8, 4, Y8e), new Gb(4, 5, 16, 8, Y8e), new Gb(4, 6, 32, 32, Y8e), new Gb(4, 4, 16, 16, iW), new Gb(8, 16, 32, 32, iW), new Gb(8, 16, 128, 128, iW), new Gb(8, 32, 128, 256, iW), new Gb(32, 128, 258, 1024, iW), new Gb(32, 258, 258, 4096, iW)];
  function Dut(e) {
    e.window_size = e.w_size * 2;
    jC(e.head);
    e.max_lazy_match = rW[e.level].max_lazy;
    e.good_match = rW[e.level].good_length;
    e.nice_match = rW[e.level].nice_length;
    e.max_chain_length = rW[e.level].max_chain;
    e.strstart = 0;
    e.block_start = 0;
    e.lookahead = 0;
    e.insert = 0;
    e.match_length = e.prev_length = xi - 1;
    e.match_available = 0;
    e.ins_h = 0;
  }
  function Fut() {
    this.strm = null;
    this.status = 0;
    this.pending_buf = null;
    this.pending_buf_size = 0;
    this.pending_out = 0;
    this.pending = 0;
    this.wrap = 0;
    this.gzhead = null;
    this.gzindex = 0;
    this.method = Oye;
    this.last_flush = -1;
    this.w_size = 0;
    this.w_bits = 0;
    this.w_mask = 0;
    this.window = null;
    this.window_size = 0;
    this.prev = null;
    this.head = null;
    this.ins_h = 0;
    this.hash_size = 0;
    this.hash_bits = 0;
    this.hash_mask = 0;
    this.hash_shift = 0;
    this.block_start = 0;
    this.match_length = 0;
    this.prev_match = 0;
    this.match_available = 0;
    this.strstart = 0;
    this.match_start = 0;
    this.lookahead = 0;
    this.prev_length = 0;
    this.max_chain_length = 0;
    this.max_lazy_match = 0;
    this.level = 0;
    this.strategy = 0;
    this.good_match = 0;
    this.nice_match = 0;
    this.dyn_ltree = new $A.Buf16(_ut * 2);
    this.dyn_dtree = new $A.Buf16((wut * 2 + 1) * 2);
    this.bl_tree = new $A.Buf16((But * 2 + 1) * 2);
    jC(this.dyn_ltree);
    jC(this.dyn_dtree);
    jC(this.bl_tree);
    this.l_desc = null;
    this.d_desc = null;
    this.bl_desc = null;
    this.bl_count = new $A.Buf16(Cut + 1);
    this.heap = new $A.Buf16(O8e * 2 + 1);
    jC(this.heap);
    this.heap_len = 0;
    this.heap_max = 0;
    this.depth = new $A.Buf16(O8e * 2 + 1);
    jC(this.depth);
    this.l_buf = 0;
    this.lit_bufsize = 0;
    this.last_lit = 0;
    this.d_buf = 0;
    this.opt_len = 0;
    this.static_len = 0;
    this.matches = 0;
    this.insert = 0;
    this.bi_buf = 0;
    this.bi_valid = 0;
  }
  function Gmn(e) {
    var n;
    if (!e || !e.state) {
      return SC(e, zm);
    }
    e.total_in = e.total_out = 0;
    e.data_type = dut;
    n = e.state;
    n.pending = 0;
    n.pending_out = 0;
    if (n.wrap < 0) {
      n.wrap = -n.wrap;
    }
    n.status = n.wrap ? Zye : g6;
    e.adler = n.wrap === 2 ? 0 : 1;
    n.last_flush = h6;
    Sm._tr_init(n);
    return Lb;
  }
  function Lmn(e) {
    var n = Gmn(e);
    if (n === Lb) {
      Dut(e.state);
    }
    return n;
  }
  function $ut(e, n) {
    if (!e || !e.state) {
      return zm;
    }
    if (e.state.wrap !== 2) {
      return zm;
    }
    e.state.gzhead = n;
    return Lb;
  }
  function Mmn(e, n, t, a, r, o) {
    if (!e) {
      return zm;
    }
    var c = 1;
    if (n === Aut) {
      n = 6;
    }
    if (a < 0) {
      c = 0;
      a = -a;
    } else if (a > 15) {
      c = 2;
      a -= 16;
    }
    if (r < 1 || r > gut || t !== Oye || a < 8 || a > 15 || n < 0 || n > 9 || o < 0 || o > mut) {
      return SC(e, zm);
    }
    if (a === 8) {
      a = 9;
    }
    var s = new Fut();
    e.state = s;
    s.strm = e;
    s.wrap = c;
    s.gzhead = null;
    s.w_bits = a;
    s.w_size = 1 << s.w_bits;
    s.w_mask = s.w_size - 1;
    s.hash_bits = r + 7;
    s.hash_size = 1 << s.hash_bits;
    s.hash_mask = s.hash_size - 1;
    s.hash_shift = ~~((s.hash_bits + xi - 1) / xi);
    s.window = new $A.Buf8(s.w_size * 2);
    s.head = new $A.Buf16(s.hash_size);
    s.prev = new $A.Buf16(s.w_size);
    s.lit_bufsize = 1 << r + 6;
    s.pending_buf_size = s.lit_bufsize * 4;
    s.pending_buf = new $A.Buf8(s.pending_buf_size);
    s.d_buf = s.lit_bufsize * 1;
    s.l_buf = s.lit_bufsize * 3;
    s.level = n;
    s.strategy = o;
    s.method = t;
    return Lmn(e);
  }
  function Nut(e, n) {
    return Mmn(e, n, Oye, but, fut, uut);
  }
  function Gut(e, n) {
    var t;
    var a;
    var r;
    var o;
    if (!e || !e.state || n > vmn || n < 0) {
      if (e) {
        return SC(e, zm);
      } else {
        return zm;
      }
    }
    a = e.state;
    if (!e.output || !e.input && e.avail_in !== 0 || a.status === lAe && n !== zC) {
      return SC(e, e.avail_out === 0 ? H8e : zm);
    }
    a.strm = e;
    t = a.last_flush;
    a.last_flush = n;
    if (a.status === Zye) {
      if (a.wrap === 2) {
        e.adler = 0;
        Zi(a, 31);
        Zi(a, 139);
        Zi(a, 8);
        if (!a.gzhead) {
          Zi(a, 0);
          Zi(a, 0);
          Zi(a, 0);
          Zi(a, 0);
          Zi(a, 0);
          Zi(a, a.level === 9 ? 2 : a.strategy >= zye || a.level < 2 ? 4 : 0);
          Zi(a, Eut);
          a.status = g6;
        } else {
          Zi(a, (a.gzhead.text ? 1 : 0) + (a.gzhead.hcrc ? 2 : 0) + (!a.gzhead.extra ? 0 : 4) + (!a.gzhead.name ? 0 : 8) + (!a.gzhead.comment ? 0 : 16));
          Zi(a, a.gzhead.time & 255);
          Zi(a, a.gzhead.time >> 8 & 255);
          Zi(a, a.gzhead.time >> 16 & 255);
          Zi(a, a.gzhead.time >> 24 & 255);
          Zi(a, a.level === 9 ? 2 : a.strategy >= zye || a.level < 2 ? 4 : 0);
          Zi(a, a.gzhead.os & 255);
          if (a.gzhead.extra && a.gzhead.extra.length) {
            Zi(a, a.gzhead.extra.length & 255);
            Zi(a, a.gzhead.extra.length >> 8 & 255);
          }
          if (a.gzhead.hcrc) {
            e.adler = MC(e.adler, a.pending_buf, a.pending, 0);
          }
          a.gzindex = 0;
          a.status = Z8e;
        }
      } else {
        var c = Oye + (a.w_bits - 8 << 4) << 8;
        var s = -1;
        if (a.strategy >= zye || a.level < 2) {
          s = 0;
        } else if (a.level < 6) {
          s = 1;
        } else if (a.level === 6) {
          s = 2;
        } else {
          s = 3;
        }
        c |= s << 6;
        if (a.strstart !== 0) {
          c |= kut;
        }
        c += 31 - c % 31;
        a.status = g6;
        AAe(a, c);
        if (a.strstart !== 0) {
          AAe(a, e.adler >>> 16);
          AAe(a, e.adler & 65535);
        }
        e.adler = 1;
      }
    }
    if (a.status === Z8e) {
      if (a.gzhead.extra) {
        r = a.pending;
        while (a.gzindex < (a.gzhead.extra.length & 65535)) {
          if (a.pending === a.pending_buf_size) {
            if (a.gzhead.hcrc && a.pending > r) {
              e.adler = MC(e.adler, a.pending_buf, a.pending - r, r);
            }
            qC(e);
            r = a.pending;
            if (a.pending === a.pending_buf_size) {
              break;
            }
          }
          Zi(a, a.gzhead.extra[a.gzindex] & 255);
          a.gzindex++;
        }
        if (a.gzhead.hcrc && a.pending > r) {
          e.adler = MC(e.adler, a.pending_buf, a.pending - r, r);
        }
        if (a.gzindex === a.gzhead.extra.length) {
          a.gzindex = 0;
          a.status = Rye;
        }
      } else {
        a.status = Rye;
      }
    }
    if (a.status === Rye) {
      if (a.gzhead.name) {
        r = a.pending;
        do {
          if (a.pending === a.pending_buf_size) {
            if (a.gzhead.hcrc && a.pending > r) {
              e.adler = MC(e.adler, a.pending_buf, a.pending - r, r);
            }
            qC(e);
            r = a.pending;
            if (a.pending === a.pending_buf_size) {
              o = 1;
              break;
            }
          }
          if (a.gzindex < a.gzhead.name.length) {
            o = a.gzhead.name.charCodeAt(a.gzindex++) & 255;
          } else {
            o = 0;
          }
          Zi(a, o);
        } while (o !== 0);
        if (a.gzhead.hcrc && a.pending > r) {
          e.adler = MC(e.adler, a.pending_buf, a.pending - r, r);
        }
        if (o === 0) {
          a.gzindex = 0;
          a.status = Hye;
        }
      } else {
        a.status = Hye;
      }
    }
    if (a.status === Hye) {
      if (a.gzhead.comment) {
        r = a.pending;
        do {
          if (a.pending === a.pending_buf_size) {
            if (a.gzhead.hcrc && a.pending > r) {
              e.adler = MC(e.adler, a.pending_buf, a.pending - r, r);
            }
            qC(e);
            r = a.pending;
            if (a.pending === a.pending_buf_size) {
              o = 1;
              break;
            }
          }
          if (a.gzindex < a.gzhead.comment.length) {
            o = a.gzhead.comment.charCodeAt(a.gzindex++) & 255;
          } else {
            o = 0;
          }
          Zi(a, o);
        } while (o !== 0);
        if (a.gzhead.hcrc && a.pending > r) {
          e.adler = MC(e.adler, a.pending_buf, a.pending - r, r);
        }
        if (o === 0) {
          a.status = Yye;
        }
      } else {
        a.status = Yye;
      }
    }
    if (a.status === Yye) {
      if (a.gzhead.hcrc) {
        if (a.pending + 2 > a.pending_buf_size) {
          qC(e);
        }
        if (a.pending + 2 <= a.pending_buf_size) {
          Zi(a, e.adler & 255);
          Zi(a, e.adler >> 8 & 255);
          e.adler = 0;
          a.status = g6;
        }
      } else {
        a.status = g6;
      }
    }
    if (a.pending !== 0) {
      qC(e);
      if (e.avail_out === 0) {
        a.last_flush = -1;
        return Lb;
      }
    } else if (e.avail_in === 0 && Fmn(n) <= Fmn(t) && n !== zC) {
      return SC(e, H8e);
    }
    if (a.status === lAe && e.avail_in !== 0) {
      return SC(e, H8e);
    }
    if (e.avail_in !== 0 || a.lookahead !== 0 || n !== h6 && a.status !== lAe) {
      var A = a.strategy === zye ? vut(a, n) : a.strategy === put ? xut(a, n) : rW[a.level].func(a, n);
      if (A === b6 || A === oW) {
        a.status = lAe;
      }
      if (A === Mc || A === b6) {
        if (e.avail_out === 0) {
          a.last_flush = -1;
        }
        return Lb;
      }
      if (A === pAe) {
        if (n === out) {
          Sm._tr_align(a);
        } else if (n !== vmn) {
          Sm._tr_stored_block(a, 0, 0, false);
          if (n === cut) {
            jC(a.head);
            if (a.lookahead === 0) {
              a.strstart = 0;
              a.block_start = 0;
              a.insert = 0;
            }
          }
        }
        qC(e);
        if (e.avail_out === 0) {
          a.last_flush = -1;
          return Lb;
        }
      }
    }
    if (n !== zC) {
      return Lb;
    }
    if (a.wrap <= 0) {
      return Dmn;
    }
    if (a.wrap === 2) {
      Zi(a, e.adler & 255);
      Zi(a, e.adler >> 8 & 255);
      Zi(a, e.adler >> 16 & 255);
      Zi(a, e.adler >> 24 & 255);
      Zi(a, e.total_in & 255);
      Zi(a, e.total_in >> 8 & 255);
      Zi(a, e.total_in >> 16 & 255);
      Zi(a, e.total_in >> 24 & 255);
    } else {
      AAe(a, e.adler >>> 16);
      AAe(a, e.adler & 65535);
    }
    qC(e);
    if (a.wrap > 0) {
      a.wrap = -a.wrap;
    }
    if (a.pending !== 0) {
      return Lb;
    } else {
      return Dmn;
    }
  }
  function Lut(e) {
    var n;
    if (!e || !e.state) {
      return zm;
    }
    n = e.state.status;
    if (n !== Zye && n !== Z8e && n !== Rye && n !== Hye && n !== Yye && n !== g6 && n !== lAe) {
      return SC(e, zm);
    }
    e.state = null;
    if (n === g6) {
      return SC(e, sut);
    } else {
      return Lb;
    }
  }
  function Mut(e, n) {
    var t = n.length;
    var a;
    var r;
    var o;
    var c;
    var s;
    var A;
    var l;
    var p;
    if (!e || !e.state) {
      return zm;
    }
    a = e.state;
    c = a.wrap;
    if (c === 2 || c === 1 && a.status !== Zye || a.lookahead) {
      return zm;
    }
    if (c === 1) {
      e.adler = $mn(e.adler, n, t, 0);
    }
    a.wrap = 0;
    if (t >= a.w_size) {
      if (c === 0) {
        jC(a.head);
        a.strstart = 0;
        a.block_start = 0;
        a.insert = 0;
      }
      p = new $A.Buf8(a.w_size);
      $A.arraySet(p, n, t - a.w_size, a.w_size, 0);
      n = p;
      t = a.w_size;
    }
    s = e.avail_in;
    A = e.next_in;
    l = e.input;
    e.avail_in = t;
    e.next_in = 0;
    e.input = n;
    f6(a);
    while (a.lookahead >= xi) {
      r = a.strstart;
      o = a.lookahead - (xi - 1);
      do {
        a.ins_h = (a.ins_h << a.hash_shift ^ a.window[r + xi - 1]) & a.hash_mask;
        a.prev[r & a.w_mask] = a.head[a.ins_h];
        a.head[a.ins_h] = r;
        r++;
      } while (--o);
      a.strstart = r;
      a.lookahead = xi - 1;
      f6(a);
    }
    a.strstart += a.lookahead;
    a.block_start = a.strstart;
    a.insert = a.lookahead;
    a.lookahead = 0;
    a.match_length = a.prev_length = xi - 1;
    a.match_available = 0;
    e.next_in = A;
    e.input = l;
    e.avail_in = s;
    a.wrap = c;
    return Lb;
  }
  qut.deflateInit = Nut;
  qut.deflateInit2 = Mmn;
  qut.deflateReset = Lmn;
  qut.deflateResetKeep = Gmn;
  qut.deflateSetHeader = $ut;
  qut.deflate = Gut;
  qut.deflateEnd = Lut;
  qut.deflateSetDictionary = Mut;
  qut.deflateInfo = "pako deflate (from Nodeca project)";
});
