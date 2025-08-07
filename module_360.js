var kgn = he((Gra, Cgn) => {
  var uW = k9e();
  var Jbt = _gn();
  var Kbt = [{
    section: uW.GPSIFD,
    type: 2,
    name: "GPSLatitude",
    refType: 1,
    refName: "GPSLatitudeRef",
    posVal: "N"
  }, {
    section: uW.GPSIFD,
    type: 4,
    name: "GPSLongitude",
    refType: 3,
    refName: "GPSLongitudeRef",
    posVal: "E"
  }];
  var Pbt = [{
    section: uW.SubIFD,
    type: 306,
    name: "ModifyDate"
  }, {
    section: uW.SubIFD,
    type: 36867,
    name: "DateTimeOriginal"
  }, {
    section: uW.SubIFD,
    type: 36868,
    name: "CreateDate"
  }, {
    section: uW.SubIFD,
    type: 306,
    name: "ModifyDate"
  }];
  Cgn.exports = {
    castDegreeValues: function (e, n) {
      Kbt.forEach(function (t) {
        var a = e(t);
        if (a) {
          var r = e({
            section: t.section,
            type: t.refType,
            name: t.refName
          });
          var o = r === t.posVal ? 1 : -1;
          var c = (a[0] + a[1] / 60 + a[2] / 3600) * o;
          n(t, c);
        }
      });
    },
    castDateValues: function (e, n) {
      Pbt.forEach(function (t) {
        var a = e(t);
        if (a) {
          var r = Jbt.parseExifDate(a);
          if (typeof r !== "undefined") {
            n(t, r);
          }
        }
      });
    },
    simplifyValue: function (e, n) {
      if (Array.isArray(e)) {
        e = e.map(function (t) {
          if (n === 10 || n === 5) {
            return t[0] / t[1];
          }
          return t;
        });
        if (e.length === 1) {
          e = e[0];
        }
      }
      return e;
    }
  };
});
