var IJe = he((fzt, QJe) => {
  var {
    connect: A5n
  } = wn("node:net");
  var {
    kClose: l5n,
    kDestroy: p5n
  } = yr();
  var {
    InvalidArgumentError: kJe
  } = hi();
  var m5n = za();
  var u5n = O2();
  var d5n = L2();
  class EJe extends d5n {
    #e = null;
    constructor(e, n) {
      super();
      if (typeof e === "string") {
        e = new URL(e);
      }
      if (e.protocol !== "http:") {
        throw new kJe("h2c-client: Only h2c protocol is supported");
      }
      let {
        connect: t,
        maxConcurrentStreams: a,
        pipelining: r,
        ...o
      } = n ?? {};
      let c = 100;
      let s = 100;
      if (a != null && Number.isInteger(a) && a > 0) {
        c = a;
      }
      if (r != null && Number.isInteger(r) && r > 0) {
        s = r;
      }
      if (s > c) {
        throw new kJe("h2c-client: pipelining cannot be greater than maxConcurrentStreams");
      }
      this.#e = new u5n(e, {
        ...o,
        connect: this.#n(t),
        maxConcurrentStreams: c,
        pipelining: s,
        allowH2: true
      });
    }
    #n(e) {
      return (n, t) => {
        let a = e?.connectOpts ?? 10000;
        let {
          hostname: r,
          port: o,
          pathname: c
        } = n;
        let s = A5n({
          ...n,
          host: r,
          port: o,
          pathname: c
        });
        if (n.keepAlive == null || n.keepAlive) {
          let l = n.keepAliveInitialDelay == null ? 60000 : n.keepAliveInitialDelay;
          s.setKeepAlive(true, l);
        }
        s.alpnProtocol = "h2";
        let A = m5n.setupConnectTimeout(new WeakRef(s), {
          timeout: a,
          hostname: r,
          port: o
        });
        s.setNoDelay(true).once("connect", function () {
          queueMicrotask(A);
          if (t) {
            let l = t;
            t = null;
            l(null, this);
          }
        }).on("error", function (l) {
          queueMicrotask(A);
          if (t) {
            let p = t;
            t = null;
            p(l);
          }
        });
        return s;
      };
    }
    dispatch(e, n) {
      return this.#e.dispatch(e, n);
    }
    async [l5n]() {
      await this.#e.close();
    }
    async [p5n]() {
      await this.#e.destroy();
    }
  }
  QJe.exports = EJe;
});
