var hxe = he((FYn, fxe) => {
  var {
    kMockCallHistoryAddLog: xYn
  } = T2();
  var {
    InvalidArgumentError: G_
  } = hi();
  function $_(e, n, t, a) {
    switch (n.operator) {
      case "OR":
        a.push(...t(e));
        return a;
      case "AND":
        return t.call({
          logs: a
        }, e);
      default:
        throw new G_("options.operator must to be a case insensitive string equal to 'OR' or 'AND'");
    }
  }
  function vYn(e = {}) {
    let n = {};
    if ("operator" in e) {
      if (typeof e.operator !== "string" || e.operator.toUpperCase() !== "OR" && e.operator.toUpperCase() !== "AND") {
        throw new G_("options.operator must to be a case insensitive string equal to 'OR' or 'AND'");
      }
      return {
        ...n,
        operator: e.operator.toUpperCase()
      };
    }
    return n;
  }
  function N_(e) {
    return n => {
      if (typeof n === "string" || n == null) {
        return this.logs.filter(t => {
          return t[e] === n;
        });
      }
      if (n instanceof RegExp) {
        return this.logs.filter(t => {
          return n.test(t[e]);
        });
      }
      throw new G_(`${e} parameter should be one of string, regexp, undefined or null`);
    };
  }
  function DYn(e) {
    try {
      let n = new URL(e.path, e.origin);
      if (n.search.length !== 0) {
        return n;
      }
      n.search = new URLSearchParams(e.query).toString();
      return n;
    } catch (n) {
      throw new G_("An error occurred when computing MockCallHistoryLog.url", {
        cause: n
      });
    }
  }
  class bxe {
    constructor(e = {}) {
      this.body = e.body;
      this.headers = e.headers;
      this.method = e.method;
      let n = DYn(e);
      this.fullUrl = n.toString();
      this.origin = n.origin;
      this.path = n.pathname;
      this.searchParams = Object.fromEntries(n.searchParams);
      this.protocol = n.protocol;
      this.host = n.host;
      this.port = n.port;
      this.hash = n.hash;
    }
    toMap() {
      return new Map([["protocol", this.protocol], ["host", this.host], ["port", this.port], ["origin", this.origin], ["path", this.path], ["hash", this.hash], ["searchParams", this.searchParams], ["fullUrl", this.fullUrl], ["method", this.method], ["body", this.body], ["headers", this.headers]]);
    }
    toString() {
      let e = {
        betweenKeyValueSeparator: "->",
        betweenPairSeparator: "|"
      };
      let n = "";
      this.toMap().forEach((t, a) => {
        if (typeof t === "string" || t === undefined || t === null) {
          n = `${n}${a}${e.betweenKeyValueSeparator}${t}${e.betweenPairSeparator}`;
        }
        if (typeof t === "object" && t !== null || Array.isArray(t)) {
          n = `${n}${a}${e.betweenKeyValueSeparator}${JSON.stringify(t)}${e.betweenPairSeparator}`;
        }
      });
      return n.slice(0, -1);
    }
  }
  class zKe {
    logs = [];
    calls() {
      return this.logs;
    }
    firstCall() {
      return this.logs.at(0);
    }
    lastCall() {
      return this.logs.at(-1);
    }
    nthCall(e) {
      if (typeof e !== "number") {
        throw new G_("nthCall must be called with a number");
      }
      if (!Number.isInteger(e)) {
        throw new G_("nthCall must be called with an integer");
      }
      if (Math.sign(e) !== 1) {
        throw new G_("nthCall must be called with a positive value. use firstCall or lastCall instead");
      }
      return this.logs.at(e - 1);
    }
    filterCalls(e, n) {
      if (this.logs.length === 0) {
        return this.logs;
      }
      if (typeof e === "function") {
        return this.logs.filter(e);
      }
      if (e instanceof RegExp) {
        return this.logs.filter(t => {
          return e.test(t.toString());
        });
      }
      if (typeof e === "object" && e !== null) {
        if (Object.keys(e).length === 0) {
          return this.logs;
        }
        let t = {
          operator: "OR",
          ...vYn(n)
        };
        let a = [];
        if ("protocol" in e) {
          a = $_(e.protocol, t, this.filterCallsByProtocol, a);
        }
        if ("host" in e) {
          a = $_(e.host, t, this.filterCallsByHost, a);
        }
        if ("port" in e) {
          a = $_(e.port, t, this.filterCallsByPort, a);
        }
        if ("origin" in e) {
          a = $_(e.origin, t, this.filterCallsByOrigin, a);
        }
        if ("path" in e) {
          a = $_(e.path, t, this.filterCallsByPath, a);
        }
        if ("hash" in e) {
          a = $_(e.hash, t, this.filterCallsByHash, a);
        }
        if ("fullUrl" in e) {
          a = $_(e.fullUrl, t, this.filterCallsByFullUrl, a);
        }
        if ("method" in e) {
          a = $_(e.method, t, this.filterCallsByMethod, a);
        }
        return [...new Set(a)];
      }
      throw new G_("criteria parameter should be one of function, regexp, or object");
    }
    filterCallsByProtocol = N_.call(this, "protocol");
    filterCallsByHost = N_.call(this, "host");
    filterCallsByPort = N_.call(this, "port");
    filterCallsByOrigin = N_.call(this, "origin");
    filterCallsByPath = N_.call(this, "path");
    filterCallsByHash = N_.call(this, "hash");
    filterCallsByFullUrl = N_.call(this, "fullUrl");
    filterCallsByMethod = N_.call(this, "method");
    clear() {
      this.logs = [];
    }
    [xYn](e) {
      let n = new bxe(e);
      this.logs.push(n);
      return n;
    }
    *[Symbol.iterator]() {
      for (let e of this.calls()) {
        yield e;
      }
    }
  }
  FYn.MockCallHistory = zKe;
  FYn.MockCallHistoryLog = bxe;
});
