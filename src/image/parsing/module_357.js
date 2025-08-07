var bgn = he((Fra, ggn) => {
  ggn.exports = {
    parseSections: function (e, n) {
      var t;
      var a;
      e.setBigEndian(true);
      while (e.remainingLength() > 0 && a !== 218) {
        if (e.nextUInt8() !== 255) {
          throw new Error("Invalid JPEG section offset");
        }
        a = e.nextUInt8();
        if (a >= 208 && a <= 217 || a === 218) {
          t = 0;
        } else {
          t = e.nextUInt16() - 2;
        }
        n(a, e.branch(0, t));
        e.skip(t);
      }
    },
    getSizeFromSOFSection: function (e) {
      e.skip(1);
      return {
        height: e.nextUInt16(),
        width: e.nextUInt16()
      };
    },
    getSectionName: function (e) {
      var n;
      var t;
      switch (e) {
        case 216:
          n = "SOI";
          break;
        case 196:
          n = "DHT";
          break;
        case 219:
          n = "DQT";
          break;
        case 221:
          n = "DRI";
          break;
        case 218:
          n = "SOS";
          break;
        case 254:
          n = "COM";
          break;
        case 217:
          n = "EOI";
          break;
        default:
          if (e >= 224 && e <= 239) {
            n = "APP";
            t = e - 224;
          } else if (e >= 192 && e <= 207 && e !== 196 && e !== 200 && e !== 204) {
            n = "SOF";
            t = e - 192;
          } else if (e >= 208 && e <= 215) {
            n = "RST";
            t = e - 208;
          }
          break;
      }
      var a = {
        name: n
      };
      if (typeof t === "number") {
        a.index = t;
      }
      return a;
    }
  };
});
