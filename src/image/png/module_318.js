var Hpn = he(emt => {
  var Xpt = I8e();
  var Vpt = h8e();
  emt.process = function (e, n) {
    let t = [];
    let a = new Xpt(e);
    new Vpt(n, {
      read: a.read.bind(a),
      write: function (o) {
        t.push(o);
      },
      complete: function () {}
    }).start();
    a.process();
    return Buffer.concat(t);
  };
});
