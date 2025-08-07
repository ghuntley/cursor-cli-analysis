var Emn = he(Pmt => {
  var xmt = Ny();
  var vmt = 4;
  var amn = 0;
  var imn = 1;
  var Dmt = 2;
  function aW(e) {
    var n = e.length;
    while (--n >= 0) {
      e[n] = 0;
    }
  }
  var Fmt = 0;
  var lmn = 1;
  var $mt = 2;
  var Nmt = 3;
  var Gmt = 258;
  var q8e = 29;
  var sAe = 256;
  var iAe = sAe + 1 + q8e;
  var tW = 30;
  var j8e = 19;
  var pmn = iAe * 2 + 1;
  var d6 = 15;
  var F8e = 16;
  var Lmt = 7;
  var U8e = 256;
  var mmn = 16;
  var umn = 17;
  var dmn = 18;
  var L8e = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var jye = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13];
  var Mmt = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7];
  var gmn = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  var qmt = 512;
  var Gy = new Array((iAe + 2) * 2);
  aW(Gy);
  var aAe = new Array(tW * 2);
  aW(aAe);
  var rAe = new Array(qmt);
  aW(rAe);
  var oAe = new Array(Gmt - Nmt + 1);
  aW(oAe);
  var S8e = new Array(q8e);
  aW(S8e);
  var Uye = new Array(tW);
  aW(Uye);
  function $8e(e, n, t, a, r) {
    this.static_tree = e;
    this.extra_bits = n;
    this.extra_base = t;
    this.elems = a;
    this.max_length = r;
    this.has_stree = e && e.length;
  }
  var bmn;
  var fmn;
  var hmn;
  function N8e(e, n) {
    this.dyn_tree = e;
    this.max_code = 0;
    this.stat_desc = n;
  }
  function ymn(e) {
    if (e < 256) {
      return rAe[e];
    } else {
      return rAe[256 + (e >>> 7)];
    }
  }
  function cAe(e, n) {
    e.pending_buf[e.pending++] = n & 255;
    e.pending_buf[e.pending++] = n >>> 8 & 255;
  }
  function yl(e, n, t) {
    if (e.bi_valid > F8e - t) {
      e.bi_buf |= n << e.bi_valid & 65535;
      cAe(e, e.bi_buf);
      e.bi_buf = n >> F8e - e.bi_valid;
      e.bi_valid += t - F8e;
    } else {
      e.bi_buf |= n << e.bi_valid & 65535;
      e.bi_valid += t;
    }
  }
  function Nb(e, n, t) {
    yl(e, t[n * 2], t[n * 2 + 1]);
  }
  function wmn(e, n) {
    var t = 0;
    do {
      t |= e & 1;
      e >>>= 1;
      t <<= 1;
    } while (--n > 0);
    return t >>> 1;
  }
  function jmt(e) {
    if (e.bi_valid === 16) {
      cAe(e, e.bi_buf);
      e.bi_buf = 0;
      e.bi_valid = 0;
    } else if (e.bi_valid >= 8) {
      e.pending_buf[e.pending++] = e.bi_buf & 255;
      e.bi_buf >>= 8;
      e.bi_valid -= 8;
    }
  }
  function Umt(e, n) {
    var {
      dyn_tree: t,
      max_code: a
    } = n;
    var r = n.stat_desc.static_tree;
    var o = n.stat_desc.has_stree;
    var c = n.stat_desc.extra_bits;
    var s = n.stat_desc.extra_base;
    var A = n.stat_desc.max_length;
    var l;
    var p;
    var g;
    var b;
    var f;
    var h;
    var y = 0;
    for (b = 0; b <= d6; b++) {
      e.bl_count[b] = 0;
    }
    t[e.heap[e.heap_max] * 2 + 1] = 0;
    for (l = e.heap_max + 1; l < pmn; l++) {
      p = e.heap[l];
      b = t[t[p * 2 + 1] * 2 + 1] + 1;
      if (b > A) {
        b = A;
        y++;
      }
      t[p * 2 + 1] = b;
      if (p > a) {
        continue;
      }
      e.bl_count[b]++;
      f = 0;
      if (p >= s) {
        f = c[p - s];
      }
      h = t[p * 2];
      e.opt_len += h * (b + f);
      if (o) {
        e.static_len += h * (r[p * 2 + 1] + f);
      }
    }
    if (y === 0) {
      return;
    }
    do {
      b = A - 1;
      while (e.bl_count[b] === 0) {
        b--;
      }
      e.bl_count[b]--;
      e.bl_count[b + 1] += 2;
      e.bl_count[A]--;
      y -= 2;
    } while (y > 0);
    for (b = A; b !== 0; b--) {
      p = e.bl_count[b];
      while (p !== 0) {
        g = e.heap[--l];
        if (g > a) {
          continue;
        }
        if (t[g * 2 + 1] !== b) {
          e.opt_len += (b - t[g * 2 + 1]) * t[g * 2];
          t[g * 2 + 1] = b;
        }
        p--;
      }
    }
  }
  function Bmn(e, n, t) {
    var a = new Array(d6 + 1);
    var r = 0;
    var o;
    var c;
    for (o = 1; o <= d6; o++) {
      a[o] = r = r + t[o - 1] << 1;
    }
    for (c = 0; c <= n; c++) {
      var s = e[c * 2 + 1];
      if (s === 0) {
        continue;
      }
      e[c * 2] = wmn(a[s]++, s);
    }
  }
  function Smt() {
    var e;
    var n;
    var t;
    var a;
    var r;
    var o = new Array(d6 + 1);
    t = 0;
    for (a = 0; a < q8e - 1; a++) {
      S8e[a] = t;
      for (e = 0; e < 1 << L8e[a]; e++) {
        oAe[t++] = a;
      }
    }
    oAe[t - 1] = a;
    r = 0;
    for (a = 0; a < 16; a++) {
      Uye[a] = r;
      for (e = 0; e < 1 << jye[a]; e++) {
        rAe[r++] = a;
      }
    }
    r >>= 7;
    for (; a < tW; a++) {
      Uye[a] = r << 7;
      for (e = 0; e < 1 << jye[a] - 7; e++) {
        rAe[256 + r++] = a;
      }
    }
    for (n = 0; n <= d6; n++) {
      o[n] = 0;
    }
    e = 0;
    while (e <= 143) {
      Gy[e * 2 + 1] = 8;
      e++;
      o[8]++;
    }
    while (e <= 255) {
      Gy[e * 2 + 1] = 9;
      e++;
      o[9]++;
    }
    while (e <= 279) {
      Gy[e * 2 + 1] = 7;
      e++;
      o[7]++;
    }
    while (e <= 287) {
      Gy[e * 2 + 1] = 8;
      e++;
      o[8]++;
    }
    Bmn(Gy, iAe + 1, o);
    for (e = 0; e < tW; e++) {
      aAe[e * 2 + 1] = 5;
      aAe[e * 2] = wmn(e, 5);
    }
    bmn = new $8e(Gy, L8e, sAe + 1, iAe, d6);
    fmn = new $8e(aAe, jye, 0, tW, d6);
    hmn = new $8e(new Array(0), Mmt, 0, j8e, Lmt);
  }
  function _mn(e) {
    var n;
    for (n = 0; n < iAe; n++) {
      e.dyn_ltree[n * 2] = 0;
    }
    for (n = 0; n < tW; n++) {
      e.dyn_dtree[n * 2] = 0;
    }
    for (n = 0; n < j8e; n++) {
      e.bl_tree[n * 2] = 0;
    }
    e.dyn_ltree[U8e * 2] = 1;
    e.opt_len = e.static_len = 0;
    e.last_lit = e.matches = 0;
  }
  function Cmn(e) {
    if (e.bi_valid > 8) {
      cAe(e, e.bi_buf);
    } else if (e.bi_valid > 0) {
      e.pending_buf[e.pending++] = e.bi_buf;
    }
    e.bi_buf = 0;
    e.bi_valid = 0;
  }
  function zmt(e, n, t, a) {
    Cmn(e);
    if (a) {
      cAe(e, t);
      cAe(e, ~t);
    }
    xmt.arraySet(e.pending_buf, e.window, n, t, e.pending);
    e.pending += t;
  }
  function rmn(e, n, t, a) {
    var r = n * 2;
    var o = t * 2;
    return e[r] < e[o] || e[r] === e[o] && a[n] <= a[t];
  }
  function G8e(e, n, t) {
    var a = e.heap[t];
    var r = t << 1;
    while (r <= e.heap_len) {
      if (r < e.heap_len && rmn(n, e.heap[r + 1], e.heap[r], e.depth)) {
        r++;
      }
      if (rmn(n, a, e.heap[r], e.depth)) {
        break;
      }
      e.heap[t] = e.heap[r];
      t = r;
      r <<= 1;
    }
    e.heap[t] = a;
  }
  function omn(e, n, t) {
    var a;
    var r;
    var o = 0;
    var c;
    var s;
    if (e.last_lit !== 0) {
      do {
        a = e.pending_buf[e.d_buf + o * 2] << 8 | e.pending_buf[e.d_buf + o * 2 + 1];
        r = e.pending_buf[e.l_buf + o];
        o++;
        if (a === 0) {
          Nb(e, r, n);
        } else {
          c = oAe[r];
          Nb(e, c + sAe + 1, n);
          s = L8e[c];
          if (s !== 0) {
            r -= S8e[c];
            yl(e, r, s);
          }
          a--;
          c = ymn(a);
          Nb(e, c, t);
          s = jye[c];
          if (s !== 0) {
            a -= Uye[c];
            yl(e, a, s);
          }
        }
      } while (o < e.last_lit);
    }
    Nb(e, U8e, n);
  }
  function M8e(e, n) {
    var t = n.dyn_tree;
    var a = n.stat_desc.static_tree;
    var r = n.stat_desc.has_stree;
    var o = n.stat_desc.elems;
    var c;
    var s;
    var A = -1;
    var l;
    e.heap_len = 0;
    e.heap_max = pmn;
    for (c = 0; c < o; c++) {
      if (t[c * 2] !== 0) {
        e.heap[++e.heap_len] = A = c;
        e.depth[c] = 0;
      } else {
        t[c * 2 + 1] = 0;
      }
    }
    while (e.heap_len < 2) {
      l = e.heap[++e.heap_len] = A < 2 ? ++A : 0;
      t[l * 2] = 1;
      e.depth[l] = 0;
      e.opt_len--;
      if (r) {
        e.static_len -= a[l * 2 + 1];
      }
    }
    n.max_code = A;
    for (c = e.heap_len >> 1; c >= 1; c--) {
      G8e(e, t, c);
    }
    l = o;
    do {
      c = e.heap[1];
      e.heap[1] = e.heap[e.heap_len--];
      G8e(e, t, 1);
      s = e.heap[1];
      e.heap[--e.heap_max] = c;
      e.heap[--e.heap_max] = s;
      t[l * 2] = t[c * 2] + t[s * 2];
      e.depth[l] = (e.depth[c] >= e.depth[s] ? e.depth[c] : e.depth[s]) + 1;
      t[c * 2 + 1] = t[s * 2 + 1] = l;
      e.heap[1] = l++;
      G8e(e, t, 1);
    } while (e.heap_len >= 2);
    e.heap[--e.heap_max] = e.heap[1];
    Umt(e, n);
    Bmn(t, A, e.bl_count);
  }
  function cmn(e, n, t) {
    var a;
    var r = -1;
    var o;
    var c = n[1];
    var s = 0;
    var A = 7;
    var l = 4;
    if (c === 0) {
      A = 138;
      l = 3;
    }
    n[(t + 1) * 2 + 1] = 65535;
    for (a = 0; a <= t; a++) {
      o = c;
      c = n[(a + 1) * 2 + 1];
      if (++s < A && o === c) {
        continue;
      } else if (s < l) {
        e.bl_tree[o * 2] += s;
      } else if (o !== 0) {
        if (o !== r) {
          e.bl_tree[o * 2]++;
        }
        e.bl_tree[mmn * 2]++;
      } else if (s <= 10) {
        e.bl_tree[umn * 2]++;
      } else {
        e.bl_tree[dmn * 2]++;
      }
      s = 0;
      r = o;
      if (c === 0) {
        A = 138;
        l = 3;
      } else if (o === c) {
        A = 6;
        l = 3;
      } else {
        A = 7;
        l = 4;
      }
    }
  }
  function smn(e, n, t) {
    var a;
    var r = -1;
    var o;
    var c = n[1];
    var s = 0;
    var A = 7;
    var l = 4;
    if (c === 0) {
      A = 138;
      l = 3;
    }
    for (a = 0; a <= t; a++) {
      o = c;
      c = n[(a + 1) * 2 + 1];
      if (++s < A && o === c) {
        continue;
      } else if (s < l) {
        do {
          Nb(e, o, e.bl_tree);
        } while (--s !== 0);
      } else if (o !== 0) {
        if (o !== r) {
          Nb(e, o, e.bl_tree);
          s--;
        }
        Nb(e, mmn, e.bl_tree);
        yl(e, s - 3, 2);
      } else if (s <= 10) {
        Nb(e, umn, e.bl_tree);
        yl(e, s - 3, 3);
      } else {
        Nb(e, dmn, e.bl_tree);
        yl(e, s - 11, 7);
      }
      s = 0;
      r = o;
      if (c === 0) {
        A = 138;
        l = 3;
      } else if (o === c) {
        A = 6;
        l = 3;
      } else {
        A = 7;
        l = 4;
      }
    }
  }
  function Rmt(e) {
    var n;
    cmn(e, e.dyn_ltree, e.l_desc.max_code);
    cmn(e, e.dyn_dtree, e.d_desc.max_code);
    M8e(e, e.bl_desc);
    for (n = j8e - 1; n >= 3; n--) {
      if (e.bl_tree[gmn[n] * 2 + 1] !== 0) {
        break;
      }
    }
    e.opt_len += (n + 1) * 3 + 5 + 5 + 4;
    return n;
  }
  function Hmt(e, n, t, a) {
    var r;
    yl(e, n - 257, 5);
    yl(e, t - 1, 5);
    yl(e, a - 4, 4);
    for (r = 0; r < a; r++) {
      yl(e, e.bl_tree[gmn[r] * 2 + 1], 3);
    }
    smn(e, e.dyn_ltree, n - 1);
    smn(e, e.dyn_dtree, t - 1);
  }
  function Ymt(e) {
    var n = 4093624447;
    var t;
    for (t = 0; t <= 31; t++, n >>>= 1) {
      if (n & 1 && e.dyn_ltree[t * 2] !== 0) {
        return amn;
      }
    }
    if (e.dyn_ltree[18] !== 0 || e.dyn_ltree[20] !== 0 || e.dyn_ltree[26] !== 0) {
      return imn;
    }
    for (t = 32; t < sAe; t++) {
      if (e.dyn_ltree[t * 2] !== 0) {
        return imn;
      }
    }
    return amn;
  }
  var Amn = false;
  function Omt(e) {
    if (!Amn) {
      Smt();
      Amn = true;
    }
    e.l_desc = new N8e(e.dyn_ltree, bmn);
    e.d_desc = new N8e(e.dyn_dtree, fmn);
    e.bl_desc = new N8e(e.bl_tree, hmn);
    e.bi_buf = 0;
    e.bi_valid = 0;
    _mn(e);
  }
  function kmn(e, n, t, a) {
    yl(e, (Fmt << 1) + (a ? 1 : 0), 3);
    zmt(e, n, t, true);
  }
  function Zmt(e) {
    yl(e, lmn << 1, 3);
    Nb(e, U8e, Gy);
    jmt(e);
  }
  function Jmt(e, n, t, a) {
    var r;
    var o;
    var c = 0;
    if (e.level > 0) {
      if (e.strm.data_type === Dmt) {
        e.strm.data_type = Ymt(e);
      }
      M8e(e, e.l_desc);
      M8e(e, e.d_desc);
      c = Rmt(e);
      r = e.opt_len + 3 + 7 >>> 3;
      o = e.static_len + 3 + 7 >>> 3;
      if (o <= r) {
        r = o;
      }
    } else {
      r = o = t + 5;
    }
    if (t + 4 <= r && n !== -1) {
      kmn(e, n, t, a);
    } else if (e.strategy === vmt || o === r) {
      yl(e, (lmn << 1) + (a ? 1 : 0), 3);
      omn(e, Gy, aAe);
    } else {
      yl(e, ($mt << 1) + (a ? 1 : 0), 3);
      Hmt(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, c + 1);
      omn(e, e.dyn_ltree, e.dyn_dtree);
    }
    _mn(e);
    if (a) {
      Cmn(e);
    }
  }
  function Kmt(e, n, t) {
    e.pending_buf[e.d_buf + e.last_lit * 2] = n >>> 8 & 255;
    e.pending_buf[e.d_buf + e.last_lit * 2 + 1] = n & 255;
    e.pending_buf[e.l_buf + e.last_lit] = t & 255;
    e.last_lit++;
    if (n === 0) {
      e.dyn_ltree[t * 2]++;
    } else {
      e.matches++;
      n--;
      e.dyn_ltree[(oAe[t] + sAe + 1) * 2]++;
      e.dyn_dtree[ymn(n) * 2]++;
    }
    return e.last_lit === e.lit_bufsize - 1;
  }
  Pmt._tr_init = Omt;
  Pmt._tr_stored_block = kmn;
  Pmt._tr_flush_block = Jmt;
  Pmt._tr_tally = Kmt;
  Pmt._tr_align = Zmt;
});
