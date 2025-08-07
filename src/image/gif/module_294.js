var Dye = he(Blt => {
  var Rln = _ye();
  var {
    GifError: Haa
  } = Pse();
  class FC extends Rln {
    constructor(...e) {
      super(...e);
      if (e[0] instanceof FC) {
        let n = e[0];
        this.xOffset = n.xOffset;
        this.yOffset = n.yOffset;
        this.disposalMethod = n.disposalMethod;
        this.delayCentisecs = n.delayCentisecs;
        this.interlaced = n.interlaced;
      } else {
        let n = e[e.length - 1];
        let t = {};
        if (typeof n === "object" && !(n instanceof Rln)) {
          t = n;
        }
        this.xOffset = t.xOffset || 0;
        this.yOffset = t.yOffset || 0;
        this.disposalMethod = t.disposalMethod !== undefined ? t.disposalMethod : FC.DisposeToBackgroundColor;
        this.delayCentisecs = t.delayCentisecs || 8;
        this.interlaced = t.interlaced || false;
      }
    }
    getPalette() {
      let e = new Set();
      let n = this.bitmap.data;
      let t = 0;
      let a = false;
      while (t < n.length) {
        if (n[t + 3] === 0) {
          a = true;
        } else {
          let s = n.readUInt32BE(t, true) >> 8 & 16777215;
          e.add(s);
        }
        t += 4;
      }
      let r = new Array(e.size);
      let o = e.values();
      for (t = 0; t < r.length; ++t) {
        r[t] = o.next().value;
      }
      r.sort((s, A) => s - A);
      let c = r.length;
      if (a) {
        ++c;
      }
      return {
        colors: r,
        usesTransparency: a,
        indexCount: c
      };
    }
  }
  FC.DisposeToAnything = 0;
  FC.DisposeNothing = 1;
  FC.DisposeToBackgroundColor = 2;
  FC.DisposeToPrevious = 3;
  Blt.GifFrame = FC;
});
