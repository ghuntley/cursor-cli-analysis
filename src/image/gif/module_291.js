var _ye = he((raa, WAn) => {
  class Jse {
    constructor(...e) {
      if (e.length === 0) {
        throw new Error("constructor requires parameters");
      }
      let n = e[0];
      if (n !== null && typeof n === "object") {
        if (n instanceof Jse) {
          let t = n.bitmap;
          this.bitmap = {
            width: t.width,
            height: t.height,
            data: new Buffer(t.width * t.height * 4)
          };
          t.data.copy(this.bitmap.data);
        } else if (n.width && n.height && n.data) {
          this.bitmap = n;
        } else {
          throw new Error("unrecognized constructor parameters");
        }
      } else if (typeof n === "number" && typeof e[1] === "number") {
        let t = n;
        let a = e[1];
        let r = e[2];
        this.bitmap = {
          width: t,
          height: a
        };
        if (Buffer.isBuffer(r)) {
          this.bitmap.data = r;
        } else {
          this.bitmap.data = new Buffer(t * a * 4);
          if (typeof r === "number") {
            this.fillRGBA(r);
          }
        }
      } else {
        throw new Error("unrecognized constructor parameters");
      }
    }
    blit(e, n, t, a, r, o, c) {
      if (a + o > this.bitmap.width) {
        throw new Error("copy exceeds width of source bitmap");
      }
      if (n + o > e.bitmap.width) {
        throw new Error("copy exceeds width of target bitmap");
      }
      if (r + c > this.bitmap.height) {
        throw new Error("copy exceeds height of source bitmap");
      }
      if (t + c > e.bitmap.height) {
        throw new Erro("copy exceeds height of target bitmap");
      }
      let s = this.bitmap.data;
      let A = e.bitmap.data;
      let l = this.bitmap.width * 4;
      let p = e.bitmap.width * 4;
      let g = o * 4;
      let b = r * l + a * 4;
      let f = t * p + n * 4;
      while (--c >= 0) {
        s.copy(A, f, b, b + g);
        b += l;
        f += p;
      }
      return this;
    }
    fillRGBA(e) {
      let n = this.bitmap.data;
      let t = this.bitmap.height * 4;
      let a = 0;
      while (a < t) {
        n.writeUInt32BE(e, a);
        a += 4;
      }
      while (a < n.length) {
        n.copy(n, a, 0, t);
        a += t;
      }
      return this;
    }
    getRGBA(e, n) {
      let t = (n * this.bitmap.width + e) * 4;
      return this.bitmap.data.readUInt32BE(t);
    }
    getRGBASet() {
      let e = new Set();
      let n = this.bitmap.data;
      for (let t = 0; t < n.length; t += 4) {
        e.add(n.readUInt32BE(t, true));
      }
      return e;
    }
    greyscale() {
      let e = this.bitmap.data;
      this.scan(0, 0, this.bitmap.width, this.bitmap.height, (n, t, a) => {
        let r = Math.round(e[a] * 0.299 + e[a + 1] * 0.587 + e[a + 2] * 0.114);
        e[a] = r;
        e[a + 1] = r;
        e[a + 2] = r;
      });
      return this;
    }
    reframe(e, n, t, a, r) {
      let o = e < 0 ? 0 : e;
      let c = n < 0 ? 0 : n;
      let s = t + o > this.bitmap.width ? this.bitmap.width - o : t;
      let A = a + c > this.bitmap.height ? this.bitmap.height - c : a;
      let l = e < 0 ? -e : 0;
      let p = n < 0 ? -n : 0;
      let g;
      if (r === undefined) {
        if (o !== e || c != n || s !== t || A !== a) {
          throw new GifError("fillRGBA required for this reframing");
        }
        g = new Jse(t, a);
      } else {
        g = new Jse(t, a, r);
      }
      this.blit(g, l, p, o, c, s, A);
      this.bitmap = g.bitmap;
      return this;
    }
    scale(e) {
      if (e === 1) {
        return;
      }
      if (!Number.isInteger(e) || e < 1) {
        throw new Error("the scale must be an integer >= 1");
      }
      let n = this.bitmap.width;
      let t = this.bitmap.height;
      let a = n * e * 4;
      let r = this.bitmap.data;
      let o = new Buffer(t * a * e);
      let c = 0;
      let s;
      let A = 0;
      for (let l = 0; l < t; ++l) {
        s = A;
        for (let p = 0; p < n; ++p) {
          let g = r.readUInt32BE(c, true);
          for (let b = 0; b < e; ++b) {
            o.writeUInt32BE(g, A);
            A += 4;
          }
          c += 4;
        }
        for (let p = 1; p < e; ++p) {
          o.copy(o, A, s, A);
          A += a;
          s += a;
        }
      }
      this.bitmap = {
        width: n * e,
        height: t * e,
        data: o
      };
      return this;
    }
    scanAllCoords(e) {
      let n = this.bitmap.width;
      let t = this.bitmap.data.length;
      let a = 0;
      let r = 0;
      for (let o = 0; o < t; o += 4) {
        e(a, r, o);
        if (++a === n) {
          a = 0;
          ++r;
        }
      }
    }
    scanAllIndexes(e) {
      let n = this.bitmap.data.length;
      for (let t = 0; t < n; t += 4) {
        e(t);
      }
    }
  }
  WAn.exports = Jse;
});
