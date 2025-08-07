var Xln = he((Jaa, Wln) => {
  var Tlt = _ye();
  var {
    Gif: Wlt,
    GifError: Xlt
  } = Pse();
  var {
    GifCodec: Vlt
  } = l8e();
  var {
    GifFrame: ept
  } = Dye();
  var npt = A8e();
  Wln.exports = {
    BitmapImage: Tlt,
    Gif: Wlt,
    GifCodec: Vlt,
    GifFrame: ept,
    GifUtil: npt,
    GifError: Xlt
  };
});
function $ye() {
  return {
    mime: "image/gif",
    encode: async e => {
      let n = new NC.BitmapImage(e);
      NC.GifUtil.quantizeDekker(n, 256);
      let t = new NC.GifFrame(e);
      return (await new NC.GifCodec().encodeGif([t], {})).buffer;
    },
    decode: e => {
      let n = new Vln.default.GifReader(e);
      let t = Buffer.alloc(n.width * n.height * 4);
      n.decodeAndBlitFrameRGBA(0, t);
      return {
        data: t,
        width: n.width,
        height: n.height
      };
    }
  };
}
var Vln;
var NC;
var epn = G(() => {
  Vln = nt(e8e(), 1);
  NC = nt(Xln(), 1);
});
