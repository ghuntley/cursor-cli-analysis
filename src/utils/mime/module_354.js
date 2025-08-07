var Xdn = he((Cra, Wdn) => {
  function pwe() {
    this._types = Object.create(null);
    this._extensions = Object.create(null);
    for (let e = 0; e < arguments.length; e++) {
      this.define(arguments[e]);
    }
    this.define = this.define.bind(this);
    this.getType = this.getType.bind(this);
    this.getExtension = this.getExtension.bind(this);
  }
  pwe.prototype.define = function (e, n) {
    for (let t in e) {
      let a = e[t].map(function (r) {
        return r.toLowerCase();
      });
      t = t.toLowerCase();
      for (let r = 0; r < a.length; r++) {
        let o = a[r];
        if (o[0] === "*") {
          continue;
        }
        if (!n && o in this._types) {
          throw new Error("Attempt to change mapping for \"" + o + "\" extension from \"" + this._types[o] + "\" to \"" + t + "\". Pass `force=true` to allow this, otherwise remove \"" + o + "\" from the list of extensions for \"" + t + "\".");
        }
        this._types[o] = t;
      }
      if (n || !this._extensions[t]) {
        let r = a[0];
        this._extensions[t] = r[0] !== "*" ? r : r.substr(1);
      }
    }
  };
  pwe.prototype.getType = function (e) {
    e = String(e);
    let n = e.replace(/^.*[/\\]/, "").toLowerCase();
    let t = n.replace(/^.*\./, "").toLowerCase();
    let a = n.length < e.length;
    return (t.length < n.length - 1 || !a) && this._types[t] || null;
  };
  pwe.prototype.getExtension = function (e) {
    e = /^\s*([^;\s]*)/.test(e) && RegExp.$1;
    return e && this._extensions[e.toLowerCase()] || null;
  };
  Wdn.exports = pwe;
});
