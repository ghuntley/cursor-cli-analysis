var unn = he((CKt, mnn) => {
  var lnn = Symbol("kDone");
  var n1e = Symbol("kRun");
  class pnn {
    constructor(e) {
      this[lnn] = () => {
        this.pending--;
        this[n1e]();
      };
      this.concurrency = e || Infinity;
      this.jobs = [];
      this.pending = 0;
    }
    add(e) {
      this.jobs.push(e);
      this[n1e]();
    }
    [n1e]() {
      if (this.pending === this.concurrency) {
        return;
      }
      if (this.jobs.length) {
        let e = this.jobs.shift();
        this.pending++;
        e(this[lnn]);
      }
    }
  }
  mnn.exports = pnn;
});
