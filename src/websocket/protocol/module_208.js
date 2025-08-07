var ose = he((kKt, hnn) => {
  var rse = wn("zlib");
  var dnn = ise();
  var TVn = unn();
  var {
    kStatusCode: gnn
  } = hy();
  var WVn = Buffer[Symbol.species];
  var XVn = Buffer.from([0, 0, 255, 255]);
  var lfe = Symbol("permessage-deflate");
  var yy = Symbol("total-length");
  var lT = Symbol("callback");
  var yC = Symbol("buffers");
  var pT = Symbol("error");
  var Afe;
  class bnn {
    constructor(e, n, t) {
      this._maxPayload = t | 0;
      this._options = e || {};
      this._threshold = this._options.threshold !== undefined ? this._options.threshold : 1024;
      this._isServer = !!n;
      this._deflate = null;
      this._inflate = null;
      this.params = null;
      if (!Afe) {
        let a = this._options.concurrencyLimit !== undefined ? this._options.concurrencyLimit : 10;
        Afe = new TVn(a);
      }
    }
    static get extensionName() {
      return "permessage-deflate";
    }
    offer() {
      let e = {};
      if (this._options.serverNoContextTakeover) {
        e.server_no_context_takeover = true;
      }
      if (this._options.clientNoContextTakeover) {
        e.client_no_context_takeover = true;
      }
      if (this._options.serverMaxWindowBits) {
        e.server_max_window_bits = this._options.serverMaxWindowBits;
      }
      if (this._options.clientMaxWindowBits) {
        e.client_max_window_bits = this._options.clientMaxWindowBits;
      } else if (this._options.clientMaxWindowBits == null) {
        e.client_max_window_bits = true;
      }
      return e;
    }
    accept(e) {
      e = this.normalizeParams(e);
      this.params = this._isServer ? this.acceptAsServer(e) : this.acceptAsClient(e);
      return this.params;
    }
    cleanup() {
      if (this._inflate) {
        this._inflate.close();
        this._inflate = null;
      }
      if (this._deflate) {
        let e = this._deflate[lT];
        this._deflate.close();
        this._deflate = null;
        if (e) {
          e(new Error("The deflate stream was closed while data was being processed"));
        }
      }
    }
    acceptAsServer(e) {
      let n = this._options;
      let t = e.find(a => {
        if (n.serverNoContextTakeover === false && a.server_no_context_takeover || a.server_max_window_bits && (n.serverMaxWindowBits === false || typeof n.serverMaxWindowBits === "number" && n.serverMaxWindowBits > a.server_max_window_bits) || typeof n.clientMaxWindowBits === "number" && !a.client_max_window_bits) {
          return false;
        }
        return true;
      });
      if (!t) {
        throw new Error("None of the extension offers can be accepted");
      }
      if (n.serverNoContextTakeover) {
        t.server_no_context_takeover = true;
      }
      if (n.clientNoContextTakeover) {
        t.client_no_context_takeover = true;
      }
      if (typeof n.serverMaxWindowBits === "number") {
        t.server_max_window_bits = n.serverMaxWindowBits;
      }
      if (typeof n.clientMaxWindowBits === "number") {
        t.client_max_window_bits = n.clientMaxWindowBits;
      } else if (t.client_max_window_bits === true || n.clientMaxWindowBits === false) {
        delete t.client_max_window_bits;
      }
      return t;
    }
    acceptAsClient(e) {
      let n = e[0];
      if (this._options.clientNoContextTakeover === false && n.client_no_context_takeover) {
        throw new Error("Unexpected parameter \"client_no_context_takeover\"");
      }
      if (!n.client_max_window_bits) {
        if (typeof this._options.clientMaxWindowBits === "number") {
          n.client_max_window_bits = this._options.clientMaxWindowBits;
        }
      } else if (this._options.clientMaxWindowBits === false || typeof this._options.clientMaxWindowBits === "number" && n.client_max_window_bits > this._options.clientMaxWindowBits) {
        throw new Error("Unexpected or invalid parameter \"client_max_window_bits\"");
      }
      return n;
    }
    normalizeParams(e) {
      e.forEach(n => {
        Object.keys(n).forEach(t => {
          let a = n[t];
          if (a.length > 1) {
            throw new Error(`Parameter "${t}" must have only a single value`);
          }
          a = a[0];
          if (t === "client_max_window_bits") {
            if (a !== true) {
              let r = +a;
              if (!Number.isInteger(r) || r < 8 || r > 15) {
                throw new TypeError(`Invalid value for parameter "${t}": ${a}`);
              }
              a = r;
            } else if (!this._isServer) {
              throw new TypeError(`Invalid value for parameter "${t}": ${a}`);
            }
          } else if (t === "server_max_window_bits") {
            let r = +a;
            if (!Number.isInteger(r) || r < 8 || r > 15) {
              throw new TypeError(`Invalid value for parameter "${t}": ${a}`);
            }
            a = r;
          } else if (t === "client_no_context_takeover" || t === "server_no_context_takeover") {
            if (a !== true) {
              throw new TypeError(`Invalid value for parameter "${t}": ${a}`);
            }
          } else {
            throw new Error(`Unknown parameter "${t}"`);
          }
          n[t] = a;
        });
      });
      return e;
    }
    decompress(e, n, t) {
      Afe.add(a => {
        this._decompress(e, n, (r, o) => {
          a();
          t(r, o);
        });
      });
    }
    compress(e, n, t) {
      Afe.add(a => {
        this._compress(e, n, (r, o) => {
          a();
          t(r, o);
        });
      });
    }
    _decompress(e, n, t) {
      let a = this._isServer ? "client" : "server";
      if (!this._inflate) {
        let r = `${a}_max_window_bits`;
        let o = typeof this.params[r] !== "number" ? rse.Z_DEFAULT_WINDOWBITS : this.params[r];
        this._inflate = rse.createInflateRaw({
          ...this._options.zlibInflateOptions,
          windowBits: o
        });
        this._inflate[lfe] = this;
        this._inflate[yy] = 0;
        this._inflate[yC] = [];
        this._inflate.on("error", eet);
        this._inflate.on("data", fnn);
      }
      this._inflate[lT] = t;
      this._inflate.write(e);
      if (n) {
        this._inflate.write(XVn);
      }
      this._inflate.flush(() => {
        let r = this._inflate[pT];
        if (r) {
          this._inflate.close();
          this._inflate = null;
          t(r);
          return;
        }
        let o = dnn.concat(this._inflate[yC], this._inflate[yy]);
        if (this._inflate._readableState.endEmitted) {
          this._inflate.close();
          this._inflate = null;
        } else {
          this._inflate[yy] = 0;
          this._inflate[yC] = [];
          if (n && this.params[`${a}_no_context_takeover`]) {
            this._inflate.reset();
          }
        }
        t(null, o);
      });
    }
    _compress(e, n, t) {
      let a = this._isServer ? "server" : "client";
      if (!this._deflate) {
        let r = `${a}_max_window_bits`;
        let o = typeof this.params[r] !== "number" ? rse.Z_DEFAULT_WINDOWBITS : this.params[r];
        this._deflate = rse.createDeflateRaw({
          ...this._options.zlibDeflateOptions,
          windowBits: o
        });
        this._deflate[yy] = 0;
        this._deflate[yC] = [];
        this._deflate.on("data", VVn);
      }
      this._deflate[lT] = t;
      this._deflate.write(e);
      this._deflate.flush(rse.Z_SYNC_FLUSH, () => {
        if (!this._deflate) {
          return;
        }
        let r = dnn.concat(this._deflate[yC], this._deflate[yy]);
        if (n) {
          r = new WVn(r.buffer, r.byteOffset, r.length - 4);
        }
        this._deflate[lT] = null;
        this._deflate[yy] = 0;
        this._deflate[yC] = [];
        if (n && this.params[`${a}_no_context_takeover`]) {
          this._deflate.reset();
        }
        t(null, r);
      });
    }
  }
  hnn.exports = bnn;
  function VVn(e) {
    this[yC].push(e);
    this[yy] += e.length;
  }
  function fnn(e) {
    this[yy] += e.length;
    if (this[lfe]._maxPayload < 1 || this[yy] <= this[lfe]._maxPayload) {
      this[yC].push(e);
      return;
    }
    this[pT] = new RangeError("Max payload size exceeded");
    this[pT].code = "WS_ERR_UNSUPPORTED_MESSAGE_LENGTH";
    this[pT][gnn] = 1009;
    this.removeListener("data", fnn);
    this.reset();
  }
  function eet(e) {
    this[lfe]._inflate = null;
    if (this[pT]) {
      this[lT](this[pT]);
      return;
    }
    e[gnn] = 1007;
    this[lT](e);
  }
});
