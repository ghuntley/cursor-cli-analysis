var fWe = he((i7t, bWe) => {
  var {
    parseSetCookie: dWe
  } = uWe();
  var {
    stringify: jKn
  } = Txe();
  var {
    webidl: $i
  } = ys();
  var {
    Headers: UKn
  } = e8();
  var Mge = $i.brandCheckMultiple([UKn, globalThis.Headers].filter(Boolean));
  function SKn(e) {
    $i.argumentLengthCheck(arguments, 1, "getCookies");
    Mge(e);
    let n = e.get("cookie");
    let t = {};
    if (!n) {
      return t;
    }
    for (let a of n.split(";")) {
      let [r, ...o] = a.split("=");
      t[r.trim()] = o.join("=");
    }
    return t;
  }
  function zKn(e, n, t) {
    Mge(e);
    let a = "deleteCookie";
    $i.argumentLengthCheck(arguments, 2, a);
    n = $i.converters.DOMString(n, a, "name");
    t = $i.converters.DeleteCookieAttributes(t);
    gWe(e, {
      name: n,
      value: "",
      expires: new Date(0),
      ...t
    });
  }
  function RKn(e) {
    $i.argumentLengthCheck(arguments, 1, "getSetCookies");
    Mge(e);
    let n = e.getSetCookie();
    if (!n) {
      return [];
    }
    return n.map(t => dWe(t));
  }
  function HKn(e) {
    e = $i.converters.DOMString(e);
    return dWe(e);
  }
  function gWe(e, n) {
    $i.argumentLengthCheck(arguments, 2, "setCookie");
    Mge(e);
    n = $i.converters.Cookie(n);
    let t = jKn(n);
    if (t) {
      e.append("set-cookie", t, true);
    }
  }
  $i.converters.DeleteCookieAttributes = $i.dictionaryConverter([{
    converter: $i.nullableConverter($i.converters.DOMString),
    key: "path",
    defaultValue: () => null
  }, {
    converter: $i.nullableConverter($i.converters.DOMString),
    key: "domain",
    defaultValue: () => null
  }]);
  $i.converters.Cookie = $i.dictionaryConverter([{
    converter: $i.converters.DOMString,
    key: "name"
  }, {
    converter: $i.converters.DOMString,
    key: "value"
  }, {
    converter: $i.nullableConverter(e => {
      if (typeof e === "number") {
        return $i.converters["unsigned long long"](e);
      }
      return new Date(e);
    }),
    key: "expires",
    defaultValue: () => null
  }, {
    converter: $i.nullableConverter($i.converters["long long"]),
    key: "maxAge",
    defaultValue: () => null
  }, {
    converter: $i.nullableConverter($i.converters.DOMString),
    key: "domain",
    defaultValue: () => null
  }, {
    converter: $i.nullableConverter($i.converters.DOMString),
    key: "path",
    defaultValue: () => null
  }, {
    converter: $i.nullableConverter($i.converters.boolean),
    key: "secure",
    defaultValue: () => null
  }, {
    converter: $i.nullableConverter($i.converters.boolean),
    key: "httpOnly",
    defaultValue: () => null
  }, {
    converter: $i.converters.USVString,
    key: "sameSite",
    allowedValues: ["Strict", "Lax", "None"]
  }, {
    converter: $i.sequenceConverter($i.converters.DOMString),
    key: "unparsed",
    defaultValue: () => new Array(0)
  }]);
  bWe.exports = {
    getCookies: SKn,
    deleteCookie: zKn,
    getSetCookies: RKn,
    setCookie: gWe,
    parseCookie: HKn
  };
});
