var _Pe = he((qzt, BPe) => {
  var mOn = ege();
  BPe.exports = e => {
    return n => {
      return function t(a, r) {
        return n(a, new mOn({
          ...a,
          retryOptions: {
            ...e,
            ...a.retryOptions
          }
        }, {
          handler: r,
          dispatch: n
        }));
      };
    };
  };
});
