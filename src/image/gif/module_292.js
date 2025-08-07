var Pse = he(YAt => {
  class Kse {
    constructor(e, n, t) {
      this.width = t.width;
      this.height = t.height;
      this.loops = t.loops;
      this.usesTransparency = t.usesTransparency;
      this.colorScope = t.colorScope;
      this.frames = n;
      this.buffer = e;
    }
  }
  Kse.GlobalColorsPreferred = 0;
  Kse.GlobalColorsOnly = 1;
  Kse.LocalColorsOnly = 2;
  class XAn extends Error {
    constructor(e) {
      super(e);
      if (e instanceof Error) {
        this.stack = "Gif" + e.stack;
      }
    }
  }
  YAt.Gif = Kse;
  YAt.GifError = XAn;
});
