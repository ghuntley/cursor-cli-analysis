var Fgn = he((Mra, Dgn) => {
  var dW = bgn();
  var Ign = k9e();
  var Q9e = kgn();
  function xgn(e, n, t, a, r, o, c) {
    this.startMarker = e;
    this.tags = n;
    this.imageSize = t;
    this.thumbnailOffset = a;
    this.thumbnailLength = r;
    this.thumbnailType = o;
    this.app1Offset = c;
  }
  xgn.prototype = {
    hasThumbnail: function (e) {
      if (!this.thumbnailOffset || !this.thumbnailLength) {
        return false;
      }
      if (typeof e !== "string") {
        return true;
      }
      if (e.toLowerCase().trim() === "image/jpeg") {
        return this.thumbnailType === 6;
      }
      if (e.toLowerCase().trim() === "image/tiff") {
        return this.thumbnailType === 1;
      }
      return false;
    },
    getThumbnailOffset: function () {
      return this.app1Offset + 6 + this.thumbnailOffset;
    },
    getThumbnailLength: function () {
      return this.thumbnailLength;
    },
    getThumbnailBuffer: function () {
      return this._getThumbnailStream().nextBuffer(this.thumbnailLength);
    },
    _getThumbnailStream: function () {
      return this.startMarker.openWithOffset(this.getThumbnailOffset());
    },
    getImageSize: function () {
      return this.imageSize;
    },
    getThumbnailSize: function () {
      var e = this._getThumbnailStream();
      var n;
      dW.parseSections(e, function (t, a) {
        if (dW.getSectionName(t).name === "SOF") {
          n = dW.getSizeFromSOFSection(a);
        }
      });
      return n;
    }
  };
  function vgn(e) {
    this.stream = e;
    this.flags = {
      readBinaryTags: false,
      resolveTagNames: true,
      simplifyValues: true,
      imageSize: true,
      hidePointers: true,
      returnTags: true
    };
  }
  vgn.prototype = {
    enableBinaryFields: function (e) {
      this.flags.readBinaryTags = !!e;
      return this;
    },
    enablePointers: function (e) {
      this.flags.hidePointers = !e;
      return this;
    },
    enableTagNames: function (e) {
      this.flags.resolveTagNames = !!e;
      return this;
    },
    enableImageSize: function (e) {
      this.flags.imageSize = !!e;
      return this;
    },
    enableReturnTags: function (e) {
      this.flags.returnTags = !!e;
      return this;
    },
    enableSimpleValues: function (e) {
      this.flags.simplifyValues = !!e;
      return this;
    },
    parse: function () {
      var e = this.stream.mark();
      var n = e.openWithOffset(0);
      var t = this.flags;
      var a;
      var r;
      var o;
      var c;
      var s;
      var A;
      var l;
      var p;
      var g;
      if (t.resolveTagNames) {
        l = Qgn();
      }
      if (t.resolveTagNames) {
        a = {};
        p = function (b) {
          return a[b.name];
        };
        g = function (b, f) {
          a[b.name] = f;
        };
      } else {
        a = [];
        p = function (b) {
          var f;
          for (f = 0; f < a.length; ++f) {
            if (a[f].type === b.type && a[f].section === b.section) {
              return a.value;
            }
          }
        };
        g = function (b, f) {
          var h;
          for (h = 0; h < a.length; ++h) {
            if (a[h].type === b.type && a[h].section === b.section) {
              a.value = f;
              return;
            }
          }
        };
      }
      dW.parseSections(n, function (b, f) {
        var h;
        var y = f.offsetFrom(e);
        if (b === 225) {
          h = Ign.parseTags(f, function (w, C, Q, I) {
            if (!t.readBinaryTags && I === 7) {
              return;
            }
            if (C === 513) {
              o = Q[0];
              if (t.hidePointers) {
                return;
              }
            } else if (C === 514) {
              c = Q[0];
              if (t.hidePointers) {
                return;
              }
            } else if (C === 259) {
              s = Q[0];
              if (t.hidePointers) {
                return;
              }
            }
            if (!t.returnTags) {
              return;
            }
            if (t.simplifyValues) {
              Q = Q9e.simplifyValue(Q, I);
            }
            if (t.resolveTagNames) {
              var M = w === Ign.GPSIFD ? l.gps : l.exif;
              var v = M[C];
              if (!v) {
                v = l.exif[C];
              }
              if (!a.hasOwnProperty(v)) {
                a[v] = Q;
              }
            } else {
              a.push({
                section: w,
                type: C,
                value: Q
              });
            }
          });
          if (h) {
            A = y;
          }
        } else if (t.imageSize && dW.getSectionName(b).name === "SOF") {
          r = dW.getSizeFromSOFSection(f);
        }
      });
      if (t.simplifyValues) {
        Q9e.castDegreeValues(p, g);
        Q9e.castDateValues(p, g);
      }
      return new xgn(e, a, r, o, c, s, A);
    }
  };
  Dgn.exports = vgn;
});
