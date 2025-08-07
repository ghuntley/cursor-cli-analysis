var _he = he((LVt, Grn) => {
  var NFe = Bhe();
  Grn.exports = {
    Validation: Nrn(prt),
    MissingRef: Nrn(GFe)
  };
  function prt(e) {
    this.message = "validation failed";
    this.errors = e;
    this.ajv = this.validation = true;
  }
  GFe.message = function (e, n) {
    return "can't resolve reference " + n + " from id " + e;
  };
  function GFe(e, n, t) {
    this.message = t || GFe.message(e, n);
    this.missingRef = NFe.url(e, n);
    this.missingSchema = NFe.normalizeId(NFe.fullPath(this.missingRef));
  }
  function Nrn(e) {
    e.prototype = Object.create(Error.prototype);
    e.prototype.constructor = e;
    return e;
  }
});
