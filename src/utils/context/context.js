var Lw = he(Rp => {
  var FNn = Rp && Rp.__createBinding || (Object.create ? function (e, n, t, a = t) {
    var r = Object.getOwnPropertyDescriptor(n, t);
    if (!r || ("get" in r ? !n.__esModule : r.writable || r.configurable)) {
      r = {
        enumerable: true,
        get: function () {
          return n[t];
        }
      };
    }
    Object.defineProperty(e, a, r);
  } : function (e, n, t, a = t) {
    e[a] = n[t];
  });
  var kMe = Rp && Rp.__exportStar || function (e, n) {
    for (var t in e) {
      if (t !== "default" && !Object.prototype.hasOwnProperty.call(n, t)) {
        FNn(n, e, t);
      }
    }
  };
  Object.defineProperty(Rp, "__esModule", {
    value: true
  });
  Rp.createKey = $Nn;
  Rp.createContext = NNn;
  Rp.run = GNn;
  Rp.wait = LNn;
  function $Nn(e, n) {
    return {
      symbol: e,
      defaultValue: n
    };
  }
  class Yk {
    values;
    controller;
    parent;
    name;
    constructor(e, n, t, a) {
      this.parent = e;
      this.controller = n || new AbortController();
      this.values = t || new Map();
      this.name = a;
      if (e) {
        if (e.signal.aborted) {
          this.controller.abort(e.signal.reason);
        } else {
          e.signal.addEventListener("abort", () => {
            this.controller.abort(e.signal.reason);
          });
        }
      }
    }
    get signal() {
      return this.controller.signal;
    }
    get canceled() {
      return this.signal.aborted;
    }
    get reason() {
      return this.signal.reason;
    }
    get(e) {
      if (this.values.has(e.symbol)) {
        return this.values.get(e.symbol);
      }
      if (this.parent) {
        return this.parent.get(e);
      }
      return e.defaultValue;
    }
    with(e, n) {
      let t = new Map(this.values);
      t.set(e.symbol, n);
      return new Yk(this, undefined, t);
    }
    withCancel() {
      let e = new AbortController();
      return [new Yk(this, e), () => e.abort()];
    }
    withTimeout(e) {
      let n = new AbortController();
      let t = new Yk(this, n);
      let a = setTimeout(() => {
        n.abort(new Error("context deadline exceeded"));
      }, e);
      n.signal.addEventListener("abort", () => {
        clearTimeout(a);
      });
      return t;
    }
    withDeadline(e) {
      let n = e.getTime() - Date.now();
      if (n <= 0) {
        let t = new AbortController();
        t.abort(new Error("context deadline exceeded"));
        return new Yk(this, t);
      }
      return this.withTimeout(n);
    }
    withName(e) {
      return new Yk(this, undefined, undefined, e);
    }
    getParent() {
      return this.parent;
    }
    getPath() {
      let e = [];
      let n = this;
      while (n) {
        if (n.name) {
          e.unshift(n.name);
        }
        n = n.getParent();
      }
      return e;
    }
  }
  function NNn() {
    return new Yk();
  }
  async function GNn(e, n) {
    if (e.canceled) {
      throw e.reason || new Error("context canceled");
    }
    return new Promise((t, a) => {
      let r = () => {
        a(e.reason || new Error("context canceled"));
      };
      if (e.signal.aborted) {
        r();
        return;
      }
      e.signal.addEventListener("abort", r);
      n(e).then(t).catch(a).finally(() => {
        e.signal.removeEventListener("abort", r);
      });
    });
  }
  function LNn(e) {
    return new Promise(n => {
      if (e.canceled) {
        n();
        return;
      }
      e.signal.addEventListener("abort", () => n(), {
        once: true
      });
    });
  }
  kMe(_6e(), Rp);
  kMe(CMe(), Rp);
});
var EMe = `<!DOCTYPE html>
<html>
<head>
<meta charset='utf-8'/>
<title>Cursor Agent Debug</title>
<style>
  html,body { height:100%; }
  body { font-family: monospace; background:#111; color:#eee; margin:0; padding:0; overflow-y:scroll; }
  /* Global scrollbar styling */
  html { scrollbar-color:#333 #111; scrollbar-width:thin; }
  ::-webkit-scrollbar { width:10px; background:#111; }
  ::-webkit-scrollbar-track { background:#111; }
  ::-webkit-scrollbar-thumb { background:#333; border-radius:4px; }
  ::-webkit-scrollbar-thumb:hover { background:#444; }
  #log { font-size:12px; line-height:1.35; padding:12px; font-family: SFMono-Regular,Consolas,'Liberation Mono',Menlo,monospace; white-space:pre-wrap; }
  header { background:#222; padding:6px 12px; font-size:13px; color:#9cf; border-bottom:1px solid #333; display:flex; gap:12px; align-items:center; position:sticky; top:0; z-index:10; }
  button, select { background:#333; color:#eee; border:1px solid #444; padding:4px 8px; cursor:pointer; font-size:12px; }
  button:hover, select:hover { background:#444; }
  .status { font-size:11px; color:#888; margin-left:8px; }
  #log .row { font-size:12px; line-height:1.3; white-space:normal; border-left:3px solid #222; padding:4px 6px 6px 6px; margin:0 0 6px 0; background:#121212; }
  #log .row.collapsed { border-color:#333; }
  #log .row .meta { color:#666; display:flex; gap:6px; align-items:center; }
  #log .row .t { color:#666; }
  #log .row .lvl { font-weight:600; padding:0 2px; border-radius:2px; }
  #log .row .lvl-info { color:#9cf; }
  #log .row .lvl-warn { color:#f8d66b; }
  #log .row .lvl-error { color:#ff6b6b; }
  #log .row .lvl-debug { color:#888; }
  #log .row pre.json { margin:4px 0 0 0; padding:4px 6px; background:#1c1c1c; border:1px solid #262626; overflow:auto; }
  #log .row.collapsed pre.json { display:none; }
  #log .row .single-line { display:none; }
  #log .row.collapsed .single-line { display:inline; color:#bbb; }
  #log .hint { color:#444; font-size:10px; margin-left:4px; }
</style>
</head>
<body>
<header>
  <div>Cursor Agent Debug Session</div>
  <div class='status' id='status'>connecting…</div>
  <div style='flex:1'></div>
  <button onclick='window.download()'>Download</button>
  <button onclick='window.clearLog()'>Clear (view)</button>
</header>
<div id='log'></div>
<script>(function(){'use strict';var logEl=document.getElementById('log');var statusEl=document.getElementById('status');var headerEl=document.querySelector('header');var controls=document.createElement('div');controls.style.display='flex';controls.style.gap='8px';controls.style.alignItems='center';var modeBtn=document.createElement('button');modeBtn.textContent='Raw';var levelSel=document.createElement('select');['ALL','INFO','WARN','ERROR','DEBUG'].forEach(function(l){var o=document.createElement('option');o.value=l;o.textContent=l;levelSel.appendChild(o);});controls.appendChild(modeBtn);controls.appendChild(levelSel);if(headerEl&&headerEl.children.length>=2){headerEl.insertBefore(controls,headerEl.children[headerEl.children.length-2]);}var prettyMode=true;var levelFilter='ALL';var lines=[];function atBottom(){return(window.innerHeight+window.scrollY)>=(document.body.offsetHeight-4);}function classify(raw){var pl={raw:raw,obj:undefined,ts:undefined,level:undefined,msg:undefined};var o;try{o=JSON.parse(raw);pl.obj=o;pl.level=String(o.logLevelName||o.level||'').toUpperCase();pl.ts=o.date||o.time||o.timestamp||o.ts;if(!pl.ts){var m=raw.match(/\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}\\.\\d{3,}Z/);if(m)pl.ts=m[0];}if(Array.isArray(o.argumentsArray)&&o.argumentsArray.length){pl.msg=o.argumentsArray.map(function(a){if(typeof a==='string')return a;try{return JSON.stringify(a);}catch{return String(a);}}).join(' ');}else if(o.event){pl.msg=o.event;}}catch{var m2=raw.match(/^\\[(\\d{4}-\\d{2}-\\d{2}T[^\\]]+)\\]\\s*(.*)$/);if(m2){pl.ts=m2[1];pl.msg=m2[2];}}if(!pl.msg)pl.msg=raw;return pl;}function oneLineJSON(obj){try{return JSON.stringify(obj);}catch(e){return String(obj);}}function render(){if(!prettyMode){logEl.textContent=lines.map(function(l){return l.raw;}).join('\\n');return;}logEl.innerHTML='';for(var i=0;i<lines.length;i++){var pl=lines[i];if(levelFilter!=='ALL'&&(pl.level||'')!==levelFilter)continue;var row=document.createElement('div');row.className='row';var meta=document.createElement('div');meta.className='meta';var t=document.createElement('span');t.className='t';t.textContent=pl.ts?pl.ts.replace(/Z$/,''):'';var lvl=document.createElement('span');lvl.className='lvl '+(pl.level?('lvl-'+pl.level.toLowerCase()):'lvl-unknown');lvl.textContent=pl.level||'';var hint=document.createElement('span');hint.className='hint';hint.textContent='(click to collapse)';meta.appendChild(t);meta.appendChild(document.createTextNode(' '));meta.appendChild(lvl);meta.appendChild(document.createTextNode(' '));row.appendChild(meta);if(pl.obj){var pre=document.createElement('pre');pre.className='json';pre.textContent=JSON.stringify(pl.obj,null,2);var single=document.createElement('span');single.className='single-line';single.textContent=oneLineJSON(pl.obj);row.appendChild(pre);row.appendChild(single);row.onclick=(function(r,preEl,singleEl){var collapsed=false;return function(){collapsed=!collapsed;r.classList.toggle('collapsed',collapsed);hint.textContent=collapsed?'(click to expand)':'(click to collapse)';};})(row,pre,single);}else{var msg=document.createElement('span');msg.className='msg';msg.textContent=pl.msg||pl.raw;row.appendChild(msg);}logEl.appendChild(row);} }function add(rawLine){var stick=atBottom();lines.push(classify(rawLine));render();if(stick)window.scrollTo(0,document.body.scrollHeight);}modeBtn.onclick=function(){prettyMode=!prettyMode;modeBtn.textContent=prettyMode?'Raw':'Pretty';render();};levelSel.onchange=function(){levelFilter=levelSel.value;render();};async function fetchFull(){try{var r=await fetch('log',{cache:'no-store'});if(r.ok){var txt=await r.text();lines.length=0;txt.split(/\\r?\\n/).filter(Boolean).forEach(function(l){lines.push(classify(l));});render();window.scrollTo(0,document.body.scrollHeight);}}catch(e){add('[fetchFull error] '+(e&&e.message?e.message:String(e)));}}fetchFull();var evt=new EventSource('events');evt.onopen=function(){if(statusEl)statusEl.textContent='live';};evt.onmessage=function(e){try{var o=JSON.parse(e.data);add(o.line.trimEnd());}catch{add(e.data);}};evt.onerror=function(){if(statusEl)statusEl.textContent='error (retrying)';};window.download=function(){window.open('log','_blank');};window.clearLog=function(){lines.length=0;render();};})();</script>
</body>
</html>`;
var IMe = {};
$e(IMe, {
  pushDebugLogLine: () => YNn,
  isDebugEnabled: () => Hd,
  initDebug: () => lEe,
  getDebugSession: () => $me,
  debugTrace: () => pEe,
  debugLogJSON: () => WA,
  debugLog: () => $t
});
import { createServer as MNn } from "http";
import { tmpdir as qNn } from "os";
import { mkdtempSync as jNn, appendFileSync as UNn, writeFileSync as SNn, readFileSync as zNn } from "fs";
import { join as QMe } from "path";
import { EventEmitter as RNn } from "events";
function HNn(e) {
  return EMe;
}
async function lEe() {
  if (Zc) {
    return Zc;
  }
  let e = QMe(qNn(), "cursor-agent-debug-");
  let n = jNn(e);
  let t = QMe(n, "session.log");
  let a = process.env.CURSOR_AGENT_DEBUG_PORT;
  let r = a ? Number(a) : 43111;
  let o = 50;
  SNn(t, `${"--- Cursor Agent Debug Session " + new Date().toISOString()} ---
`);
  let c = MNn((h, y) => {
    try {
      if (!h.url) {
        y.statusCode = 404;
        y.end();
        return;
      }
      if (h.url === "/" || h.url.startsWith("/index")) {
        y.setHeader("Content-Type", "text/html; charset=utf-8");
        y.end(HNn(s()));
        return;
      }
      if (h.url === "/log") {
        try {
          y.setHeader("Content-Type", "text/plain; charset=utf-8");
          y.end(zNn(t, "utf8"));
        } catch (w) {
          y.statusCode = 500;
          y.end(String(w));
        }
        return;
      }
      if (h.url === "/events") {
        y.writeHead(200, {
          "Content-Type": "text/event-stream",
          "Cache-Control": "no-cache",
          Connection: "keep-alive",
          "Access-Control-Allow-Origin": "*"
        });
        let w = C => {
          y.write(`${"data: " + JSON.stringify({
            line: C
          })}

`);
        };
        AEe.on("line", w);
        h.on("close", () => AEe.off("line", w));
        return;
      }
      y.statusCode = 404;
      y.end("Not found");
    } catch (w) {
      y.statusCode = 500;
      y.end(String(w));
    }
  });
  function s() {
    let h = c.address();
    if (h && typeof h === "object" && "port" in h) {
      return `http://127.0.0.1:${h.port}`;
    }
    return "http://127.0.0.1:0";
  }
  let A = h => {
    try {
      UNn(t, h.endsWith(`
`) ? h : `${h}
`, "utf8");
      AEe.emit("line", h);
    } catch {}
  };
  let l = (...h) => {
    let y = h.map(w => {
      if (typeof w === "string") {
        return w;
      }
      try {
        return JSON.stringify(w);
      } catch {
        return String(w);
      }
    }).join(" ");
    A(`[${new Date().toISOString()}] ${y}`);
  };
  let p = 0;
  let g = false;
  let b = await new Promise(h => {
    let y = w => {
      c.once("error", C => {
        if (C.code === "EADDRINUSE" && p < o) {
          p++;
          y(r + p);
        } else {
          g = true;
          c.removeAllListeners("listening");
          c.listen(0, "127.0.0.1");
          c.once("listening", () => h(c.address().port));
        }
      });
      c.once("listening", () => {
        h(c.address().port);
      });
      c.listen(w, "127.0.0.1");
    };
    y(r);
  });
  Zc = {
    enabled: true,
    directory: n,
    logFile: t,
    serverPort: b,
    get serverUrl() {
      return s();
    },
    append: A,
    log: l,
    stop: async () => {
      return new Promise(h => c.close(() => h()));
    }
  };
  Zc.append(JSON.stringify({
    event: "debug-session-start",
    port: b,
    basePort: r,
    attempts: p + 1,
    ephemeralFallback: g,
    directory: n,
    logFile: t,
    pid: process.pid,
    startTime: new Date().toISOString()
  }));
  let f = () => {
    if (Zc) {
      try {
        c.close();
      } catch {}
      Zc = null;
    }
  };
  process.once("exit", f);
  process.once("SIGINT", f);
  process.once("SIGTERM", f);
  return Zc;
}
function Hd() {
  return !!Zc;
}
function $me() {
  return Zc;
}
function $t(...e) {
  if (Zc) {
    Zc.log(...e);
  }
}
function pEe(...e) {
  if (Zc) {
    let n = e.map(a => {
      if (typeof a === "string") {
        return a;
      }
      try {
        return JSON.stringify(a);
      } catch {
        return String(a);
      }
    }).join(" ");
    let t = new Error().stack?.split(`
`).slice(1).join(`
`) || "No stack trace available";
    Zc.append(`[${new Date().toISOString()}] ${n}
Stack trace:
${t}`);
  }
}
function YNn(e) {
  if (Zc) {
    Zc.append(e);
  }
}
function WA(e, n, t = "DEBUG") {
  if (!Zc) {
    return;
  }
  let a = {
    event: e,
    level: t,
    data: n
  };
  try {
    Zc.append(JSON.stringify(a));
  } catch (r) {
    Zc.append(`[${new Date().toISOString()}] ${e} ${String(r)}`);
  }
}
var Zc = null;
var AEe;
var Fr = G(() => {
  AEe = new RNn();
});
