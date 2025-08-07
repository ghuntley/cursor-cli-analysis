var YIe = he((uzt, lJe) => {
  var {
    kProxy: VZe,
    kClose: aJe,
    kDestroy: iJe,
    kDispatch: RHn,
    kConnector: HHn
  } = yr();
  var {
    URL: Th
  } = wn("node:url");
  var YHn = M5();
  var OHn = L5();
  var rJe = L2();
  var {
    InvalidArgumentError: jie,
    RequestAbortedError: ZHn,
    SecureProxyConnectionError: JHn
  } = hi();
  var eJe = hie();
  var oJe = O2();
  var Xde = Symbol("proxy agent");
  var Vde = Symbol("proxy client");
  var q5 = Symbol("proxy headers");
  var RIe = Symbol("request tls settings");
  var HIe = Symbol("proxy tls settings");
  var nJe = Symbol("connect endpoint function");
  var tJe = Symbol("tunnel proxy");
  function cJe(e) {
    if (e === "https:") {
      return 443;
    } else {
      return 80;
    }
  }
  function KHn(e, n) {
    return new OHn(e, n);
  }
  var PHn = () => {};
  class sJe extends rJe {
    #e = null;
    constructor(e, n) {
      if (typeof e === "string") {
        e = new Th(e);
      }
      if (e.protocol !== "http:" && e.protocol !== "https:") {
        throw new jie("ProxyClient only supports http and https protocols");
      }
      super();
      this.#e = new oJe(e, n);
    }
    async [aJe]() {
      await this.#e.close();
    }
    async [iJe]() {
      await this.#e.destroy();
    }
    async [RHn](e, n) {
      let {
        method: t,
        origin: a
      } = e;
      if (t === "CONNECT") {
        this.#e[HHn]({
          origin: a,
          port: e.port || cJe(e.protocol),
          path: e.host,
          signal: e.signal,
          headers: {
            ...this[q5],
            host: e.host
          },
          servername: this[HIe]?.servername || e.servername
        }, (r, o) => {
          if (r) {
            n.callback(r);
          } else {
            n.callback(null, {
              socket: o,
              statusCode: 200
            });
          }
        });
        return;
      }
      if (typeof a === "string") {
        e.origin = new Th(a);
      }
      return this.#e.dispatch(e, n);
    }
  }
  class AJe extends rJe {
    constructor(e) {
      if (!e || typeof e === "object" && !(e instanceof Th) && !e.uri) {
        throw new jie("Proxy uri is mandatory");
      }
      let {
        clientFactory: n = KHn
      } = e;
      if (typeof n !== "function") {
        throw new jie("Proxy opts.clientFactory must be a function.");
      }
      let {
        proxyTunnel: t = true
      } = e;
      super();
      let a = this.#e(e);
      let {
        href: r,
        origin: o,
        port: c,
        protocol: s,
        username: A,
        password: l,
        hostname: p
      } = a;
      this[VZe] = {
        uri: r,
        protocol: s
      };
      this[RIe] = e.requestTls;
      this[HIe] = e.proxyTls;
      this[q5] = e.headers || {};
      if (e.auth && e.token) {
        throw new jie("opts.auth cannot be used in combination with opts.token");
      } else if (e.auth) {
        this[q5]["proxy-authorization"] = `Basic ${e.auth}`;
      } else if (e.token) {
        this[q5]["proxy-authorization"] = e.token;
      } else if (A && l) {
        this[q5]["proxy-authorization"] = `Basic ${Buffer.from(`${decodeURIComponent(A)}:${decodeURIComponent(l)}`).toString("base64")}`;
      }
      let g = !t && s === "http:" ? (f, h) => {
        if (f.protocol === "http:") {
          return new sJe(f, h);
        }
        return new oJe(f, h);
      } : undefined;
      let b = eJe({
        ...e.proxyTls
      });
      this[nJe] = eJe({
        ...e.requestTls
      });
      this[Vde] = n(a, {
        connect: b,
        factory: g
      });
      this[tJe] = t;
      this[Xde] = new YHn({
        ...e,
        connect: async (f, h) => {
          let y = f.host;
          if (!f.port) {
            y += `:${cJe(f.protocol)}`;
          }
          try {
            let {
              socket: w,
              statusCode: C
            } = await this[Vde].connect({
              origin: o,
              port: c,
              path: y,
              signal: f.signal,
              headers: {
                ...this[q5],
                host: f.host
              },
              servername: this[HIe]?.servername || p
            });
            if (C !== 200) {
              w.on("error", PHn).destroy();
              h(new ZHn(`Proxy response (${C}) !== 200 when HTTP Tunneling`));
            }
            if (f.protocol !== "https:") {
              h(null, w);
              return;
            }
            let Q;
            if (this[RIe]) {
              Q = this[RIe].servername;
            } else {
              Q = f.servername;
            }
            this[nJe]({
              ...f,
              servername: Q,
              httpSocket: w
            }, h);
          } catch (w) {
            if (w.code === "ERR_TLS_CERT_ALTNAME_INVALID") {
              h(new JHn(w));
            } else {
              h(w);
            }
          }
        }
      });
    }
    dispatch(e, n) {
      let t = THn(e.headers);
      WHn(t);
      if (t && !("host" in t) && !("Host" in t)) {
        let {
          host: a
        } = new Th(e.origin);
        t.host = a;
      }
      if (!this.#n(new Th(e.origin))) {
        e.path = e.origin + e.path;
      }
      return this[Xde].dispatch({
        ...e,
        headers: t
      }, n);
    }
    #e(e) {
      if (typeof e === "string") {
        return new Th(e);
      } else if (e instanceof Th) {
        return e;
      } else {
        return new Th(e.uri);
      }
    }
    async [aJe]() {
      await this[Xde].close();
      await this[Vde].close();
    }
    async [iJe]() {
      await this[Xde].destroy();
      await this[Vde].destroy();
    }
    #n(e) {
      if (typeof e === "string") {
        e = new Th(e);
      }
      if (this[tJe]) {
        return true;
      }
      if (e.protocol !== "http:" || this[VZe].protocol !== "http:") {
        return true;
      }
      return false;
    }
  }
  function THn(e) {
    if (Array.isArray(e)) {
      let n = {};
      for (let t = 0; t < e.length; t += 2) {
        n[e[t]] = e[t + 1];
      }
      return n;
    }
    return e;
  }
  function WHn(e) {
    if (e && Object.keys(e).find(t => t.toLowerCase() === "proxy-authorization")) {
      throw new jie("Proxy-Authorization should be sent in ProxyAgent constructor");
    }
  }
  lJe.exports = AJe;
});
