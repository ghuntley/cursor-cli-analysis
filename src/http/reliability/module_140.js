var CJe = he((bzt, _Je) => {
  var c5n = bie();
  var s5n = ege();
  class BJe extends c5n {
    #e = null;
    #n = null;
    constructor(e, n = {}) {
      super(n);
      this.#e = e;
      this.#n = n;
    }
    dispatch(e, n) {
      let t = new s5n({
        ...e,
        retryOptions: this.#n
      }, {
        dispatch: this.#e.dispatch.bind(this.#e),
        handler: n
      });
      return this.#e.dispatch(e, t);
    }
    close() {
      return this.#e.close();
    }
    destroy() {
      return this.#e.destroy();
    }
  }
  _Je.exports = BJe;
});
