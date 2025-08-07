var Hrn = he((UVt, Rrn) => {
  var Qhe = Rrn.exports = function e() {
    this._cache = {};
  };
  Qhe.prototype.put = function e(n, t) {
    this._cache[n] = t;
  };
  Qhe.prototype.get = function e(n) {
    return this._cache[n];
  };
  Qhe.prototype.del = function e(n) {
    delete this._cache[n];
  };
  Qhe.prototype.clear = function e() {
    this._cache = {};
  };
});
