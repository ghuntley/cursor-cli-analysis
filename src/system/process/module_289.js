var ssn = he((Lea, GT) => {
  var osn = wn("child_process");
  var e2e = tsn();
  var n2e = rsn();
  function csn(e, n, t) {
    let a = e2e(e, n, t);
    let r = osn.spawn(a.command, a.args, a.options);
    n2e.hookChildProcess(r, a);
    return r;
  }
  function Oot(e, n, t) {
    let a = e2e(e, n, t);
    let r = osn.spawnSync(a.command, a.args, a.options);
    r.error = r.error || n2e.verifyENOENTSync(r.status, a);
    return r;
  }
  GT.exports = csn;
  GT.exports.spawn = csn;
  GT.exports.sync = Oot;
  GT.exports._parse = e2e;
  GT.exports._enoent = n2e;
});
class t2e {
  append(e) {
    this._buffer = this._buffer ? Buffer.concat([this._buffer, e]) : e;
  }
  readMessage() {
    if (!this._buffer) {
      return null;
    }
    let e = this._buffer.indexOf(`
`);
    if (e === -1) {
      return null;
    }
    let n = this._buffer.toString("utf8", 0, e).replace(/\r$/, "");
    this._buffer = this._buffer.subarray(e + 1);
    return Zot(n);
  }
  clear() {
    this._buffer = undefined;
  }
}
function Zot(e) {
  return FT.parse(JSON.parse(e));
}
function Asn(e) {
  return `${JSON.stringify(e)}
`;
}
var lsn = G(() => {
  $T();
});
import $he from "node:process";
import { PassThrough as Jot } from "node:stream";
function Pot() {
  let e = {};
  for (let n of Kot) {
    let t = $he.env[n];
    if (t === undefined) {
      continue;
    }
    if (t.startsWith("()")) {
      continue;
    }
    e[n] = t;
  }
  return e;
}
class a2e {
  constructor(e) {
    this._abortController = new AbortController();
    this._readBuffer = new t2e();
    this._stderrStream = null;
    this._serverParams = e;
    if (e.stderr === "pipe" || e.stderr === "overlapped") {
      this._stderrStream = new Jot();
    }
  }
  async start() {
    if (this._process) {
      throw new Error("StdioClientTransport already started! If using Client class, note that connect() calls start() automatically.");
    }
    return new Promise((e, n) => {
      var r;
      var o;
      var c;
      this._process = psn.default(this._serverParams.command, this._serverParams.args ?? [], {
        env: {
          ...Pot(),
          ...this._serverParams.env
        },
        stdio: ["pipe", "pipe", this._serverParams.stderr ?? "inherit"],
        shell: false,
        signal: this._abortController.signal,
        windowsHide: $he.platform === "win32" && Tot(),
        cwd: this._serverParams.cwd
      });
      this._process.on("error", s => {
        var A;
        var l;
        if (s.name === "AbortError") {
          if ((A = this.onclose) !== null && A !== undefined) {
            A.call(this);
          }
          return;
        }
        n(s);
        if ((l = this.onerror) !== null && l !== undefined) {
          l.call(this, s);
        }
      });
      this._process.on("spawn", () => {
        e();
      });
      this._process.on("close", s => {
        var A;
        this._process = undefined;
        if ((A = this.onclose) !== null && A !== undefined) {
          A.call(this);
        }
      });
      if ((r = this._process.stdin) !== null && r !== undefined) {
        r.on("error", s => {
          var A;
          if ((A = this.onerror) !== null && A !== undefined) {
            A.call(this, s);
          }
        });
      }
      if ((o = this._process.stdout) !== null && o !== undefined) {
        o.on("data", s => {
          this._readBuffer.append(s);
          this.processReadBuffer();
        });
      }
      if ((c = this._process.stdout) !== null && c !== undefined) {
        c.on("error", s => {
          var A;
          if ((A = this.onerror) !== null && A !== undefined) {
            A.call(this, s);
          }
        });
      }
      if (this._stderrStream && this._process.stderr) {
        this._process.stderr.pipe(this._stderrStream);
      }
    });
  }
  get stderr() {
    if (this._stderrStream) {
      return this._stderrStream;
    }
    return this._process?.stderr ?? null;
  }
  get pid() {
    return this._process?.pid ?? null;
  }
  processReadBuffer() {
    var e;
    var n;
    while (true) {
      try {
        let t = this._readBuffer.readMessage();
        if (t === null) {
          break;
        }
        if ((e = this.onmessage) !== null && e !== undefined) {
          e.call(this, t);
        }
      } catch (t) {
        if ((n = this.onerror) !== null && n !== undefined) {
          n.call(this, t);
        }
      }
    }
  }
  async close() {
    this._abortController.abort();
    this._process = undefined;
    this._readBuffer.clear();
  }
  send(e) {
    return new Promise(n => {
      if (!this._process?.stdin) {
        throw new Error("Not connected");
      }
      let a = Asn(e);
      if (this._process.stdin.write(a)) {
        n();
      } else {
        this._process.stdin.once("drain", n);
      }
    });
  }
}
function Tot() {
  return "type" in $he;
}
var psn;
var Kot;
var msn = G(() => {
  psn = nt(ssn(), 1);
  lsn();
  Kot = $he.platform === "win32" ? ["APPDATA", "HOMEDRIVE", "HOMEPATH", "LOCALAPPDATA", "PATH", "PROCESSOR_ARCHITECTURE", "SYSTEMDRIVE", "SYSTEMROOT", "TEMP", "USERNAME", "USERPROFILE", "PROGRAMFILES"] : ["HOME", "LOGNAME", "PATH", "SHELL", "TERM", "USER"];
});
async function Wot(e) {
  return (await i2e).getRandomValues(new Uint8Array(e));
}
async function Xot(e) {
  let t = "";
  let a = await Wot(e);
  for (let r = 0; r < e; r++) {
    let o = a[r] % 66;
    t += "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-._~"[o];
  }
  return t;
}
async function Vot(e) {
  return await Xot(e);
}
async function ect(e) {
  let n = await (await i2e).subtle.digest("SHA-256", new TextEncoder().encode(e));
  return btoa(String.fromCharCode(...new Uint8Array(n))).replace(/\//g, "_").replace(/\+/g, "-").replace(/=/g, "");
}
async function r2e(e) {
  if (!e) {
    e = 43;
  }
  if (e < 43 || e > 128) {
    throw `Expected a length between 43 and 128. Received ${e}.`;
  }
  let n = await Vot(e);
  let t = await ect(n);
  return {
    code_verifier: n,
    code_challenge: t
  };
}
var i2e;
var usn = G(() => {
  i2e = globalThis.crypto?.webcrypto ?? globalThis.crypto ?? import("node:crypto").then(e => e.webcrypto);
});
var dsn;
var o2e;
var nct;
var gsn;
var c2e;
var bsn;
var tct;
var act;
var fsn;
var Yea;
var Oea;
var s2e = G(() => {
  Kr();
  dsn = $.object({
    resource: $.string().url(),
    authorization_servers: $.array($.string().url()).optional(),
    jwks_uri: $.string().url().optional(),
    scopes_supported: $.array($.string()).optional(),
    bearer_methods_supported: $.array($.string()).optional(),
    resource_signing_alg_values_supported: $.array($.string()).optional(),
    resource_name: $.string().optional(),
    resource_documentation: $.string().optional(),
    resource_policy_uri: $.string().url().optional(),
    resource_tos_uri: $.string().url().optional(),
    tls_client_certificate_bound_access_tokens: $.boolean().optional(),
    authorization_details_types_supported: $.array($.string()).optional(),
    dpop_signing_alg_values_supported: $.array($.string()).optional(),
    dpop_bound_access_tokens_required: $.boolean().optional()
  }).passthrough();
  o2e = $.object({
    issuer: $.string(),
    authorization_endpoint: $.string(),
    token_endpoint: $.string(),
    registration_endpoint: $.string().optional(),
    scopes_supported: $.array($.string()).optional(),
    response_types_supported: $.array($.string()),
    response_modes_supported: $.array($.string()).optional(),
    grant_types_supported: $.array($.string()).optional(),
    token_endpoint_auth_methods_supported: $.array($.string()).optional(),
    token_endpoint_auth_signing_alg_values_supported: $.array($.string()).optional(),
    service_documentation: $.string().optional(),
    revocation_endpoint: $.string().optional(),
    revocation_endpoint_auth_methods_supported: $.array($.string()).optional(),
    revocation_endpoint_auth_signing_alg_values_supported: $.array($.string()).optional(),
    introspection_endpoint: $.string().optional(),
    introspection_endpoint_auth_methods_supported: $.array($.string()).optional(),
    introspection_endpoint_auth_signing_alg_values_supported: $.array($.string()).optional(),
    code_challenge_methods_supported: $.array($.string()).optional()
  }).passthrough();
  nct = $.object({
    issuer: $.string(),
    authorization_endpoint: $.string(),
    token_endpoint: $.string(),
    userinfo_endpoint: $.string().optional(),
    jwks_uri: $.string(),
    registration_endpoint: $.string().optional(),
    scopes_supported: $.array($.string()).optional(),
    response_types_supported: $.array($.string()),
    response_modes_supported: $.array($.string()).optional(),
    grant_types_supported: $.array($.string()).optional(),
    acr_values_supported: $.array($.string()).optional(),
    subject_types_supported: $.array($.string()),
    id_token_signing_alg_values_supported: $.array($.string()),
    id_token_encryption_alg_values_supported: $.array($.string()).optional(),
    id_token_encryption_enc_values_supported: $.array($.string()).optional(),
    userinfo_signing_alg_values_supported: $.array($.string()).optional(),
    userinfo_encryption_alg_values_supported: $.array($.string()).optional(),
    userinfo_encryption_enc_values_supported: $.array($.string()).optional(),
    request_object_signing_alg_values_supported: $.array($.string()).optional(),
    request_object_encryption_alg_values_supported: $.array($.string()).optional(),
    request_object_encryption_enc_values_supported: $.array($.string()).optional(),
    token_endpoint_auth_methods_supported: $.array($.string()).optional(),
    token_endpoint_auth_signing_alg_values_supported: $.array($.string()).optional(),
    display_values_supported: $.array($.string()).optional(),
    claim_types_supported: $.array($.string()).optional(),
    claims_supported: $.array($.string()).optional(),
    service_documentation: $.string().optional(),
    claims_locales_supported: $.array($.string()).optional(),
    ui_locales_supported: $.array($.string()).optional(),
    claims_parameter_supported: $.boolean().optional(),
    request_parameter_supported: $.boolean().optional(),
    request_uri_parameter_supported: $.boolean().optional(),
    require_request_uri_registration: $.boolean().optional(),
    op_policy_uri: $.string().optional(),
    op_tos_uri: $.string().optional()
  }).passthrough();
  gsn = nct.merge(o2e.pick({
    code_challenge_methods_supported: true
  }));
  c2e = $.object({
    access_token: $.string(),
    id_token: $.string().optional(),
    token_type: $.string(),
    expires_in: $.number().optional(),
    scope: $.string().optional(),
    refresh_token: $.string().optional()
  }).strip();
  bsn = $.object({
    error: $.string(),
    error_description: $.string().optional(),
    error_uri: $.string().optional()
  });
  tct = $.object({
    redirect_uris: $.array($.string()).refine(e => e.every(n => URL.canParse(n)), {
      message: "redirect_uris must contain valid URLs"
    }),
    token_endpoint_auth_method: $.string().optional(),
    grant_types: $.array($.string()).optional(),
    response_types: $.array($.string()).optional(),
    client_name: $.string().optional(),
    client_uri: $.string().optional(),
    logo_uri: $.string().optional(),
    scope: $.string().optional(),
    contacts: $.array($.string()).optional(),
    tos_uri: $.string().optional(),
    policy_uri: $.string().optional(),
    jwks_uri: $.string().optional(),
    jwks: $.any().optional(),
    software_id: $.string().optional(),
    software_version: $.string().optional(),
    software_statement: $.string().optional()
  }).strip();
  act = $.object({
    client_id: $.string(),
    client_secret: $.string().optional(),
    client_id_issued_at: $.number().optional(),
    client_secret_expires_at: $.number().optional()
  }).strip();
  fsn = tct.merge(act);
  Yea = $.object({
    error: $.string(),
    error_description: $.string().optional()
  }).strip();
  Oea = $.object({
    token: $.string(),
    token_type_hint: $.string().optional()
  }).strip();
});
function hsn(e) {
  let n = typeof e === "string" ? new URL(e) : new URL(e.href);
  n.hash = "";
  return n;
}
function ysn({
  requestedResource: e,
  configuredResource: n
}) {
  let t = typeof e === "string" ? new URL(e) : new URL(e.href);
  let a = typeof n === "string" ? new URL(n) : new URL(n.href);
  if (t.origin !== a.origin) {
    return false;
  }
  if (t.pathname.length < a.pathname.length) {
    return false;
  }
  let r = t.pathname.endsWith("/") ? t.pathname : t.pathname + "/";
  let o = a.pathname.endsWith("/") ? a.pathname : a.pathname + "/";
  return r.startsWith(o);
}
var Gc;
var Nhe;
var LT;
var MT;
var qT;
var Ghe;
var Lhe;
var Mhe;
var IC;
var qhe;
var jhe;
var Uhe;
var She;
var zhe;
var Rhe;
var Hhe;
var Yhe;
var wsn;
var Bsn = G(() => {
  Gc = class Gc extends Error {
    constructor(e, n) {
      super(e);
      this.errorUri = n;
      this.name = this.constructor.name;
    }
    toResponseObject() {
      let e = {
        error: this.errorCode,
        error_description: this.message
      };
      if (this.errorUri) {
        e.error_uri = this.errorUri;
      }
      return e;
    }
    get errorCode() {
      return this.constructor.errorCode;
    }
  };
  Nhe = class Nhe extends Gc {};
  Nhe.errorCode = "invalid_request";
  LT = class LT extends Gc {};
  LT.errorCode = "invalid_client";
  MT = class MT extends Gc {};
  MT.errorCode = "invalid_grant";
  qT = class qT extends Gc {};
  qT.errorCode = "unauthorized_client";
  Ghe = class Ghe extends Gc {};
  Ghe.errorCode = "unsupported_grant_type";
  Lhe = class Lhe extends Gc {};
  Lhe.errorCode = "invalid_scope";
  Mhe = class Mhe extends Gc {};
  Mhe.errorCode = "access_denied";
  IC = class IC extends Gc {};
  IC.errorCode = "server_error";
  qhe = class qhe extends Gc {};
  qhe.errorCode = "temporarily_unavailable";
  jhe = class jhe extends Gc {};
  jhe.errorCode = "unsupported_response_type";
  Uhe = class Uhe extends Gc {};
  Uhe.errorCode = "unsupported_token_type";
  She = class She extends Gc {};
  She.errorCode = "invalid_token";
  zhe = class zhe extends Gc {};
  zhe.errorCode = "method_not_allowed";
  Rhe = class Rhe extends Gc {};
  Rhe.errorCode = "too_many_requests";
  Hhe = class Hhe extends Gc {};
  Hhe.errorCode = "invalid_client_metadata";
  Yhe = class Yhe extends Gc {};
  Yhe.errorCode = "insufficient_scope";
  wsn = {
    [Nhe.errorCode]: Nhe,
    [LT.errorCode]: LT,
    [MT.errorCode]: MT,
    [qT.errorCode]: qT,
    [Ghe.errorCode]: Ghe,
    [Lhe.errorCode]: Lhe,
    [Mhe.errorCode]: Mhe,
    [IC.errorCode]: IC,
    [qhe.errorCode]: qhe,
    [jhe.errorCode]: jhe,
    [Uhe.errorCode]: Uhe,
    [She.errorCode]: She,
    [zhe.errorCode]: zhe,
    [Rhe.errorCode]: Rhe,
    [Hhe.errorCode]: Hhe,
    [Yhe.errorCode]: Yhe
  };
});
function Csn(e, n) {
  let t = e.client_secret !== undefined;
  if (n.length === 0) {
    if (t) {
      return "client_secret_post";
    } else {
      return "none";
    }
  }
  if (t && n.includes("client_secret_basic")) {
    return "client_secret_basic";
  }
  if (t && n.includes("client_secret_post")) {
    return "client_secret_post";
  }
  if (n.includes("none")) {
    return "none";
  }
  if (t) {
    return "client_secret_post";
  } else {
    return "none";
  }
}
function ksn(e, n, t, a) {
  let {
    client_id: r,
    client_secret: o
  } = n;
  switch (e) {
    case "client_secret_basic":
      ict(r, o, t);
      return;
    case "client_secret_post":
      rct(r, o, a);
      return;
    case "none":
      oct(r, a);
      return;
    default:
      throw new Error(`Unsupported client authentication method: ${e}`);
  }
}
function ict(e, n, t) {
  if (!n) {
    throw new Error("client_secret_basic authentication requires a client_secret");
  }
  let a = btoa(`${e}:${n}`);
  t.set("Authorization", `Basic ${a}`);
}
function rct(e, n, t) {
  t.set("client_id", e);
  if (n) {
    t.set("client_secret", n);
  }
}
function oct(e, n) {
  n.set("client_id", e);
}
async function l2e(e) {
  let n = e instanceof Response ? e.status : undefined;
  let t = e instanceof Response ? await e.text() : e;
  try {
    let a = bsn.parse(JSON.parse(t));
    let {
      error: r,
      error_description: o,
      error_uri: c
    } = a;
    return new (wsn[r] || IC)(o || "", c);
  } catch (a) {
    let r = `${n ? `HTTP ${n}: ` : ""}Invalid OAuth error response: ${a}. Raw body: ${t}`;
    return new IC(r);
  }
}
async function Ohe(e, n) {
  var t;
  var a;
  try {
    return await A2e(e, n);
  } catch (r) {
    if (r instanceof LT || r instanceof qT) {
      await ((t = e.invalidateCredentials) === null || t === undefined ? undefined : t.call(e, "all"));
      return await A2e(e, n);
    } else if (r instanceof MT) {
      await ((a = e.invalidateCredentials) === null || a === undefined ? undefined : a.call(e, "tokens"));
      return await A2e(e, n);
    }
    throw r;
  }
}
async function A2e(e, {
  serverUrl: n,
  authorizationCode: t,
  scope: a,
  resourceMetadataUrl: r,
  fetchFn: o
}) {
  let c;
  let s;
  try {
    c = await sct(n, {
      resourceMetadataUrl: r
    }, o);
    if (c.authorization_servers && c.authorization_servers.length > 0) {
      s = c.authorization_servers[0];
    }
  } catch (y) {}
  if (!s) {
    s = n;
  }
  let A = await cct(n, e, c);
  let l = await uct(s, {
    fetchFn: o
  });
  let p = await Promise.resolve(e.clientInformation());
  if (!p) {
    if (t !== undefined) {
      throw new Error("Existing OAuth client information is required when exchanging an authorization code");
    }
    if (!e.saveClientInformation) {
      throw new Error("OAuth client information must be saveable for dynamic registration");
    }
    let y = await fct(s, {
      metadata: l,
      clientMetadata: e.clientMetadata
    });
    await e.saveClientInformation(y);
    p = y;
  }
  if (t !== undefined) {
    let y = await e.codeVerifier();
    let w = await gct(s, {
      metadata: l,
      clientInformation: p,
      authorizationCode: t,
      codeVerifier: y,
      redirectUri: e.redirectUrl,
      resource: A,
      addClientAuthentication: e.addClientAuthentication,
      fetchFn: o
    });
    await e.saveTokens(w);
    return "AUTHORIZED";
  }
  let g = await e.tokens();
  if (g?.refresh_token) {
    try {
      let y = await bct(s, {
        metadata: l,
        clientInformation: p,
        refreshToken: g.refresh_token,
        resource: A,
        addClientAuthentication: e.addClientAuthentication
      });
      await e.saveTokens(y);
      return "AUTHORIZED";
    } catch (y) {
      if (!(y instanceof Gc) || y instanceof IC) ;else {
        throw y;
      }
    }
  }
  let b = e.state ? await e.state() : undefined;
  let {
    authorizationUrl: f,
    codeVerifier: h
  } = await dct(s, {
    metadata: l,
    clientInformation: p,
    state: b,
    redirectUrl: e.redirectUrl,
    scope: a || e.clientMetadata.scope,
    resource: A
  });
  await e.saveCodeVerifier(h);
  await e.redirectToAuthorization(f);
  return "REDIRECT";
}
async function cct(e, n, t) {
  let a = hsn(e);
  if (n.validateResourceURL) {
    return await n.validateResourceURL(a, t?.resource);
  }
  if (!t) {
    return;
  }
  if (!ysn({
    requestedResource: a,
    configuredResource: t.resource
  })) {
    throw new Error(`Protected resource ${t.resource} does not match expected ${a} (or origin)`);
  }
  return new URL(t.resource);
}
function Esn(e) {
  let n = e.headers.get("WWW-Authenticate");
  if (!n) {
    return;
  }
  let [t, a] = n.split(" ");
  if (t.toLowerCase() !== "bearer" || !a) {
    return;
  }
  let o = /resource_metadata="([^"]*)"/.exec(n);
  if (!o) {
    return;
  }
  try {
    return new URL(o[1]);
  } catch (c) {
    return;
  }
}
async function sct(e, n, t = fetch) {
  let a = await pct(e, "oauth-protected-resource", t, {
    protocolVersion: n?.protocolVersion,
    metadataUrl: n?.resourceMetadataUrl
  });
  if (!a || a.status === 404) {
    throw new Error("Resource server does not implement OAuth 2.0 Protected Resource Metadata.");
  }
  if (!a.ok) {
    throw new Error(`HTTP ${a.status} trying to load well-known OAuth protected resource metadata.`);
  }
  return dsn.parse(await a.json());
}
async function p2e(e, n, t = fetch) {
  try {
    return await t(e, {
      headers: n
    });
  } catch (a) {
    if (a instanceof TypeError) {
      if (n) {
        return p2e(e, undefined, t);
      } else {
        return;
      }
    }
    throw a;
  }
}
function Act(e, n = "", t = {}) {
  if (n.endsWith("/")) {
    n = n.slice(0, -1);
  }
  if (t.prependPathname) {
    return `${n}/.well-known/${e}`;
  } else {
    return `/.well-known/${e}${n}`;
  }
}
async function _sn(e, n, t = fetch) {
  return await p2e(e, {
    "MCP-Protocol-Version": n
  }, t);
}
function lct(e, n) {
  return !e || e.status === 404 && n !== "/";
}
async function pct(e, n, t, a) {
  let c = new URL(e);
  let s = a?.protocolVersion ?? DT;
  let A;
  if (a?.metadataUrl) {
    A = new URL(a.metadataUrl);
  } else {
    let p = Act(n, c.pathname);
    A = new URL(p, a?.metadataServerUrl ?? c);
    A.search = c.search;
  }
  let l = await _sn(A, s, t);
  if (!a?.metadataUrl && lct(l, c.pathname)) {
    let p = new URL(`/.well-known/${n}`, c);
    l = await _sn(p, s, t);
  }
  return l;
}
function mct(e) {
  let n = typeof e === "string" ? new URL(e) : e;
  let t = n.pathname !== "/";
  let a = [];
  if (!t) {
    a.push({
      url: new URL("/.well-known/oauth-authorization-server", n.origin),
      type: "oauth"
    });
    a.push({
      url: new URL("/.well-known/openid-configuration", n.origin),
      type: "oidc"
    });
    return a;
  }
  let r = n.pathname;
  if (r.endsWith("/")) {
    r = r.slice(0, -1);
  }
  a.push({
    url: new URL(`/.well-known/oauth-authorization-server${r}`, n.origin),
    type: "oauth"
  });
  a.push({
    url: new URL("/.well-known/oauth-authorization-server", n.origin),
    type: "oauth"
  });
  a.push({
    url: new URL(`/.well-known/openid-configuration${r}`, n.origin),
    type: "oidc"
  });
  a.push({
    url: new URL(`${r}/.well-known/openid-configuration`, n.origin),
    type: "oidc"
  });
  return a;
}
async function uct(e, {
  fetchFn: n = fetch,
  protocolVersion: t = DT
} = {}) {
  var a;
  let r = {
    "MCP-Protocol-Version": t
  };
  let o = mct(e);
  for (let {
    url: c,
    type: s
  } of o) {
    let A = await p2e(c, r, n);
    if (!A) {
      throw new Error(`CORS error trying to load ${s === "oauth" ? "OAuth" : "OpenID provider"} metadata from ${c}`);
    }
    if (!A.ok) {
      if (A.status >= 400 && A.status < 500) {
        continue;
      }
      throw new Error(`HTTP ${A.status} trying to load ${s === "oauth" ? "OAuth" : "OpenID provider"} metadata from ${c}`);
    }
    if (s === "oauth") {
      return o2e.parse(await A.json());
    } else {
      let l = gsn.parse(await A.json());
      if (!((a = l.code_challenge_methods_supported) === null || a === undefined ? undefined : a.includes("S256"))) {
        throw new Error(`Incompatible OIDC provider at ${c}: does not support S256 code challenge method required by MCP specification`);
      }
      return l;
    }
  }
  return;
}
async function dct(e, {
  metadata: n,
  clientInformation: t,
  redirectUrl: a,
  scope: r,
  state: o,
  resource: c
}) {
  let l;
  if (n) {
    l = new URL(n.authorization_endpoint);
    if (!n.response_types_supported.includes("code")) {
      throw new Error("Incompatible auth server: does not support response type code");
    }
    if (!n.code_challenge_methods_supported || !n.code_challenge_methods_supported.includes("S256")) {
      throw new Error("Incompatible auth server: does not support code challenge method S256");
    }
  } else {
    l = new URL("/authorize", e);
  }
  let p = await r2e();
  let g = p.code_verifier;
  let b = p.code_challenge;
  l.searchParams.set("response_type", "code");
  l.searchParams.set("client_id", t.client_id);
  l.searchParams.set("code_challenge", b);
  l.searchParams.set("code_challenge_method", "S256");
  l.searchParams.set("redirect_uri", String(a));
  if (o) {
    l.searchParams.set("state", o);
  }
  if (r) {
    l.searchParams.set("scope", r);
  }
  if (r === null || r === undefined ? undefined : r.includes("offline_access")) {
    l.searchParams.append("prompt", "consent");
  }
  if (c) {
    l.searchParams.set("resource", c.href);
  }
  return {
    authorizationUrl: l,
    codeVerifier: g
  };
}
async function gct(e, {
  metadata: n,
  clientInformation: t,
  authorizationCode: a,
  codeVerifier: r,
  redirectUri: o,
  resource: c,
  addClientAuthentication: s,
  fetchFn: A
}) {
  let p = "authorization_code";
  let g = n?.token_endpoint ? new URL(n.token_endpoint) : new URL("/token", e);
  if (n?.grant_types_supported && !n.grant_types_supported.includes("authorization_code")) {
    throw new Error("Incompatible auth server: does not support grant type authorization_code");
  }
  let b = new Headers({
    "Content-Type": "application/x-www-form-urlencoded",
    Accept: "application/json"
  });
  let f = new URLSearchParams({
    grant_type: "authorization_code",
    code: a,
    code_verifier: r,
    redirect_uri: String(o)
  });
  if (s) {
    s(b, f, e, n);
  } else {
    let y = n?.token_endpoint_auth_methods_supported ?? [];
    let w = Csn(t, y);
    ksn(w, t, b, f);
  }
  if (c) {
    f.set("resource", c.href);
  }
  let h = await (A ?? fetch)(g, {
    method: "POST",
    headers: b,
    body: f
  });
  if (!h.ok) {
    throw await l2e(h);
  }
  return c2e.parse(await h.json());
}
async function bct(e, {
  metadata: n,
  clientInformation: t,
  refreshToken: a,
  resource: r,
  addClientAuthentication: o,
  fetchFn: c
}) {
  let A = "refresh_token";
  let l;
  if (n) {
    l = new URL(n.token_endpoint);
    if (n.grant_types_supported && !n.grant_types_supported.includes("refresh_token")) {
      throw new Error("Incompatible auth server: does not support grant type refresh_token");
    }
  } else {
    l = new URL("/token", e);
  }
  let p = new Headers({
    "Content-Type": "application/x-www-form-urlencoded"
  });
  let g = new URLSearchParams({
    grant_type: "refresh_token",
    refresh_token: a
  });
  if (o) {
    o(p, g, e, n);
  } else {
    let f = n?.token_endpoint_auth_methods_supported ?? [];
    let h = Csn(t, f);
    ksn(h, t, p, g);
  }
  if (r) {
    g.set("resource", r.href);
  }
  let b = await (c ?? fetch)(l, {
    method: "POST",
    headers: p,
    body: g
  });
  if (!b.ok) {
    throw await l2e(b);
  }
  return c2e.parse({
    refresh_token: a,
    ...(await b.json())
  });
}
async function fct(e, {
  metadata: n,
  clientMetadata: t,
  fetchFn: a
}) {
  let r;
  if (n) {
    if (!n.registration_endpoint) {
      throw new Error("Incompatible auth server: does not support dynamic client registration");
    }
    r = new URL(n.registration_endpoint);
  } else {
    r = new URL("/register", e);
  }
  let o = await (a ?? fetch)(r, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(t)
  });
  if (!o.ok) {
    throw await l2e(o);
  }
  return fsn.parse(await o.json());
}
var c6;
var Qsn = G(() => {
  usn();
  $T();
  s2e();
  s2e();
  Bsn();
  c6 = class c6 extends Error {
    constructor(e) {
      super(e ?? "Unauthorized");
    }
  };
});
function m2e(e) {}
function Isn(e) {
  if (typeof e == "function") {
    throw new TypeError("`callbacks` must be an object, got a function instead. Did you mean `{onEvent: fn}`?");
  }
  let {
    onEvent: n = m2e,
    onError: t = m2e,
    onRetry: a = m2e,
    onComment: r
  } = e;
  let o = "";
  let c = true;
  let s;
  let A = "";
  let l = "";
  function p(y) {
    let w = c ? y.replace(/^\xEF\xBB\xBF/, "") : y;
    let [C, Q] = hct(`${o}${w}`);
    for (let I of C) {
      g(I);
    }
    o = Q;
    c = false;
  }
  function g(y) {
    if (y === "") {
      f();
      return;
    }
    if (y.startsWith(":")) {
      if (r) {
        r(y.slice(y.startsWith(": ") ? 2 : 1));
      }
      return;
    }
    let w = y.indexOf(":");
    if (w !== -1) {
      let C = y.slice(0, w);
      let Q = y[w + 1] === " " ? 2 : 1;
      let I = y.slice(w + Q);
      b(C, I, y);
      return;
    }
    b(y, "", y);
  }
  function b(y, w, C) {
    switch (y) {
      case "event":
        l = w;
        break;
      case "data":
        A = `${A}${w}
`;
        break;
      case "id":
        s = w.includes("\0") ? undefined : w;
        break;
      case "retry":
        if (/^\d+$/.test(w)) {
          a(parseInt(w, 10));
        } else {
          t(new u2e(`Invalid \`retry\` value: "${w}"`, {
            type: "invalid-retry",
            value: w,
            line: C
          }));
        }
        break;
      default:
        t(new u2e(`Unknown field "${y.length > 20 ? `${y.slice(0, 20)}…` : y}"`, {
          type: "unknown-field",
          field: y,
          value: w,
          line: C
        }));
        break;
    }
  }
  function f() {
    if (A.length > 0) {
      n({
        id: s,
        event: l || undefined,
        data: A.endsWith(`
`) ? A.slice(0, -1) : A
      });
    }
    s = undefined;
    A = "";
    l = "";
  }
  function h(y = {}) {
    if (o && y.consume) {
      g(o);
    }
    c = true;
    s = undefined;
    A = "";
    l = "";
    o = "";
  }
  return {
    feed: p,
    reset: h
  };
}
function hct(e) {
  let n = [];
  let t = "";
  let a = 0;
  while (a < e.length) {
    let r = e.indexOf("\r", a);
    let o = e.indexOf(`
`, a);
    let c = -1;
    if (r !== -1 && o !== -1) {
      c = Math.min(r, o);
    } else if (r !== -1) {
      c = r;
    } else if (o !== -1) {
      c = o;
    }
    if (c === -1) {
      t = e.slice(a);
      break;
    } else {
      let s = e.slice(a, c);
      n.push(s);
      a = c + 1;
      if (e[a - 1] === "\r" && e[a] === `
`) {
        a++;
      }
    }
  }
  return [n, t];
}
var u2e;
var xsn = G(() => {
  u2e = class u2e extends Error {
    constructor(e, n) {
      super(e);
      this.name = "ParseError";
      this.type = n.type;
      this.field = n.field;
      this.value = n.value;
      this.line = n.line;
    }
  };
});
var d2e;
var vsn = G(() => {
  xsn();
  d2e = class d2e extends TransformStream {
    constructor({
      onError: e,
      onRetry: n,
      onComment: t
    } = {}) {
      let a;
      super({
        start(r) {
          a = Isn({
            onEvent: o => {
              r.enqueue(o);
            },
            onError(o) {
              if (e === "terminate") {
                r.error(o);
              } else if (typeof e == "function") {
                e(o);
              }
            },
            onRetry: n,
            onComment: t
          });
        },
        transform(r) {
          a.feed(r);
        }
      });
    }
  };
});
class g2e {
  constructor(e, n) {
    this._url = e;
    this._resourceMetadataUrl = undefined;
    this._requestInit = n?.requestInit;
    this._authProvider = n?.authProvider;
    this._fetch = n?.fetch;
    this._sessionId = n?.sessionId;
    this._reconnectionOptions = n?.reconnectionOptions ?? yct;
  }
  async _authThenStart() {
    var e;
    if (!this._authProvider) {
      throw new c6("No auth provider");
    }
    let n;
    try {
      n = await Ohe(this._authProvider, {
        serverUrl: this._url,
        resourceMetadataUrl: this._resourceMetadataUrl,
        fetchFn: this._fetch
      });
    } catch (t) {
      if ((e = this.onerror) !== null && e !== undefined) {
        e.call(this, t);
      }
      throw t;
    }
    if (n !== "AUTHORIZED") {
      throw new c6();
    }
    return await this._startOrAuthSse({
      resumptionToken: undefined
    });
  }
  async _commonHeaders() {
    let n = {};
    if (this._authProvider) {
      let a = await this._authProvider.tokens();
      if (a) {
        n.Authorization = `Bearer ${a.access_token}`;
      }
    }
    if (this._sessionId) {
      n["mcp-session-id"] = this._sessionId;
    }
    if (this._protocolVersion) {
      n["mcp-protocol-version"] = this._protocolVersion;
    }
    let t = this._normalizeHeaders(this._requestInit?.headers);
    return new Headers({
      ...n,
      ...t
    });
  }
  async _startOrAuthSse(e) {
    var a;
    let {
      resumptionToken: r
    } = e;
    try {
      let o = await this._commonHeaders();
      o.set("Accept", "text/event-stream");
      if (r) {
        o.set("last-event-id", r);
      }
      let c = await (this._fetch ?? fetch)(this._url, {
        method: "GET",
        headers: o,
        signal: this._abortController?.signal
      });
      if (!c.ok) {
        if (c.status === 401 && this._authProvider) {
          return await this._authThenStart();
        }
        if (c.status === 405) {
          return;
        }
        throw new Zhe(c.status, `Failed to open SSE stream: ${c.statusText}`);
      }
      this._handleSseStream(c.body, e, true);
    } catch (o) {
      if ((a = this.onerror) !== null && a !== undefined) {
        a.call(this, o);
      }
      throw o;
    }
  }
  _getNextReconnectionDelay(e) {
    let n = this._reconnectionOptions.initialReconnectionDelay;
    let t = this._reconnectionOptions.reconnectionDelayGrowFactor;
    let a = this._reconnectionOptions.maxReconnectionDelay;
    return Math.min(n * Math.pow(t, e), a);
  }
  _normalizeHeaders(e) {
    if (!e) {
      return {};
    }
    if (e instanceof Headers) {
      return Object.fromEntries(e.entries());
    }
    if (Array.isArray(e)) {
      return Object.fromEntries(e);
    }
    return {
      ...e
    };
  }
  _scheduleReconnection(e, n = 0) {
    var t;
    let a = this._reconnectionOptions.maxRetries;
    if (a > 0 && n >= a) {
      if ((t = this.onerror) !== null && t !== undefined) {
        t.call(this, new Error(`Maximum reconnection attempts (${a}) exceeded.`));
      }
      return;
    }
    let r = this._getNextReconnectionDelay(n);
    setTimeout(() => {
      this._startOrAuthSse(e).catch(o => {
        var c;
        if ((c = this.onerror) !== null && c !== undefined) {
          c.call(this, new Error(`Failed to reconnect SSE stream: ${o instanceof Error ? o.message : String(o)}`));
        }
        this._scheduleReconnection(e, n + 1);
      });
    }, r);
  }
  _handleSseStream(e, n, t) {
    if (!e) {
      return;
    }
    let {
      onresumptiontoken: a,
      replayMessageId: r
    } = n;
    let o;
    (async () => {
      var s;
      var A;
      var l;
      var p;
      try {
        let g = e.pipeThrough(new TextDecoderStream()).pipeThrough(new d2e()).getReader();
        while (true) {
          let {
            value: b,
            done: f
          } = await g.read();
          if (f) {
            break;
          }
          if (b.id) {
            o = b.id;
            if (a !== null && a !== undefined) {
              a(b.id);
            }
          }
          if (!b.event || b.event === "message") {
            try {
              let h = FT.parse(JSON.parse(b.data));
              if (r !== undefined && Cse(h)) {
                h.id = r;
              }
              if ((s = this.onmessage) !== null && s !== undefined) {
                s.call(this, h);
              }
            } catch (h) {
              if ((A = this.onerror) !== null && A !== undefined) {
                A.call(this, h);
              }
            }
          }
        }
      } catch (g) {
        if ((l = this.onerror) !== null && l !== undefined) {
          l.call(this, new Error(`SSE stream disconnected: ${g}`));
        }
        if (t && this._abortController && !this._abortController.signal.aborted) {
          try {
            this._scheduleReconnection({
              resumptionToken: o,
              onresumptiontoken: a,
              replayMessageId: r
            }, 0);
          } catch (b) {
            if ((p = this.onerror) !== null && p !== undefined) {
              p.call(this, new Error(`Failed to reconnect: ${b instanceof Error ? b.message : String(b)}`));
            }
          }
        }
      }
    })();
  }
  async start() {
    if (this._abortController) {
      throw new Error("StreamableHTTPClientTransport already started! If using Client class, note that connect() calls start() automatically.");
    }
    this._abortController = new AbortController();
  }
  async finishAuth(e) {
    if (!this._authProvider) {
      throw new c6("No auth provider");
    }
    if ((await Ohe(this._authProvider, {
      serverUrl: this._url,
      authorizationCode: e,
      resourceMetadataUrl: this._resourceMetadataUrl,
      fetchFn: this._fetch
    })) !== "AUTHORIZED") {
      throw new c6("Failed to authorize");
    }
  }
  async close() {
    var e;
    var n;
    if ((e = this._abortController) !== null && e !== undefined) {
      e.abort();
    }
    if ((n = this.onclose) !== null && n !== undefined) {
      n.call(this);
    }
  }
  async send(e, n) {
    var r;
    var o;
    try {
      let {
        resumptionToken: c,
        onresumptiontoken: s
      } = n || {};
      if (c) {
        this._startOrAuthSse({
          resumptionToken: c,
          replayMessageId: ohe(e) ? e.id : undefined
        }).catch(y => {
          var w;
          if ((w = this.onerror) === null || w === undefined) {
            return undefined;
          } else {
            return w.call(this, y);
          }
        });
        return;
      }
      let A = await this._commonHeaders();
      A.set("content-type", "application/json");
      A.set("accept", "application/json, text/event-stream");
      let l = {
        ...this._requestInit,
        method: "POST",
        headers: A,
        body: JSON.stringify(e),
        signal: this._abortController?.signal
      };
      let p = await (this._fetch ?? fetch)(this._url, l);
      let g = p.headers.get("mcp-session-id");
      if (g) {
        this._sessionId = g;
      }
      if (!p.ok) {
        if (p.status === 401 && this._authProvider) {
          this._resourceMetadataUrl = Esn(p);
          if ((await Ohe(this._authProvider, {
            serverUrl: this._url,
            resourceMetadataUrl: this._resourceMetadataUrl,
            fetchFn: this._fetch
          })) !== "AUTHORIZED") {
            throw new c6();
          }
          return this.send(e);
        }
        let y = await p.text().catch(() => null);
        throw new Error(`Error POSTing to endpoint (HTTP ${p.status}): ${y}`);
      }
      if (p.status === 202) {
        if (Arn(e)) {
          this._startOrAuthSse({
            resumptionToken: undefined
          }).catch(y => {
            var w;
            if ((w = this.onerror) === null || w === undefined) {
              return undefined;
            } else {
              return w.call(this, y);
            }
          });
        }
        return;
      }
      let f = (Array.isArray(e) ? e : [e]).filter(y => "method" in y && "id" in y && y.id !== undefined).length > 0;
      let h = p.headers.get("content-type");
      if (f) {
        if (h === null || h === undefined ? undefined : h.includes("text/event-stream")) {
          this._handleSseStream(p.body, {
            onresumptiontoken: s
          }, false);
        } else if (h === null || h === undefined ? undefined : h.includes("application/json")) {
          let y = await p.json();
          let w = Array.isArray(y) ? y.map(C => FT.parse(C)) : [FT.parse(y)];
          for (let C of w) {
            if ((r = this.onmessage) !== null && r !== undefined) {
              r.call(this, C);
            }
          }
        } else {
          throw new Zhe(-1, `Unexpected content type: ${h}`);
        }
      }
    } catch (c) {
      if ((o = this.onerror) !== null && o !== undefined) {
        o.call(this, c);
      }
      throw c;
    }
  }
  get sessionId() {
    return this._sessionId;
  }
  async terminateSession() {
    var t;
    if (!this._sessionId) {
      return;
    }
    try {
      let a = await this._commonHeaders();
      let r = {
        ...this._requestInit,
        method: "DELETE",
        headers: a,
        signal: this._abortController?.signal
      };
      let o = await (this._fetch ?? fetch)(this._url, r);
      if (!o.ok && o.status !== 405) {
        throw new Zhe(o.status, `Failed to terminate session: ${o.statusText}`);
      }
      this._sessionId = undefined;
    } catch (a) {
      if ((t = this.onerror) !== null && t !== undefined) {
        t.call(this, a);
      }
      throw a;
    }
  }
  setProtocolVersion(e) {
    this._protocolVersion = e;
  }
  get protocolVersion() {
    return this._protocolVersion;
  }
}
var yct;
var Zhe;
var Dsn = G(() => {
  $T();
  Qsn();
  vsn();
  yct = {
    initialReconnectionDelay: 1000,
    maxReconnectionDelay: 30000,
    reconnectionDelayGrowFactor: 1.5,
    maxRetries: 2
  };
  Zhe = class Zhe extends Error {
    constructor(e, n) {
      super(`Streamable HTTP error: ${n}`);
      this.code = e;
    }
  };
});
import { existsSync as wct } from "fs";
import { readFile as Bct } from "fs/promises";
import _ct from "path";
class Fsn {
  ttl;
  state;
  constructor(e = 86400000) {
    this.ttl = e;
  }
  async get(e) {
    if (this.state && this.state.expiresAt > performance.now()) {
      return this.state.value;
    }
    let n = await e();
    this.state = {
      expiresAt: performance.now() + this.ttl,
      value: n
    };
    return n;
  }
}
class Khe {
  basePath;
  constructor(e) {
    this.basePath = e;
  }
  async loadMcpServer(e) {
    let n = $sn.safeParse(e);
    if (n.success) {
      return jT.fromCommand(n.data.command, n.data.args);
    }
    let t = Nsn.safeParse(e);
    if (t.success) {
      return jT.fromStreamableHttp(new URL(t.data.url));
    }
    throw new Error(`Invalid MCP server: ${JSON.stringify(e)}`);
  }
  async load() {
    let e = _ct.join(this.basePath, ".cursor", "mcp.json");
    if (!wct(e)) {
      return new Jhe({});
    }
    let n = await Bct(e, "utf8");
    let t = kct.parse(JSON.parse(n));
    try {
      let a = await Promise.all(Object.entries(t.mcpServers).map(([r, o]) => this.loadMcpServer(o).then(c => [r, c])));
      return new Jhe(Object.fromEntries(a));
    } catch (a) {
      console.error("Error loading MCP config", a);
      throw a;
    }
  }
}
class jT {
  client;
  tools;
  constructor(e) {
    this.client = e;
    this.tools = new Fsn();
  }
  static createClient() {
    return new ZFe({
      name: "mcp-client",
      version: "1.0.0"
    });
  }
  static async fromStreamableHttp(e) {
    let n = new g2e(e);
    let t = this.createClient();
    await t.connect(n);
    return new jT(t);
  }
  static async fromCommand(e, n) {
    let t = new a2e({
      command: e,
      args: n,
      stderr: "ignore"
    });
    let a = this.createClient();
    await a.connect(t);
    return new jT(a);
  }
  async getTools() {
    return this.tools.get(async () => {
      let e = undefined;
      let n = [];
      while (true) {
        let t = await this.client.listTools({
          cursor: e
        });
        n.push(...t.tools.map(a => ({
          ...a,
          inputSchema: a.inputSchema,
          outputSchema: a.outputSchema
        })));
        e = t.nextCursor;
        if (e === undefined) {
          break;
        }
      }
      return n;
    });
  }
  async callTool(e, n) {
    let t = await this.client.callTool({
      name: e,
      arguments: n
    });
    return {
      content: t.content,
      isError: t.error !== undefined
    };
  }
}
class Qse {
  tools;
  constructor(e) {
    this.tools = e;
  }
  async execute(e, n) {
    let t = this.tools[e];
    if (!t) {
      throw new Error(`Tool ${e} not found`);
    }
    return t.execute(n);
  }
  getTools() {
    return Object.entries(this.tools).map(([e, n]) => ({
      ...n.definition,
      name: e
    }));
  }
}
class s6 {
  toolSetPromise;
  constructor(e) {
    this.toolSetPromise = e;
  }
  async getToolSet() {
    try {
      return await this.toolSetPromise;
    } catch (e) {
      return new Qse({});
    }
  }
  async getTools() {
    try {
      return (await this.getToolSet()).getTools();
    } catch (e) {
      return [];
    }
  }
  withTimeout(e) {
    let n = new Promise(t => {
      setTimeout(() => {
        t(new Qse({}));
      }, e);
    });
    return new s6(Promise.race([this.toolSetPromise, n]));
  }
}
class Jhe {
  clients;
  constructor(e) {
    this.clients = e;
  }
  getClient(e) {
    return this.clients[e];
  }
  async getToolSet() {
    let n = (await Promise.all(Object.entries(this.clients).map(([a, r]) => r.getTools().then(o => o.map(c => ({
      ...c,
      clientName: a,
      client: r
    })))))).flat();
    let t = {};
    for (let a of n) {
      t[a.clientName + "-" + a.name] = {
        definition: a,
        execute: async r => {
          return await a.client.callTool(a.name, r);
        }
      };
    }
    return new Qse(t);
  }
  getLazyToolSet() {
    return new s6(this.getToolSet());
  }
}
class Phe {
  toolSet;
  constructor(e) {
    this.toolSet = e;
  }
  async execute(e) {
    let t = await (await this.toolSet.getToolSet()).execute(e.name, Object.fromEntries(Object.entries(e.args).map(([a, r]) => [a, r.toJson()])));
    return new Lu({
      result: {
        case: "success",
        value: new EB({
          result: zo.fromJson(t)
        })
      }
    });
  }
}
var $sn;
var Nsn;
var Cct;
var kct;
var b2e = G(() => {
  Rue();
  qt();
  wcn();
  msn();
  Dsn();
  Kr();
  $sn = $.object({
    command: $.string(),
    args: $.array($.string()),
    env: $.record($.string(), $.string()).optional()
  });
  Nsn = $.object({
    url: $.string(),
    headers: $.record($.string(), $.string()).optional()
  });
  Cct = $.union([$sn, Nsn]);
  kct = $.object({
    mcpServers: $.record($.string(), Cct)
  });
});
import { readFile as Ect, stat as Qct } from "fs/promises";
class The {
  permissionsService;
  constructor(e) {
    this.permissionsService = e;
  }
  async execute(e) {
    let n = e.path;
    let t = wc(n);
    let a = await this.permissionsService.shouldBlockRead(t);
    if (a) {
      let r = "Read blocked by permissions settings";
      switch (a.type) {
        case "permissionsConfig":
          r = "Read blocked by permissions settings";
          break;
        case "cursorIgnore":
          r = "Read blocked by cursor ignore";
          break;
      }
      return new wA({
        result: {
          case: "error",
          value: new Mu({
            path: t,
            error: r
          })
        }
      });
    }
    try {
      let r = await Qct(t);
      if (r.isDirectory()) {
        return new wA({
          result: {
            case: "error",
            value: new Mu({
              path: t,
              error: "Path is a directory, not a file"
            })
          }
        });
      }
      if (!r.isFile()) {
        return new wA({
          result: {
            case: "error",
            value: new Mu({
              path: t,
              error: "Path is neither a file nor a directory"
            })
          }
        });
      }
      let o = await Ect(t, "utf-8");
      let s = o.split(`
`).length;
      return new wA({
        result: {
          case: "success",
          value: new LB({
            path: t,
            content: o,
            totalLines: s,
            fileSize: BigInt(r.size)
          })
        }
      });
    } catch (r) {
      let o = r;
      if (o.code === "ENOENT") {
        return new wA({
          result: {
            case: "fileNotFound",
            value: new MB({
              path: t
            })
          }
        });
      }
      if (o.code === "EACCES") {
        return new wA({
          result: {
            case: "permissionDenied",
            value: new qB({
              path: t
            })
          }
        });
      }
      return new wA({
        result: {
          case: "error",
          value: new Mu({
            path: t,
            error: o instanceof Error ? o.message : "Unknown error occurred"
          })
        }
      });
    }
  }
}
var f2e = G(() => {
  Yue();
  Ey();
});
var h2e = (e, n, t) => {
  let a = e instanceof RegExp ? Gsn(e, t) : e;
  let r = n instanceof RegExp ? Gsn(n, t) : n;
  let o = a !== null && r != null && Ict(a, r, t);
  return o && {
    start: o[0],
    end: o[1],
    pre: t.slice(0, o[0]),
    body: t.slice(o[0] + a.length, o[1]),
    post: t.slice(o[1] + r.length)
  };
};
var Gsn = (e, n) => {
  let t = n.match(e);
  if (t) {
    return t[0];
  } else {
    return null;
  }
};
var Ict = (e, n, t) => {
  let a;
  let r;
  let o;
  let c = undefined;
  let s;
  let A = t.indexOf(e);
  let l = t.indexOf(n, A + 1);
  let p = A;
  if (A >= 0 && l > 0) {
    if (e === n) {
      return [A, l];
    }
    a = [];
    o = t.length;
    while (p >= 0 && !s) {
      if (p === A) {
        a.push(p);
        A = t.indexOf(e, p + 1);
      } else if (a.length === 1) {
        let g = a.pop();
        if (g !== undefined) {
          s = [g, l];
        }
      } else {
        r = a.pop();
        if (r !== undefined && r < o) {
          o = r;
          c = l;
        }
        l = t.indexOf(n, p + 1);
      }
      p = A < l && A >= 0 ? A : l;
    }
    if (a.length && c !== undefined) {
      s = [o, c];
    }
  }
  return s;
};
function y2e(e) {
  if (!isNaN(e)) {
    return parseInt(e, 10);
  } else {
    return e.charCodeAt(0);
  }
}
function jct(e) {
  return e.replace(Nct, Lsn).replace(Gct, Msn).replace(Lct, w2e).replace(Mct, qsn).replace(qct, jsn);
}
function Uct(e) {
  return e.replace(xct, "\\").replace(vct, "{").replace(Dct, "}").replace(Fct, ",").replace($ct, ".");
}
function Usn(e) {
  if (!e) {
    return [""];
  }
  let n = [];
  let t = h2e("{", "}", e);
  if (!t) {
    return e.split(",");
  }
  let {
    pre: a,
    body: r,
    post: o
  } = t;
  let c = a.split(",");
  c[c.length - 1] += "{" + r + "}";
  let s = Usn(o);
  if (o.length) {
    c[c.length - 1] += s.shift();
    c.push.apply(c, s);
  }
  n.push.apply(n, c);
  return n;
}
function Ssn(e) {
  if (!e) {
    return [];
  }
  if (e.slice(0, 2) === "{}") {
    e = "\\{\\}" + e.slice(2);
  }
  return Ise(jct(e), true).map(Uct);
}
function Sct(e) {
  return "{" + e + "}";
}
function zct(e) {
  return /^-?0\d/.test(e);
}
function Rct(e, n) {
  return e <= n;
}
function Hct(e, n) {
  return e >= n;
}
function Ise(e, n) {
  let t = [];
  let a = h2e("{", "}", e);
  if (!a) {
    return [e];
  }
  let r = a.pre;
  let o = a.post.length ? Ise(a.post, false) : [""];
  if (/\$$/.test(a.pre)) {
    for (let c = 0; c < o.length; c++) {
      let s = r + "{" + a.body + "}" + o[c];
      t.push(s);
    }
  } else {
    let c = /^-?\d+\.\.-?\d+(?:\.\.-?\d+)?$/.test(a.body);
    let s = /^[a-zA-Z]\.\.[a-zA-Z](?:\.\.-?\d+)?$/.test(a.body);
    let A = c || s;
    let l = a.body.indexOf(",") >= 0;
    if (!A && !l) {
      if (a.post.match(/,(?!,).*\}/)) {
        e = a.pre + "{" + a.body + w2e + a.post;
        return Ise(e);
      }
      return [e];
    }
    let p;
    if (A) {
      p = a.body.split(/\.\./);
    } else {
      p = Usn(a.body);
      if (p.length === 1 && p[0] !== undefined) {
        p = Ise(p[0], false).map(Sct);
        if (p.length === 1) {
          return o.map(b => a.pre + p[0] + b);
        }
      }
    }
    let g;
    if (A && p[0] !== undefined && p[1] !== undefined) {
      let b = y2e(p[0]);
      let f = y2e(p[1]);
      let h = Math.max(p[0].length, p[1].length);
      let y = p.length === 3 && p[2] !== undefined ? Math.abs(y2e(p[2])) : 1;
      let w = Rct;
      if (f < b) {
        y *= -1;
        w = Hct;
      }
      let Q = p.some(zct);
      g = [];
      for (let I = b; w(I, f); I += y) {
        let M;
        if (s) {
          M = String.fromCharCode(I);
          if (M === "\\") {
            M = "";
          }
        } else {
          M = String(I);
          if (Q) {
            let v = h - M.length;
            if (v > 0) {
              let F = new Array(v + 1).join("0");
              if (I < 0) {
                M = "-" + F + M.slice(1);
              } else {
                M = F + M;
              }
            }
          }
        }
        g.push(M);
      }
    } else {
      g = [];
      for (let b = 0; b < p.length; b++) {
        g.push.apply(g, Ise(p[b], false));
      }
    }
    for (let b = 0; b < g.length; b++) {
      for (let f = 0; f < o.length; f++) {
        let h = r + g[b] + o[f];
        if (!n || A || h) {
          t.push(h);
        }
      }
    }
  }
  return t;
}
var Lsn;
var Msn;
var w2e;
var qsn;
var jsn;
var xct;
var vct;
var Dct;
var Fct;
var $ct;
var Nct;
var Gct;
var Lct;
var Mct;
var qct;
var zsn = G(() => {
  Lsn = "\0SLASH" + Math.random() + "\0";
  Msn = "\0OPEN" + Math.random() + "\0";
  w2e = "\0CLOSE" + Math.random() + "\0";
  qsn = "\0COMMA" + Math.random() + "\0";
  jsn = "\0PERIOD" + Math.random() + "\0";
  xct = new RegExp(Lsn, "g");
  vct = new RegExp(Msn, "g");
  Dct = new RegExp(w2e, "g");
  Fct = new RegExp(qsn, "g");
  $ct = new RegExp(jsn, "g");
  Nct = /\\\\/g;
  Gct = /\\{/g;
  Lct = /\\}/g;
  Mct = /\\,/g;
  qct = /\\./g;
});
var xse = e => {
  if (typeof e !== "string") {
    throw new TypeError("invalid pattern");
  }
  if (e.length > 65536) {
    throw new TypeError("pattern is too long");
  }
};
var Yct;
var vse = e => e.replace(/[[\]\\-]/g, "\\$&");
var Oct = e => e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
var Rsn = e => e.join("");
var Hsn = (e, n) => {
  let t = n;
  if (e.charAt(t) !== "[") {
    throw new Error("not in a brace expression");
  }
  let a = [];
  let r = [];
  let o = t + 1;
  let c = false;
  let s = false;
  let A = false;
  let l = false;
  let p = t;
  let g = "";
  e: while (o < e.length) {
    let y = e.charAt(o);
    if ((y === "!" || y === "^") && o === t + 1) {
      l = true;
      o++;
      continue;
    }
    if (y === "]" && c && !A) {
      p = o + 1;
      break;
    }
    c = true;
    if (y === "\\") {
      if (!A) {
        A = true;
        o++;
        continue;
      }
    }
    if (y === "[" && !A) {
      for (let [w, [C, Q, I]] of Object.entries(Yct)) {
        if (e.startsWith(w, o)) {
          if (g) {
            return ["$.", false, e.length - t, true];
          }
          o += w.length;
          if (I) {
            r.push(C);
          } else {
            a.push(C);
          }
          s = s || Q;
          continue e;
        }
      }
    }
    A = false;
    if (g) {
      if (y > g) {
        a.push(vse(g) + "-" + vse(y));
      } else if (y === g) {
        a.push(vse(y));
      }
      g = "";
      o++;
      continue;
    }
    if (e.startsWith("-]", o + 1)) {
      a.push(vse(y + "-"));
      o += 2;
      continue;
    }
    if (e.startsWith("-", o + 1)) {
      g = y;
      o += 2;
      continue;
    }
    a.push(vse(y));
    o++;
  }
  if (p < o) {
    return ["", false, 0, false];
  }
  if (!a.length && !r.length) {
    return ["$.", false, e.length - t, true];
  }
  if (r.length === 0 && a.length === 1 && /^\\?.$/.test(a[0]) && !l) {
    let y = a[0].length === 2 ? a[0].slice(-1) : a[0];
    return [Oct(y), false, p - t, false];
  }
  let b = "[" + (l ? "^" : "") + Rsn(a) + "]";
  let f = "[" + (l ? "" : "^") + Rsn(r) + "]";
  return [a.length && r.length ? "(" + b + "|" + f + ")" : a.length ? b : f, s, p - t, true];
};
var Ysn = G(() => {
  Yct = {
    "[:alnum:]": ["\\p{L}\\p{Nl}\\p{Nd}", true],
    "[:alpha:]": ["\\p{L}\\p{Nl}", true],
    "[:ascii:]": ["\\x00-\\x7f", false],
    "[:blank:]": ["\\p{Zs}\\t", true],
    "[:cntrl:]": ["\\p{Cc}", true],
    "[:digit:]": ["\\p{Nd}", true],
    "[:graph:]": ["\\p{Z}\\p{C}", true, true],
    "[:lower:]": ["\\p{Ll}", true],
    "[:print:]": ["\\p{C}", true],
    "[:punct:]": ["\\p{P}", true],
    "[:space:]": ["\\p{Z}\\t\\r\\n\\v\\f", true],
    "[:upper:]": ["\\p{Lu}", true],
    "[:word:]": ["\\p{L}\\p{Nl}\\p{Nd}\\p{Pc}", true],
    "[:xdigit:]": ["A-Fa-f0-9", false]
  };
});
var Ad = (e, {
  windowsPathsNoEscape: n = false
} = {}) => {
  if (n) {
    return e.replace(/\[([^\/\\])\]/g, "$1");
  } else {
    return e.replace(/((?!\\).|^)\[([^\/\\])\]/g, "$1$2").replace(/\\([^\/])/g, "$1");
  }
};
class ks {
  type;
  #e;
  #n;
  #t = false;
  #a = [];
  #r;
  #i;
  #A;
  #o = false;
  #c;
  #p;
  #m = false;
  constructor(e, n, t = {}) {
    this.type = e;
    if (e) {
      this.#n = true;
    }
    this.#r = n;
    this.#e = this.#r ? this.#r.#e : this;
    this.#c = this.#e === this ? t : this.#e.#c;
    this.#A = this.#e === this ? [] : this.#e.#A;
    if (e === "!" && !this.#e.#o) {
      this.#A.push(this);
    }
    this.#i = this.#r ? this.#r.#a.length : 0;
  }
  get hasMagic() {
    if (this.#n !== undefined) {
      return this.#n;
    }
    for (let e of this.#a) {
      if (typeof e === "string") {
        continue;
      }
      if (e.type || e.hasMagic) {
        return this.#n = true;
      }
    }
    return this.#n;
  }
  toString() {
    if (this.#p !== undefined) {
      return this.#p;
    }
    if (!this.type) {
      return this.#p = this.#a.map(e => String(e)).join("");
    } else {
      return this.#p = this.type + "(" + this.#a.map(e => String(e)).join("|") + ")";
    }
  }
  #s() {
    if (this !== this.#e) {
      throw new Error("should only call on root");
    }
    if (this.#o) {
      return this;
    }
    this.toString();
    this.#o = true;
    let e;
    while (e = this.#A.pop()) {
      if (e.type !== "!") {
        continue;
      }
      let n = e;
      let t = n.#r;
      while (t) {
        for (let a = n.#i + 1; !t.type && a < t.#a.length; a++) {
          for (let r of e.#a) {
            if (typeof r === "string") {
              throw new Error("string part in extglob AST??");
            }
            r.copyIn(t.#a[a]);
          }
        }
        n = t;
        t = n.#r;
      }
    }
    return this;
  }
  push(...e) {
    for (let n of e) {
      if (n === "") {
        continue;
      }
      if (typeof n !== "string" && (!(n instanceof ks) || n.#r !== this)) {
        throw new Error("invalid part: " + n);
      }
      this.#a.push(n);
    }
  }
  toJSON() {
    let e = this.type === null ? this.#a.slice().map(n => typeof n === "string" ? n : n.toJSON()) : [this.type, ...this.#a.map(n => n.toJSON())];
    if (this.isStart() && !this.type) {
      e.unshift([]);
    }
    if (this.isEnd() && (this === this.#e || this.#e.#o && this.#r?.type === "!")) {
      e.push({});
    }
    return e;
  }
  isStart() {
    if (this.#e === this) {
      return true;
    }
    if (!this.#r?.isStart()) {
      return false;
    }
    if (this.#i === 0) {
      return true;
    }
    let e = this.#r;
    for (let n = 0; n < this.#i; n++) {
      let t = e.#a[n];
      if (!(t instanceof ks) || t.type !== "!") {
        return false;
      }
    }
    return true;
  }
  isEnd() {
    if (this.#e === this) {
      return true;
    }
    if (this.#r?.type === "!") {
      return true;
    }
    if (!this.#r?.isEnd()) {
      return false;
    }
    if (!this.type) {
      return this.#r?.isEnd();
    }
    let e = this.#r ? this.#r.#a.length : 0;
    return this.#i === e - 1;
  }
  copyIn(e) {
    if (typeof e === "string") {
      this.push(e);
    } else {
      this.push(e.clone(this));
    }
  }
  clone(e) {
    let n = new ks(this.type, e);
    for (let t of this.#a) {
      n.copyIn(t);
    }
    return n;
  }
  static #u(e, n, t, a) {
    let r = false;
    let o = false;
    let c = -1;
    let s = false;
    if (n.type === null) {
      let b = t;
      let f = "";
      while (b < e.length) {
        let h = e.charAt(b++);
        if (r || h === "\\") {
          r = !r;
          f += h;
          continue;
        }
        if (o) {
          if (b === c + 1) {
            if (h === "^" || h === "!") {
              s = true;
            }
          } else if (h === "]" && (b !== c + 2 || !s)) {
            o = false;
          }
          f += h;
          continue;
        } else if (h === "[") {
          o = true;
          c = b;
          s = false;
          f += h;
          continue;
        }
        if (!a.noext && Osn(h) && e.charAt(b) === "(") {
          n.push(f);
          f = "";
          let y = new ks(h, n);
          b = ks.#u(e, y, b, a);
          n.push(y);
          continue;
        }
        f += h;
      }
      n.push(f);
      return b;
    }
    let A = t + 1;
    let l = new ks(null, n);
    let p = [];
    let g = "";
    while (A < e.length) {
      let b = e.charAt(A++);
      if (r || b === "\\") {
        r = !r;
        g += b;
        continue;
      }
      if (o) {
        if (A === c + 1) {
          if (b === "^" || b === "!") {
            s = true;
          }
        } else if (b === "]" && (A !== c + 2 || !s)) {
          o = false;
        }
        g += b;
        continue;
      } else if (b === "[") {
        o = true;
        c = A;
        s = false;
        g += b;
        continue;
      }
      if (Osn(b) && e.charAt(A) === "(") {
        l.push(g);
        g = "";
        let f = new ks(b, l);
        l.push(f);
        A = ks.#u(e, f, A, a);
        continue;
      }
      if (b === "|") {
        l.push(g);
        g = "";
        p.push(l);
        l = new ks(null, n);
        continue;
      }
      if (b === ")") {
        if (g === "" && n.#a.length === 0) {
          n.#m = true;
        }
        l.push(g);
        g = "";
        n.push(...p, l);
        return A;
      }
      g += b;
    }
    n.type = null;
    n.#n = undefined;
    n.#a = [e.substring(t - 1)];
    return A;
  }
  static fromGlob(e, n = {}) {
    let t = new ks(null, undefined, n);
    ks.#u(e, t, 0, n);
    return t;
  }
  toMMPattern() {
    if (this !== this.#e) {
      return this.#e.toMMPattern();
    }
    let e = this.toString();
    let [n, t, a, r] = this.toRegExpSource();
    if (!a && !this.#n && (!this.#c.nocase || !!this.#c.nocaseMagicOnly || e.toUpperCase() === e.toLowerCase())) {
      return t;
    }
    let c = (this.#c.nocase ? "i" : "") + (r ? "u" : "");
    return Object.assign(new RegExp(`^${n}$`, c), {
      _src: n,
      _glob: e
    });
  }
  get options() {
    return this.#c;
  }
  toRegExpSource(e) {
    let n = e ?? !!this.#c.dot;
    if (this.#e === this) {
      this.#s();
    }
    if (!this.type) {
      let s = this.isStart() && this.isEnd();
      let A = this.#a.map(b => {
        let [f, h, y, w] = typeof b === "string" ? ks.#b(b, this.#n, s) : b.toRegExpSource(e);
        this.#n = this.#n || y;
        this.#t = this.#t || w;
        return f;
      }).join("");
      let l = "";
      if (this.isStart()) {
        if (typeof this.#a[0] === "string") {
          if (this.#a.length !== 1 || !Pct.has(this.#a[0])) {
            let f = Kct;
            let h = n && f.has(A.charAt(0)) || A.startsWith("\\.") && f.has(A.charAt(2)) || A.startsWith("\\.\\.") && f.has(A.charAt(4));
            let y = !n && !e && f.has(A.charAt(0));
            l = h ? Jct : y ? Whe : "";
          }
        }
      }
      let p = "";
      if (this.isEnd() && this.#e.#o && this.#r?.type === "!") {
        p = "(?:$|\\/)";
      }
      return [l + A + p, Ad(A), this.#n = !!this.#n, this.#t];
    }
    let t = this.type === "*" || this.type === "+";
    let a = this.type === "!" ? "(?:(?!(?:" : "(?:";
    let r = this.#g(n);
    if (this.isStart() && this.isEnd() && !r && this.type !== "!") {
      let s = this.toString();
      this.#a = [s];
      this.type = null;
      this.#n = undefined;
      return [s, Ad(this.toString()), false, false];
    }
    let o = !t || e || n || !Whe ? "" : this.#g(true);
    if (o === r) {
      o = "";
    }
    if (o) {
      r = `(?:${r})(?:${o})*?`;
    }
    let c = "";
    if (this.type === "!" && this.#m) {
      c = (this.isStart() && !n ? Whe : "") + Jsn;
    } else {
      let s = this.type === "!" ? "))" + (this.isStart() && !n && !e ? Whe : "") + Zsn + ")" : this.type === "@" ? ")" : this.type === "?" ? ")?" : this.type === "+" && o ? ")" : this.type === "*" && o ? ")?" : `)${this.type}`;
      c = a + r + s;
    }
    return [c, Ad(r), this.#n = !!this.#n, this.#t];
  }
  #g(e) {
    return this.#a.map(n => {
      if (typeof n === "string") {
        throw new Error("string type in extglob ast??");
      }
      let [t, a, r, o] = n.toRegExpSource(e);
      this.#t = this.#t || o;
      return t;
    }).filter(n => !this.isStart() || !this.isEnd() || !!n).join("|");
  }
  static #b(e, n, t = false) {
    let a = false;
    let r = "";
    let o = false;
    for (let c = 0; c < e.length; c++) {
      let s = e.charAt(c);
      if (a) {
        a = false;
        r += (Tct.has(s) ? "\\" : "") + s;
        continue;
      }
      if (s === "\\") {
        if (c === e.length - 1) {
          r += "\\\\";
        } else {
          a = true;
        }
        continue;
      }
      if (s === "[") {
        let [A, l, p, g] = Hsn(e, c);
        if (p) {
          r += A;
          o = o || l;
          c += p - 1;
          n = n || g;
          continue;
        }
      }
      if (s === "*") {
        if (t && e === "*") {
          r += Jsn;
        } else {
          r += Zsn;
        }
        n = true;
        continue;
      }
      if (s === "?") {
        r += B2e;
        n = true;
        continue;
      }
      r += Wct(s);
    }
    return [r, Ad(e), !!n, o];
  }
}
var Zct;
var Osn = e => Zct.has(e);
var Jct = "(?!(?:^|/)\\.\\.?(?:$|/))";
var Whe = "(?!\\.)";
var Kct;
var Pct;
var Tct;
var Wct = e => e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
var B2e = "[^/]";
var Zsn;
var Jsn;
var _2e = G(() => {
  Ysn();
  Zct = new Set(["!", "?", "+", "*", "@"]);
  Kct = new Set(["[", "."]);
  Pct = new Set(["..", "."]);
  Tct = new Set("().*{}+?[]^$\\!");
  Zsn = B2e + "*?";
  Jsn = B2e + "+?";
});
var UT = (e, {
  windowsPathsNoEscape: n = false
} = {}) => {
  if (n) {
    return e.replace(/[?*()[\]]/g, "[$&]");
  } else {
    return e.replace(/[?*()[\]\\]/g, "\\$&");
  }
};
class Nm {
  options;
  set;
  pattern;
  windowsPathsNoEscape;
  nonegate;
  negate;
  comment;
  empty;
  preserveMultipleSlashes;
  partial;
  globSet;
  globParts;
  nocase;
  isWindows;
  platform;
  windowsNoMagicRoot;
  regexp;
  constructor(e, n = {}) {
    xse(e);
    n = n || {};
    this.options = n;
    this.pattern = e;
    this.platform = n.platform || Xsn;
    this.isWindows = this.platform === "win32";
    this.windowsPathsNoEscape = !!n.windowsPathsNoEscape || n.allowWindowsEscape === false;
    if (this.windowsPathsNoEscape) {
      this.pattern = this.pattern.replace(/\\/g, "/");
    }
    this.preserveMultipleSlashes = !!n.preserveMultipleSlashes;
    this.regexp = null;
    this.negate = false;
    this.nonegate = !!n.nonegate;
    this.comment = false;
    this.empty = false;
    this.partial = !!n.partial;
    this.nocase = !!this.options.nocase;
    this.windowsNoMagicRoot = n.windowsNoMagicRoot !== undefined ? n.windowsNoMagicRoot : !!this.isWindows && !!this.nocase;
    this.globSet = [];
    this.globParts = [];
    this.set = [];
    this.make();
  }
  hasMagic() {
    if (this.options.magicalBraces && this.set.length > 1) {
      return true;
    }
    for (let e of this.set) {
      for (let n of e) {
        if (typeof n !== "string") {
          return true;
        }
      }
    }
    return false;
  }
  debug(...e) {}
  make() {
    let e = this.pattern;
    let n = this.options;
    if (!n.nocomment && e.charAt(0) === "#") {
      this.comment = true;
      return;
    }
    if (!e) {
      this.empty = true;
      return;
    }
    this.parseNegate();
    this.globSet = [...new Set(this.braceExpand())];
    if (n.debug) {
      this.debug = (...r) => console.error(...r);
    }
    this.debug(this.pattern, this.globSet);
    let t = this.globSet.map(r => this.slashSplit(r));
    this.globParts = this.preprocess(t);
    this.debug(this.pattern, this.globParts);
    let a = this.globParts.map((r, o, c) => {
      if (this.isWindows && this.windowsNoMagicRoot) {
        let s = r[0] === "" && r[1] === "" && (r[2] === "?" || !Psn.test(r[2])) && !Psn.test(r[3]);
        let A = /^[a-z]:/i.test(r[0]);
        if (s) {
          return [...r.slice(0, 4), ...r.slice(4).map(l => this.parse(l))];
        } else if (A) {
          return [r[0], ...r.slice(1).map(l => this.parse(l))];
        }
      }
      return r.map(s => this.parse(s));
    });
    this.debug(this.pattern, a);
    this.set = a.filter(r => r.indexOf(false) === -1);
    if (this.isWindows) {
      for (let r = 0; r < this.set.length; r++) {
        let o = this.set[r];
        if (o[0] === "" && o[1] === "" && this.globParts[r][2] === "?" && typeof o[3] === "string" && /^[a-z]:$/i.test(o[3])) {
          o[2] = "?";
        }
      }
    }
    this.debug(this.pattern, this.set);
  }
  preprocess(e) {
    if (this.options.noglobstar) {
      for (let t = 0; t < e.length; t++) {
        for (let a = 0; a < e[t].length; a++) {
          if (e[t][a] === "**") {
            e[t][a] = "*";
          }
        }
      }
    }
    let {
      optimizationLevel: n = 1
    } = this.options;
    if (n >= 2) {
      e = this.firstPhasePreProcess(e);
      e = this.secondPhasePreProcess(e);
    } else if (n >= 1) {
      e = this.levelOneOptimize(e);
    } else {
      e = this.adjascentGlobstarOptimize(e);
    }
    return e;
  }
  adjascentGlobstarOptimize(e) {
    return e.map(n => {
      let t = -1;
      while ((t = n.indexOf("**", t + 1)) !== -1) {
        let a = t;
        while (n[a + 1] === "**") {
          a++;
        }
        if (a !== t) {
          n.splice(t, a - t);
        }
      }
      return n;
    });
  }
  levelOneOptimize(e) {
    return e.map(n => {
      n = n.reduce((t, a) => {
        let r = t[t.length - 1];
        if (a === "**" && r === "**") {
          return t;
        }
        if (a === "..") {
          if (r && r !== ".." && r !== "." && r !== "**") {
            t.pop();
            return t;
          }
        }
        t.push(a);
        return t;
      }, []);
      if (n.length === 0) {
        return [""];
      } else {
        return n;
      }
    });
  }
  levelTwoFileOptimize(e) {
    if (!Array.isArray(e)) {
      e = this.slashSplit(e);
    }
    let n = false;
    do {
      n = false;
      if (!this.preserveMultipleSlashes) {
        for (let a = 1; a < e.length - 1; a++) {
          let r = e[a];
          if (a === 1 && r === "" && e[0] === "") {
            continue;
          }
          if (r === "." || r === "") {
            n = true;
            e.splice(a, 1);
            a--;
          }
        }
        if (e[0] === "." && e.length === 2 && (e[1] === "." || e[1] === "")) {
          n = true;
          e.pop();
        }
      }
      let t = 0;
      while ((t = e.indexOf("..", t + 1)) !== -1) {
        let a = e[t - 1];
        if (a && a !== "." && a !== ".." && a !== "**") {
          n = true;
          e.splice(t - 1, 2);
          t -= 2;
        }
      }
    } while (n);
    if (e.length === 0) {
      return [""];
    } else {
      return e;
    }
  }
  firstPhasePreProcess(e) {
    let n = false;
    do {
      n = false;
      for (let t of e) {
        let a = -1;
        while ((a = t.indexOf("**", a + 1)) !== -1) {
          let o = a;
          while (t[o + 1] === "**") {
            o++;
          }
          if (o > a) {
            t.splice(a + 1, o - a);
          }
          let c = t[a + 1];
          let s = t[a + 2];
          let A = t[a + 3];
          if (c !== "..") {
            continue;
          }
          if (!s || s === "." || s === ".." || !A || A === "." || A === "..") {
            continue;
          }
          n = true;
          t.splice(a, 1);
          let l = t.slice(0);
          l[a] = "**";
          e.push(l);
          a--;
        }
        if (!this.preserveMultipleSlashes) {
          for (let o = 1; o < t.length - 1; o++) {
            let c = t[o];
            if (o === 1 && c === "" && t[0] === "") {
              continue;
            }
            if (c === "." || c === "") {
              n = true;
              t.splice(o, 1);
              o--;
            }
          }
          if (t[0] === "." && t.length === 2 && (t[1] === "." || t[1] === "")) {
            n = true;
            t.pop();
          }
        }
        let r = 0;
        while ((r = t.indexOf("..", r + 1)) !== -1) {
          let o = t[r - 1];
          if (o && o !== "." && o !== ".." && o !== "**") {
            n = true;
            let s = r === 1 && t[r + 1] === "**" ? ["."] : [];
            t.splice(r - 1, 2, ...s);
            if (t.length === 0) {
              t.push("");
            }
            r -= 2;
          }
        }
      }
    } while (n);
    return e;
  }
  secondPhasePreProcess(e) {
    for (let n = 0; n < e.length - 1; n++) {
      for (let t = n + 1; t < e.length; t++) {
        let a = this.partsMatch(e[n], e[t], !this.preserveMultipleSlashes);
        if (a) {
          e[n] = [];
          e[t] = a;
          break;
        }
      }
    }
    return e.filter(n => n.length);
  }
  partsMatch(e, n, t = false) {
    let a = 0;
    let r = 0;
    let o = [];
    let c = "";
    while (a < e.length && r < n.length) {
      if (e[a] === n[r]) {
        o.push(c === "b" ? n[r] : e[a]);
        a++;
        r++;
      } else if (t && e[a] === "**" && n[r] === e[a + 1]) {
        o.push(e[a]);
        a++;
      } else if (t && n[r] === "**" && e[a] === n[r + 1]) {
        o.push(n[r]);
        r++;
      } else if (e[a] === "*" && n[r] && (this.options.dot || !n[r].startsWith(".")) && n[r] !== "**") {
        if (c === "b") {
          return false;
        }
        c = "a";
        o.push(e[a]);
        a++;
        r++;
      } else if (n[r] === "*" && e[a] && (this.options.dot || !e[a].startsWith(".")) && e[a] !== "**") {
        if (c === "a") {
          return false;
        }
        c = "b";
        o.push(n[r]);
        a++;
        r++;
      } else {
        return false;
      }
    }
    return e.length === n.length && o;
  }
  parseNegate() {
    if (this.nonegate) {
      return;
    }
    let e = this.pattern;
    let n = false;
    let t = 0;
    for (let a = 0; a < e.length && e.charAt(a) === "!"; a++) {
      n = !n;
      t++;
    }
    if (t) {
      this.pattern = e.slice(t);
    }
    this.negate = n;
  }
  matchOne(e, n, t = false) {
    let a = this.options;
    if (this.isWindows) {
      let h = typeof e[0] === "string" && /^[a-z]:$/i.test(e[0]);
      let y = !h && e[0] === "" && e[1] === "" && e[2] === "?" && /^[a-z]:$/i.test(e[3]);
      let w = typeof n[0] === "string" && /^[a-z]:$/i.test(n[0]);
      let C = !w && n[0] === "" && n[1] === "" && n[2] === "?" && typeof n[3] === "string" && /^[a-z]:$/i.test(n[3]);
      let Q = y ? 3 : h ? 0 : undefined;
      let I = C ? 3 : w ? 0 : undefined;
      if (typeof Q === "number" && typeof I === "number") {
        let [M, v] = [e[Q], n[I]];
        if (M.toLowerCase() === v.toLowerCase()) {
          n[I] = M;
          if (I > Q) {
            n = n.slice(I);
          } else if (Q > I) {
            e = e.slice(Q);
          }
        }
      }
    }
    let {
      optimizationLevel: r = 1
    } = this.options;
    if (r >= 2) {
      e = this.levelTwoFileOptimize(e);
    }
    this.debug("matchOne", this, {
      file: e,
      pattern: n
    });
    this.debug("matchOne", e.length, n.length);
    for (var o = 0, c = 0, s = e.length, A = n.length; o < s && c < A; o++, c++) {
      this.debug("matchOne loop");
      var l = n[c];
      var p = e[o];
      this.debug(n, l, p);
      if (l === false) {
        return false;
      }
      if (l === Es) {
        this.debug("GLOBSTAR", [n, l, p]);
        var g = o;
        var b = c + 1;
        if (b === A) {
          this.debug("** at the end");
          for (; o < s; o++) {
            if (e[o] === "." || e[o] === ".." || !a.dot && e[o].charAt(0) === ".") {
              return false;
            }
          }
          return true;
        }
        while (g < s) {
          var f = e[g];
          this.debug(`
globstar while`, e, g, n, b, f);
          if (this.matchOne(e.slice(g), n.slice(b), t)) {
            this.debug("globstar found match!", g, s, f);
            return true;
          } else {
            if (f === "." || f === ".." || !a.dot && f.charAt(0) === ".") {
              this.debug("dot detected!", e, g, n, b);
              break;
            }
            this.debug("globstar swallow a segment, and continue");
            g++;
          }
        }
        if (t) {
          this.debug(`
>>> no match, partial?`, e, g, n, b);
          if (g === s) {
            return true;
          }
        }
        return false;
      }
      let h;
      if (typeof l === "string") {
        h = p === l;
        this.debug("string match", l, p, h);
      } else {
        h = l.test(p);
        this.debug("pattern match", l, p, h);
      }
      if (!h) {
        return false;
      }
    }
    if (o === s && c === A) {
      return true;
    } else if (o === s) {
      return t;
    } else if (c === A) {
      return o === s - 1 && e[o] === "";
    } else {
      throw new Error("wtf?");
    }
  }
  braceExpand() {
    return Vsn(this.pattern, this.options);
  }
  parse(e) {
    xse(e);
    let n = this.options;
    if (e === "**") {
      return Es;
    }
    if (e === "") {
      return "";
    }
    let t;
    let a = null;
    if (t = e.match(sst)) {
      a = n.dot ? lst : Ast;
    } else if (t = e.match(Xct)) {
      a = (n.nocase ? n.dot ? tst : nst : n.dot ? est : Vct)(t[1]);
    } else if (t = e.match(pst)) {
      a = (n.nocase ? n.dot ? ust : mst : n.dot ? dst : gst)(t);
    } else if (t = e.match(ast)) {
      a = n.dot ? rst : ist;
    } else if (t = e.match(ost)) {
      a = cst;
    }
    let r = ks.fromGlob(e, this.options).toMMPattern();
    if (a && typeof r === "object") {
      Reflect.defineProperty(r, "test", {
        value: a
      });
    }
    return r;
  }
  makeRe() {
    if (this.regexp || this.regexp === false) {
      return this.regexp;
    }
    let e = this.set;
    if (!e.length) {
      this.regexp = false;
      return this.regexp;
    }
    let n = this.options;
    let t = n.noglobstar ? hst : n.dot ? yst : wst;
    let a = new Set(n.nocase ? ["i"] : []);
    let r = e.map(s => {
      let A = s.map(l => {
        if (l instanceof RegExp) {
          for (let p of l.flags.split("")) {
            a.add(p);
          }
        }
        if (typeof l === "string") {
          return Est(l);
        } else if (l === Es) {
          return Es;
        } else {
          return l._src;
        }
      });
      A.forEach((l, p) => {
        let g = A[p + 1];
        let b = A[p - 1];
        if (l !== Es || b === Es) {
          return;
        }
        if (b === undefined) {
          if (g !== undefined && g !== Es) {
            A[p + 1] = "(?:\\/|" + t + "\\/)?" + g;
          } else {
            A[p] = t;
          }
        } else if (g === undefined) {
          A[p - 1] = b + "(?:\\/|" + t + ")?";
        } else if (g !== Es) {
          A[p - 1] = b + "(?:\\/|\\/" + t + "\\/)" + g;
          A[p + 1] = Es;
        }
      });
      return A.filter(l => l !== Es).join("/");
    }).join("|");
    let [o, c] = e.length > 1 ? ["(?:", ")"] : ["", ""];
    r = "^" + o + r + c + "$";
    if (this.negate) {
      r = "^(?!" + r + ").+$";
    }
    try {
      this.regexp = new RegExp(r, [...a].join(""));
    } catch (s) {
      this.regexp = false;
    }
    return this.regexp;
  }
  slashSplit(e) {
    if (this.preserveMultipleSlashes) {
      return e.split("/");
    } else if (this.isWindows && /^\/\/[^\/]+/.test(e)) {
      return ["", ...e.split(/\/+/)];
    } else {
      return e.split(/\/+/);
    }
  }
  match(e, n = this.partial) {
    this.debug("match", e, this.pattern);
    if (this.comment) {
      return false;
    }
    if (this.empty) {
      return e === "";
    }
    if (e === "/" && n) {
      return true;
    }
    let t = this.options;
    if (this.isWindows) {
      e = e.split("\\").join("/");
    }
    let a = this.slashSplit(e);
    this.debug(this.pattern, "split", a);
    let r = this.set;
    this.debug(this.pattern, "set", r);
    let o = a[a.length - 1];
    if (!o) {
      for (let c = a.length - 2; !o && c >= 0; c--) {
        o = a[c];
      }
    }
    for (let c = 0; c < r.length; c++) {
      let s = r[c];
      let A = a;
      if (t.matchBase && s.length === 1) {
        A = [o];
      }
      if (this.matchOne(A, s, n)) {
        if (t.flipNegate) {
          return true;
        }
        return !this.negate;
      }
    }
    if (t.flipNegate) {
      return false;
    }
    return this.negate;
  }
  static defaults(e) {
    return QA.defaults(e).Minimatch;
  }
}
var QA = (e, n, t = {}) => {
  xse(n);
  if (!t.nocomment && n.charAt(0) === "#") {
    return false;
  }
  return new Nm(n, t).match(e);
};
var Xct;
var Vct = e => n => !n.startsWith(".") && n.endsWith(e);
var est = e => n => n.endsWith(e);
var nst = e => {
  e = e.toLowerCase();
  return n => !n.startsWith(".") && n.toLowerCase().endsWith(e);
};
var tst = e => {
  e = e.toLowerCase();
  return n => n.toLowerCase().endsWith(e);
};
var ast;
var ist = e => !e.startsWith(".") && e.includes(".");
var rst = e => e !== "." && e !== ".." && e.includes(".");
var ost;
var cst = e => e !== "." && e !== ".." && e.startsWith(".");
var sst;
var Ast = e => e.length !== 0 && !e.startsWith(".");
var lst = e => e.length !== 0 && e !== "." && e !== "..";
var pst;
var mst = ([e, n = ""]) => {
  let t = Tsn([e]);
  if (!n) {
    return t;
  }
  n = n.toLowerCase();
  return a => t(a) && a.toLowerCase().endsWith(n);
};
var ust = ([e, n = ""]) => {
  let t = Wsn([e]);
  if (!n) {
    return t;
  }
  n = n.toLowerCase();
  return a => t(a) && a.toLowerCase().endsWith(n);
};
var dst = ([e, n = ""]) => {
  let t = Wsn([e]);
  if (!n) {
    return t;
  } else {
    return a => t(a) && a.endsWith(n);
  }
};
var gst = ([e, n = ""]) => {
  let t = Tsn([e]);
  if (!n) {
    return t;
  } else {
    return a => t(a) && a.endsWith(n);
  }
};
var Tsn = ([e]) => {
  let n = e.length;
  return t => t.length === n && !t.startsWith(".");
};
var Wsn = ([e]) => {
  let n = e.length;
  return t => t.length === n && t !== "." && t !== "..";
};
var Xsn;
var Ksn;
var bst;
var Es;
var fst = "[^/]";
var hst;
var yst = "(?:(?!(?:\\/|^)(?:\\.{1,2})($|\\/)).)*?";
var wst = "(?:(?!(?:\\/|^)\\.).)*?";
var Bst = (e, n = {}) => t => QA(t, e, n);
var $m = (e, n = {}) => Object.assign({}, e, n);
var _st = e => {
  if (!e || typeof e !== "object" || !Object.keys(e).length) {
    return QA;
  }
  let n = QA;
  return Object.assign((a, r, o = {}) => n(a, r, $m(e, o)), {
    Minimatch: class a extends n.Minimatch {
      constructor(r, o = {}) {
        super(r, $m(e, o));
      }
      static defaults(r) {
        return n.defaults($m(e, r)).Minimatch;
      }
    },
    AST: class a extends n.AST {
      constructor(r, o, c = {}) {
        super(r, o, $m(e, c));
      }
      static fromGlob(r, o = {}) {
        return n.AST.fromGlob(r, $m(e, o));
      }
    },
    unescape: (a, r = {}) => n.unescape(a, $m(e, r)),
    escape: (a, r = {}) => n.escape(a, $m(e, r)),
    filter: (a, r = {}) => n.filter(a, $m(e, r)),
    defaults: a => n.defaults($m(e, a)),
    makeRe: (a, r = {}) => n.makeRe(a, $m(e, r)),
    braceExpand: (a, r = {}) => n.braceExpand(a, $m(e, r)),
    match: (a, r, o = {}) => n.match(a, r, $m(e, o)),
    sep: n.sep,
    GLOBSTAR: Es
  });
};
var Vsn = (e, n = {}) => {
  xse(e);
  if (n.nobrace || !/\{(?:(?!\{).)*\}/.test(e)) {
    return [e];
  }
  return Ssn(e);
};
var Cst = (e, n = {}) => new Nm(e, n).makeRe();
var kst = (e, n, t = {}) => {
  let a = new Nm(n, t);
  e = e.filter(r => a.match(r));
  if (a.options.nonull && !e.length) {
    e.push(n);
  }
  return e;
};
var Psn;
var Est = e => e.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, "\\$&");
var xC = G(() => {
  zsn();
  _2e();
  _2e();
  Xct = /^\*+([^+@!?\*\[\(]*)$/;
  ast = /^\*+\.\*+$/;
  ost = /^\.\*+$/;
  sst = /^\*+$/;
  pst = /^\?+([^+@!?\*\[\(]*)?$/;
  Xsn = typeof process === "object" && process ? typeof process.env === "object" && process.env && process.env.__MINIMATCH_TESTING_PLATFORM__ || process.platform : "posix";
  Ksn = {
    win32: {
      sep: "\\"
    },
    posix: {
      sep: "/"
    }
  };
  bst = Xsn === "win32" ? Ksn.win32.sep : Ksn.posix.sep;
  QA.sep = bst;
  Es = Symbol("globstar **");
  QA.GLOBSTAR = Es;
  hst = fst + "*?";
  QA.filter = Bst;
  QA.defaults = _st;
  QA.braceExpand = Vsn;
  QA.makeRe = Cst;
  QA.match = kst;
  Psn = /[?*]|[+@!]\(.*?\)|\[|\]/;
  QA.AST = ks;
  QA.Minimatch = Nm;
  QA.escape = UT;
  QA.unescape = Ad;
});
import { EventEmitter as x2e } from "node:events";
import iAn from "node:stream";
import { StringDecoder as Qst } from "node:string_decoder";
class v2e {
  src;
  dest;
  opts;
  ondrain;
  constructor(e, n, t) {
    this.src = e;
    this.dest = n;
    this.opts = t;
    this.ondrain = () => e[zT]();
    this.dest.on("drain", this.ondrain);
  }
  unpipe() {
    this.dest.removeListener("drain", this.ondrain);
  }
  proxyErrors(e) {}
  end() {
    this.unpipe();
    if (this.opts.end) {
      this.dest.end();
    }
  }
}
var eAn;
var Ist = e => !!e && typeof e === "object" && (e instanceof l6 || e instanceof iAn || xst(e) || vst(e));
var xst = e => !!e && typeof e === "object" && e instanceof x2e && typeof e.pipe === "function" && e.pipe !== iAn.Writable.prototype.pipe;
var vst = e => !!e && typeof e === "object" && e instanceof x2e && typeof e.write === "function" && typeof e.end === "function";
var Qy;
var Iy;
var vC;
var Xhe;
var Dse;
var Vhe;
var nAn;
var eye;
var tAn;
var ld;
var ST;
var es;
var Fse;
var zT;
var ns;
var IA;
var ts;
var C2e;
var nye;
var aA;
var Vo;
var k2e;
var E2e;
var aAn;
var Q2e;
var Ib;
var I2e;
var tye;
var $se;
var A6;
var Ap;
var Nse = e => Promise.resolve().then(e);
var Dst = e => e();
var Fst = e => e === "end" || e === "finish" || e === "prefinish";
var $st = e => e instanceof ArrayBuffer || !!e && typeof e === "object" && e.constructor && e.constructor.name === "ArrayBuffer" && e.byteLength >= 0;
var Nst = e => !Buffer.isBuffer(e) && ArrayBuffer.isView(e);
var rAn;
var Gst = e => !!e.objectMode;
var Lst = e => !e.objectMode && !!e.encoding && e.encoding !== "buffer";
var l6;
var D2e = G(() => {
  eAn = typeof process === "object" && process ? process : {
    stdout: null,
    stderr: null
  };
  Qy = Symbol("EOF");
  Iy = Symbol("maybeEmitEnd");
  vC = Symbol("emittedEnd");
  Xhe = Symbol("emittingEnd");
  Dse = Symbol("emittedError");
  Vhe = Symbol("closed");
  nAn = Symbol("read");
  eye = Symbol("flush");
  tAn = Symbol("flushChunk");
  ld = Symbol("encoding");
  ST = Symbol("decoder");
  es = Symbol("flowing");
  Fse = Symbol("paused");
  zT = Symbol("resume");
  ns = Symbol("buffer");
  IA = Symbol("pipes");
  ts = Symbol("bufferLength");
  C2e = Symbol("bufferPush");
  nye = Symbol("bufferShift");
  aA = Symbol("objectMode");
  Vo = Symbol("destroyed");
  k2e = Symbol("error");
  E2e = Symbol("emitData");
  aAn = Symbol("emitEnd");
  Q2e = Symbol("emitEnd2");
  Ib = Symbol("async");
  I2e = Symbol("abort");
  tye = Symbol("aborted");
  $se = Symbol("signal");
  A6 = Symbol("dataListeners");
  Ap = Symbol("discarded");
  rAn = class rAn extends v2e {
    unpipe() {
      this.src.removeListener("error", this.proxyErrors);
      super.unpipe();
    }
    constructor(e, n, t) {
      super(e, n, t);
      this.proxyErrors = a => n.emit("error", a);
      e.on("error", this.proxyErrors);
    }
  };
  l6 = class l6 extends x2e {
    [es] = false;
    [Fse] = false;
    [IA] = [];
    [ns] = [];
    [aA];
    [ld];
    [Ib];
    [ST];
    [Qy] = false;
    [vC] = false;
    [Xhe] = false;
    [Vhe] = false;
    [Dse] = null;
    [ts] = 0;
    [Vo] = false;
    [$se];
    [tye] = false;
    [A6] = 0;
    [Ap] = false;
    writable = true;
    readable = true;
    constructor(...e) {
      let n = e[0] || {};
      super();
      if (n.objectMode && typeof n.encoding === "string") {
        throw new TypeError("Encoding and objectMode may not be used together");
      }
      if (Gst(n)) {
        this[aA] = true;
        this[ld] = null;
      } else if (Lst(n)) {
        this[ld] = n.encoding;
        this[aA] = false;
      } else {
        this[aA] = false;
        this[ld] = null;
      }
      this[Ib] = !!n.async;
      this[ST] = this[ld] ? new Qst(this[ld]) : null;
      if (n && n.debugExposeBuffer === true) {
        Object.defineProperty(this, "buffer", {
          get: () => this[ns]
        });
      }
      if (n && n.debugExposePipes === true) {
        Object.defineProperty(this, "pipes", {
          get: () => this[IA]
        });
      }
      let {
        signal: t
      } = n;
      if (t) {
        this[$se] = t;
        if (t.aborted) {
          this[I2e]();
        } else {
          t.addEventListener("abort", () => this[I2e]());
        }
      }
    }
    get bufferLength() {
      return this[ts];
    }
    get encoding() {
      return this[ld];
    }
    set encoding(e) {
      throw new Error("Encoding must be set at instantiation time");
    }
    setEncoding(e) {
      throw new Error("Encoding must be set at instantiation time");
    }
    get objectMode() {
      return this[aA];
    }
    set objectMode(e) {
      throw new Error("objectMode must be set at instantiation time");
    }
    get async() {
      return this[Ib];
    }
    set async(e) {
      this[Ib] = this[Ib] || !!e;
    }
    [I2e]() {
      this[tye] = true;
      this.emit("abort", this[$se]?.reason);
      this.destroy(this[$se]?.reason);
    }
    get aborted() {
      return this[tye];
    }
    set aborted(e) {}
    write(e, n, t) {
      if (this[tye]) {
        return false;
      }
      if (this[Qy]) {
        throw new Error("write after end");
      }
      if (this[Vo]) {
        this.emit("error", Object.assign(new Error("Cannot call write after a stream was destroyed"), {
          code: "ERR_STREAM_DESTROYED"
        }));
        return true;
      }
      if (typeof n === "function") {
        t = n;
        n = "utf8";
      }
      if (!n) {
        n = "utf8";
      }
      let a = this[Ib] ? Nse : Dst;
      if (!this[aA] && !Buffer.isBuffer(e)) {
        if (Nst(e)) {
          e = Buffer.from(e.buffer, e.byteOffset, e.byteLength);
        } else if ($st(e)) {
          e = Buffer.from(e);
        } else if (typeof e !== "string") {
          throw new Error("Non-contiguous data written to non-objectMode stream");
        }
      }
      if (this[aA]) {
        if (this[es] && this[ts] !== 0) {
          this[eye](true);
        }
        if (this[es]) {
          this.emit("data", e);
        } else {
          this[C2e](e);
        }
        if (this[ts] !== 0) {
          this.emit("readable");
        }
        if (t) {
          a(t);
        }
        return this[es];
      }
      if (!e.length) {
        if (this[ts] !== 0) {
          this.emit("readable");
        }
        if (t) {
          a(t);
        }
        return this[es];
      }
      if (typeof e === "string" && (n !== this[ld] || !!this[ST]?.lastNeed)) {
        e = Buffer.from(e, n);
      }
      if (Buffer.isBuffer(e) && this[ld]) {
        e = this[ST].write(e);
      }
      if (this[es] && this[ts] !== 0) {
        this[eye](true);
      }
      if (this[es]) {
        this.emit("data", e);
      } else {
        this[C2e](e);
      }
      if (this[ts] !== 0) {
        this.emit("readable");
      }
      if (t) {
        a(t);
      }
      return this[es];
    }
    read(e) {
      if (this[Vo]) {
        return null;
      }
      this[Ap] = false;
      if (this[ts] === 0 || e === 0 || e && e > this[ts]) {
        this[Iy]();
        return null;
      }
      if (this[aA]) {
        e = null;
      }
      if (this[ns].length > 1 && !this[aA]) {
        this[ns] = [this[ld] ? this[ns].join("") : Buffer.concat(this[ns], this[ts])];
      }
      let n = this[nAn](e || null, this[ns][0]);
      this[Iy]();
      return n;
    }
    [nAn](e, n) {
      if (this[aA]) {
        this[nye]();
      } else {
        let t = n;
        if (e === t.length || e === null) {
          this[nye]();
        } else if (typeof t === "string") {
          this[ns][0] = t.slice(e);
          n = t.slice(0, e);
          this[ts] -= e;
        } else {
          this[ns][0] = t.subarray(e);
          n = t.subarray(0, e);
          this[ts] -= e;
        }
      }
      this.emit("data", n);
      if (!this[ns].length && !this[Qy]) {
        this.emit("drain");
      }
      return n;
    }
    end(e, n, t) {
      if (typeof e === "function") {
        t = e;
        e = undefined;
      }
      if (typeof n === "function") {
        t = n;
        n = "utf8";
      }
      if (e !== undefined) {
        this.write(e, n);
      }
      if (t) {
        this.once("end", t);
      }
      this[Qy] = true;
      this.writable = false;
      if (this[es] || !this[Fse]) {
        this[Iy]();
      }
      return this;
    }
    [zT]() {
      if (this[Vo]) {
        return;
      }
      if (!this[A6] && !this[IA].length) {
        this[Ap] = true;
      }
      this[Fse] = false;
      this[es] = true;
      this.emit("resume");
      if (this[ns].length) {
        this[eye]();
      } else if (this[Qy]) {
        this[Iy]();
      } else {
        this.emit("drain");
      }
    }
    resume() {
      return this[zT]();
    }
    pause() {
      this[es] = false;
      this[Fse] = true;
      this[Ap] = false;
    }
    get destroyed() {
      return this[Vo];
    }
    get flowing() {
      return this[es];
    }
    get paused() {
      return this[Fse];
    }
    [C2e](e) {
      if (this[aA]) {
        this[ts] += 1;
      } else {
        this[ts] += e.length;
      }
      this[ns].push(e);
    }
    [nye]() {
      if (this[aA]) {
        this[ts] -= 1;
      } else {
        this[ts] -= this[ns][0].length;
      }
      return this[ns].shift();
    }
    [eye](e = false) {
      do ; while (this[tAn](this[nye]()) && this[ns].length);
      if (!e && !this[ns].length && !this[Qy]) {
        this.emit("drain");
      }
    }
    [tAn](e) {
      this.emit("data", e);
      return this[es];
    }
    pipe(e, n) {
      if (this[Vo]) {
        return e;
      }
      this[Ap] = false;
      let t = this[vC];
      n = n || {};
      if (e === eAn.stdout || e === eAn.stderr) {
        n.end = false;
      } else {
        n.end = n.end !== false;
      }
      n.proxyErrors = !!n.proxyErrors;
      if (t) {
        if (n.end) {
          e.end();
        }
      } else {
        this[IA].push(!n.proxyErrors ? new v2e(this, e, n) : new rAn(this, e, n));
        if (this[Ib]) {
          Nse(() => this[zT]());
        } else {
          this[zT]();
        }
      }
      return e;
    }
    unpipe(e) {
      let n = this[IA].find(t => t.dest === e);
      if (n) {
        if (this[IA].length === 1) {
          if (this[es] && this[A6] === 0) {
            this[es] = false;
          }
          this[IA] = [];
        } else {
          this[IA].splice(this[IA].indexOf(n), 1);
        }
        n.unpipe();
      }
    }
    addListener(e, n) {
      return this.on(e, n);
    }
    on(e, n) {
      let t = super.on(e, n);
      if (e === "data") {
        this[Ap] = false;
        this[A6]++;
        if (!this[IA].length && !this[es]) {
          this[zT]();
        }
      } else if (e === "readable" && this[ts] !== 0) {
        super.emit("readable");
      } else if (Fst(e) && this[vC]) {
        super.emit(e);
        this.removeAllListeners(e);
      } else if (e === "error" && this[Dse]) {
        let a = n;
        if (this[Ib]) {
          Nse(() => a.call(this, this[Dse]));
        } else {
          a.call(this, this[Dse]);
        }
      }
      return t;
    }
    removeListener(e, n) {
      return this.off(e, n);
    }
    off(e, n) {
      let t = super.off(e, n);
      if (e === "data") {
        this[A6] = this.listeners("data").length;
        if (this[A6] === 0 && !this[Ap] && !this[IA].length) {
          this[es] = false;
        }
      }
      return t;
    }
    removeAllListeners(e) {
      let n = super.removeAllListeners(e);
      if (e === "data" || e === undefined) {
        this[A6] = 0;
        if (!this[Ap] && !this[IA].length) {
          this[es] = false;
        }
      }
      return n;
    }
    get emittedEnd() {
      return this[vC];
    }
    [Iy]() {
      if (!this[Xhe] && !this[vC] && !this[Vo] && this[ns].length === 0 && this[Qy]) {
        this[Xhe] = true;
        this.emit("end");
        this.emit("prefinish");
        this.emit("finish");
        if (this[Vhe]) {
          this.emit("close");
        }
        this[Xhe] = false;
      }
    }
    emit(e, ...n) {
      let t = n[0];
      if (e !== "error" && e !== "close" && e !== Vo && this[Vo]) {
        return false;
      } else if (e === "data") {
        if (!this[aA] && !t) {
          return false;
        } else if (this[Ib]) {
          Nse(() => this[E2e](t));
          return true;
        } else {
          return this[E2e](t);
        }
      } else if (e === "end") {
        return this[aAn]();
      } else if (e === "close") {
        this[Vhe] = true;
        if (!this[vC] && !this[Vo]) {
          return false;
        }
        let r = super.emit("close");
        this.removeAllListeners("close");
        return r;
      } else if (e === "error") {
        this[Dse] = t;
        super.emit(k2e, t);
        let r = !this[$se] || this.listeners("error").length ? super.emit("error", t) : false;
        this[Iy]();
        return r;
      } else if (e === "resume") {
        let r = super.emit("resume");
        this[Iy]();
        return r;
      } else if (e === "finish" || e === "prefinish") {
        let r = super.emit(e);
        this.removeAllListeners(e);
        return r;
      }
      let a = super.emit(e, ...n);
      this[Iy]();
      return a;
    }
    [E2e](e) {
      for (let t of this[IA]) {
        if (t.dest.write(e) === false) {
          this.pause();
        }
      }
      let n = this[Ap] ? false : super.emit("data", e);
      this[Iy]();
      return n;
    }
    [aAn]() {
      if (this[vC]) {
        return false;
      }
      this[vC] = true;
      this.readable = false;
      if (this[Ib]) {
        Nse(() => this[Q2e]());
        return true;
      } else {
        return this[Q2e]();
      }
    }
    [Q2e]() {
      if (this[ST]) {
        let n = this[ST].end();
        if (n) {
          for (let t of this[IA]) {
            t.dest.write(n);
          }
          if (!this[Ap]) {
            super.emit("data", n);
          }
        }
      }
      for (let n of this[IA]) {
        n.end();
      }
      let e = super.emit("end");
      this.removeAllListeners("end");
      return e;
    }
    async collect() {
      let e = Object.assign([], {
        dataLength: 0
      });
      if (!this[aA]) {
        e.dataLength = 0;
      }
      let n = this.promise();
      this.on("data", t => {
        e.push(t);
        if (!this[aA]) {
          e.dataLength += t.length;
        }
      });
      await n;
      return e;
    }
    async concat() {
      if (this[aA]) {
        throw new Error("cannot concat in objectMode");
      }
      let e = await this.collect();
      if (this[ld]) {
        return e.join("");
      } else {
        return Buffer.concat(e, e.dataLength);
      }
    }
    async promise() {
      return new Promise((e, n) => {
        this.on(Vo, () => n(new Error("stream destroyed")));
        this.on("error", t => n(t));
        this.on("end", () => e());
      });
    }
    [Symbol.asyncIterator]() {
      this[Ap] = false;
      let e = false;
      let n = async () => {
        this.pause();
        e = true;
        return {
          value: undefined,
          done: true
        };
      };
      return {
        next: () => {
          if (e) {
            return n();
          }
          let a = this.read();
          if (a !== null) {
            return Promise.resolve({
              done: false,
              value: a
            });
          }
          if (this[Qy]) {
            return n();
          }
          let r;
          let o;
          let c = p => {
            this.off("data", s);
            this.off("end", A);
            this.off(Vo, l);
            n();
            o(p);
          };
          let s = p => {
            this.off("error", c);
            this.off("end", A);
            this.off(Vo, l);
            this.pause();
            r({
              value: p,
              done: !!this[Qy]
            });
          };
          let A = () => {
            this.off("error", c);
            this.off("data", s);
            this.off(Vo, l);
            n();
            r({
              done: true,
              value: undefined
            });
          };
          let l = () => c(new Error("stream destroyed"));
          return new Promise((p, g) => {
            o = g;
            r = p;
            this.once(Vo, l);
            this.once("error", c);
            this.once("end", A);
            this.once("data", s);
          });
        },
        throw: n,
        return: n,
        [Symbol.asyncIterator]() {
          return this;
        }
      };
    }
    [Symbol.iterator]() {
      this[Ap] = false;
      let e = false;
      let n = () => {
        this.pause();
        this.off(k2e, n);
        this.off(Vo, n);
        this.off("end", n);
        e = true;
        return {
          done: true,
          value: undefined
        };
      };
      let t = () => {
        if (e) {
          return n();
        }
        let a = this.read();
        if (a === null) {
          return n();
        } else {
          return {
            done: false,
            value: a
          };
        }
      };
      this.once("end", n);
      this.once(k2e, n);
      this.once(Vo, n);
      return {
        next: t,
        throw: n,
        return: n,
        [Symbol.iterator]() {
          return this;
        }
      };
    }
    destroy(e) {
      if (this[Vo]) {
        if (e) {
          this.emit("error", e);
        } else {
          this.emit(Vo);
        }
        return this;
      }
      this[Vo] = true;
      this[Ap] = true;
      this[ns].length = 0;
      this[ts] = 0;
      let n = this;
      if (typeof n.close === "function" && !this[Vhe]) {
        n.close();
      }
      if (e) {
        this.emit("error", e);
      } else {
        this.emit(Vo);
      }
      return this;
    }
    static get isStream() {
      return Ist;
    }
  };
});
import { posix as Mst, win32 as N2e } from "node:path";
import { fileURLToPath as qst } from "node:url";
import { lstatSync as jst, readdir as Ust, readdirSync as Sst, readlinkSync as zst, realpathSync as Rst } from "fs";
import * as Hst from "node:fs";
import { lstat as Ost, readdir as Zst, readlink as Jst, realpath as Kst } from "node:fs/promises";
var Yst;
var Lse;
var lAn = e => !e || e === Lse || e === Hst ? Lse : {
  ...Lse,
  ...e,
  promises: {
    ...Lse.promises,
    ...(e.promises || {})
  }
};
var pAn;
var Pst = e => e.replace(/\//g, "\\").replace(pAn, "$1\\");
var Tst;
var Lm = 0;
var mAn = 1;
var uAn = 2;
var xb = 4;
var dAn = 6;
var gAn = 8;
var p6 = 10;
var bAn = 12;
var Gm = 15;
var Gse;
var F2e = 16;
var oAn = 32;
var Mse = 64;
var pd = 128;
var aye = 256;
var rye = 512;
var cAn;
var Wst = 1023;
var $2e = e => e.isFile() ? gAn : e.isDirectory() ? xb : e.isSymbolicLink() ? p6 : e.isCharacterDevice() ? uAn : e.isBlockDevice() ? dAn : e.isSocket() ? bAn : e.isFIFO() ? mAn : Lm;
var sAn;
var qse = e => {
  let n = sAn.get(e);
  if (n) {
    return n;
  }
  let t = e.normalize("NFKD");
  sAn.set(e, t);
  return t;
};
var AAn;
var iye = e => {
  let n = AAn.get(e);
  if (n) {
    return n;
  }
  let t = qse(e.toLowerCase());
  AAn.set(e, t);
  return t;
};
var G2e;
var fAn;
var hAn;
var xA;
var oye;
var cye;
var L2e;
var jse;
var Use;
var sye;
var Xna;
var yAn;
var wAn = G(() => {
  Nve();
  D2e();
  Yst = Rst.native;
  Lse = {
    lstatSync: jst,
    readdir: Ust,
    readdirSync: Sst,
    readlinkSync: zst,
    realpathSync: Yst,
    promises: {
      lstat: Ost,
      readdir: Zst,
      readlink: Jst,
      realpath: Kst
    }
  };
  pAn = /^\\\\\?\\([a-z]:)\\?$/i;
  Tst = /[\\\/]/;
  Gse = ~Gm;
  cAn = Mse | pd | rye;
  sAn = new Map();
  AAn = new Map();
  G2e = class G2e extends p8 {
    constructor() {
      super({
        max: 256
      });
    }
  };
  fAn = class fAn extends p8 {
    constructor(e = 16384) {
      super({
        maxSize: e,
        sizeCalculation: n => n.length + 1
      });
    }
  };
  hAn = Symbol("PathScurry setAsCwd");
  xA = class xA {
    name;
    root;
    roots;
    parent;
    nocase;
    isCWD = false;
    #e;
    #n;
    get dev() {
      return this.#n;
    }
    #t;
    get mode() {
      return this.#t;
    }
    #a;
    get nlink() {
      return this.#a;
    }
    #r;
    get uid() {
      return this.#r;
    }
    #i;
    get gid() {
      return this.#i;
    }
    #A;
    get rdev() {
      return this.#A;
    }
    #o;
    get blksize() {
      return this.#o;
    }
    #c;
    get ino() {
      return this.#c;
    }
    #p;
    get size() {
      return this.#p;
    }
    #m;
    get blocks() {
      return this.#m;
    }
    #s;
    get atimeMs() {
      return this.#s;
    }
    #u;
    get mtimeMs() {
      return this.#u;
    }
    #g;
    get ctimeMs() {
      return this.#g;
    }
    #b;
    get birthtimeMs() {
      return this.#b;
    }
    #h;
    get atime() {
      return this.#h;
    }
    #I;
    get mtime() {
      return this.#I;
    }
    #y;
    get ctime() {
      return this.#y;
    }
    #x;
    get birthtime() {
      return this.#x;
    }
    #_;
    #B;
    #w;
    #E;
    #f;
    #D;
    #l;
    #N;
    #C;
    #F;
    get parentPath() {
      return (this.parent || this).fullpath();
    }
    get path() {
      return this.parentPath;
    }
    constructor(e, n = Lm, t, a, r, o, c) {
      this.name = e;
      this.#_ = r ? iye(e) : qse(e);
      this.#l = n & Wst;
      this.nocase = r;
      this.roots = a;
      this.root = t || this;
      this.#N = o;
      this.#w = c.fullpath;
      this.#f = c.relative;
      this.#D = c.relativePosix;
      this.parent = c.parent;
      if (this.parent) {
        this.#e = this.parent.#e;
      } else {
        this.#e = lAn(c.fs);
      }
    }
    depth() {
      if (this.#B !== undefined) {
        return this.#B;
      }
      if (!this.parent) {
        return this.#B = 0;
      }
      return this.#B = this.parent.depth() + 1;
    }
    childrenCache() {
      return this.#N;
    }
    resolve(e) {
      if (!e) {
        return this;
      }
      let n = this.getRootString(e);
      let a = e.substring(n.length).split(this.splitSep);
      if (n) {
        return this.getRoot(n).#k(a);
      } else {
        return this.#k(a);
      }
    }
    #k(e) {
      let n = this;
      for (let t of e) {
        n = n.child(t);
      }
      return n;
    }
    children() {
      let e = this.#N.get(this);
      if (e) {
        return e;
      }
      let n = Object.assign([], {
        provisional: 0
      });
      this.#N.set(this, n);
      this.#l &= ~F2e;
      return n;
    }
    child(e, n) {
      if (e === "" || e === ".") {
        return this;
      }
      if (e === "..") {
        return this.parent || this;
      }
      let t = this.children();
      let a = this.nocase ? iye(e) : qse(e);
      for (let s of t) {
        if (s.#_ === a) {
          return s;
        }
      }
      let r = this.parent ? this.sep : "";
      let o = this.#w ? this.#w + r + e : undefined;
      let c = this.newChild(e, Lm, {
        ...n,
        parent: this,
        fullpath: o
      });
      if (!this.canReaddir()) {
        c.#l |= pd;
      }
      t.push(c);
      return c;
    }
    relative() {
      if (this.isCWD) {
        return "";
      }
      if (this.#f !== undefined) {
        return this.#f;
      }
      let e = this.name;
      let n = this.parent;
      if (!n) {
        return this.#f = this.name;
      }
      let t = n.relative();
      return t + (!t || !n.parent ? "" : this.sep) + e;
    }
    relativePosix() {
      if (this.sep === "/") {
        return this.relative();
      }
      if (this.isCWD) {
        return "";
      }
      if (this.#D !== undefined) {
        return this.#D;
      }
      let e = this.name;
      let n = this.parent;
      if (!n) {
        return this.#D = this.fullpathPosix();
      }
      let t = n.relativePosix();
      return t + (!t || !n.parent ? "" : "/") + e;
    }
    fullpath() {
      if (this.#w !== undefined) {
        return this.#w;
      }
      let e = this.name;
      let n = this.parent;
      if (!n) {
        return this.#w = this.name;
      }
      let a = n.fullpath() + (!n.parent ? "" : this.sep) + e;
      return this.#w = a;
    }
    fullpathPosix() {
      if (this.#E !== undefined) {
        return this.#E;
      }
      if (this.sep === "/") {
        return this.#E = this.fullpath();
      }
      if (!this.parent) {
        let a = this.fullpath().replace(/\\/g, "/");
        if (/^[a-z]:\//i.test(a)) {
          return this.#E = `//?/${a}`;
        } else {
          return this.#E = a;
        }
      }
      let e = this.parent;
      let n = e.fullpathPosix();
      let t = n + (!n || !e.parent ? "" : "/") + this.name;
      return this.#E = t;
    }
    isUnknown() {
      return (this.#l & Gm) === Lm;
    }
    isType(e) {
      return this[`is${e}`]();
    }
    getType() {
      if (this.isUnknown()) {
        return "Unknown";
      } else if (this.isDirectory()) {
        return "Directory";
      } else if (this.isFile()) {
        return "File";
      } else if (this.isSymbolicLink()) {
        return "SymbolicLink";
      } else if (this.isFIFO()) {
        return "FIFO";
      } else if (this.isCharacterDevice()) {
        return "CharacterDevice";
      } else if (this.isBlockDevice()) {
        return "BlockDevice";
      } else if (this.isSocket()) {
        return "Socket";
      } else {
        return "Unknown";
      }
    }
    isFile() {
      return (this.#l & Gm) === gAn;
    }
    isDirectory() {
      return (this.#l & Gm) === xb;
    }
    isCharacterDevice() {
      return (this.#l & Gm) === uAn;
    }
    isBlockDevice() {
      return (this.#l & Gm) === dAn;
    }
    isFIFO() {
      return (this.#l & Gm) === mAn;
    }
    isSocket() {
      return (this.#l & Gm) === bAn;
    }
    isSymbolicLink() {
      return (this.#l & p6) === p6;
    }
    lstatCached() {
      if (this.#l & oAn) {
        return this;
      } else {
        return undefined;
      }
    }
    readlinkCached() {
      return this.#C;
    }
    realpathCached() {
      return this.#F;
    }
    readdirCached() {
      let e = this.children();
      return e.slice(0, e.provisional);
    }
    canReadlink() {
      if (this.#C) {
        return true;
      }
      if (!this.parent) {
        return false;
      }
      let e = this.#l & Gm;
      return (e === Lm || e === p6) && !(this.#l & aye) && !(this.#l & pd);
    }
    calledReaddir() {
      return !!(this.#l & F2e);
    }
    isENOENT() {
      return !!(this.#l & pd);
    }
    isNamed(e) {
      if (!this.nocase) {
        return this.#_ === qse(e);
      } else {
        return this.#_ === iye(e);
      }
    }
    async readlink() {
      let e = this.#C;
      if (e) {
        return e;
      }
      if (!this.canReadlink()) {
        return;
      }
      if (!this.parent) {
        return;
      }
      try {
        let n = await this.#e.promises.readlink(this.fullpath());
        let t = (await this.parent.realpath())?.resolve(n);
        if (t) {
          return this.#C = t;
        }
      } catch (n) {
        this.#q(n.code);
        return;
      }
    }
    readlinkSync() {
      let e = this.#C;
      if (e) {
        return e;
      }
      if (!this.canReadlink()) {
        return;
      }
      if (!this.parent) {
        return;
      }
      try {
        let n = this.#e.readlinkSync(this.fullpath());
        let t = this.parent.realpathSync()?.resolve(n);
        if (t) {
          return this.#C = t;
        }
      } catch (n) {
        this.#q(n.code);
        return;
      }
    }
    #S(e) {
      this.#l |= F2e;
      for (let n = e.provisional; n < e.length; n++) {
        let t = e[n];
        if (t) {
          t.#G();
        }
      }
    }
    #G() {
      if (this.#l & pd) {
        return;
      }
      this.#l = (this.#l | pd) & Gse;
      this.#M();
    }
    #M() {
      let e = this.children();
      e.provisional = 0;
      for (let n of e) {
        n.#G();
      }
    }
    #z() {
      this.#l |= rye;
      this.#Q();
    }
    #Q() {
      if (this.#l & Mse) {
        return;
      }
      let e = this.#l;
      if ((e & Gm) === xb) {
        e &= Gse;
      }
      this.#l = e | Mse;
      this.#M();
    }
    #v(e = "") {
      if (e === "ENOTDIR" || e === "EPERM") {
        this.#Q();
      } else if (e === "ENOENT") {
        this.#G();
      } else {
        this.children().provisional = 0;
      }
    }
    #R(e = "") {
      if (e === "ENOTDIR") {
        this.parent.#Q();
      } else if (e === "ENOENT") {
        this.#G();
      }
    }
    #q(e = "") {
      let n = this.#l;
      n |= aye;
      if (e === "ENOENT") {
        n |= pd;
      }
      if (e === "EINVAL" || e === "UNKNOWN") {
        n &= Gse;
      }
      this.#l = n;
      if (e === "ENOTDIR" && this.parent) {
        this.parent.#Q();
      }
    }
    #L(e, n) {
      return this.#H(e, n) || this.#d(e, n);
    }
    #d(e, n) {
      let t = $2e(e);
      let a = this.newChild(e.name, t, {
        parent: this
      });
      let r = a.#l & Gm;
      if (r !== xb && r !== p6 && r !== Lm) {
        a.#l |= Mse;
      }
      n.unshift(a);
      n.provisional++;
      return a;
    }
    #H(e, n) {
      for (let t = n.provisional; t < n.length; t++) {
        let a = n[t];
        if ((this.nocase ? iye(e.name) : qse(e.name)) !== a.#_) {
          continue;
        }
        return this.#j(e, a, t, n);
      }
    }
    #j(e, n, t, a) {
      let r = n.name;
      n.#l = n.#l & Gse | $2e(e);
      if (r !== e.name) {
        n.name = e.name;
      }
      if (t !== a.provisional) {
        if (t === a.length - 1) {
          a.pop();
        } else {
          a.splice(t, 1);
        }
        a.unshift(n);
      }
      a.provisional++;
      return n;
    }
    async lstat() {
      if ((this.#l & pd) === 0) {
        try {
          this.#$(await this.#e.promises.lstat(this.fullpath()));
          return this;
        } catch (e) {
          this.#R(e.code);
        }
      }
    }
    lstatSync() {
      if ((this.#l & pd) === 0) {
        try {
          this.#$(this.#e.lstatSync(this.fullpath()));
          return this;
        } catch (e) {
          this.#R(e.code);
        }
      }
    }
    #$(e) {
      let {
        atime: n,
        atimeMs: t,
        birthtime: a,
        birthtimeMs: r,
        blksize: o,
        blocks: c,
        ctime: s,
        ctimeMs: A,
        dev: l,
        gid: p,
        ino: g,
        mode: b,
        mtime: f,
        mtimeMs: h,
        nlink: y,
        rdev: w,
        size: C,
        uid: Q
      } = e;
      this.#h = n;
      this.#s = t;
      this.#x = a;
      this.#b = r;
      this.#o = o;
      this.#m = c;
      this.#y = s;
      this.#g = A;
      this.#n = l;
      this.#i = p;
      this.#c = g;
      this.#t = b;
      this.#I = f;
      this.#u = h;
      this.#a = y;
      this.#A = w;
      this.#p = C;
      this.#r = Q;
      let I = $2e(e);
      this.#l = this.#l & Gse | I | oAn;
      if (I !== Lm && I !== xb && I !== p6) {
        this.#l |= Mse;
      }
    }
    #U = [];
    #O = false;
    #Z(e) {
      this.#O = false;
      let n = this.#U.slice();
      this.#U.length = 0;
      n.forEach(t => t(null, e));
    }
    readdirCB(e, n = false) {
      if (!this.canReaddir()) {
        if (n) {
          e(null, []);
        } else {
          queueMicrotask(() => e(null, []));
        }
        return;
      }
      let t = this.children();
      if (this.calledReaddir()) {
        let r = t.slice(0, t.provisional);
        if (n) {
          e(null, r);
        } else {
          queueMicrotask(() => e(null, r));
        }
        return;
      }
      this.#U.push(e);
      if (this.#O) {
        return;
      }
      this.#O = true;
      let a = this.fullpath();
      this.#e.readdir(a, {
        withFileTypes: true
      }, (r, o) => {
        if (r) {
          this.#v(r.code);
          t.provisional = 0;
        } else {
          for (let c of o) {
            this.#L(c, t);
          }
          this.#S(t);
        }
        this.#Z(t.slice(0, t.provisional));
        return;
      });
    }
    #Y;
    async readdir() {
      if (!this.canReaddir()) {
        return [];
      }
      let e = this.children();
      if (this.calledReaddir()) {
        return e.slice(0, e.provisional);
      }
      let n = this.fullpath();
      if (this.#Y) {
        await this.#Y;
      } else {
        let t = () => {};
        this.#Y = new Promise(a => t = a);
        try {
          for (let a of await this.#e.promises.readdir(n, {
            withFileTypes: true
          })) {
            this.#L(a, e);
          }
          this.#S(e);
        } catch (a) {
          this.#v(a.code);
          e.provisional = 0;
        }
        this.#Y = undefined;
        t();
      }
      return e.slice(0, e.provisional);
    }
    readdirSync() {
      if (!this.canReaddir()) {
        return [];
      }
      let e = this.children();
      if (this.calledReaddir()) {
        return e.slice(0, e.provisional);
      }
      let n = this.fullpath();
      try {
        for (let t of this.#e.readdirSync(n, {
          withFileTypes: true
        })) {
          this.#L(t, e);
        }
        this.#S(e);
      } catch (t) {
        this.#v(t.code);
        e.provisional = 0;
      }
      return e.slice(0, e.provisional);
    }
    canReaddir() {
      if (this.#l & cAn) {
        return false;
      }
      let e = Gm & this.#l;
      if (e !== Lm && e !== xb && e !== p6) {
        return false;
      }
      return true;
    }
    shouldWalk(e, n) {
      return (this.#l & xb) === xb && !(this.#l & cAn) && !e.has(this) && (!n || n(this));
    }
    async realpath() {
      if (this.#F) {
        return this.#F;
      }
      if ((rye | aye | pd) & this.#l) {
        return;
      }
      try {
        let e = await this.#e.promises.realpath(this.fullpath());
        return this.#F = this.resolve(e);
      } catch (e) {
        this.#z();
      }
    }
    realpathSync() {
      if (this.#F) {
        return this.#F;
      }
      if ((rye | aye | pd) & this.#l) {
        return;
      }
      try {
        let e = this.#e.realpathSync(this.fullpath());
        return this.#F = this.resolve(e);
      } catch (e) {
        this.#z();
      }
    }
    [hAn](e) {
      if (e === this) {
        return;
      }
      e.isCWD = false;
      this.isCWD = true;
      let n = new Set([]);
      let t = [];
      let a = this;
      while (a && a.parent) {
        n.add(a);
        a.#f = t.join(this.sep);
        a.#D = t.join("/");
        a = a.parent;
        t.push("..");
      }
      a = e;
      while (a && a.parent && !n.has(a)) {
        a.#f = undefined;
        a.#D = undefined;
        a = a.parent;
      }
    }
  };
  oye = class oye extends xA {
    sep = "\\";
    splitSep = Tst;
    constructor(e, n = Lm, t, a, r, o, c) {
      super(e, n, t, a, r, o, c);
    }
    newChild(e, n = Lm, t = {}) {
      return new oye(e, n, this.root, this.roots, this.nocase, this.childrenCache(), t);
    }
    getRootString(e) {
      return N2e.parse(e).root;
    }
    getRoot(e) {
      e = Pst(e.toUpperCase());
      if (e === this.root.name) {
        return this.root;
      }
      for (let [n, t] of Object.entries(this.roots)) {
        if (this.sameRoot(e, n)) {
          return this.roots[e] = t;
        }
      }
      return this.roots[e] = new jse(e, this).root;
    }
    sameRoot(e, n = this.root.name) {
      e = e.toUpperCase().replace(/\//g, "\\").replace(pAn, "$1\\");
      return e === n;
    }
  };
  cye = class cye extends xA {
    splitSep = "/";
    sep = "/";
    constructor(e, n = Lm, t, a, r, o, c) {
      super(e, n, t, a, r, o, c);
    }
    getRootString(e) {
      if (e.startsWith("/")) {
        return "/";
      } else {
        return "";
      }
    }
    getRoot(e) {
      return this.root;
    }
    newChild(e, n = Lm, t = {}) {
      return new cye(e, n, this.root, this.roots, this.nocase, this.childrenCache(), t);
    }
  };
  L2e = class L2e {
    root;
    rootPath;
    roots;
    cwd;
    #e;
    #n;
    #t;
    nocase;
    #a;
    constructor(e = process.cwd(), n, t, {
      nocase: a,
      childrenCacheSize: r = 16384,
      fs: o = Lse
    } = {}) {
      this.#a = lAn(o);
      if (e instanceof URL || e.startsWith("file://")) {
        e = qst(e);
      }
      let c = n.resolve(e);
      this.roots = Object.create(null);
      this.rootPath = this.parseRootPath(c);
      this.#e = new G2e();
      this.#n = new G2e();
      this.#t = new fAn(r);
      let s = c.substring(this.rootPath.length).split(t);
      if (s.length === 1 && !s[0]) {
        s.pop();
      }
      if (a === undefined) {
        throw new TypeError("must provide nocase setting to PathScurryBase ctor");
      }
      this.nocase = a;
      this.root = this.newRoot(this.#a);
      this.roots[this.rootPath] = this.root;
      let A = this.root;
      let l = s.length - 1;
      let p = n.sep;
      let g = this.rootPath;
      let b = false;
      for (let f of s) {
        let h = l--;
        A = A.child(f, {
          relative: new Array(h).fill("..").join(p),
          relativePosix: new Array(h).fill("..").join("/"),
          fullpath: g += (b ? "" : p) + f
        });
        b = true;
      }
      this.cwd = A;
    }
    depth(e = this.cwd) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      }
      return e.depth();
    }
    childrenCache() {
      return this.#t;
    }
    resolve(...e) {
      let n = "";
      for (let r = e.length - 1; r >= 0; r--) {
        let o = e[r];
        if (!o || o === ".") {
          continue;
        }
        n = n ? `${o}/${n}` : o;
        if (this.isAbsolute(o)) {
          break;
        }
      }
      let t = this.#e.get(n);
      if (t !== undefined) {
        return t;
      }
      let a = this.cwd.resolve(n).fullpath();
      this.#e.set(n, a);
      return a;
    }
    resolvePosix(...e) {
      let n = "";
      for (let r = e.length - 1; r >= 0; r--) {
        let o = e[r];
        if (!o || o === ".") {
          continue;
        }
        n = n ? `${o}/${n}` : o;
        if (this.isAbsolute(o)) {
          break;
        }
      }
      let t = this.#n.get(n);
      if (t !== undefined) {
        return t;
      }
      let a = this.cwd.resolve(n).fullpathPosix();
      this.#n.set(n, a);
      return a;
    }
    relative(e = this.cwd) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      }
      return e.relative();
    }
    relativePosix(e = this.cwd) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      }
      return e.relativePosix();
    }
    basename(e = this.cwd) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      }
      return e.name;
    }
    dirname(e = this.cwd) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      }
      return (e.parent || e).fullpath();
    }
    async readdir(e = this.cwd, n = {
      withFileTypes: true
    }) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e;
        e = this.cwd;
      }
      let {
        withFileTypes: t
      } = n;
      if (!e.canReaddir()) {
        return [];
      } else {
        let a = await e.readdir();
        if (t) {
          return a;
        } else {
          return a.map(r => r.name);
        }
      }
    }
    readdirSync(e = this.cwd, n = {
      withFileTypes: true
    }) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e;
        e = this.cwd;
      }
      let {
        withFileTypes: t = true
      } = n;
      if (!e.canReaddir()) {
        return [];
      } else if (t) {
        return e.readdirSync();
      } else {
        return e.readdirSync().map(a => a.name);
      }
    }
    async lstat(e = this.cwd) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      }
      return e.lstat();
    }
    lstatSync(e = this.cwd) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      }
      return e.lstatSync();
    }
    async readlink(e = this.cwd, {
      withFileTypes: n
    } = {
      withFileTypes: false
    }) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e.withFileTypes;
        e = this.cwd;
      }
      let t = await e.readlink();
      if (n) {
        return t;
      } else {
        return t?.fullpath();
      }
    }
    readlinkSync(e = this.cwd, {
      withFileTypes: n
    } = {
      withFileTypes: false
    }) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e.withFileTypes;
        e = this.cwd;
      }
      let t = e.readlinkSync();
      if (n) {
        return t;
      } else {
        return t?.fullpath();
      }
    }
    async realpath(e = this.cwd, {
      withFileTypes: n
    } = {
      withFileTypes: false
    }) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e.withFileTypes;
        e = this.cwd;
      }
      let t = await e.realpath();
      if (n) {
        return t;
      } else {
        return t?.fullpath();
      }
    }
    realpathSync(e = this.cwd, {
      withFileTypes: n
    } = {
      withFileTypes: false
    }) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e.withFileTypes;
        e = this.cwd;
      }
      let t = e.realpathSync();
      if (n) {
        return t;
      } else {
        return t?.fullpath();
      }
    }
    async walk(e = this.cwd, n = {}) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e;
        e = this.cwd;
      }
      let {
        withFileTypes: t = true,
        follow: a = false,
        filter: r,
        walkFilter: o
      } = n;
      let c = [];
      if (!r || r(e)) {
        c.push(t ? e : e.fullpath());
      }
      let s = new Set();
      let A = (p, g) => {
        s.add(p);
        p.readdirCB((b, f) => {
          if (b) {
            return g(b);
          }
          let h = f.length;
          if (!h) {
            return g();
          }
          let y = () => {
            if (--h === 0) {
              g();
            }
          };
          for (let w of f) {
            if (!r || r(w)) {
              c.push(t ? w : w.fullpath());
            }
            if (a && w.isSymbolicLink()) {
              w.realpath().then(C => C?.isUnknown() ? C.lstat() : C).then(C => C?.shouldWalk(s, o) ? A(C, y) : y());
            } else if (w.shouldWalk(s, o)) {
              A(w, y);
            } else {
              y();
            }
          }
        }, true);
      };
      let l = e;
      return new Promise((p, g) => {
        A(l, b => {
          if (b) {
            return g(b);
          }
          p(c);
        });
      });
    }
    walkSync(e = this.cwd, n = {}) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e;
        e = this.cwd;
      }
      let {
        withFileTypes: t = true,
        follow: a = false,
        filter: r,
        walkFilter: o
      } = n;
      let c = [];
      if (!r || r(e)) {
        c.push(t ? e : e.fullpath());
      }
      let s = new Set([e]);
      for (let A of s) {
        let l = A.readdirSync();
        for (let p of l) {
          if (!r || r(p)) {
            c.push(t ? p : p.fullpath());
          }
          let g = p;
          if (p.isSymbolicLink()) {
            if (!a || !(g = p.realpathSync())) {
              continue;
            }
            if (g.isUnknown()) {
              g.lstatSync();
            }
          }
          if (g.shouldWalk(s, o)) {
            s.add(g);
          }
        }
      }
      return c;
    }
    [Symbol.asyncIterator]() {
      return this.iterate();
    }
    iterate(e = this.cwd, n = {}) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e;
        e = this.cwd;
      }
      return this.stream(e, n)[Symbol.asyncIterator]();
    }
    [Symbol.iterator]() {
      return this.iterateSync();
    }
    *iterateSync(e = this.cwd, n = {}) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e;
        e = this.cwd;
      }
      let {
        withFileTypes: t = true,
        follow: a = false,
        filter: r,
        walkFilter: o
      } = n;
      if (!r || r(e)) {
        yield t ? e : e.fullpath();
      }
      let c = new Set([e]);
      for (let s of c) {
        let A = s.readdirSync();
        for (let l of A) {
          if (!r || r(l)) {
            yield t ? l : l.fullpath();
          }
          let p = l;
          if (l.isSymbolicLink()) {
            if (!a || !(p = l.realpathSync())) {
              continue;
            }
            if (p.isUnknown()) {
              p.lstatSync();
            }
          }
          if (p.shouldWalk(c, o)) {
            c.add(p);
          }
        }
      }
    }
    stream(e = this.cwd, n = {}) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e;
        e = this.cwd;
      }
      let {
        withFileTypes: t = true,
        follow: a = false,
        filter: r,
        walkFilter: o
      } = n;
      let c = new l6({
        objectMode: true
      });
      if (!r || r(e)) {
        c.write(t ? e : e.fullpath());
      }
      let s = new Set();
      let A = [e];
      let l = 0;
      let p = () => {
        let g = false;
        while (!g) {
          let b = A.shift();
          if (!b) {
            if (l === 0) {
              c.end();
            }
            return;
          }
          l++;
          s.add(b);
          let f = (y, w, C = false) => {
            if (y) {
              return c.emit("error", y);
            }
            if (a && !C) {
              let Q = [];
              for (let I of w) {
                if (I.isSymbolicLink()) {
                  Q.push(I.realpath().then(M => M?.isUnknown() ? M.lstat() : M));
                }
              }
              if (Q.length) {
                Promise.all(Q).then(() => f(null, w, true));
                return;
              }
            }
            for (let Q of w) {
              if (Q && (!r || r(Q))) {
                if (!c.write(t ? Q : Q.fullpath())) {
                  g = true;
                }
              }
            }
            l--;
            for (let Q of w) {
              let I = Q.realpathCached() || Q;
              if (I.shouldWalk(s, o)) {
                A.push(I);
              }
            }
            if (g && !c.flowing) {
              c.once("drain", p);
            } else if (!h) {
              p();
            }
          };
          let h = true;
          b.readdirCB(f, true);
          h = false;
        }
      };
      p();
      return c;
    }
    streamSync(e = this.cwd, n = {}) {
      if (typeof e === "string") {
        e = this.cwd.resolve(e);
      } else if (!(e instanceof xA)) {
        n = e;
        e = this.cwd;
      }
      let {
        withFileTypes: t = true,
        follow: a = false,
        filter: r,
        walkFilter: o
      } = n;
      let c = new l6({
        objectMode: true
      });
      let s = new Set();
      if (!r || r(e)) {
        c.write(t ? e : e.fullpath());
      }
      let A = [e];
      let l = 0;
      let p = () => {
        let g = false;
        while (!g) {
          let b = A.shift();
          if (!b) {
            if (l === 0) {
              c.end();
            }
            return;
          }
          l++;
          s.add(b);
          let f = b.readdirSync();
          for (let h of f) {
            if (!r || r(h)) {
              if (!c.write(t ? h : h.fullpath())) {
                g = true;
              }
            }
          }
          l--;
          for (let h of f) {
            let y = h;
            if (h.isSymbolicLink()) {
              if (!a || !(y = h.realpathSync())) {
                continue;
              }
              if (y.isUnknown()) {
                y.lstatSync();
              }
            }
            if (y.shouldWalk(s, o)) {
              A.push(y);
            }
          }
        }
        if (g && !c.flowing) {
          c.once("drain", p);
        }
      };
      p();
      return c;
    }
    chdir(e = this.cwd) {
      let n = this.cwd;
      this.cwd = typeof e === "string" ? this.cwd.resolve(e) : e;
      this.cwd[hAn](n);
    }
  };
  jse = class jse extends L2e {
    sep = "\\";
    constructor(e = process.cwd(), n = {}) {
      let {
        nocase: t = true
      } = n;
      super(e, N2e, "\\", {
        ...n,
        nocase: t
      });
      this.nocase = t;
      for (let a = this.cwd; a; a = a.parent) {
        a.nocase = this.nocase;
      }
    }
    parseRootPath(e) {
      return N2e.parse(e).root.toUpperCase();
    }
    newRoot(e) {
      return new oye(this.rootPath, xb, undefined, this.roots, this.nocase, this.childrenCache(), {
        fs: e
      });
    }
    isAbsolute(e) {
      return e.startsWith("/") || e.startsWith("\\") || /^[a-z]:(\/|\\)/i.test(e);
    }
  };
  Use = class Use extends L2e {
    sep = "/";
    constructor(e = process.cwd(), n = {}) {
      let {
        nocase: t = false
      } = n;
      super(e, Mst, "/", {
        ...n,
        nocase: t
      });
      this.nocase = t;
    }
    parseRootPath(e) {
      return "/";
    }
    newRoot(e) {
      return new cye(this.rootPath, xb, undefined, this.roots, this.nocase, this.childrenCache(), {
        fs: e
      });
    }
    isAbsolute(e) {
      return e.startsWith("/");
    }
  };
  sye = class sye extends Use {
    constructor(e = process.cwd(), n = {}) {
      let {
        nocase: t = true
      } = n;
      super(e, {
        ...n,
        nocase: t
      });
    }
  };
  Xna = process.platform === "win32" ? oye : cye;
  yAn = process.platform === "win32" ? jse : process.platform === "darwin" ? sye : Use;
});
class RT {
  #e;
  #n;
  #t;
  length;
  #a;
  #r;
  #i;
  #A;
  #o;
  #c;
  #p = true;
  constructor(e, n, t, a) {
    if (!Xst(e)) {
      throw new TypeError("empty pattern list");
    }
    if (!Vst(n)) {
      throw new TypeError("empty glob list");
    }
    if (n.length !== e.length) {
      throw new TypeError("mismatched pattern list and glob list lengths");
    }
    this.length = e.length;
    if (t < 0 || t >= this.length) {
      throw new TypeError("index out of range");
    }
    this.#e = e;
    this.#n = n;
    this.#t = t;
    this.#a = a;
    if (this.#t === 0) {
      if (this.isUNC()) {
        let [r, o, c, s, ...A] = this.#e;
        let [l, p, g, b, ...f] = this.#n;
        if (A[0] === "") {
          A.shift();
          f.shift();
        }
        let h = [r, o, c, s, ""].join("/");
        let y = [l, p, g, b, ""].join("/");
        this.#e = [h, ...A];
        this.#n = [y, ...f];
        this.length = this.#e.length;
      } else if (this.isDrive() || this.isAbsolute()) {
        let [r, ...o] = this.#e;
        let [c, ...s] = this.#n;
        if (o[0] === "") {
          o.shift();
          s.shift();
        }
        let A = r + "/";
        let l = c + "/";
        this.#e = [A, ...o];
        this.#n = [l, ...s];
        this.length = this.#e.length;
      }
    }
  }
  pattern() {
    return this.#e[this.#t];
  }
  isString() {
    return typeof this.#e[this.#t] === "string";
  }
  isGlobstar() {
    return this.#e[this.#t] === Es;
  }
  isRegExp() {
    return this.#e[this.#t] instanceof RegExp;
  }
  globString() {
    return this.#i = this.#i || (this.#t === 0 ? this.isAbsolute() ? this.#n[0] + this.#n.slice(1).join("/") : this.#n.join("/") : this.#n.slice(this.#t).join("/"));
  }
  hasMore() {
    return this.length > this.#t + 1;
  }
  rest() {
    if (this.#r !== undefined) {
      return this.#r;
    }
    if (!this.hasMore()) {
      return this.#r = null;
    }
    this.#r = new RT(this.#e, this.#n, this.#t + 1, this.#a);
    this.#r.#c = this.#c;
    this.#r.#o = this.#o;
    this.#r.#A = this.#A;
    return this.#r;
  }
  isUNC() {
    let e = this.#e;
    if (this.#o !== undefined) {
      return this.#o;
    } else {
      return this.#o = this.#a === "win32" && this.#t === 0 && e[0] === "" && e[1] === "" && typeof e[2] === "string" && !!e[2] && typeof e[3] === "string" && !!e[3];
    }
  }
  isDrive() {
    let e = this.#e;
    if (this.#A !== undefined) {
      return this.#A;
    } else {
      return this.#A = this.#a === "win32" && this.#t === 0 && this.length > 1 && typeof e[0] === "string" && /^[a-z]:$/i.test(e[0]);
    }
  }
  isAbsolute() {
    let e = this.#e;
    if (this.#c !== undefined) {
      return this.#c;
    } else {
      return this.#c = e[0] === "" && e.length > 1 || this.isDrive() || this.isUNC();
    }
  }
  root() {
    let e = this.#e[0];
    if (typeof e === "string" && this.isAbsolute() && this.#t === 0) {
      return e;
    } else {
      return "";
    }
  }
  checkFollowGlobstar() {
    return this.#t !== 0 && !!this.isGlobstar() && !!this.#p;
  }
  markFollowGlobstar() {
    if (this.#t === 0 || !this.isGlobstar() || !this.#p) {
      return false;
    }
    this.#p = false;
    return true;
  }
}
var Xst = e => e.length >= 1;
var Vst = e => e.length >= 1;
var M2e = G(() => {
  xC();
});
class Sse {
  relative;
  relativeChildren;
  absolute;
  absoluteChildren;
  platform;
  mmopts;
  constructor(e, {
    nobrace: n,
    nocase: t,
    noext: a,
    noglobstar: r,
    platform: o = eAt
  }) {
    this.relative = [];
    this.absolute = [];
    this.relativeChildren = [];
    this.absoluteChildren = [];
    this.platform = o;
    this.mmopts = {
      dot: true,
      nobrace: n,
      nocase: t,
      noext: a,
      noglobstar: r,
      optimizationLevel: 2,
      platform: o,
      nocomment: true,
      nonegate: true
    };
    for (let c of e) {
      this.add(c);
    }
  }
  add(e) {
    let n = new Nm(e, this.mmopts);
    for (let t = 0; t < n.set.length; t++) {
      let a = n.set[t];
      let r = n.globParts[t];
      if (!a || !r) {
        throw new Error("invalid pattern object");
      }
      while (a[0] === "." && r[0] === ".") {
        a.shift();
        r.shift();
      }
      let o = new RT(a, r, 0, this.platform);
      let c = new Nm(o.globString(), this.mmopts);
      let s = r[r.length - 1] === "**";
      let A = o.isAbsolute();
      if (A) {
        this.absolute.push(c);
      } else {
        this.relative.push(c);
      }
      if (s) {
        if (A) {
          this.absoluteChildren.push(c);
        } else {
          this.relativeChildren.push(c);
        }
      }
    }
  }
  ignored(e) {
    let n = e.fullpath();
    let t = `${n}/`;
    let a = e.relative() || ".";
    let r = `${a}/`;
    for (let o of this.relative) {
      if (o.match(a) || o.match(r)) {
        return true;
      }
    }
    for (let o of this.absolute) {
      if (o.match(n) || o.match(t)) {
        return true;
      }
    }
    return false;
  }
  childrenIgnored(e) {
    let n = e.fullpath() + "/";
    let t = (e.relative() || ".") + "/";
    for (let a of this.relativeChildren) {
      if (a.match(t)) {
        return true;
      }
    }
    for (let a of this.absoluteChildren) {
      if (a.match(n)) {
        return true;
      }
    }
    return false;
  }
}
var eAt;
var q2e = G(() => {
  xC();
  M2e();
  eAt = typeof process === "object" && process && typeof process.platform === "string" ? process.platform : "linux";
});
class j2e {
  store;
  constructor(e = new Map()) {
    this.store = e;
  }
  copy() {
    return new j2e(new Map(this.store));
  }
  hasWalked(e, n) {
    return this.store.get(e.fullpath())?.has(n.globString());
  }
  storeWalked(e, n) {
    let t = e.fullpath();
    let a = this.store.get(t);
    if (a) {
      a.add(n.globString());
    } else {
      this.store.set(t, new Set([n.globString()]));
    }
  }
}
class BAn {
  store = new Map();
  add(e, n, t) {
    let a = (n ? 2 : 0) | (t ? 1 : 0);
    let r = this.store.get(e);
    this.store.set(e, r === undefined ? a : a & r);
  }
  entries() {
    return [...this.store.entries()].map(([e, n]) => [e, !!(n & 2), !!(n & 1)]);
  }
}
class _An {
  store = new Map();
  add(e, n) {
    if (!e.canReaddir()) {
      return;
    }
    let t = this.store.get(e);
    if (t) {
      if (!t.find(a => a.globString() === n.globString())) {
        t.push(n);
      }
    } else {
      this.store.set(e, [n]);
    }
  }
  get(e) {
    let n = this.store.get(e);
    if (!n) {
      throw new Error("attempting to walk unknown path");
    }
    return n;
  }
  entries() {
    return this.keys().map(e => [e, this.store.get(e)]);
  }
  keys() {
    return [...this.store.keys()].filter(e => e.canReaddir());
  }
}
class zse {
  hasWalkedCache;
  matches = new BAn();
  subwalks = new _An();
  patterns;
  follow;
  dot;
  opts;
  constructor(e, n) {
    this.opts = e;
    this.follow = !!e.follow;
    this.dot = !!e.dot;
    this.hasWalkedCache = n ? n.copy() : new j2e();
  }
  processPatterns(e, n) {
    this.patterns = n;
    let t = n.map(a => [e, a]);
    for (let [a, r] of t) {
      this.hasWalkedCache.storeWalked(a, r);
      let o = r.root();
      let c = r.isAbsolute() && this.opts.absolute !== false;
      if (o) {
        a = a.resolve(o === "/" && this.opts.root !== undefined ? this.opts.root : o);
        let p = r.rest();
        if (!p) {
          this.matches.add(a, true, false);
          continue;
        } else {
          r = p;
        }
      }
      if (a.isENOENT()) {
        continue;
      }
      let s;
      let A;
      let l = false;
      while (typeof (s = r.pattern()) === "string" && (A = r.rest())) {
        a = a.resolve(s);
        r = A;
        l = true;
      }
      s = r.pattern();
      A = r.rest();
      if (l) {
        if (this.hasWalkedCache.hasWalked(a, r)) {
          continue;
        }
        this.hasWalkedCache.storeWalked(a, r);
      }
      if (typeof s === "string") {
        let p = s === ".." || s === "" || s === ".";
        this.matches.add(a.resolve(s), c, p);
        continue;
      } else if (s === Es) {
        if (!a.isSymbolicLink() || this.follow || r.checkFollowGlobstar()) {
          this.subwalks.add(a, r);
        }
        let p = A?.pattern();
        let g = A?.rest();
        if (!A || (p === "" || p === ".") && !g) {
          this.matches.add(a, c, p === "" || p === ".");
        } else if (p === "..") {
          let b = a.parent || a;
          if (!g) {
            this.matches.add(b, c, true);
          } else if (!this.hasWalkedCache.hasWalked(b, g)) {
            this.subwalks.add(b, g);
          }
        }
      } else if (s instanceof RegExp) {
        this.subwalks.add(a, r);
      }
    }
    return this;
  }
  subwalkTargets() {
    return this.subwalks.keys();
  }
  child() {
    return new zse(this.opts, this.hasWalkedCache);
  }
  filterEntries(e, n) {
    let t = this.subwalks.get(e);
    let a = this.child();
    for (let r of n) {
      for (let o of t) {
        let c = o.isAbsolute();
        let s = o.pattern();
        let A = o.rest();
        if (s === Es) {
          a.testGlobstar(r, o, A, c);
        } else if (s instanceof RegExp) {
          a.testRegExp(r, s, A, c);
        } else {
          a.testString(r, s, A, c);
        }
      }
    }
    return a;
  }
  testGlobstar(e, n, t, a) {
    if (this.dot || !e.name.startsWith(".")) {
      if (!n.hasMore()) {
        this.matches.add(e, a, false);
      }
      if (e.canReaddir()) {
        if (this.follow || !e.isSymbolicLink()) {
          this.subwalks.add(e, n);
        } else if (e.isSymbolicLink()) {
          if (t && n.checkFollowGlobstar()) {
            this.subwalks.add(e, t);
          } else if (n.markFollowGlobstar()) {
            this.subwalks.add(e, n);
          }
        }
      }
    }
    if (t) {
      let r = t.pattern();
      if (typeof r === "string" && r !== ".." && r !== "" && r !== ".") {
        this.testString(e, r, t.rest(), a);
      } else if (r === "..") {
        let o = e.parent || e;
        this.subwalks.add(o, t);
      } else if (r instanceof RegExp) {
        this.testRegExp(e, r, t.rest(), a);
      }
    }
  }
  testRegExp(e, n, t, a) {
    if (!n.test(e.name)) {
      return;
    }
    if (!t) {
      this.matches.add(e, a, false);
    } else {
      this.subwalks.add(e, t);
    }
  }
  testString(e, n, t, a) {
    if (!e.isNamed(n)) {
      return;
    }
    if (!t) {
      this.matches.add(e, a, false);
    } else {
      this.subwalks.add(e, t);
    }
  }
}
var CAn = G(() => {
  xC();
});
class U2e {
  path;
  patterns;
  opts;
  seen = new Set();
  paused = false;
  aborted = false;
  #e = [];
  #n;
  #t;
  signal;
  maxDepth;
  includeChildMatches;
  constructor(e, n, t) {
    this.patterns = e;
    this.path = n;
    this.opts = t;
    this.#t = !t.posix && t.platform === "win32" ? "\\" : "/";
    this.includeChildMatches = t.includeChildMatches !== false;
    if (t.ignore || !this.includeChildMatches) {
      this.#n = nAt(t.ignore ?? [], t);
      if (!this.includeChildMatches && typeof this.#n.add !== "function") {
        throw new Error("cannot ignore child matches, ignore lacks add() method.");
      }
    }
    this.maxDepth = t.maxDepth || Infinity;
    if (t.signal) {
      this.signal = t.signal;
      this.signal.addEventListener("abort", () => {
        this.#e.length = 0;
      });
    }
  }
  #a(e) {
    return this.seen.has(e) || !!this.#n?.ignored?.(e);
  }
  #r(e) {
    return !!this.#n?.childrenIgnored?.(e);
  }
  pause() {
    this.paused = true;
  }
  resume() {
    if (this.signal?.aborted) {
      return;
    }
    this.paused = false;
    let e = undefined;
    while (!this.paused && (e = this.#e.shift())) {
      e();
    }
  }
  onResume(e) {
    if (this.signal?.aborted) {
      return;
    }
    if (!this.paused) {
      e();
    } else {
      this.#e.push(e);
    }
  }
  async matchCheck(e, n) {
    if (n && this.opts.nodir) {
      return;
    }
    let t;
    if (this.opts.realpath) {
      t = e.realpathCached() || (await e.realpath());
      if (!t) {
        return;
      }
      e = t;
    }
    let r = e.isUnknown() || this.opts.stat ? await e.lstat() : e;
    if (this.opts.follow && this.opts.nodir && r?.isSymbolicLink()) {
      let o = await r.realpath();
      if (o && (o.isUnknown() || this.opts.stat)) {
        await o.lstat();
      }
    }
    return this.matchCheckTest(r, n);
  }
  matchCheckTest(e, n) {
    if (e && (this.maxDepth === Infinity || e.depth() <= this.maxDepth) && (!n || e.canReaddir()) && (!this.opts.nodir || !e.isDirectory()) && (!this.opts.nodir || !this.opts.follow || !e.isSymbolicLink() || !e.realpathCached()?.isDirectory()) && !this.#a(e)) {
      return e;
    } else {
      return undefined;
    }
  }
  matchCheckSync(e, n) {
    if (n && this.opts.nodir) {
      return;
    }
    let t;
    if (this.opts.realpath) {
      t = e.realpathCached() || e.realpathSync();
      if (!t) {
        return;
      }
      e = t;
    }
    let r = e.isUnknown() || this.opts.stat ? e.lstatSync() : e;
    if (this.opts.follow && this.opts.nodir && r?.isSymbolicLink()) {
      let o = r.realpathSync();
      if (o && (o?.isUnknown() || this.opts.stat)) {
        o.lstatSync();
      }
    }
    return this.matchCheckTest(r, n);
  }
  matchFinish(e, n) {
    if (this.#a(e)) {
      return;
    }
    if (!this.includeChildMatches && this.#n?.add) {
      let r = `${e.relativePosix()}/**`;
      this.#n.add(r);
    }
    let t = this.opts.absolute === undefined ? n : this.opts.absolute;
    this.seen.add(e);
    let a = this.opts.mark && e.isDirectory() ? this.#t : "";
    if (this.opts.withFileTypes) {
      this.matchEmit(e);
    } else if (t) {
      let r = this.opts.posix ? e.fullpathPosix() : e.fullpath();
      this.matchEmit(r + a);
    } else {
      let r = this.opts.posix ? e.relativePosix() : e.relative();
      let o = this.opts.dotRelative && !r.startsWith(".." + this.#t) ? "." + this.#t : "";
      this.matchEmit(!r ? "." + a : o + r + a);
    }
  }
  async match(e, n, t) {
    let a = await this.matchCheck(e, t);
    if (a) {
      this.matchFinish(a, n);
    }
  }
  matchSync(e, n, t) {
    let a = this.matchCheckSync(e, t);
    if (a) {
      this.matchFinish(a, n);
    }
  }
  walkCB(e, n, t) {
    if (this.signal?.aborted) {
      t();
    }
    this.walkCB2(e, n, new zse(this.opts), t);
  }
  walkCB2(e, n, t, a) {
    if (this.#r(e)) {
      return a();
    }
    if (this.signal?.aborted) {
      a();
    }
    if (this.paused) {
      this.onResume(() => this.walkCB2(e, n, t, a));
      return;
    }
    t.processPatterns(e, n);
    let r = 1;
    let o = () => {
      if (--r === 0) {
        a();
      }
    };
    for (let [c, s, A] of t.matches.entries()) {
      if (this.#a(c)) {
        continue;
      }
      r++;
      this.match(c, s, A).then(() => o());
    }
    for (let c of t.subwalkTargets()) {
      if (this.maxDepth !== Infinity && c.depth() >= this.maxDepth) {
        continue;
      }
      r++;
      let s = c.readdirCached();
      if (c.calledReaddir()) {
        this.walkCB3(c, s, t, o);
      } else {
        c.readdirCB((A, l) => this.walkCB3(c, l, t, o), true);
      }
    }
    o();
  }
  walkCB3(e, n, t, a) {
    t = t.filterEntries(e, n);
    let r = 1;
    let o = () => {
      if (--r === 0) {
        a();
      }
    };
    for (let [c, s, A] of t.matches.entries()) {
      if (this.#a(c)) {
        continue;
      }
      r++;
      this.match(c, s, A).then(() => o());
    }
    for (let [c, s] of t.subwalks.entries()) {
      r++;
      this.walkCB2(c, s, t.child(), o);
    }
    o();
  }
  walkCBSync(e, n, t) {
    if (this.signal?.aborted) {
      t();
    }
    this.walkCB2Sync(e, n, new zse(this.opts), t);
  }
  walkCB2Sync(e, n, t, a) {
    if (this.#r(e)) {
      return a();
    }
    if (this.signal?.aborted) {
      a();
    }
    if (this.paused) {
      this.onResume(() => this.walkCB2Sync(e, n, t, a));
      return;
    }
    t.processPatterns(e, n);
    let r = 1;
    let o = () => {
      if (--r === 0) {
        a();
      }
    };
    for (let [c, s, A] of t.matches.entries()) {
      if (this.#a(c)) {
        continue;
      }
      this.matchSync(c, s, A);
    }
    for (let c of t.subwalkTargets()) {
      if (this.maxDepth !== Infinity && c.depth() >= this.maxDepth) {
        continue;
      }
      r++;
      let s = c.readdirSync();
      this.walkCB3Sync(c, s, t, o);
    }
    o();
  }
  walkCB3Sync(e, n, t, a) {
    t = t.filterEntries(e, n);
    let r = 1;
    let o = () => {
      if (--r === 0) {
        a();
      }
    };
    for (let [c, s, A] of t.matches.entries()) {
      if (this.#a(c)) {
        continue;
      }
      this.matchSync(c, s, A);
    }
    for (let [c, s] of t.subwalks.entries()) {
      r++;
      this.walkCB2Sync(c, s, t.child(), o);
    }
    o();
  }
}
var nAt = (e, n) => typeof e === "string" ? new Sse([e], n) : Array.isArray(e) ? new Sse(e, n) : e;
var Aye;
var lye;
var kAn = G(() => {
  D2e();
  q2e();
  CAn();
  Aye = class Aye extends U2e {
    matches = new Set();
    constructor(e, n, t) {
      super(e, n, t);
    }
    matchEmit(e) {
      this.matches.add(e);
    }
    async walk() {
      if (this.signal?.aborted) {
        throw this.signal.reason;
      }
      if (this.path.isUnknown()) {
        await this.path.lstat();
      }
      await new Promise((e, n) => {
        this.walkCB(this.path, this.patterns, () => {
          if (this.signal?.aborted) {
            n(this.signal.reason);
          } else {
            e(this.matches);
          }
        });
      });
      return this.matches;
    }
    walkSync() {
      if (this.signal?.aborted) {
        throw this.signal.reason;
      }
      if (this.path.isUnknown()) {
        this.path.lstatSync();
      }
      this.walkCBSync(this.path, this.patterns, () => {
        if (this.signal?.aborted) {
          throw this.signal.reason;
        }
      });
      return this.matches;
    }
  };
  lye = class lye extends U2e {
    results;
    constructor(e, n, t) {
      super(e, n, t);
      this.results = new l6({
        signal: this.signal,
        objectMode: true
      });
      this.results.on("drain", () => this.resume());
      this.results.on("resume", () => this.resume());
    }
    matchEmit(e) {
      this.results.write(e);
      if (!this.results.flowing) {
        this.pause();
      }
    }
    stream() {
      let e = this.path;
      if (e.isUnknown()) {
        e.lstat().then(() => {
          this.walkCB(e, this.patterns, () => this.results.end());
        });
      } else {
        this.walkCB(e, this.patterns, () => this.results.end());
      }
      return this.results;
    }
    streamSync() {
      if (this.path.isUnknown()) {
        this.path.lstatSync();
      }
      this.walkCBSync(this.path, this.patterns, () => this.results.end());
      return this.results;
    }
  };
});
import { fileURLToPath as tAt } from "node:url";
var aAt;
var vb;
var S2e = G(() => {
  xC();
  wAn();
  M2e();
  kAn();
  aAt = typeof process === "object" && process && typeof process.platform === "string" ? process.platform : "linux";
  vb = class vb {
    absolute;
    cwd;
    root;
    dot;
    dotRelative;
    follow;
    ignore;
    magicalBraces;
    mark;
    matchBase;
    maxDepth;
    nobrace;
    nocase;
    nodir;
    noext;
    noglobstar;
    pattern;
    platform;
    realpath;
    scurry;
    stat;
    signal;
    windowsPathsNoEscape;
    withFileTypes;
    includeChildMatches;
    opts;
    patterns;
    constructor(e, n) {
      if (!n) {
        throw new TypeError("glob options required");
      }
      this.withFileTypes = !!n.withFileTypes;
      this.signal = n.signal;
      this.follow = !!n.follow;
      this.dot = !!n.dot;
      this.dotRelative = !!n.dotRelative;
      this.nodir = !!n.nodir;
      this.mark = !!n.mark;
      if (!n.cwd) {
        this.cwd = "";
      } else if (n.cwd instanceof URL || n.cwd.startsWith("file://")) {
        n.cwd = tAt(n.cwd);
      }
      this.cwd = n.cwd || "";
      this.root = n.root;
      this.magicalBraces = !!n.magicalBraces;
      this.nobrace = !!n.nobrace;
      this.noext = !!n.noext;
      this.realpath = !!n.realpath;
      this.absolute = n.absolute;
      this.includeChildMatches = n.includeChildMatches !== false;
      this.noglobstar = !!n.noglobstar;
      this.matchBase = !!n.matchBase;
      this.maxDepth = typeof n.maxDepth === "number" ? n.maxDepth : Infinity;
      this.stat = !!n.stat;
      this.ignore = n.ignore;
      if (this.withFileTypes && this.absolute !== undefined) {
        throw new Error("cannot set absolute and withFileTypes:true");
      }
      if (typeof e === "string") {
        e = [e];
      }
      this.windowsPathsNoEscape = !!n.windowsPathsNoEscape || n.allowWindowsEscape === false;
      if (this.windowsPathsNoEscape) {
        e = e.map(s => s.replace(/\\/g, "/"));
      }
      if (this.matchBase) {
        if (n.noglobstar) {
          throw new TypeError("base matching requires globstar");
        }
        e = e.map(s => s.includes("/") ? s : `./**/${s}`);
      }
      this.pattern = e;
      this.platform = n.platform || aAt;
      this.opts = {
        ...n,
        platform: this.platform
      };
      if (n.scurry) {
        this.scurry = n.scurry;
        if (n.nocase !== undefined && n.nocase !== n.scurry.nocase) {
          throw new Error("nocase option contradicts provided scurry option");
        }
      } else {
        let s = n.platform === "win32" ? jse : n.platform === "darwin" ? sye : n.platform ? Use : yAn;
        this.scurry = new s(this.cwd, {
          nocase: n.nocase,
          fs: n.fs
        });
      }
      this.nocase = this.scurry.nocase;
      let t = this.platform === "darwin" || this.platform === "win32";
      let a = {
        ...n,
        dot: this.dot,
        matchBase: this.matchBase,
        nobrace: this.nobrace,
        nocase: this.nocase,
        nocaseMagicOnly: t,
        nocomment: true,
        noext: this.noext,
        nonegate: true,
        optimizationLevel: 2,
        platform: this.platform,
        windowsPathsNoEscape: this.windowsPathsNoEscape,
        debug: !!this.opts.debug
      };
      let r = this.pattern.map(s => new Nm(s, a));
      let [o, c] = r.reduce((s, A) => {
        s[0].push(...A.set);
        s[1].push(...A.globParts);
        return s;
      }, [[], []]);
      this.patterns = o.map((s, A) => {
        let l = c[A];
        if (!l) {
          throw new Error("invalid pattern object");
        }
        return new RT(s, l, 0, this.platform);
      });
    }
    async walk() {
      return [...(await new Aye(this.patterns, this.scurry.cwd, {
        ...this.opts,
        maxDepth: this.maxDepth !== Infinity ? this.maxDepth + this.scurry.cwd.depth() : Infinity,
        platform: this.platform,
        nocase: this.nocase,
        includeChildMatches: this.includeChildMatches
      }).walk())];
    }
    walkSync() {
      return [...new Aye(this.patterns, this.scurry.cwd, {
        ...this.opts,
        maxDepth: this.maxDepth !== Infinity ? this.maxDepth + this.scurry.cwd.depth() : Infinity,
        platform: this.platform,
        nocase: this.nocase,
        includeChildMatches: this.includeChildMatches
      }).walkSync()];
    }
    stream() {
      return new lye(this.patterns, this.scurry.cwd, {
        ...this.opts,
        maxDepth: this.maxDepth !== Infinity ? this.maxDepth + this.scurry.cwd.depth() : Infinity,
        platform: this.platform,
        nocase: this.nocase,
        includeChildMatches: this.includeChildMatches
      }).stream();
    }
    streamSync() {
      return new lye(this.patterns, this.scurry.cwd, {
        ...this.opts,
        maxDepth: this.maxDepth !== Infinity ? this.maxDepth + this.scurry.cwd.depth() : Infinity,
        platform: this.platform,
        nocase: this.nocase,
        includeChildMatches: this.includeChildMatches
      }).streamSync();
    }
    iterateSync() {
      return this.streamSync()[Symbol.iterator]();
    }
    [Symbol.iterator]() {
      return this.iterateSync();
    }
    iterate() {
      return this.stream()[Symbol.asyncIterator]();
    }
    [Symbol.asyncIterator]() {
      return this.iterate();
    }
  };
});
var z2e = (e, n = {}) => {
  if (!Array.isArray(e)) {
    e = [e];
  }
  for (let t of e) {
    if (new Nm(t, n).hasMagic()) {
      return true;
    }
  }
  return false;
};
var R2e = G(() => {
  xC();
});
function pye(e, n = {}) {
  return new vb(e, n).streamSync();
}
function QAn(e, n = {}) {
  return new vb(e, n).stream();
}
function IAn(e, n = {}) {
  return new vb(e, n).walkSync();
}
async function EAn(e, n = {}) {
  return new vb(e, n).walk();
}
function mye(e, n = {}) {
  return new vb(e, n).iterateSync();
}
function xAn(e, n = {}) {
  return new vb(e, n).iterate();
}
var iAt;
var rAt;
var oAt;
var cAt;
var sAt;
var HT;
var H2e = G(() => {
  xC();
  S2e();
  R2e();
  xC();
  S2e();
  R2e();
  q2e();
  iAt = pye;
  rAt = Object.assign(QAn, {
    sync: pye
  });
  oAt = mye;
  cAt = Object.assign(xAn, {
    sync: mye
  });
  sAt = Object.assign(IAn, {
    stream: pye,
    iterate: mye
  });
  HT = Object.assign(EAn, {
    glob: EAn,
    globSync: IAn,
    sync: sAt,
    globStream: QAn,
    stream: rAt,
    globStreamSync: pye,
    streamSync: iAt,
    globIterate: xAn,
    iterate: cAt,
    globIterateSync: mye,
    iterateSync: oAt,
    Glob: vb,
    hasMagic: z2e,
    escape: UT,
    unescape: Ad
  });
  HT.glob = HT;
});
import * as YT from "fs";
import { dirname as AAt, join as lAt, parse as pAt } from "path";
import { promisify as vAn } from "util";
async function Rse(e) {
  let n = wc(e);
  let t = pAt(n).root;
  while (n !== t) {
    try {
      let r = lAt(n, ".git");
      await mAt(r, YT.constants.F_OK);
      return true;
    } catch (r) {}
    let a = AAt(n);
    if (a === n) {
      break;
    }
    n = a;
  }
  return false;
}
var Dta;
var mAt;
var uye;
var Y2e = G(() => {
  Ey();
  Dta = vAn(YT.readFile);
  mAt = vAn(YT.access);
  uye = ["**/node_modules/**", "**/.git/**", "**/.turbo/**", "**/.next/**", "**/.cache/**", "**/.pnpm/**", "**/.yarn/**", "**/dist/**", "**/build/**", "**/out/**", "**/target/**", "**/.vscode/**", "**/.idea/**", "**/venv/**", "**/__pycache__/**", "**/logs/**", "**/tmp/**", "**/temp/**"];
});
import { readdir as uAt, readFile as dye, stat as Hse } from "fs/promises";
import { join as gye, dirname as DAn, basename as bye, resolve as dAt } from "path";
class Yse {
  rootDirectory;
  _rules = [];
  _initialized = false;
  constructor(e) {
    this.rootDirectory = e;
  }
  static async init() {
    let e = new Yse(process.cwd());
    await e.load();
    return e;
  }
  async load() {
    if (this._initialized) {
      return;
    }
    let e = dAt(this.rootDirectory);
    let n = null;
    try {
      let c = gye(e, "CLAUDE.md");
      if ((await Hse(c)).isFile()) {
        let A = await dye(c, "utf-8");
        n = {
          filename: bye(c, ".md"),
          path: c,
          frontmatter: {
            alwaysApply: true
          },
          body: A
        };
      }
    } catch {}
    let t = null;
    try {
      let c = gye(e, "AGENTS.md");
      if ((await Hse(c)).isFile()) {
        let A = await dye(c, "utf-8");
        t = {
          filename: bye(c, ".md"),
          path: c,
          frontmatter: {
            alwaysApply: true
          },
          body: A
        };
      }
    } catch {}
    let a = new Map();
    let r = (await Rse(e)) ? await this.loadRulesNested(e) : [];
    let o = (await Rse(e)) ? await this.loadRulesFromHierarchy(DAn(e)) : [];
    for (let c of [...o, ...r, ...(n ? [n] : []), ...(t ? [t] : [])]) {
      a.set(c.path, c);
    }
    this._rules = [...a.values()].map(c => this.toCursorRule(c));
    this._initialized = true;
  }
  getAllCursorRules() {
    if (!this._initialized) {
      throw new Error("CursorRulesService not initialized. Call initFromCwd() first.");
    }
    return this._rules;
  }
  toCursorRule(e) {
    let n;
    if (e.frontmatter.alwaysApply === true) {
      n = {
        case: "global",
        value: new xB({})
      };
    } else if (typeof e.frontmatter.globs === "string" && e.frontmatter.globs.trim().length > 0) {
      let t = e.frontmatter.globs.toString().split(",").map(a => a.trim()).filter(Boolean);
      n = {
        case: "fileGlobbed",
        value: new vB({
          globs: t
        })
      };
    } else if (typeof e.frontmatter.description === "string" && e.frontmatter.description.trim().length > 0) {
      n = {
        case: "agentFetched",
        value: new DB({
          description: String(e.frontmatter.description)
        })
      };
    } else {
      n = {
        case: "manuallyAttached",
        value: new FB({})
      };
    }
    return new NB({
      fullPath: e.path,
      content: e.body,
      type: new $B({
        type: n
      })
    });
  }
  async loadRulesFromHierarchy(e) {
    let n = [];
    let t = e;
    while (true) {
      let a = gye(t, ".cursor", "rules");
      if (await this.dirIsDirectory(a)) {
        n.push(...(await this.loadRulesFromDirectory(a)));
      }
      let r = DAn(t);
      if (r === t) {
        break;
      }
      t = r;
    }
    return n;
  }
  async loadRulesNested(e) {
    let n = [];
    try {
      let t = await HT("**/.cursor/rules/**/*.mdc", {
        cwd: e,
        absolute: true,
        dot: true,
        ignore: uye
      });
      for (let a of t) {
        try {
          if (!(await Hse(a)).isFile()) {
            continue;
          }
          let o = await dye(a, "utf-8");
          let c = this.parseRuleFile(o);
          if (c) {
            n.push({
              filename: bye(a, ".mdc"),
              path: a,
              frontmatter: c.frontmatter,
              body: c.body
            });
          }
        } catch {}
      }
    } catch {}
    return n;
  }
  async loadRulesFromDirectory(e) {
    let n = [];
    try {
      let t = await uAt(e);
      for (let a of t) {
        if (!a.endsWith(".mdc")) {
          continue;
        }
        let r = gye(e, a);
        try {
          if (!(await Hse(r)).isFile()) {
            continue;
          }
        } catch {
          continue;
        }
        try {
          let o = await dye(r, "utf-8");
          let c = this.parseRuleFile(o);
          if (c) {
            n.push({
              filename: bye(r, ".mdc"),
              path: r,
              frontmatter: c.frontmatter,
              body: c.body
            });
          }
        } catch {}
      }
    } catch {}
    return n;
  }
  async dirIsDirectory(e) {
    try {
      return (await Hse(e)).isDirectory();
    } catch {
      return false;
    }
  }
  parseRuleFile(e) {
    let n = e.split("---").filter(Boolean);
    if (n.length < 2) {
      return null;
    }
    let t = n[0].trim();
    let a = n.slice(1).join("---").trim();
    let r = {};
    for (let o of t.split(`
`)) {
      let c = o.replace(/\r$/, "");
      let s = c.indexOf(":");
      if (s === -1) {
        continue;
      }
      let A = c.slice(0, s).trim();
      let l = c.slice(s + 1).trim();
      if (l === "true") {
        r[A] = true;
      } else if (l === "false") {
        r[A] = false;
      } else {
        r[A] = l;
      }
    }
    return {
      frontmatter: r,
      body: a
    };
  }
}
var O2e = G(() => {
  cE();
  H2e();
  Y2e();
});
var Z2e;
var Mm;
var J2e = G(() => {
  (function (e) {
    e[e.BITMAP_INFO_HEADER = 40] = "BITMAP_INFO_HEADER";
    e[e.BITMAP_V2_INFO_HEADER = 52] = "BITMAP_V2_INFO_HEADER";
    e[e.BITMAP_V3_INFO_HEADER = 56] = "BITMAP_V3_INFO_HEADER";
    e[e.BITMAP_V4_HEADER = 108] = "BITMAP_V4_HEADER";
    e[e.BITMAP_V5_HEADER = 124] = "BITMAP_V5_HEADER";
  })(Z2e ||= {});
  Mm = Z2e;
});
function K2e(e, n, t, a) {
  let r = ~e + 1 & e;
  let o = ~n + 1 & n;
  let c = ~t + 1 & t;
  let s = ~a + 1 & a;
  let A = e / r + 1;
  let l = n / o + 1;
  let p = t / c + 1;
  let g = a / s + 1;
  return {
    shiftRed: b => (b & e) / r * 256 / A,
    shiftGreen: b => (b & n) / o * 256 / l,
    shiftBlue: b => (b & t) / c * 256 / p,
    shiftAlpha: a !== 0 ? b => (b & a) / s * 256 / g : () => 255
  };
}
var xy;
var P2e = G(() => {
  (function (e) {
    e[e.NONE = 0] = "NONE";
    e[e.BI_RLE8 = 1] = "BI_RLE8";
    e[e.BI_RLE4 = 2] = "BI_RLE4";
    e[e.BI_BIT_FIELDS = 3] = "BI_BIT_FIELDS";
    e[e.BI_ALPHA_BIT_FIELDS = 6] = "BI_ALPHA_BIT_FIELDS";
  })(xy ||= {});
});
class fye {
  flag;
  fileSize;
  reserved1;
  reserved2;
  offset;
  headerSize;
  width;
  height;
  planes;
  bitPP;
  compression;
  rawSize;
  hr;
  vr;
  colors;
  importantColors;
  palette;
  data;
  maskRed;
  maskGreen;
  maskBlue;
  maskAlpha;
  toRGBA;
  pos;
  bottomUp;
  buffer;
  locRed;
  locGreen;
  locBlue;
  locAlpha;
  shiftRed;
  shiftGreen;
  shiftBlue;
  shiftAlpha;
  constructor(e, {
    toRGBA: n
  } = {
    toRGBA: false
  }) {
    this.buffer = e;
    this.toRGBA = !!n;
    this.pos = 0;
    this.bottomUp = true;
    this.flag = this.buffer.toString("utf-8", 0, this.pos += 2);
    if (this.flag !== "BM") {
      throw new Error("Invalid BMP File");
    }
    this.locRed = this.toRGBA ? 0 : 3;
    this.locGreen = this.toRGBA ? 1 : 2;
    this.locBlue = this.toRGBA ? 2 : 1;
    this.locAlpha = this.toRGBA ? 3 : 0;
    this.parseHeader();
    this.parseRGBA();
  }
  parseHeader() {
    this.fileSize = this.readUInt32LE();
    this.reserved1 = this.buffer.readUInt16LE(this.pos);
    this.pos += 2;
    this.reserved2 = this.buffer.readUInt16LE(this.pos);
    this.pos += 2;
    this.offset = this.readUInt32LE();
    this.headerSize = this.readUInt32LE();
    if (!(this.headerSize in Mm)) {
      throw new Error(`Unsupported BMP header size ${this.headerSize}`);
    }
    this.width = this.readUInt32LE();
    this.height = this.readUInt32LE();
    this.height = this.height > 2147483647 ? this.height - 4294967296 : this.height;
    this.planes = this.buffer.readUInt16LE(this.pos);
    this.pos += 2;
    this.bitPP = this.buffer.readUInt16LE(this.pos);
    this.pos += 2;
    this.compression = this.readUInt32LE();
    this.rawSize = this.readUInt32LE();
    this.hr = this.readUInt32LE();
    this.vr = this.readUInt32LE();
    this.colors = this.readUInt32LE();
    this.importantColors = this.readUInt32LE();
    if (this.bitPP === 32) {
      this.maskAlpha = 0;
      this.maskRed = 16711680;
      this.maskGreen = 65280;
      this.maskBlue = 255;
    } else if (this.bitPP === 16) {
      this.maskAlpha = 0;
      this.maskRed = 31744;
      this.maskGreen = 992;
      this.maskBlue = 31;
    }
    if (this.headerSize > Mm.BITMAP_INFO_HEADER || this.compression === xy.BI_BIT_FIELDS || this.compression === xy.BI_ALPHA_BIT_FIELDS) {
      this.maskRed = this.readUInt32LE();
      this.maskGreen = this.readUInt32LE();
      this.maskBlue = this.readUInt32LE();
    }
    if (this.headerSize > Mm.BITMAP_V2_INFO_HEADER || this.compression === xy.BI_ALPHA_BIT_FIELDS) {
      this.maskAlpha = this.readUInt32LE();
    }
    if (this.headerSize > Mm.BITMAP_V3_INFO_HEADER) {
      this.pos += Mm.BITMAP_V4_HEADER - Mm.BITMAP_V3_INFO_HEADER;
    }
    if (this.headerSize > Mm.BITMAP_V4_HEADER) {
      this.pos += Mm.BITMAP_V5_HEADER - Mm.BITMAP_V4_HEADER;
    }
    if (this.bitPP <= 8 || this.colors > 0) {
      let n = this.colors === 0 ? 1 << this.bitPP : this.colors;
      this.palette = new Array(n);
      for (let t = 0; t < n; t++) {
        let a = this.buffer.readUInt8(this.pos++);
        let r = this.buffer.readUInt8(this.pos++);
        let o = this.buffer.readUInt8(this.pos++);
        let c = this.buffer.readUInt8(this.pos++);
        this.palette[t] = {
          red: o,
          green: r,
          blue: a,
          quad: c
        };
      }
    }
    if (this.height < 0) {
      this.height *= -1;
      this.bottomUp = false;
    }
    let e = K2e(this.maskRed, this.maskGreen, this.maskBlue, this.maskAlpha);
    this.shiftRed = e.shiftRed;
    this.shiftGreen = e.shiftGreen;
    this.shiftBlue = e.shiftBlue;
    this.shiftAlpha = e.shiftAlpha;
  }
  parseRGBA() {
    this.data = Buffer.alloc(this.width * this.height * 4);
    switch (this.bitPP) {
      case 1:
        this.bit1();
        break;
      case 4:
        this.bit4();
        break;
      case 8:
        this.bit8();
        break;
      case 16:
        this.bit16();
        break;
      case 24:
        this.bit24();
        break;
      default:
        this.bit32();
    }
  }
  bit1() {
    let e = Math.ceil(this.width / 8);
    let n = e % 4;
    let t = n !== 0 ? 4 - n : 0;
    let a;
    this.scanImage(t, e, (r, o) => {
      if (o !== a) {
        a = o;
      }
      let c = this.buffer.readUInt8(this.pos++);
      let s = o * this.width * 4 + r * 8 * 4;
      for (let A = 0; A < 8; A++) {
        if (r * 8 + A < this.width) {
          let l = this.palette[c >> 7 - A & 1];
          this.data[s + A * this.locAlpha] = 0;
          this.data[s + A * 4 + this.locBlue] = l.blue;
          this.data[s + A * 4 + this.locGreen] = l.green;
          this.data[s + A * 4 + this.locRed] = l.red;
        } else {
          break;
        }
      }
    });
  }
  bit4() {
    if (this.compression === xy.BI_RLE4) {
      this.data.fill(0);
      let e = false;
      let n = this.bottomUp ? this.height - 1 : 0;
      let t = 0;
      while (t < this.data.length) {
        let a = this.buffer.readUInt8(this.pos++);
        let r = this.buffer.readUInt8(this.pos++);
        if (a === 0) {
          if (r === 0) {
            n += this.bottomUp ? -1 : 1;
            t = n * this.width * 4;
            e = false;
            continue;
          }
          if (r === 1) {
            break;
          }
          if (r === 2) {
            let o = this.buffer.readUInt8(this.pos++);
            let c = this.buffer.readUInt8(this.pos++);
            n += this.bottomUp ? -c : c;
            t += c * this.width * 4 + o * 4;
          } else {
            let o = this.buffer.readUInt8(this.pos++);
            for (let c = 0; c < r; c++) {
              t = this.setPixelData(t, e ? o & 15 : (o & 240) >> 4);
              if (c & 1 && c + 1 < r) {
                o = this.buffer.readUInt8(this.pos++);
              }
              e = !e;
            }
            if ((r + 1 >> 1 & 1) === 1) {
              this.pos++;
            }
          }
        } else {
          for (let o = 0; o < a; o++) {
            t = this.setPixelData(t, e ? r & 15 : (r & 240) >> 4);
            e = !e;
          }
        }
      }
    } else {
      let e = Math.ceil(this.width / 2);
      let n = e % 4;
      let t = n !== 0 ? 4 - n : 0;
      this.scanImage(t, e, (a, r) => {
        let o = this.buffer.readUInt8(this.pos++);
        let c = r * this.width * 4 + a * 2 * 4;
        let s = o >> 4;
        let A = this.palette[s];
        this.data[c] = 0;
        this.data[c + 1] = A.blue;
        this.data[c + 2] = A.green;
        this.data[c + 3] = A.red;
        if (a * 2 + 1 >= this.width) {
          return false;
        }
        let l = o & 15;
        A = this.palette[l];
        this.data[c + 4] = 0;
        this.data[c + 4 + 1] = A.blue;
        this.data[c + 4 + 2] = A.green;
        this.data[c + 4 + 3] = A.red;
      });
    }
  }
  bit8() {
    if (this.compression === xy.BI_RLE8) {
      this.data.fill(0);
      let e = this.bottomUp ? this.height - 1 : 0;
      let n = 0;
      while (n < this.data.length) {
        let t = this.buffer.readUInt8(this.pos++);
        let a = this.buffer.readUInt8(this.pos++);
        if (t === 0) {
          if (a === 0) {
            e += this.bottomUp ? -1 : 1;
            n = e * this.width * 4;
            continue;
          }
          if (a === 1) {
            break;
          }
          if (a === 2) {
            let r = this.buffer.readUInt8(this.pos++);
            let o = this.buffer.readUInt8(this.pos++);
            e += this.bottomUp ? -o : o;
            n += o * this.width * 4 + r * 4;
          } else {
            for (let o = 0; o < a; o++) {
              let c = this.buffer.readUInt8(this.pos++);
              n = this.setPixelData(n, c);
            }
            if (a & true) {
              this.pos++;
            }
          }
        } else {
          for (let r = 0; r < t; r++) {
            n = this.setPixelData(n, a);
          }
        }
      }
    } else {
      let e = this.width % 4;
      let n = e !== 0 ? 4 - e : 0;
      this.scanImage(n, this.width, (t, a) => {
        let r = this.buffer.readUInt8(this.pos++);
        let o = a * this.width * 4 + t * 4;
        if (r < this.palette.length) {
          let c = this.palette[r];
          this.data[o] = 0;
          this.data[o + 1] = c.blue;
          this.data[o + 2] = c.green;
          this.data[o + 3] = c.red;
        } else {
          this.data[o] = 0;
          this.data[o + 1] = 255;
          this.data[o + 2] = 255;
          this.data[o + 3] = 255;
        }
      });
    }
  }
  bit16() {
    let e = this.width % 2 * 2;
    this.scanImage(e, this.width, (n, t) => {
      let a = t * this.width * 4 + n * 4;
      let r = this.buffer.readUInt16LE(this.pos);
      this.pos += 2;
      this.data[a + this.locRed] = this.shiftRed(r);
      this.data[a + this.locGreen] = this.shiftGreen(r);
      this.data[a + this.locBlue] = this.shiftBlue(r);
      this.data[a + this.locAlpha] = this.shiftAlpha(r);
    });
  }
  bit24() {
    let e = this.width % 4;
    this.scanImage(e, this.width, (n, t) => {
      let a = t * this.width * 4 + n * 4;
      let r = this.buffer.readUInt8(this.pos++);
      let o = this.buffer.readUInt8(this.pos++);
      let c = this.buffer.readUInt8(this.pos++);
      this.data[a + this.locRed] = c;
      this.data[a + this.locGreen] = o;
      this.data[a + this.locBlue] = r;
      this.data[a + this.locAlpha] = 0;
    });
  }
  bit32() {
    this.scanImage(0, this.width, (e, n) => {
      let t = n * this.width * 4 + e * 4;
      let a = this.readUInt32LE();
      this.data[t + this.locRed] = this.shiftRed(a);
      this.data[t + this.locGreen] = this.shiftGreen(a);
      this.data[t + this.locBlue] = this.shiftBlue(a);
      this.data[t + this.locAlpha] = this.shiftAlpha(a);
    });
  }
  scanImage(e = 0, n = this.width, t) {
    for (let a = this.height - 1; a >= 0; a--) {
      let r = this.bottomUp ? a : this.height - 1 - a;
      for (let o = 0; o < n; o++) {
        if (t.call(this, o, r) === false) {
          return;
        }
      }
      this.pos += e;
    }
  }
  readUInt32LE() {
    let e = this.buffer.readUInt32LE(this.pos);
    this.pos += 4;
    return e;
  }
  setPixelData(e, n) {
    let {
      blue: t,
      green: a,
      red: r
    } = this.palette[n];
    this.data[e + this.locAlpha] = 0;
    this.data[e + 1 + this.locBlue] = t;
    this.data[e + 2 + this.locGreen] = a;
    this.data[e + 3 + this.locRed] = r;
    return e + 4;
  }
}
var FAn = G(() => {
  J2e();
  P2e();
});
function $An(e) {
  return e.reduce((n, t) => n << 1 | t, 0);
}
function T2e(e) {
  return e.quad << 24 | e.red << 16 | e.green << 8 | e.blue;
}
class hye {
  fileSize;
  reserved1;
  reserved2;
  offset;
  width;
  flag;
  height;
  planes;
  bitPP;
  compress;
  hr;
  vr;
  colors;
  importantColors;
  rawSize;
  headerSize;
  data;
  palette;
  extraBytes;
  buffer;
  bytesInColor;
  pos;
  constructor(e) {
    this.buffer = e.data;
    this.width = e.width;
    this.height = e.height;
    this.headerSize = Mm.BITMAP_INFO_HEADER;
    this.flag = "BM";
    this.bitPP = e.bitPP || 24;
    this.offset = 54;
    this.reserved1 = e.reserved1 || 0;
    this.reserved2 = e.reserved2 || 0;
    this.planes = 1;
    this.compress = 0;
    this.hr = e.hr || 0;
    this.vr = e.vr || 0;
    this.importantColors = e.importantColors || 0;
    this.colors = Math.min(2 ** (this.bitPP - 1 || 1), e.colors || Infinity);
    this.palette = e.palette || [];
    if (this.colors && this.bitPP < 16) {
      this.offset += this.colors * 4;
    } else {
      this.colors = 0;
    }
    switch (this.bitPP) {
      case 32:
        this.bytesInColor = 4;
        break;
      case 16:
        this.bytesInColor = 2;
        break;
      case 8:
        this.bytesInColor = 1;
        break;
      case 4:
        this.bytesInColor = 0.5;
        break;
      case 1:
        this.bytesInColor = 0.125;
        break;
      default:
        this.bytesInColor = 3;
        this.bitPP = 24;
    }
    let n = this.width * this.bitPP / 32;
    let t = Math.ceil(n);
    this.extraBytes = (t - n) * 4;
    this.rawSize = this.height * t * 4 + 2;
    this.fileSize = this.rawSize + this.offset;
    this.data = Buffer.alloc(this.fileSize, 1);
    this.pos = 0;
    this.encode();
  }
  encode() {
    this.pos = 0;
    this.writeHeader();
    switch (this.bitPP) {
      case 32:
        this.bit32();
        break;
      case 16:
        this.bit16();
        break;
      case 8:
        this.bit8();
        break;
      case 4:
        this.bit4();
        break;
      case 1:
        this.bit1();
        break;
      default:
        this.bit24();
    }
  }
  writeHeader() {
    this.data.write(this.flag, this.pos, 2);
    this.pos += 2;
    this.writeUInt32LE(this.fileSize);
    this.writeUInt32LE(this.reserved1 << 16 | this.reserved2);
    this.writeUInt32LE(this.offset);
    this.writeUInt32LE(this.headerSize);
    this.writeUInt32LE(this.width);
    this.writeUInt32LE(this.height);
    this.data.writeUInt16LE(this.planes, this.pos);
    this.pos += 2;
    this.data.writeUInt16LE(this.bitPP, this.pos);
    this.pos += 2;
    this.writeUInt32LE(this.compress);
    this.writeUInt32LE(this.rawSize);
    this.writeUInt32LE(this.hr);
    this.writeUInt32LE(this.vr);
    this.writeUInt32LE(this.colors);
    this.writeUInt32LE(this.importantColors);
  }
  bit1() {
    if (this.palette.length && this.colors === 2) {
      this.initColors(1);
    } else {
      this.writeUInt32LE(16777215);
      this.writeUInt32LE(0);
    }
    this.pos += 1;
    let e = [];
    this.writeImage((n, t, a) => {
      let r = t;
      r++;
      let o = this.buffer[r++];
      let c = this.buffer[r++];
      let A = this.buffer[r++] * 0.2126 + c * 0.7152 + o * 0.0722;
      e.push(A > 127 ? 0 : 1);
      if ((a + 1) % 8 === 0) {
        this.data[n - 1] = $An(e);
        e = [];
      } else if (a === this.width - 1 && e.length > 0) {
        this.data[n - 1] = $An(e) << 4;
        e = [];
      }
      return r;
    });
  }
  bit4() {
    let e = this.initColors(4);
    let n = [];
    this.writeImage((t, a, r) => {
      let o = a;
      let c = T2e({
        quad: this.buffer[o++],
        blue: this.buffer[o++],
        green: this.buffer[o++],
        red: this.buffer[o++]
      });
      let s = e.findIndex(A => A === c);
      if (s !== -1) {
        n.push(s);
      } else {
        n.push(0);
      }
      if ((r + 1) % 2 === 0) {
        this.data[t] = n[0] << 4 | n[1];
        n = [];
      }
      return o;
    });
  }
  bit8() {
    let e = this.initColors(8);
    this.writeImage((n, t) => {
      let a = t;
      let r = T2e({
        quad: this.buffer[a++],
        blue: this.buffer[a++],
        green: this.buffer[a++],
        red: this.buffer[a++]
      });
      let o = e.findIndex(c => c === r);
      if (o !== -1) {
        this.data[n] = o;
      } else {
        this.data[n] = 0;
      }
      return a;
    });
  }
  bit16() {
    this.writeImage((e, n) => {
      let t = n + 1;
      let a = this.buffer[t++] / 8;
      let r = this.buffer[t++] / 8;
      let c = this.buffer[t++] / 8 << 10 | r << 5 | a;
      this.data[e] = c & 255;
      this.data[e + 1] = (c & 65280) >> 8;
      return t;
    });
  }
  bit24() {
    this.writeImage((e, n) => {
      let t = n + 1;
      this.data[e] = this.buffer[t++];
      this.data[e + 1] = this.buffer[t++];
      this.data[e + 2] = this.buffer[t++];
      return t;
    });
  }
  bit32() {
    this.writeImage((e, n) => {
      let t = n;
      this.data[e + 3] = this.buffer[t++];
      this.data[e] = this.buffer[t++];
      this.data[e + 1] = this.buffer[t++];
      this.data[e + 2] = this.buffer[t++];
      return t;
    });
  }
  writeImage(e) {
    let n = this.extraBytes + this.width * this.bytesInColor;
    let t = 0;
    for (let a = 0; a < this.height; a++) {
      for (let r = 0; r < this.width; r++) {
        let o = Math.floor(this.pos + (this.height - 1 - a) * n + r * this.bytesInColor);
        t = e.call(this, o, t, r, a);
      }
    }
  }
  initColors(e) {
    let n = [];
    if (this.palette.length) {
      for (let t = 0; t < this.colors; t++) {
        let a = T2e(this.palette[t]);
        this.writeUInt32LE(a);
        n.push(a);
      }
    } else {
      throw new Error(`To encode ${e}-bit BMPs a pallette is needed. Please choose up to ${this.colors} colors. Colors must be 32-bit integers.`);
    }
    return n;
  }
  writeUInt32LE(e) {
    this.data.writeUInt32LE(e, this.pos);
    this.pos += 4;
  }
}
var NAn = G(() => {
  J2e();
});
function GAn(e, n) {
  return new fye(e, n);
}
function LAn(e) {
  return new hye(e);
}
var W2e = G(() => {
  FAn();
  NAn();
  P2e();
});
function yye(e) {
  yye = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function (n) {
    return typeof n;
  } : function (n) {
    if (n && typeof Symbol == "function" && n.constructor === Symbol && n !== Symbol.prototype) {
      return "symbol";
    } else {
      return typeof n;
    }
  };
  return yye(e);
}
function ia(e, n) {
  e = e ? e : "";
  n = n || {};
  if (e instanceof ia) {
    return e;
  }
  if (!(this instanceof ia)) {
    return new ia(e, n);
  }
  var t = hAt(e);
  this._originalInput = e;
  this._r = t.r;
  this._g = t.g;
  this._b = t.b;
  this._a = t.a;
  this._roundA = Math.round(this._a * 100) / 100;
  this._format = n.format || t.format;
  this._gradientType = n.gradientType;
  if (this._r < 1) {
    this._r = Math.round(this._r);
  }
  if (this._g < 1) {
    this._g = Math.round(this._g);
  }
  if (this._b < 1) {
    this._b = Math.round(this._b);
  }
  this._ok = t.ok;
}
function hAt(e) {
  var n = {
    r: 0,
    g: 0,
    b: 0
  };
  var t = 1;
  var a = null;
  var r = null;
  var o = null;
  var c = false;
  var s = false;
  if (typeof e == "string") {
    e = jAt(e);
  }
  if (yye(e) == "object") {
    if (vy(e.r) && vy(e.g) && vy(e.b)) {
      n = yAt(e.r, e.g, e.b);
      c = true;
      s = String(e.r).substr(-1) === "%" ? "prgb" : "rgb";
    } else if (vy(e.h) && vy(e.s) && vy(e.v)) {
      a = Ose(e.s);
      r = Ose(e.v);
      n = BAt(e.h, a, r);
      c = true;
      s = "hsv";
    } else if (vy(e.h) && vy(e.s) && vy(e.l)) {
      a = Ose(e.s);
      o = Ose(e.l);
      n = wAt(e.h, a, o);
      c = true;
      s = "hsl";
    }
    if (e.hasOwnProperty("a")) {
      t = e.a;
    }
  }
  t = RAn(t);
  return {
    ok: c,
    format: e.format || s,
    r: Math.min(255, Math.max(n.r, 0)),
    g: Math.min(255, Math.max(n.g, 0)),
    b: Math.min(255, Math.max(n.b, 0)),
    a: t
  };
}
function yAt(e, n, t) {
  return {
    r: ao(e, 255) * 255,
    g: ao(n, 255) * 255,
    b: ao(t, 255) * 255
  };
}
function MAn(e, n, t) {
  e = ao(e, 255);
  n = ao(n, 255);
  t = ao(t, 255);
  var a = Math.max(e, n, t);
  var r = Math.min(e, n, t);
  var o;
  var c;
  var s = (a + r) / 2;
  if (a == r) {
    o = c = 0;
  } else {
    var A = a - r;
    c = s > 0.5 ? A / (2 - a - r) : A / (a + r);
    switch (a) {
      case e:
        o = (n - t) / A + (n < t ? 6 : 0);
        break;
      case n:
        o = (t - e) / A + 2;
        break;
      case t:
        o = (e - n) / A + 4;
        break;
    }
    o /= 6;
  }
  return {
    h: o,
    s: c,
    l: s
  };
}
function wAt(e, n, t) {
  var a;
  var r;
  var o;
  e = ao(e, 360);
  n = ao(n, 100);
  t = ao(t, 100);
  function c(l, p, g) {
    if (g < 0) {
      g += 1;
    }
    if (g > 1) {
      g -= 1;
    }
    if (g < 0.16666666666666666) {
      return l + (p - l) * 6 * g;
    }
    if (g < 0.5) {
      return p;
    }
    if (g < 0.6666666666666666) {
      return l + (p - l) * (0.6666666666666666 - g) * 6;
    }
    return l;
  }
  if (n === 0) {
    a = r = o = t;
  } else {
    var s = t < 0.5 ? t * (1 + n) : t + n - t * n;
    var A = t * 2 - s;
    a = c(A, s, e + 0.3333333333333333);
    r = c(A, s, e);
    o = c(A, s, e - 0.3333333333333333);
  }
  return {
    r: a * 255,
    g: r * 255,
    b: o * 255
  };
}
function qAn(e, n, t) {
  e = ao(e, 255);
  n = ao(n, 255);
  t = ao(t, 255);
  var a = Math.max(e, n, t);
  var r = Math.min(e, n, t);
  var o;
  var c;
  var s = a;
  var A = a - r;
  c = a === 0 ? 0 : A / a;
  if (a == r) {
    o = 0;
  } else {
    switch (a) {
      case e:
        o = (n - t) / A + (n < t ? 6 : 0);
        break;
      case n:
        o = (t - e) / A + 2;
        break;
      case t:
        o = (e - n) / A + 4;
        break;
    }
    o /= 6;
  }
  return {
    h: o,
    s: c,
    v: s
  };
}
function BAt(e, n, t) {
  e = ao(e, 360) * 6;
  n = ao(n, 100);
  t = ao(t, 100);
  var a = Math.floor(e);
  var r = e - a;
  var o = t * (1 - n);
  var c = t * (1 - r * n);
  var s = t * (1 - (1 - r) * n);
  var A = a % 6;
  var l = [t, c, o, o, s, t][A];
  var p = [s, t, t, c, o, o][A];
  var g = [o, o, s, t, t, c][A];
  return {
    r: l * 255,
    g: p * 255,
    b: g * 255
  };
}
function jAn(e, n, t, a) {
  var r = [ud(Math.round(e).toString(16)), ud(Math.round(n).toString(16)), ud(Math.round(t).toString(16))];
  if (a && r[0].charAt(0) == r[0].charAt(1) && r[1].charAt(0) == r[1].charAt(1) && r[2].charAt(0) == r[2].charAt(1)) {
    return r[0].charAt(0) + r[1].charAt(0) + r[2].charAt(0);
  }
  return r.join("");
}
function _At(e, n, t, a, r) {
  var o = [ud(Math.round(e).toString(16)), ud(Math.round(n).toString(16)), ud(Math.round(t).toString(16)), ud(HAn(a))];
  if (r && o[0].charAt(0) == o[0].charAt(1) && o[1].charAt(0) == o[1].charAt(1) && o[2].charAt(0) == o[2].charAt(1) && o[3].charAt(0) == o[3].charAt(1)) {
    return o[0].charAt(0) + o[1].charAt(0) + o[2].charAt(0) + o[3].charAt(0);
  }
  return o.join("");
}
function UAn(e, n, t, a) {
  var r = [ud(HAn(a)), ud(Math.round(e).toString(16)), ud(Math.round(n).toString(16)), ud(Math.round(t).toString(16))];
  return r.join("");
}
function CAt(e, n) {
  n = n === 0 ? 0 : n || 10;
  var t = ia(e).toHsl();
  t.s -= n / 100;
  t.s = wye(t.s);
  return ia(t);
}
function kAt(e, n) {
  n = n === 0 ? 0 : n || 10;
  var t = ia(e).toHsl();
  t.s += n / 100;
  t.s = wye(t.s);
  return ia(t);
}
function EAt(e) {
  return ia(e).desaturate(100);
}
function QAt(e, n) {
  n = n === 0 ? 0 : n || 10;
  var t = ia(e).toHsl();
  t.l += n / 100;
  t.l = wye(t.l);
  return ia(t);
}
function IAt(e, n) {
  n = n === 0 ? 0 : n || 10;
  var t = ia(e).toRgb();
  t.r = Math.max(0, Math.min(255, t.r - Math.round(-(n / 100) * 255)));
  t.g = Math.max(0, Math.min(255, t.g - Math.round(-(n / 100) * 255)));
  t.b = Math.max(0, Math.min(255, t.b - Math.round(-(n / 100) * 255)));
  return ia(t);
}
function xAt(e, n) {
  n = n === 0 ? 0 : n || 10;
  var t = ia(e).toHsl();
  t.l -= n / 100;
  t.l = wye(t.l);
  return ia(t);
}
function vAt(e, n) {
  var t = ia(e).toHsl();
  var a = (t.h + n) % 360;
  t.h = a < 0 ? 360 + a : a;
  return ia(t);
}
function DAt(e) {
  var n = ia(e).toHsl();
  n.h = (n.h + 180) % 360;
  return ia(n);
}
function SAn(e, n) {
  if (isNaN(n) || n <= 0) {
    throw new Error("Argument to polyad must be a positive number");
  }
  var t = ia(e).toHsl();
  var a = [ia(e)];
  var r = 360 / n;
  for (var o = 1; o < n; o++) {
    a.push(ia({
      h: (t.h + o * r) % 360,
      s: t.s,
      l: t.l
    }));
  }
  return a;
}
function FAt(e) {
  var n = ia(e).toHsl();
  var t = n.h;
  return [ia(e), ia({
    h: (t + 72) % 360,
    s: n.s,
    l: n.l
  }), ia({
    h: (t + 216) % 360,
    s: n.s,
    l: n.l
  })];
}
function $At(e, n, t) {
  n = n || 6;
  t = t || 30;
  var a = ia(e).toHsl();
  var r = 360 / t;
  var o = [ia(e)];
  for (a.h = (a.h - (r * n >> 1) + 720) % 360; --n;) {
    a.h = (a.h + r) % 360;
    o.push(ia(a));
  }
  return o;
}
function NAt(e, n) {
  n = n || 6;
  var t = ia(e).toHsv();
  var a = t.h;
  var r = t.s;
  var o = t.v;
  var c = [];
  var s = 1 / n;
  while (n--) {
    c.push(ia({
      h: a,
      s: r,
      v: o
    }));
    o = (o + s) % 1;
  }
  return c;
}
function LAt(e) {
  var n = {};
  for (var t in e) {
    if (e.hasOwnProperty(t)) {
      n[e[t]] = t;
    }
  }
  return n;
}
function RAn(e) {
  e = parseFloat(e);
  if (isNaN(e) || e < 0 || e > 1) {
    e = 1;
  }
  return e;
}
function ao(e, n) {
  if (MAt(e)) {
    e = "100%";
  }
  var t = qAt(e);
  e = Math.min(n, Math.max(0, parseFloat(e)));
  if (t) {
    e = parseInt(e * n, 10) / 100;
  }
  if (Math.abs(e - n) < 0.000001) {
    return 1;
  }
  return e % n / parseFloat(n);
}
function wye(e) {
  return Math.min(1, Math.max(0, e));
}
function lp(e) {
  return parseInt(e, 16);
}
function MAt(e) {
  return typeof e == "string" && e.indexOf(".") != -1 && parseFloat(e) === 1;
}
function qAt(e) {
  return typeof e === "string" && e.indexOf("%") != -1;
}
function ud(e) {
  if (e.length == 1) {
    return "0" + e;
  } else {
    return "" + e;
  }
}
function Ose(e) {
  if (e <= 1) {
    e = e * 100 + "%";
  }
  return e;
}
function HAn(e) {
  return Math.round(parseFloat(e) * 255).toString(16);
}
function zAn(e) {
  return lp(e) / 255;
}
function vy(e) {
  return !!md.CSS_UNIT.exec(e);
}
function jAt(e) {
  e = e.replace(bAt, "").replace(fAt, "").toLowerCase();
  var n = false;
  if (X2e[e]) {
    e = X2e[e];
    n = true;
  } else if (e == "transparent") {
    return {
      r: 0,
      g: 0,
      b: 0,
      a: 0,
      format: "name"
    };
  }
  var t;
  if (t = md.rgb.exec(e)) {
    return {
      r: t[1],
      g: t[2],
      b: t[3]
    };
  }
  if (t = md.rgba.exec(e)) {
    return {
      r: t[1],
      g: t[2],
      b: t[3],
      a: t[4]
    };
  }
  if (t = md.hsl.exec(e)) {
    return {
      h: t[1],
      s: t[2],
      l: t[3]
    };
  }
  if (t = md.hsla.exec(e)) {
    return {
      h: t[1],
      s: t[2],
      l: t[3],
      a: t[4]
    };
  }
  if (t = md.hsv.exec(e)) {
    return {
      h: t[1],
      s: t[2],
      v: t[3]
    };
  }
  if (t = md.hsva.exec(e)) {
    return {
      h: t[1],
      s: t[2],
      v: t[3],
      a: t[4]
    };
  }
  if (t = md.hex8.exec(e)) {
    return {
      r: lp(t[1]),
      g: lp(t[2]),
      b: lp(t[3]),
      a: zAn(t[4]),
      format: n ? "name" : "hex8"
    };
  }
  if (t = md.hex6.exec(e)) {
    return {
      r: lp(t[1]),
      g: lp(t[2]),
      b: lp(t[3]),
      format: n ? "name" : "hex"
    };
  }
  if (t = md.hex4.exec(e)) {
    return {
      r: lp(t[1] + "" + t[1]),
      g: lp(t[2] + "" + t[2]),
      b: lp(t[3] + "" + t[3]),
      a: zAn(t[4] + "" + t[4]),
      format: n ? "name" : "hex8"
    };
  }
  if (t = md.hex3.exec(e)) {
    return {
      r: lp(t[1] + "" + t[1]),
      g: lp(t[2] + "" + t[2]),
      b: lp(t[3] + "" + t[3]),
      format: n ? "name" : "hex"
    };
  }
  return false;
}
function UAt(e) {
  var n;
  var t;
  e = e || {
    level: "AA",
    size: "small"
  };
  n = (e.level || "AA").toUpperCase();
  t = (e.size || "small").toLowerCase();
  if (n !== "AA" && n !== "AAA") {
    n = "AA";
  }
  if (t !== "small" && t !== "large") {
    t = "small";
  }
  return {
    level: n,
    size: t
  };
}
var bAt;
var fAt;
var X2e;
var GAt;
var md;
var V2e = G(() => {
  bAt = /^\s+/;
  fAt = /\s+$/;
  ia.prototype = {
    isDark: function e() {
      return this.getBrightness() < 128;
    },
    isLight: function e() {
      return !this.isDark();
    },
    isValid: function e() {
      return this._ok;
    },
    getOriginalInput: function e() {
      return this._originalInput;
    },
    getFormat: function e() {
      return this._format;
    },
    getAlpha: function e() {
      return this._a;
    },
    getBrightness: function e() {
      var n = this.toRgb();
      return (n.r * 299 + n.g * 587 + n.b * 114) / 1000;
    },
    getLuminance: function e() {
      var n = this.toRgb();
      var t;
      var a;
      var r;
      var o;
      var c;
      var s;
      t = n.r / 255;
      a = n.g / 255;
      r = n.b / 255;
      if (t <= 0.03928) {
        o = t / 12.92;
      } else {
        o = Math.pow((t + 0.055) / 1.055, 2.4);
      }
      if (a <= 0.03928) {
        c = a / 12.92;
      } else {
        c = Math.pow((a + 0.055) / 1.055, 2.4);
      }
      if (r <= 0.03928) {
        s = r / 12.92;
      } else {
        s = Math.pow((r + 0.055) / 1.055, 2.4);
      }
      return o * 0.2126 + c * 0.7152 + s * 0.0722;
    },
    setAlpha: function e(n) {
      this._a = RAn(n);
      this._roundA = Math.round(this._a * 100) / 100;
      return this;
    },
    toHsv: function e() {
      var n = qAn(this._r, this._g, this._b);
      return {
        h: n.h * 360,
        s: n.s,
        v: n.v,
        a: this._a
      };
    },
    toHsvString: function e() {
      var n = qAn(this._r, this._g, this._b);
      var t = Math.round(n.h * 360);
      var a = Math.round(n.s * 100);
      var r = Math.round(n.v * 100);
      if (this._a == 1) {
        return "hsv(" + t + ", " + a + "%, " + r + "%)";
      } else {
        return "hsva(" + t + ", " + a + "%, " + r + "%, " + this._roundA + ")";
      }
    },
    toHsl: function e() {
      var n = MAn(this._r, this._g, this._b);
      return {
        h: n.h * 360,
        s: n.s,
        l: n.l,
        a: this._a
      };
    },
    toHslString: function e() {
      var n = MAn(this._r, this._g, this._b);
      var t = Math.round(n.h * 360);
      var a = Math.round(n.s * 100);
      var r = Math.round(n.l * 100);
      if (this._a == 1) {
        return "hsl(" + t + ", " + a + "%, " + r + "%)";
      } else {
        return "hsla(" + t + ", " + a + "%, " + r + "%, " + this._roundA + ")";
      }
    },
    toHex: function e(n) {
      return jAn(this._r, this._g, this._b, n);
    },
    toHexString: function e(n) {
      return "#" + this.toHex(n);
    },
    toHex8: function e(n) {
      return _At(this._r, this._g, this._b, this._a, n);
    },
    toHex8String: function e(n) {
      return "#" + this.toHex8(n);
    },
    toRgb: function e() {
      return {
        r: Math.round(this._r),
        g: Math.round(this._g),
        b: Math.round(this._b),
        a: this._a
      };
    },
    toRgbString: function e() {
      if (this._a == 1) {
        return "rgb(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ")";
      } else {
        return "rgba(" + Math.round(this._r) + ", " + Math.round(this._g) + ", " + Math.round(this._b) + ", " + this._roundA + ")";
      }
    },
    toPercentageRgb: function e() {
      return {
        r: Math.round(ao(this._r, 255) * 100) + "%",
        g: Math.round(ao(this._g, 255) * 100) + "%",
        b: Math.round(ao(this._b, 255) * 100) + "%",
        a: this._a
      };
    },
    toPercentageRgbString: function e() {
      if (this._a == 1) {
        return "rgb(" + Math.round(ao(this._r, 255) * 100) + "%, " + Math.round(ao(this._g, 255) * 100) + "%, " + Math.round(ao(this._b, 255) * 100) + "%)";
      } else {
        return "rgba(" + Math.round(ao(this._r, 255) * 100) + "%, " + Math.round(ao(this._g, 255) * 100) + "%, " + Math.round(ao(this._b, 255) * 100) + "%, " + this._roundA + ")";
      }
    },
    toName: function e() {
      if (this._a === 0) {
        return "transparent";
      }
      if (this._a < 1) {
        return false;
      }
      return GAt[jAn(this._r, this._g, this._b, true)] || false;
    },
    toFilter: function e(n) {
      var t = "#" + UAn(this._r, this._g, this._b, this._a);
      var a = t;
      var r = this._gradientType ? "GradientType = 1, " : "";
      if (n) {
        var o = ia(n);
        a = "#" + UAn(o._r, o._g, o._b, o._a);
      }
      return "progid:DXImageTransform.Microsoft.gradient(" + r + "startColorstr=" + t + ",endColorstr=" + a + ")";
    },
    toString: function e(n) {
      var t = !!n;
      n = n || this._format;
      var a = false;
      var r = this._a < 1 && this._a >= 0;
      var o = !t && r && (n === "hex" || n === "hex6" || n === "hex3" || n === "hex4" || n === "hex8" || n === "name");
      if (o) {
        if (n === "name" && this._a === 0) {
          return this.toName();
        }
        return this.toRgbString();
      }
      if (n === "rgb") {
        a = this.toRgbString();
      }
      if (n === "prgb") {
        a = this.toPercentageRgbString();
      }
      if (n === "hex" || n === "hex6") {
        a = this.toHexString();
      }
      if (n === "hex3") {
        a = this.toHexString(true);
      }
      if (n === "hex4") {
        a = this.toHex8String(true);
      }
      if (n === "hex8") {
        a = this.toHex8String();
      }
      if (n === "name") {
        a = this.toName();
      }
      if (n === "hsl") {
        a = this.toHslString();
      }
      if (n === "hsv") {
        a = this.toHsvString();
      }
      return a || this.toHexString();
    },
    clone: function e() {
      return ia(this.toString());
    },
    _applyModification: function e(n, t) {
      var a = n.apply(null, [this].concat([].slice.call(t)));
      this._r = a._r;
      this._g = a._g;
      this._b = a._b;
      this.setAlpha(a._a);
      return this;
    },
    lighten: function e() {
      return this._applyModification(QAt, arguments);
    },
    brighten: function e() {
      return this._applyModification(IAt, arguments);
    },
    darken: function e() {
      return this._applyModification(xAt, arguments);
    },
    desaturate: function e() {
      return this._applyModification(CAt, arguments);
    },
    saturate: function e() {
      return this._applyModification(kAt, arguments);
    },
    greyscale: function e() {
      return this._applyModification(EAt, arguments);
    },
    spin: function e() {
      return this._applyModification(vAt, arguments);
    },
    _applyCombination: function e(n, t) {
      return n.apply(null, [this].concat([].slice.call(t)));
    },
    analogous: function e() {
      return this._applyCombination($At, arguments);
    },
    complement: function e() {
      return this._applyCombination(DAt, arguments);
    },
    monochromatic: function e() {
      return this._applyCombination(NAt, arguments);
    },
    splitcomplement: function e() {
      return this._applyCombination(FAt, arguments);
    },
    triad: function e() {
      return this._applyCombination(SAn, [3]);
    },
    tetrad: function e() {
      return this._applyCombination(SAn, [4]);
    }
  };
  ia.fromRatio = function (e, n) {
    if (yye(e) == "object") {
      var t = {};
      for (var a in e) {
        if (e.hasOwnProperty(a)) {
          if (a === "a") {
            t[a] = e[a];
          } else {
            t[a] = Ose(e[a]);
          }
        }
      }
      e = t;
    }
    return ia(e, n);
  };
  ia.equals = function (e, n) {
    if (!e || !n) {
      return false;
    }
    return ia(e).toRgbString() == ia(n).toRgbString();
  };
  ia.random = function () {
    return ia.fromRatio({
      r: Math.random(),
      g: Math.random(),
      b: Math.random()
    });
  };
  ia.mix = function (e, n, t) {
    t = t === 0 ? 0 : t || 50;
    var a = ia(e).toRgb();
    var r = ia(n).toRgb();
    var o = t / 100;
    var c = {
      r: (r.r - a.r) * o + a.r,
      g: (r.g - a.g) * o + a.g,
      b: (r.b - a.b) * o + a.b,
      a: (r.a - a.a) * o + a.a
    };
    return ia(c);
  };
  ia.readability = function (e, n) {
    var t = ia(e);
    var a = ia(n);
    return (Math.max(t.getLuminance(), a.getLuminance()) + 0.05) / (Math.min(t.getLuminance(), a.getLuminance()) + 0.05);
  };
  ia.isReadable = function (e, n, t) {
    var a = ia.readability(e, n);
    var r;
    var o;
    o = false;
    r = UAt(t);
    switch (r.level + r.size) {
      case "AAsmall":
      case "AAAlarge":
        o = a >= 4.5;
        break;
      case "AAlarge":
        o = a >= 3;
        break;
      case "AAAsmall":
        o = a >= 7;
        break;
    }
    return o;
  };
  ia.mostReadable = function (e, n, t) {
    var a = null;
    var r = 0;
    var o;
    var c;
    var s;
    var A;
    t = t || {};
    c = t.includeFallbackColors;
    s = t.level;
    A = t.size;
    for (var l = 0; l < n.length; l++) {
      o = ia.readability(e, n[l]);
      if (o > r) {
        r = o;
        a = ia(n[l]);
      }
    }
    if (ia.isReadable(e, a, {
      level: s,
      size: A
    }) || !c) {
      return a;
    } else {
      t.includeFallbackColors = false;
      return ia.mostReadable(e, ["#fff", "#000"], t);
    }
  };
  X2e = ia.names = {
    aliceblue: "f0f8ff",
    antiquewhite: "faebd7",
    aqua: "0ff",
    aquamarine: "7fffd4",
    azure: "f0ffff",
    beige: "f5f5dc",
    bisque: "ffe4c4",
    black: "000",
    blanchedalmond: "ffebcd",
    blue: "00f",
    blueviolet: "8a2be2",
    brown: "a52a2a",
    burlywood: "deb887",
    burntsienna: "ea7e5d",
    cadetblue: "5f9ea0",
    chartreuse: "7fff00",
    chocolate: "d2691e",
    coral: "ff7f50",
    cornflowerblue: "6495ed",
    cornsilk: "fff8dc",
    crimson: "dc143c",
    cyan: "0ff",
    darkblue: "00008b",
    darkcyan: "008b8b",
    darkgoldenrod: "b8860b",
    darkgray: "a9a9a9",
    darkgreen: "006400",
    darkgrey: "a9a9a9",
    darkkhaki: "bdb76b",
    darkmagenta: "8b008b",
    darkolivegreen: "556b2f",
    darkorange: "ff8c00",
    darkorchid: "9932cc",
    darkred: "8b0000",
    darksalmon: "e9967a",
    darkseagreen: "8fbc8f",
    darkslateblue: "483d8b",
    darkslategray: "2f4f4f",
    darkslategrey: "2f4f4f",
    darkturquoise: "00ced1",
    darkviolet: "9400d3",
    deeppink: "ff1493",
    deepskyblue: "00bfff",
    dimgray: "696969",
    dimgrey: "696969",
    dodgerblue: "1e90ff",
    firebrick: "b22222",
    floralwhite: "fffaf0",
    forestgreen: "228b22",
    fuchsia: "f0f",
    gainsboro: "dcdcdc",
    ghostwhite: "f8f8ff",
    gold: "ffd700",
    goldenrod: "daa520",
    gray: "808080",
    green: "008000",
    greenyellow: "adff2f",
    grey: "808080",
    honeydew: "f0fff0",
    hotpink: "ff69b4",
    indianred: "cd5c5c",
    indigo: "4b0082",
    ivory: "fffff0",
    khaki: "f0e68c",
    lavender: "e6e6fa",
    lavenderblush: "fff0f5",
    lawngreen: "7cfc00",
    lemonchiffon: "fffacd",
    lightblue: "add8e6",
    lightcoral: "f08080",
    lightcyan: "e0ffff",
    lightgoldenrodyellow: "fafad2",
    lightgray: "d3d3d3",
    lightgreen: "90ee90",
    lightgrey: "d3d3d3",
    lightpink: "ffb6c1",
    lightsalmon: "ffa07a",
    lightseagreen: "20b2aa",
    lightskyblue: "87cefa",
    lightslategray: "789",
    lightslategrey: "789",
    lightsteelblue: "b0c4de",
    lightyellow: "ffffe0",
    lime: "0f0",
    limegreen: "32cd32",
    linen: "faf0e6",
    magenta: "f0f",
    maroon: "800000",
    mediumaquamarine: "66cdaa",
    mediumblue: "0000cd",
    mediumorchid: "ba55d3",
    mediumpurple: "9370db",
    mediumseagreen: "3cb371",
    mediumslateblue: "7b68ee",
    mediumspringgreen: "00fa9a",
    mediumturquoise: "48d1cc",
    mediumvioletred: "c71585",
    midnightblue: "191970",
    mintcream: "f5fffa",
    mistyrose: "ffe4e1",
    moccasin: "ffe4b5",
    navajowhite: "ffdead",
    navy: "000080",
    oldlace: "fdf5e6",
    olive: "808000",
    olivedrab: "6b8e23",
    orange: "ffa500",
    orangered: "ff4500",
    orchid: "da70d6",
    palegoldenrod: "eee8aa",
    palegreen: "98fb98",
    paleturquoise: "afeeee",
    palevioletred: "db7093",
    papayawhip: "ffefd5",
    peachpuff: "ffdab9",
    peru: "cd853f",
    pink: "ffc0cb",
    plum: "dda0dd",
    powderblue: "b0e0e6",
    purple: "800080",
    rebeccapurple: "663399",
    red: "f00",
    rosybrown: "bc8f8f",
    royalblue: "4169e1",
    saddlebrown: "8b4513",
    salmon: "fa8072",
    sandybrown: "f4a460",
    seagreen: "2e8b57",
    seashell: "fff5ee",
    sienna: "a0522d",
    silver: "c0c0c0",
    skyblue: "87ceeb",
    slateblue: "6a5acd",
    slategray: "708090",
    slategrey: "708090",
    snow: "fffafa",
    springgreen: "00ff7f",
    steelblue: "4682b4",
    tan: "d2b48c",
    teal: "008080",
    thistle: "d8bfd8",
    tomato: "ff6347",
    turquoise: "40e0d0",
    violet: "ee82ee",
    wheat: "f5deb3",
    white: "fff",
    whitesmoke: "f5f5f5",
    yellow: "ff0",
    yellowgreen: "9acd32"
  };
  GAt = ia.hexNames = LAt(X2e);
  md = function () {
    var e = "[-\\+]?\\d+%?";
    var n = "[-\\+]?\\d*\\.\\d+%?";
    var t = "(?:" + n + ")|(?:" + e + ")";
    var a = "[\\s|\\(]+(" + t + ")[,|\\s]+(" + t + ")[,|\\s]+(" + t + ")\\s*\\)?";
    var r = "[\\s|\\(]+(" + t + ")[,|\\s]+(" + t + ")[,|\\s]+(" + t + ")[,|\\s]+(" + t + ")\\s*\\)?";
    return {
      CSS_UNIT: new RegExp(t),
      rgb: new RegExp("rgb" + a),
      rgba: new RegExp("rgba" + r),
      hsl: new RegExp("hsl" + a),
      hsla: new RegExp("hsla" + r),
      hsv: new RegExp("hsv" + a),
      hsva: new RegExp("hsva" + r),
      hex3: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
      hex6: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/,
      hex4: /^#?([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})([0-9a-fA-F]{1})$/,
      hex8: /^#?([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})([0-9a-fA-F]{2})$/
    };
  }();
});
function pp(e) {
  let n = {
    width: e.bitmap.width,
    height: e.bitmap.height,
    data: Buffer.from(e.bitmap.data)
  };
  return new e.constructor(n);
}
function qm(e, n, t, a, r, o) {
  let c;
  let s;
  let A;
  let l;
  let p;
  if (typeof n === "function") {
    p = n;
    c = 0;
    s = 0;
    A = e.bitmap.width;
    l = e.bitmap.height;
  } else {
    c = n;
    if (typeof t !== "number") {
      throw new Error("y must be a number");
    }
    s = t;
    if (typeof a !== "number") {
      throw new Error("w must be a number");
    }
    A = a;
    if (typeof r !== "number") {
      throw new Error("h must be a number");
    }
    l = r;
    if (typeof o !== "function") {
      throw new Error("cb must be a function");
    }
    p = o;
  }
  c = Math.round(c);
  s = Math.round(s);
  A = Math.round(A);
  l = Math.round(l);
  let g = p.bind(e);
  for (let b = s; b < s + l; b++) {
    for (let f = c; f < c + A; f++) {
      let h = e.bitmap.width * b + f << 2;
      g(f, b, h);
    }
  }
  return e;
}
function* YAn(e, n, t, a, r) {
  n = Math.round(n);
  t = Math.round(t);
  a = Math.round(a);
  r = Math.round(r);
  for (let o = t; o < t + r; o++) {
    for (let c = n; c < n + a; c++) {
      let s = e.bitmap.width * o + c << 2;
      yield {
        x: c,
        y: o,
        idx: s,
        image: e
      };
    }
  }
}
function OT(e) {
  if (typeof e !== "number") {
    throw new Error("i must be a number");
  }
  let n = {
    r: 0,
    g: 0,
    b: 0,
    a: 0
  };
  n.r = Math.floor(e / Math.pow(256, 3));
  n.g = Math.floor((e - n.r * Math.pow(256, 3)) / Math.pow(256, 2));
  n.b = Math.floor((e - n.r * Math.pow(256, 3) - n.g * Math.pow(256, 2)) / Math.pow(256, 1));
  n.a = Math.floor((e - n.r * Math.pow(256, 3) - n.g * Math.pow(256, 2) - n.b * Math.pow(256, 1)) / Math.pow(256, 0));
  return n;
}
function Zse(e, n) {
  let t = s => Math.pow(s, 2);
  let {
    max: a
  } = Math;
  let r = 195075;
  let o = "a" in e ? e.a : 255;
  let c = "a" in n ? n.a : 255;
  return (a(t(e.r - n.r), t(e.r - n.r - o + c)) + a(t(e.g - n.g), t(e.g - n.g - o + c)) + a(t(e.b - n.b), t(e.b - n.b - o + c))) / 195075;
}
function io(e) {
  e = Math.max(e, 0);
  e = Math.min(e, 255);
  return e;
}
function OAn(e) {
  if (typeof e === "number") {
    return e;
  }
  return parseInt(ia(e).toHex8(), 16);
}
var hl = G(() => {
  V2e();
});
function ZAn(e, n = {}) {
  qm({
    bitmap: e
  }, 0, 0, e.width, e.height, function (t, a, r) {
    let o = e.data[r + 0];
    let c = e.data[r + 1];
    let s = e.data[r + 2];
    let A = e.data[r + 3];
    e.data[r + 0] = A;
    e.data[r + 1] = s;
    e.data[r + 2] = c;
    e.data[r + 3] = o;
  });
  return LAn({
    ...e,
    ...n
  }).data;
}
function JAn(e, n) {
  let t = GAn(e, n);
  qm({
    bitmap: t
  }, 0, 0, t.width, t.height, function (a, r, o) {
    let c = t.data[o + 1];
    let s = t.data[o + 2];
    let A = t.data[o + 3];
    t.data[o + 0] = A;
    t.data[o + 1] = s;
    t.data[o + 2] = c;
    t.data[o + 3] = 255;
  });
  return t;
}
function KAn() {
  return {
    mime: "image/x-ms-bmp",
    encode: ZAn,
    decode: JAn
  };
}
function Bye() {
  return {
    mime: "image/bmp",
    encode: ZAn,
    decode: JAn
  };
}
var PAn = G(() => {
  W2e();
  hl();
  W2e();
});
