var h8e = he((tia, upn) => {
  var Apt = b8e();
  var lpt = f8e();
  function mpn(e, n, t) {
    let a = e * n;
    if (t !== 8) {
      a = Math.ceil(a / (8 / t));
    }
    return a;
  }
  var VT = upn.exports = function (e, n) {
    let {
      width: t,
      height: a,
      interlace: r,
      bpp: o,
      depth: c
    } = e;
    this.read = n.read;
    this.write = n.write;
    this.complete = n.complete;
    this._imageIndex = 0;
    this._images = [];
    if (r) {
      let s = Apt.getImagePasses(t, a);
      for (let A = 0; A < s.length; A++) {
        this._images.push({
          byteWidth: mpn(s[A].width, o, c),
          height: s[A].height,
          lineIndex: 0
        });
      }
    } else {
      this._images.push({
        byteWidth: mpn(t, o, c),
        height: a,
        lineIndex: 0
      });
    }
    if (c === 8) {
      this._xComparison = o;
    } else if (c === 16) {
      this._xComparison = o * 2;
    } else {
      this._xComparison = 1;
    }
  };
  VT.prototype.start = function () {
    this.read(this._images[this._imageIndex].byteWidth + 1, this._reverseFilterLine.bind(this));
  };
  VT.prototype._unFilterType1 = function (e, n, t) {
    let a = this._xComparison;
    let r = a - 1;
    for (let o = 0; o < t; o++) {
      let c = e[1 + o];
      let s = o > r ? n[o - a] : 0;
      n[o] = c + s;
    }
  };
  VT.prototype._unFilterType2 = function (e, n, t) {
    let a = this._lastLine;
    for (let r = 0; r < t; r++) {
      let o = e[1 + r];
      let c = a ? a[r] : 0;
      n[r] = o + c;
    }
  };
  VT.prototype._unFilterType3 = function (e, n, t) {
    let a = this._xComparison;
    let r = a - 1;
    let o = this._lastLine;
    for (let c = 0; c < t; c++) {
      let s = e[1 + c];
      let A = o ? o[c] : 0;
      let l = c > r ? n[c - a] : 0;
      let p = Math.floor((l + A) / 2);
      n[c] = s + p;
    }
  };
  VT.prototype._unFilterType4 = function (e, n, t) {
    let a = this._xComparison;
    let r = a - 1;
    let o = this._lastLine;
    for (let c = 0; c < t; c++) {
      let s = e[1 + c];
      let A = o ? o[c] : 0;
      let l = c > r ? n[c - a] : 0;
      let p = c > r && o ? o[c - a] : 0;
      let g = lpt(l, A, p);
      n[c] = s + g;
    }
  };
  VT.prototype._reverseFilterLine = function (e) {
    let n = e[0];
    let t;
    let a = this._images[this._imageIndex];
    let r = a.byteWidth;
    if (n === 0) {
      t = e.slice(1, r + 1);
    } else {
      t = Buffer.alloc(r);
      switch (n) {
        case 1:
          this._unFilterType1(e, t, r);
          break;
        case 2:
          this._unFilterType2(e, t, r);
          break;
        case 3:
          this._unFilterType3(e, t, r);
          break;
        case 4:
          this._unFilterType4(e, t, r);
          break;
        default:
          throw new Error("Unrecognised filter type - " + n);
      }
    }
    this.write(t);
    a.lineIndex++;
    if (a.lineIndex >= a.height) {
      this._lastLine = null;
      this._imageIndex++;
      a = this._images[this._imageIndex];
    } else {
      this._lastLine = t;
    }
    if (a) {
      this.read(a.byteWidth + 1, this._reverseFilterLine.bind(this));
    } else {
      this._lastLine = null;
      this.complete();
    }
  };
});
