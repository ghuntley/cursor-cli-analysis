var hcn = he((yea, fcn) => {
  var lcn = zrn();
  var o6 = Bhe();
  var Hrt = Hrn();
  var pcn = vFe();
  var Yrt = LFe();
  var Ort = non();
  var Zrt = Kon();
  var mcn = Won();
  var ucn = r6();
  fcn.exports = No;
  No.prototype.validate = Krt;
  No.prototype.compile = Prt;
  No.prototype.addSchema = Trt;
  No.prototype.addMetaSchema = Wrt;
  No.prototype.validateSchema = Xrt;
  No.prototype.getSchema = eot;
  No.prototype.removeSchema = tot;
  No.prototype.addFormat = lot;
  No.prototype.errorsText = Aot;
  No.prototype._addSchema = aot;
  No.prototype._compile = iot;
  No.prototype.compileAsync = ecn();
  var Dhe = ccn();
  No.prototype.addKeyword = Dhe.add;
  No.prototype.getKeyword = Dhe.get;
  No.prototype.removeKeyword = Dhe.remove;
  No.prototype.validateKeyword = Dhe.validate;
  var dcn = _he();
  No.ValidationError = dcn.Validation;
  No.MissingRefError = dcn.MissingRef;
  No.$dataMetaSchema = mcn;
  var vhe = "http://json-schema.org/draft-07/schema";
  var Acn = ["removeAdditional", "useDefaults", "coerceTypes", "strictDefaults"];
  var Jrt = ["/properties"];
  function No(e) {
    if (!(this instanceof No)) {
      return new No(e);
    }
    e = this._opts = ucn.copy(e) || {};
    bot(this);
    this._schemas = {};
    this._refs = {};
    this._fragments = {};
    this._formats = Ort(e.format);
    this._cache = e.cache || new Hrt();
    this._loadingSchemas = {};
    this._compilations = [];
    this.RULES = Zrt();
    this._getId = rot(e);
    e.loopRequired = e.loopRequired || Infinity;
    if (e.errorDataPath == "property") {
      e._errorDataPathProperty = true;
    }
    if (e.serialize === undefined) {
      e.serialize = Yrt;
    }
    this._metaOpts = got(this);
    if (e.formats) {
      uot(this);
    }
    if (e.keywords) {
      dot(this);
    }
    pot(this);
    if (typeof e.meta == "object") {
      this.addMetaSchema(e.meta);
    }
    if (e.nullable) {
      this.addKeyword("nullable", {
        metaSchema: {
          type: "boolean"
        }
      });
    }
    mot(this);
  }
  function Krt(e, n) {
    var t;
    if (typeof e == "string") {
      t = this.getSchema(e);
      if (!t) {
        throw new Error("no schema with key or ref \"" + e + "\"");
      }
    } else {
      var a = this._addSchema(e);
      t = a.validate || this._compile(a);
    }
    var r = t(n);
    if (t.$async !== true) {
      this.errors = t.errors;
    }
    return r;
  }
  function Prt(e, n) {
    var t = this._addSchema(e, undefined, n);
    return t.validate || this._compile(t);
  }
  function Trt(e, n, t, a) {
    if (Array.isArray(e)) {
      for (var r = 0; r < e.length; r++) {
        this.addSchema(e[r], undefined, t, a);
      }
      return this;
    }
    var o = this._getId(e);
    if (o !== undefined && typeof o != "string") {
      throw new Error("schema id must be string");
    }
    n = o6.normalizeId(n || o);
    bcn(this, n);
    this._schemas[n] = this._addSchema(e, t, a, true);
    return this;
  }
  function Wrt(e, n, t) {
    this.addSchema(e, n, t, true);
    return this;
  }
  function Xrt(e, n) {
    var t = e.$schema;
    if (t !== undefined && typeof t != "string") {
      throw new Error("$schema must be a string");
    }
    t = t || this._opts.defaultMeta || Vrt(this);
    if (!t) {
      this.logger.warn("meta-schema not available");
      this.errors = null;
      return true;
    }
    var a = this.validate(t, e);
    if (!a && n) {
      var r = "schema is invalid: " + this.errorsText();
      if (this._opts.validateSchema == "log") {
        this.logger.error(r);
      } else {
        throw new Error(r);
      }
    }
    return a;
  }
  function Vrt(e) {
    var n = e._opts.meta;
    e._opts.defaultMeta = typeof n == "object" ? e._getId(n) || n : e.getSchema(vhe) ? vhe : undefined;
    return e._opts.defaultMeta;
  }
  function eot(e) {
    var n = gcn(this, e);
    switch (typeof n) {
      case "object":
        return n.validate || this._compile(n);
      case "string":
        return this.getSchema(n);
      case "undefined":
        return not(this, e);
    }
  }
  function not(e, n) {
    var t = o6.schema.call(e, {
      schema: {}
    }, n);
    if (t) {
      var {
        schema: a,
        root: r,
        baseId: o
      } = t;
      var c = lcn.call(e, a, r, undefined, o);
      e._fragments[n] = new pcn({
        ref: n,
        fragment: true,
        schema: a,
        root: r,
        baseId: o,
        validate: c
      });
      return c;
    }
  }
  function gcn(e, n) {
    n = o6.normalizeId(n);
    return e._schemas[n] || e._refs[n] || e._fragments[n];
  }
  function tot(e) {
    if (e instanceof RegExp) {
      xhe(this, this._schemas, e);
      xhe(this, this._refs, e);
      return this;
    }
    switch (typeof e) {
      case "undefined":
        xhe(this, this._schemas);
        xhe(this, this._refs);
        this._cache.clear();
        return this;
      case "string":
        var n = gcn(this, e);
        if (n) {
          this._cache.del(n.cacheKey);
        }
        delete this._schemas[e];
        delete this._refs[e];
        return this;
      case "object":
        var t = this._opts.serialize;
        var a = t ? t(e) : e;
        this._cache.del(a);
        var r = this._getId(e);
        if (r) {
          r = o6.normalizeId(r);
          delete this._schemas[r];
          delete this._refs[r];
        }
    }
    return this;
  }
  function xhe(e, n, t) {
    for (var a in n) {
      var r = n[a];
      if (!r.meta && (!t || t.test(a))) {
        e._cache.del(r.cacheKey);
        delete n[a];
      }
    }
  }
  function aot(e, n, t, a) {
    if (typeof e != "object" && typeof e != "boolean") {
      throw new Error("schema should be object or boolean");
    }
    var r = this._opts.serialize;
    var o = r ? r(e) : e;
    var c = this._cache.get(o);
    if (c) {
      return c;
    }
    a = a || this._opts.addUsedSchema !== false;
    var s = o6.normalizeId(this._getId(e));
    if (s && a) {
      bcn(this, s);
    }
    var A = this._opts.validateSchema !== false && !n;
    var l;
    if (A && !(l = s && s == o6.normalizeId(e.$schema))) {
      this.validateSchema(e, true);
    }
    var p = o6.ids.call(this, e);
    var g = new pcn({
      id: s,
      schema: e,
      localRefs: p,
      cacheKey: o,
      meta: t
    });
    if (s[0] != "#" && a) {
      this._refs[s] = g;
    }
    this._cache.put(o, g);
    if (A && l) {
      this.validateSchema(e, true);
    }
    return g;
  }
  function iot(e, n) {
    if (e.compiling) {
      e.validate = r;
      r.schema = e.schema;
      r.errors = null;
      r.root = n ? n : r;
      if (e.schema.$async === true) {
        r.$async = true;
      }
      return r;
    }
    e.compiling = true;
    var t;
    if (e.meta) {
      t = this._opts;
      this._opts = this._metaOpts;
    }
    var a;
    try {
      a = lcn.call(this, e.schema, n, e.localRefs);
    } catch (o) {
      delete e.validate;
      throw o;
    } finally {
      e.compiling = false;
      if (e.meta) {
        this._opts = t;
      }
    }
    e.validate = a;
    e.refs = a.refs;
    e.refVal = a.refVal;
    e.root = a.root;
    return a;
    function r() {
      var o = e.validate;
      var c = o.apply(this, arguments);
      r.errors = o.errors;
      return c;
    }
  }
  function rot(e) {
    switch (e.schemaId) {
      case "auto":
        return sot;
      case "id":
        return oot;
      default:
        return cot;
    }
  }
  function oot(e) {
    if (e.$id) {
      this.logger.warn("schema $id ignored", e.$id);
    }
    return e.id;
  }
  function cot(e) {
    if (e.id) {
      this.logger.warn("schema id ignored", e.id);
    }
    return e.$id;
  }
  function sot(e) {
    if (e.$id && e.id && e.$id != e.id) {
      throw new Error("schema $id is different from id");
    }
    return e.$id || e.id;
  }
  function Aot(e, n) {
    e = e || this.errors;
    if (!e) {
      return "No errors";
    }
    n = n || {};
    var t = n.separator === undefined ? ", " : n.separator;
    var a = n.dataVar === undefined ? "data" : n.dataVar;
    var r = "";
    for (var o = 0; o < e.length; o++) {
      var c = e[o];
      if (c) {
        r += a + c.dataPath + " " + c.message + t;
      }
    }
    return r.slice(0, -t.length);
  }
  function lot(e, n) {
    if (typeof n == "string") {
      n = new RegExp(n);
    }
    this._formats[e] = n;
    return this;
  }
  function pot(e) {
    var n;
    if (e._opts.$data) {
      n = scn();
      e.addMetaSchema(n, n.$id, true);
    }
    if (e._opts.meta === false) {
      return;
    }
    var t = HFe();
    if (e._opts.$data) {
      t = mcn(t, Jrt);
    }
    e.addMetaSchema(t, vhe, true);
    e._refs["http://json-schema.org/schema"] = vhe;
  }
  function mot(e) {
    var n = e._opts.schemas;
    if (!n) {
      return;
    }
    if (Array.isArray(n)) {
      e.addSchema(n);
    } else {
      for (var t in n) {
        e.addSchema(n[t], t);
      }
    }
  }
  function uot(e) {
    for (var n in e._opts.formats) {
      var t = e._opts.formats[n];
      e.addFormat(n, t);
    }
  }
  function dot(e) {
    for (var n in e._opts.keywords) {
      var t = e._opts.keywords[n];
      e.addKeyword(n, t);
    }
  }
  function bcn(e, n) {
    if (e._schemas[n] || e._refs[n]) {
      throw new Error("schema with key or id \"" + n + "\" already exists");
    }
  }
  function got(e) {
    var n = ucn.copy(e._opts);
    for (var t = 0; t < Acn.length; t++) {
      delete n[Acn[t]];
    }
    return n;
  }
  function bot(e) {
    var n = e._opts.logger;
    if (n === false) {
      e.logger = {
        log: OFe,
        warn: OFe,
        error: OFe
      };
    } else {
      if (n === undefined) {
        n = console;
      }
      if (typeof n != "object" || !n.log || !n.warn || !n.error) {
        throw new Error("logger must implement log, warn and error methods");
      }
      e.logger = n;
    }
  }
  function OFe() {}
});
var ycn;
var ZFe;
var wcn = G(() => {
  frn();
  $T();
  ycn = nt(hcn(), 1);
  ZFe = class ZFe extends BFe {
    constructor(e, n) {
      super(n);
      this._clientInfo = e;
      this._cachedToolOutputValidators = new Map();
      this._capabilities = n?.capabilities ?? {};
      this._ajv = new ycn.default();
    }
    registerCapabilities(e) {
      if (this.transport) {
        throw new Error("Cannot register capabilities after connecting to transport");
      }
      this._capabilities = brn(this._capabilities, e);
    }
    assertCapability(e, n) {
      if (!this._serverCapabilities?.[e]) {
        throw new Error(`Server does not support ${e} (required for ${n})`);
      }
    }
    async connect(e, n) {
      await super.connect(e);
      if (e.sessionId !== undefined) {
        return;
      }
      try {
        let t = await this.request({
          method: "initialize",
          params: {
            protocolVersion: DT,
            capabilities: this._capabilities,
            clientInfo: this._clientInfo
          }
        }, AFe, n);
        if (t === undefined) {
          throw new Error(`Server sent invalid initialize result: ${t}`);
        }
        if (!Xin.includes(t.protocolVersion)) {
          throw new Error(`Server's protocol version is not supported: ${t.protocolVersion}`);
        }
        this._serverCapabilities = t.capabilities;
        this._serverVersion = t.serverInfo;
        if (e.setProtocolVersion) {
          e.setProtocolVersion(t.protocolVersion);
        }
        this._instructions = t.instructions;
        await this.notification({
          method: "notifications/initialized"
        });
      } catch (t) {
        this.close();
        throw t;
      }
    }
    getServerCapabilities() {
      return this._serverCapabilities;
    }
    getServerVersion() {
      return this._serverVersion;
    }
    getInstructions() {
      return this._instructions;
    }
    assertCapabilityForMethod(e) {
      switch (e) {
        case "logging/setLevel":
          if (!this._serverCapabilities?.logging) {
            throw new Error(`Server does not support logging (required for ${e})`);
          }
          break;
        case "prompts/get":
        case "prompts/list":
          if (!this._serverCapabilities?.prompts) {
            throw new Error(`Server does not support prompts (required for ${e})`);
          }
          break;
        case "resources/list":
        case "resources/templates/list":
        case "resources/read":
        case "resources/subscribe":
        case "resources/unsubscribe":
          if (!this._serverCapabilities?.resources) {
            throw new Error(`Server does not support resources (required for ${e})`);
          }
          if (e === "resources/subscribe" && !this._serverCapabilities.resources.subscribe) {
            throw new Error(`Server does not support resource subscriptions (required for ${e})`);
          }
          break;
        case "tools/call":
        case "tools/list":
          if (!this._serverCapabilities?.tools) {
            throw new Error(`Server does not support tools (required for ${e})`);
          }
          break;
        case "completion/complete":
          if (!this._serverCapabilities?.completions) {
            throw new Error(`Server does not support completions (required for ${e})`);
          }
          break;
        case "initialize":
          break;
        case "ping":
          break;
      }
    }
    assertNotificationCapability(e) {
      switch (e) {
        case "notifications/roots/list_changed":
          if (!this._capabilities.roots?.listChanged) {
            throw new Error(`Client does not support roots list changed notifications (required for ${e})`);
          }
          break;
        case "notifications/initialized":
          break;
        case "notifications/cancelled":
          break;
        case "notifications/progress":
          break;
      }
    }
    assertRequestHandlerCapability(e) {
      switch (e) {
        case "sampling/createMessage":
          if (!this._capabilities.sampling) {
            throw new Error(`Client does not support sampling capability (required for ${e})`);
          }
          break;
        case "elicitation/create":
          if (!this._capabilities.elicitation) {
            throw new Error(`Client does not support elicitation capability (required for ${e})`);
          }
          break;
        case "roots/list":
          if (!this._capabilities.roots) {
            throw new Error(`Client does not support roots capability (required for ${e})`);
          }
          break;
        case "ping":
          break;
      }
    }
    async ping(e) {
      return this.request({
        method: "ping"
      }, i6, e);
    }
    async complete(e, n) {
      return this.request({
        method: "completion/complete",
        params: e
      }, wFe, n);
    }
    async setLoggingLevel(e, n) {
      return this.request({
        method: "logging/setLevel",
        params: {
          level: e
        }
      }, i6, n);
    }
    async getPrompt(e, n) {
      return this.request({
        method: "prompts/get",
        params: e
      }, hFe, n);
    }
    async listPrompts(e, n) {
      return this.request({
        method: "prompts/list",
        params: e
      }, dFe, n);
    }
    async listResources(e, n) {
      return this.request({
        method: "resources/list",
        params: e
      }, pFe, n);
    }
    async listResourceTemplates(e, n) {
      return this.request({
        method: "resources/templates/list",
        params: e
      }, mFe, n);
    }
    async readResource(e, n) {
      return this.request({
        method: "resources/read",
        params: e
      }, uFe, n);
    }
    async subscribeResource(e, n) {
      return this.request({
        method: "resources/subscribe",
        params: e
      }, i6, n);
    }
    async unsubscribeResource(e, n) {
      return this.request({
        method: "resources/unsubscribe",
        params: e
      }, i6, n);
    }
    async callTool(e, n = mhe, t) {
      let a = await this.request({
        method: "tools/call",
        params: e
      }, n, t);
      let r = this.getToolOutputValidator(e.name);
      if (r) {
        if (!a.structuredContent && !a.isError) {
          throw new sd(vm.InvalidRequest, `Tool ${e.name} has an output schema but did not return structured content`);
        }
        if (a.structuredContent) {
          try {
            if (!r(a.structuredContent)) {
              throw new sd(vm.InvalidParams, `Structured content does not match the tool's output schema: ${this._ajv.errorsText(r.errors)}`);
            }
          } catch (o) {
            if (o instanceof sd) {
              throw o;
            }
            throw new sd(vm.InvalidParams, `Failed to validate structured content: ${o instanceof Error ? o.message : String(o)}`);
          }
        }
      }
      return a;
    }
    cacheToolOutputSchemas(e) {
      this._cachedToolOutputValidators.clear();
      for (let n of e) {
        if (n.outputSchema) {
          try {
            let t = this._ajv.compile(n.outputSchema);
            this._cachedToolOutputValidators.set(n.name, t);
          } catch (t) {}
        }
      }
    }
    getToolOutputValidator(e) {
      return this._cachedToolOutputValidators.get(e);
    }
    async listTools(e, n) {
      let t = await this.request({
        method: "tools/list",
        params: e
      }, yFe, n);
      this.cacheToolOutputSchemas(t.tools);
      return t;
    }
    async sendRootsListChanged() {
      return this.notification({
        method: "notifications/roots/list_changed"
      });
    }
  };
});
