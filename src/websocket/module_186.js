var qge = he((r7t, yWe) => {
  var {
    webidl: la
  } = ys();
  var {
    kEnumerableProperty: ul
  } = za();
  var {
    kConstruct: hWe
  } = yr();
  class rp extends Event {
    #e;
    constructor(e, n = {}) {
      if (e === hWe) {
        super(arguments[1], arguments[2]);
        la.util.markAsUncloneable(this);
        return;
      }
      let t = "MessageEvent constructor";
      la.argumentLengthCheck(arguments, 1, t);
      e = la.converters.DOMString(e, t, "type");
      n = la.converters.MessageEventInit(n, t, "eventInitDict");
      super(e, n);
      this.#e = n;
      la.util.markAsUncloneable(this);
    }
    get data() {
      la.brandCheck(this, rp);
      return this.#e.data;
    }
    get origin() {
      la.brandCheck(this, rp);
      return this.#e.origin;
    }
    get lastEventId() {
      la.brandCheck(this, rp);
      return this.#e.lastEventId;
    }
    get source() {
      la.brandCheck(this, rp);
      return this.#e.source;
    }
    get ports() {
      la.brandCheck(this, rp);
      if (!Object.isFrozen(this.#e.ports)) {
        Object.freeze(this.#e.ports);
      }
      return this.#e.ports;
    }
    initMessageEvent(e, n = false, t = false, a = null, r = "", o = "", c = null, s = []) {
      la.brandCheck(this, rp);
      la.argumentLengthCheck(arguments, 1, "MessageEvent.initMessageEvent");
      return new rp(e, {
        bubbles: n,
        cancelable: t,
        data: a,
        origin: r,
        lastEventId: o,
        source: c,
        ports: s
      });
    }
    static createFastMessageEvent(e, n) {
      let t = new rp(hWe, e, n);
      t.#e = n;
      t.#e.data ??= null;
      t.#e.origin ??= "";
      t.#e.lastEventId ??= "";
      t.#e.source ??= null;
      t.#e.ports ??= [];
      return t;
    }
  }
  var {
    createFastMessageEvent: YKn
  } = rp;
  delete rp.createFastMessageEvent;
  class X5 extends Event {
    #e;
    constructor(e, n = {}) {
      la.argumentLengthCheck(arguments, 1, "CloseEvent constructor");
      e = la.converters.DOMString(e, "CloseEvent constructor", "type");
      n = la.converters.CloseEventInit(n);
      super(e, n);
      this.#e = n;
      la.util.markAsUncloneable(this);
    }
    get wasClean() {
      la.brandCheck(this, X5);
      return this.#e.wasClean;
    }
    get code() {
      la.brandCheck(this, X5);
      return this.#e.code;
    }
    get reason() {
      la.brandCheck(this, X5);
      return this.#e.reason;
    }
  }
  class q_ extends Event {
    #e;
    constructor(e, n) {
      la.argumentLengthCheck(arguments, 1, "ErrorEvent constructor");
      super(e, n);
      la.util.markAsUncloneable(this);
      e = la.converters.DOMString(e, "ErrorEvent constructor", "type");
      n = la.converters.ErrorEventInit(n ?? {});
      this.#e = n;
    }
    get message() {
      la.brandCheck(this, q_);
      return this.#e.message;
    }
    get filename() {
      la.brandCheck(this, q_);
      return this.#e.filename;
    }
    get lineno() {
      la.brandCheck(this, q_);
      return this.#e.lineno;
    }
    get colno() {
      la.brandCheck(this, q_);
      return this.#e.colno;
    }
    get error() {
      la.brandCheck(this, q_);
      return this.#e.error;
    }
  }
  Object.defineProperties(rp.prototype, {
    [Symbol.toStringTag]: {
      value: "MessageEvent",
      configurable: true
    },
    data: ul,
    origin: ul,
    lastEventId: ul,
    source: ul,
    ports: ul,
    initMessageEvent: ul
  });
  Object.defineProperties(X5.prototype, {
    [Symbol.toStringTag]: {
      value: "CloseEvent",
      configurable: true
    },
    reason: ul,
    code: ul,
    wasClean: ul
  });
  Object.defineProperties(q_.prototype, {
    [Symbol.toStringTag]: {
      value: "ErrorEvent",
      configurable: true
    },
    message: ul,
    filename: ul,
    lineno: ul,
    colno: ul,
    error: ul
  });
  la.converters.MessagePort = la.interfaceConverter(la.is.MessagePort, "MessagePort");
  la.converters["sequence<MessagePort>"] = la.sequenceConverter(la.converters.MessagePort);
  var Wxe = [{
    key: "bubbles",
    converter: la.converters.boolean,
    defaultValue: () => false
  }, {
    key: "cancelable",
    converter: la.converters.boolean,
    defaultValue: () => false
  }, {
    key: "composed",
    converter: la.converters.boolean,
    defaultValue: () => false
  }];
  la.converters.MessageEventInit = la.dictionaryConverter([...Wxe, {
    key: "data",
    converter: la.converters.any,
    defaultValue: () => null
  }, {
    key: "origin",
    converter: la.converters.USVString,
    defaultValue: () => ""
  }, {
    key: "lastEventId",
    converter: la.converters.DOMString,
    defaultValue: () => ""
  }, {
    key: "source",
    converter: la.nullableConverter(la.converters.MessagePort),
    defaultValue: () => null
  }, {
    key: "ports",
    converter: la.converters["sequence<MessagePort>"],
    defaultValue: () => new Array(0)
  }]);
  la.converters.CloseEventInit = la.dictionaryConverter([...Wxe, {
    key: "wasClean",
    converter: la.converters.boolean,
    defaultValue: () => false
  }, {
    key: "code",
    converter: la.converters["unsigned short"],
    defaultValue: () => 0
  }, {
    key: "reason",
    converter: la.converters.USVString,
    defaultValue: () => ""
  }]);
  la.converters.ErrorEventInit = la.dictionaryConverter([...Wxe, {
    key: "message",
    converter: la.converters.DOMString,
    defaultValue: () => ""
  }, {
    key: "filename",
    converter: la.converters.USVString,
    defaultValue: () => ""
  }, {
    key: "lineno",
    converter: la.converters["unsigned long"],
    defaultValue: () => 0
  }, {
    key: "colno",
    converter: la.converters["unsigned long"],
    defaultValue: () => 0
  }, {
    key: "error",
    converter: la.converters.any
  }]);
  yWe.exports = {
    MessageEvent: rp,
    CloseEvent: X5,
    ErrorEvent: q_,
    createFastMessageEvent: YKn
  };
});
