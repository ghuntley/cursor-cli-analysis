var Dan = he(($Tt, van) => {
  var mtt = Qan();
  var utt = typeof process === "object" && process && typeof process.cwd === "function" ? process.cwd() : ".";
  var xan = [].concat(wn("module").builtinModules, "bootstrap_node", "node").map(e => new RegExp(`(?:\\((?:node:)?${e}(?:\\.js)?:\\d+:\\d+\\)$|^\\s*at (?:node:)?${e}(?:\\.js)?:\\d+:\\d+$)`));
  xan.push(/\((?:node:)?internal\/[^:]+:\d+:\d+\)$/, /\s*at (?:node:)?internal\/[^:]+:\d+:\d+$/, /\/\.node-spawn-wrap-\w+-\w+\/node:\d+:\d+\)?$/);
  class S1e {
    constructor(e) {
      e = {
        ignoredPackages: [],
        ...e
      };
      if ("internals" in e === false) {
        e.internals = S1e.nodeInternals();
      }
      if ("cwd" in e === false) {
        e.cwd = utt;
      }
      this._cwd = e.cwd.replace(/\\/g, "/");
      this._internals = [].concat(e.internals, dtt(e.ignoredPackages));
      this._wrapCallSite = e.wrapCallSite || false;
    }
    static nodeInternals() {
      return [...xan];
    }
    clean(e, n = 0) {
      n = " ".repeat(n);
      if (!Array.isArray(e)) {
        e = e.split(`
`);
      }
      if (!/^\s*at /.test(e[0]) && /^\s*at /.test(e[1])) {
        e = e.slice(1);
      }
      let t = false;
      let a = null;
      let r = [];
      e.forEach(o => {
        o = o.replace(/\\/g, "/");
        if (this._internals.some(s => s.test(o))) {
          return;
        }
        let c = /^\s*at /.test(o);
        if (t) {
          o = o.trimEnd().replace(/^(\s+)at /, "$1");
        } else {
          o = o.trim();
          if (c) {
            o = o.slice(3);
          }
        }
        o = o.replace(`${this._cwd}/`, "");
        if (o) {
          if (c) {
            if (a) {
              r.push(a);
              a = null;
            }
            r.push(o);
          } else {
            t = true;
            a = o;
          }
        }
      });
      return r.map(o => `${n}${o}
`).join("");
    }
    captureString(e, n = this.captureString) {
      if (typeof e === "function") {
        n = e;
        e = Infinity;
      }
      let {
        stackTraceLimit: t
      } = Error;
      if (e) {
        Error.stackTraceLimit = e;
      }
      let a = {};
      Error.captureStackTrace(a, n);
      let {
        stack: r
      } = a;
      Error.stackTraceLimit = t;
      return this.clean(r);
    }
    capture(e, n = this.capture) {
      if (typeof e === "function") {
        n = e;
        e = Infinity;
      }
      let {
        prepareStackTrace: t,
        stackTraceLimit: a
      } = Error;
      Error.prepareStackTrace = (c, s) => {
        if (this._wrapCallSite) {
          return s.map(this._wrapCallSite);
        }
        return s;
      };
      if (e) {
        Error.stackTraceLimit = e;
      }
      let r = {};
      Error.captureStackTrace(r, n);
      let {
        stack: o
      } = r;
      Object.assign(Error, {
        prepareStackTrace: t,
        stackTraceLimit: a
      });
      return o;
    }
    at(e = this.at) {
      let [n] = this.capture(1, e);
      if (!n) {
        return {};
      }
      let t = {
        line: n.getLineNumber(),
        column: n.getColumnNumber()
      };
      Ian(t, n.getFileName(), this._cwd);
      if (n.isConstructor()) {
        Object.defineProperty(t, "constructor", {
          value: true,
          configurable: true
        });
      }
      if (n.isEval()) {
        t.evalOrigin = n.getEvalOrigin();
      }
      if (n.isNative()) {
        t.native = true;
      }
      let a;
      try {
        a = n.getTypeName();
      } catch (c) {}
      if (a && a !== "Object" && a !== "[object Object]") {
        t.type = a;
      }
      let r = n.getFunctionName();
      if (r) {
        t.function = r;
      }
      let o = n.getMethodName();
      if (o && r !== o) {
        t.method = o;
      }
      return t;
    }
    parseLine(e) {
      let n = e && e.match(gtt);
      if (!n) {
        return null;
      }
      let t = n[1] === "new";
      let a = n[2];
      let r = n[3];
      let o = n[4];
      let c = Number(n[5]);
      let s = Number(n[6]);
      let A = n[7];
      let l = n[8];
      let p = n[9];
      let g = n[10] === "native";
      let b = n[11] === ")";
      let f;
      let h = {};
      if (l) {
        h.line = Number(l);
      }
      if (p) {
        h.column = Number(p);
      }
      if (b && A) {
        let y = 0;
        for (let w = A.length - 1; w > 0; w--) {
          if (A.charAt(w) === ")") {
            y++;
          } else if (A.charAt(w) === "(" && A.charAt(w - 1) === " ") {
            y--;
            if (y === -1 && A.charAt(w - 1) === " ") {
              let C = A.slice(0, w - 1);
              A = A.slice(w + 1);
              a += ` (${C}`;
              break;
            }
          }
        }
      }
      if (a) {
        let y = a.match(btt);
        if (y) {
          a = y[1];
          f = y[2];
        }
      }
      Ian(h, A, this._cwd);
      if (t) {
        Object.defineProperty(h, "constructor", {
          value: true,
          configurable: true
        });
      }
      if (r) {
        h.evalOrigin = r;
        h.evalLine = c;
        h.evalColumn = s;
        h.evalFile = o && o.replace(/\\/g, "/");
      }
      if (g) {
        h.native = true;
      }
      if (a) {
        h.function = a;
      }
      if (f && a !== f) {
        h.method = f;
      }
      return h;
    }
  }
  function Ian(e, n, t) {
    if (n) {
      n = n.replace(/\\/g, "/");
      if (n.startsWith(`${t}/`)) {
        n = n.slice(t.length + 1);
      }
      e.file = n;
    }
  }
  function dtt(e) {
    if (e.length === 0) {
      return [];
    }
    let n = e.map(t => mtt(t));
    return new RegExp(`[/\\\\]node_modules[/\\\\](?:${n.join("|")})[/\\\\][^:]+:\\d+:\\d+`);
  }
  var gtt = new RegExp("^(?:\\s*at )?(?:(new) )?(?:(.*?) \\()?(?:eval at ([^ ]+) \\((.+?):(\\d+):(\\d+)\\), )?(?:(.+?):(\\d+):(\\d+)|(native))(\\)?)$");
  var btt = /^(.*?) \[as (.*?)\]$/;
  van.exports = S1e;
});
var ftt = (e, n = 2) => {
  return e.replace(/^\t+/gm, t => " ".repeat(t.length * n));
};
var Fan;
var $an = G(() => {
  Fan = ftt;
});
var htt = (e, n) => {
  let t = [];
  let a = e - n;
  let r = e + n;
  for (let o = a; o <= r; o++) {
    t.push(o);
  }
  return t;
};
var ytt = (e, n, t = {}) => {
  if (typeof e !== "string") {
    throw new TypeError("Source code is missing.");
  }
  if (!n || n < 1) {
    throw new TypeError("Line number must start from `1`.");
  }
  let r = Fan(e).split(/\r?\n/);
  if (n > r.length) {
    return;
  }
  return htt(n, t.around ?? 3).filter(o => r[o - 1] !== undefined).map(o => ({
    line: o,
    value: r[o - 1]
  }));
};
var Nan;
var Gan = G(() => {
  $an();
  Nan = ytt;
});
var Lan;
var Ufe;
var z1e = G(() => {
  Lan = nt(aa(), 1);
  Ufe = Lan.createContext(undefined);
});
var R1e;
var Man = ({
  children: e,
  backgroundColor: n,
  ...t
}) => {
  let a = R1e.default.createElement("ink-box", {
    style: {
      flexWrap: "nowrap",
      flexDirection: "row",
      flexGrow: 0,
      flexShrink: 1,
      ...t,
      backgroundColor: n,
      overflowX: t.overflowX ?? t.overflow ?? "visible",
      overflowY: t.overflowY ?? t.overflow ?? "visible"
    }
  }, e);
  if (n) {
    return R1e.default.createElement(Ufe.Provider, {
      value: n
    }, a);
  }
  return a;
};
var Pe;
var Sfe = G(() => {
  R1e = nt(aa(), 1);
  z1e();
  Man.displayName = "Box";
  Pe = Man;
});
function Re({
  color: e,
  backgroundColor: n,
  dimColor: t = false,
  bold: a = false,
  italic: r = false,
  underline: o = false,
  strikethrough: c = false,
  inverse: s = false,
  wrap: A = "wrap",
  children: l
}) {
  let p = zfe.useContext(Ufe);
  if (l === undefined || l === null) {
    return null;
  }
  let g = b => {
    if (t) {
      b = Et.dim(b);
    }
    if (e) {
      b = kb(b, e, "foreground");
    }
    let f = n ?? p;
    if (f) {
      b = kb(b, f, "background");
    }
    if (a) {
      b = Et.bold(b);
    }
    if (r) {
      b = Et.italic(b);
    }
    if (o) {
      b = Et.underline(b);
    }
    if (c) {
      b = Et.strikethrough(b);
    }
    if (s) {
      b = Et.inverse(b);
    }
    return b;
  };
  return zfe.default.createElement("ink-text", {
    style: {
      flexGrow: 0,
      flexShrink: 1,
      flexDirection: "row",
      textWrap: A
    },
    internal_transform: g
  }, l);
}
var zfe;
var H1e = G(() => {
  zfe = nt(aa(), 1);
  yT();
  Efe();
  z1e();
});
import * as Rfe from "node:fs";
import { cwd as Uan } from "node:process";
function O1e({
  error: e
}) {
  let n = e.stack ? e.stack.split(`
`).slice(1) : undefined;
  let t = n ? jan.parseLine(n[0]) : undefined;
  let a = qan(t?.file);
  let r;
  let o = 0;
  if (a && t?.line && Rfe.existsSync(a)) {
    let c = Rfe.readFileSync(a, "utf8");
    r = Nan(c, t.line);
    if (r) {
      for (let {
        line: s
      } of r) {
        o = Math.max(o, String(s).length);
      }
    }
  }
  return yc.default.createElement(Pe, {
    flexDirection: "column",
    padding: 1
  }, yc.default.createElement(Pe, null, yc.default.createElement(Re, {
    backgroundColor: "red",
    color: "white"
  }, " ", "ERROR", " "), yc.default.createElement(Re, null, " ", e.message)), t && a && yc.default.createElement(Pe, {
    marginTop: 1
  }, yc.default.createElement(Re, {
    dimColor: true
  }, a, ":", t.line, ":", t.column)), t && r && yc.default.createElement(Pe, {
    marginTop: 1,
    flexDirection: "column"
  }, r.map(({
    line: c,
    value: s
  }) => yc.default.createElement(Pe, {
    key: c
  }, yc.default.createElement(Pe, {
    width: o + 1
  }, yc.default.createElement(Re, {
    dimColor: c !== t.line,
    backgroundColor: c === t.line ? "red" : undefined,
    color: c === t.line ? "white" : undefined
  }, String(c).padStart(o, " "), ":")), yc.default.createElement(Re, {
    key: c,
    backgroundColor: c === t.line ? "red" : undefined,
    color: c === t.line ? "white" : undefined
  }, " " + s)))), e.stack && yc.default.createElement(Pe, {
    marginTop: 1,
    flexDirection: "column"
  }, e.stack.split(`
`).slice(1).map(c => {
    let s = jan.parseLine(c);
    if (!s) {
      return yc.default.createElement(Pe, {
        key: c
      }, yc.default.createElement(Re, {
        dimColor: true
      }, "- "), yc.default.createElement(Re, {
        dimColor: true,
        bold: true
      }, c));
    }
    return yc.default.createElement(Pe, {
      key: c
    }, yc.default.createElement(Re, {
      dimColor: true
    }, "- "), yc.default.createElement(Re, {
      dimColor: true,
      bold: true
    }, s.function), yc.default.createElement(Re, {
      dimColor: true,
      color: "gray"
    }, " ", "(", qan(s.file) ?? "", ":", s.line, ":", s.column, ")"));
  })));
}
var yc;
var Y1e;
var qan = e => {
  return e?.replace(`file://${Uan()}/`, "");
};
var jan;
var San = G(() => {
  yc = nt(aa(), 1);
  Y1e = nt(Dan(), 1);
  Gan();
  Sfe();
  H1e();
  jan = new Y1e.default({
    cwd: Uan(),
    internals: Y1e.default.nodeInternals()
  });
});
import { EventEmitter as wtt } from "node:events";
import Btt from "node:process";
var _y;
var _tt = "\t";
var Ctt = "[Z";
var ktt = "";
var Hfe;
var zan = G(() => {
  _y = nt(aa(), 1);
  G1e();
  M1e();
  q1e();
  j1e();
  U1e();
  jfe();
  San();
  Hfe = class Hfe extends _y.PureComponent {
    static displayName = "InternalApp";
    static getDerivedStateFromError(e) {
      return {
        error: e
      };
    }
    state = {
      isFocusEnabled: true,
      activeFocusId: undefined,
      focusables: [],
      error: undefined
    };
    rawModeEnabledCount = 0;
    internal_eventEmitter = new wtt();
    isRawModeSupported() {
      return this.props.stdin.isTTY;
    }
    render() {
      return _y.default.createElement(Gfe.Provider, {
        value: {
          exit: this.handleExit
        }
      }, _y.default.createElement(Lfe.Provider, {
        value: {
          stdin: this.props.stdin,
          setRawMode: this.handleSetRawMode,
          isRawModeSupported: this.isRawModeSupported(),
          internal_exitOnCtrlC: this.props.exitOnCtrlC,
          internal_eventEmitter: this.internal_eventEmitter
        }
      }, _y.default.createElement(Mfe.Provider, {
        value: {
          stdout: this.props.stdout,
          write: this.props.writeToStdout
        }
      }, _y.default.createElement(qfe.Provider, {
        value: {
          stderr: this.props.stderr,
          write: this.props.writeToStderr
        }
      }, _y.default.createElement(CT.Provider, {
        value: {
          activeId: this.state.activeFocusId,
          add: this.addFocusable,
          remove: this.removeFocusable,
          activate: this.activateFocusable,
          deactivate: this.deactivateFocusable,
          enableFocus: this.enableFocus,
          disableFocus: this.disableFocus,
          focusNext: this.focusNext,
          focusPrevious: this.focusPrevious,
          focus: this.focus
        }
      }, this.state.error ? _y.default.createElement(O1e, {
        error: this.state.error
      }) : this.props.children)))));
    }
    componentDidMount() {
      BT.hide(this.props.stdout);
    }
    componentWillUnmount() {
      BT.show(this.props.stdout);
      if (this.isRawModeSupported()) {
        this.handleSetRawMode(false);
      }
    }
    componentDidCatch(e) {
      this.handleExit(e);
    }
    handleSetRawMode = e => {
      let {
        stdin: n
      } = this.props;
      if (!this.isRawModeSupported()) {
        if (n === Btt.stdin) {
          throw new Error(`Raw mode is not supported on the current process.stdin, which Ink uses as input stream by default.
Read about how to prevent this error on https://github.com/vadimdemedes/ink/#israwmodesupported`);
        } else {
          throw new Error(`Raw mode is not supported on the stdin provided to Ink.
Read about how to prevent this error on https://github.com/vadimdemedes/ink/#israwmodesupported`);
        }
      }
      n.setEncoding("utf8");
      if (e) {
        if (this.rawModeEnabledCount === 0) {
          n.ref();
          n.setRawMode(true);
          n.addListener("readable", this.handleReadable);
        }
        this.rawModeEnabledCount++;
        return;
      }
      if (--this.rawModeEnabledCount === 0) {
        n.setRawMode(false);
        n.removeListener("readable", this.handleReadable);
        n.unref();
      }
    };
    handleReadable = () => {
      let e;
      while ((e = this.props.stdin.read()) !== null) {
        this.handleInput(e);
        this.internal_eventEmitter.emit("input", e);
      }
    };
    handleInput = e => {
      if (e === "" && this.props.exitOnCtrlC) {
        this.handleExit();
      }
      if (e === ktt && this.state.activeFocusId) {
        this.setState({
          activeFocusId: undefined
        });
      }
      if (this.state.isFocusEnabled && this.state.focusables.length > 0) {
        if (e === _tt) {
          this.focusNext();
        }
        if (e === Ctt) {
          this.focusPrevious();
        }
      }
    };
    handleExit = e => {
      if (this.isRawModeSupported()) {
        this.handleSetRawMode(false);
      }
      this.props.onExit(e);
    };
    enableFocus = () => {
      this.setState({
        isFocusEnabled: true
      });
    };
    disableFocus = () => {
      this.setState({
        isFocusEnabled: false
      });
    };
    focus = e => {
      this.setState(n => {
        if (!n.focusables.some(a => a?.id === e)) {
          return n;
        }
        return {
          activeFocusId: e
        };
      });
    };
    focusNext = () => {
      this.setState(e => {
        let n = e.focusables.find(a => a.isActive)?.id;
        return {
          activeFocusId: this.findNextFocusable(e) ?? n
        };
      });
    };
    focusPrevious = () => {
      this.setState(e => {
        let n = e.focusables.findLast(a => a.isActive)?.id;
        return {
          activeFocusId: this.findPreviousFocusable(e) ?? n
        };
      });
    };
    addFocusable = (e, {
      autoFocus: n
    }) => {
      this.setState(t => {
        let a = t.activeFocusId;
        if (!a && n) {
          a = e;
        }
        return {
          activeFocusId: a,
          focusables: [...t.focusables, {
            id: e,
            isActive: true
          }]
        };
      });
    };
    removeFocusable = e => {
      this.setState(n => ({
        activeFocusId: n.activeFocusId === e ? undefined : n.activeFocusId,
        focusables: n.focusables.filter(t => {
          return t.id !== e;
        })
      }));
    };
    activateFocusable = e => {
      this.setState(n => ({
        focusables: n.focusables.map(t => {
          if (t.id !== e) {
            return t;
          }
          return {
            id: e,
            isActive: true
          };
        })
      }));
    };
    deactivateFocusable = e => {
      this.setState(n => ({
        activeFocusId: n.activeFocusId === e ? undefined : n.activeFocusId,
        focusables: n.focusables.map(t => {
          if (t.id !== e) {
            return t;
          }
          return {
            id: e,
            isActive: false
          };
        })
      }));
    };
    findNextFocusable = e => {
      let n = e.focusables.findIndex(t => {
        return t.id === e.activeFocusId;
      });
      for (let t = n + 1; t < e.focusables.length; t++) {
        let a = e.focusables[t];
        if (a?.isActive) {
          return a.id;
        }
      }
      return;
    };
    findPreviousFocusable = e => {
      let n = e.focusables.findIndex(t => {
        return t.id === e.activeFocusId;
      });
      for (let t = n - 1; t >= 0; t--) {
        let a = e.focusables[t];
        if (a?.isActive) {
          return a.id;
        }
      }
      return;
    };
  };
});
import Ett from "node:process";
class Yfe {
  options;
  log;
  throttledLog;
  isUnmounted;
  lastOutput;
  lastOutputHeight;
  container;
  rootNode;
  fullStaticOutput;
  exitPromise;
  restoreConsole;
  unsubscribeResize;
  constructor(e) {
    aDe(this);
    this.options = e;
    this.rootNode = rfe("ink-root");
    this.rootNode.onComputeLayout = this.calculateLayout;
    this.rootNode.onRender = e.debug ? this.onRender : Mbe(this.onRender, 32, {
      leading: true,
      trailing: true
    });
    this.rootNode.onImmediateRender = this.onRender;
    this.log = uan.create(e.stdout);
    this.throttledLog = e.debug ? this.log : Mbe(this.log, undefined, {
      leading: true,
      trailing: true
    });
    this.isUnmounted = false;
    this.lastOutput = "";
    this.lastOutputHeight = 0;
    this.fullStaticOutput = "";
    this.container = By.createContainer(this.rootNode, pDe, null, false, null, "id", () => {}, () => {}, () => {}, () => {}, null);
    this.unsubscribeExit = Yan.default(this.unmount, {
      alwaysLast: false
    });
    if (Ett.env.DEV === "true") {
      By.injectIntoDevTools({
        bundleType: 0,
        version: "16.13.1",
        rendererPackageName: "ink"
      });
    }
    if (e.patchConsole) {
      this.patchConsole();
    }
    if (!R3) {
      e.stdout.on("resize", this.resized);
      this.unsubscribeResize = () => {
        e.stdout.off("resize", this.resized);
      };
    }
  }
  resized = () => {
    this.calculateLayout();
    this.onRender();
  };
  resolveExitPromise = () => {};
  rejectExitPromise = () => {};
  unsubscribeExit = () => {};
  calculateLayout = () => {
    let e = this.options.stdout.columns || 80;
    this.rootNode.yogaNode.setWidth(e);
    this.rootNode.yogaNode.calculateLayout(undefined, undefined, Kt.DIRECTION_LTR);
  };
  onRender = () => {
    if (this.isUnmounted) {
      return;
    }
    let {
      output: e,
      outputHeight: n,
      staticOutput: t
    } = tan(this.rootNode);
    let a = t && t !== `
`;
    if (this.options.debug) {
      if (a) {
        this.fullStaticOutput += t;
      }
      this.options.stdout.write(this.fullStaticOutput + e);
      return;
    }
    if (R3) {
      if (a) {
        this.options.stdout.write(t);
      }
      this.lastOutput = e;
      this.lastOutputHeight = n;
      return;
    }
    if (a) {
      this.fullStaticOutput += t;
    }
    if (this.lastOutputHeight >= this.options.stdout.rows) {
      this.options.stdout.write(`${z3.clearTerminal + this.fullStaticOutput + e}
`);
      this.lastOutput = e;
      this.lastOutputHeight = n;
      this.log.sync(e);
      return;
    }
    if (a) {
      this.log.clear();
      this.options.stdout.write(t);
      this.log(e);
    }
    if (!a && e !== this.lastOutput) {
      this.throttledLog(e);
    }
    this.lastOutput = e;
    this.lastOutputHeight = n;
  };
  render(e) {
    let n = Han.default.createElement(Hfe, {
      stdin: this.options.stdin,
      stdout: this.options.stdout,
      stderr: this.options.stderr,
      writeToStdout: this.writeToStdout,
      writeToStderr: this.writeToStderr,
      exitOnCtrlC: this.options.exitOnCtrlC,
      onExit: this.unmount
    }, e);
    By.updateContainerSync(n, this.container, null, Ran);
    By.flushSyncWork();
  }
  writeToStdout(e) {
    if (this.isUnmounted) {
      return;
    }
    if (this.options.debug) {
      this.options.stdout.write(e + this.fullStaticOutput + this.lastOutput);
      return;
    }
    if (R3) {
      this.options.stdout.write(e);
      return;
    }
    this.log.clear();
    this.options.stdout.write(e);
    this.log(this.lastOutput);
  }
  writeToStderr(e) {
    if (this.isUnmounted) {
      return;
    }
    if (this.options.debug) {
      this.options.stderr.write(e);
      this.options.stdout.write(this.fullStaticOutput + this.lastOutput);
      return;
    }
    if (R3) {
      this.options.stderr.write(e);
      return;
    }
    this.log.clear();
    this.options.stderr.write(e);
    this.log(this.lastOutput);
  }
  unmount(e) {
    if (this.isUnmounted) {
      return;
    }
    this.calculateLayout();
    this.onRender();
    this.unsubscribeExit();
    if (typeof this.restoreConsole === "function") {
      this.restoreConsole();
    }
    if (typeof this.unsubscribeResize === "function") {
      this.unsubscribeResize();
    }
    if (R3) {
      this.options.stdout.write(`${this.lastOutput}
`);
    } else if (!this.options.debug) {
      this.log.done();
    }
    this.isUnmounted = true;
    By.updateContainerSync(null, this.container, null, Ran);
    By.flushSyncWork();
    _T.delete(this.options.stdout);
    if (e instanceof Error) {
      this.rejectExitPromise(e);
    } else {
      this.resolveExitPromise();
    }
  }
  async waitUntilExit() {
    this.exitPromise ||= new Promise((e, n) => {
      this.resolveExitPromise = e;
      this.rejectExitPromise = n;
    });
    return this.exitPromise;
  }
  clear() {
    if (!R3 && !this.options.debug) {
      this.log.clear();
    }
  }
  patchConsole() {
    if (this.options.debug) {
      return;
    }
    this.restoreConsole = ben((e, n) => {
      if (e === "stdout") {
        this.writeToStdout(n);
      }
      if (e === "stderr") {
        if (!n.startsWith("The above error occurred")) {
          this.writeToStderr(n);
        }
      }
    });
  }
}
var Han;
var Yan;
var Ran = () => {};
var Oan = G(async () => {
  Han = nt(aa(), 1);
  oen();
  tDe();
  men();
  Yan = nt(sDe(), 1);
  fen();
  mDe();
  await Z3();
  await g1e();
  await aan();
  await WDe();
  dan();
  L1e();
  zan();
});
import { Stream as Qtt } from "node:stream";
import Ofe from "node:process";
var Itt = (e, n) => {
  let t = {
    stdout: Ofe.stdout,
    stdin: Ofe.stdin,
    stderr: Ofe.stderr,
    debug: false,
    exitOnCtrlC: true,
    patchConsole: true,
    ...xtt(n)
  };
  let a = vtt(t.stdout, () => new Yfe(t));
  a.render(e);
  return {
    rerender: a.render,
    unmount() {
      a.unmount();
    },
    waitUntilExit: a.waitUntilExit,
    cleanup: () => _T.delete(t.stdout),
    clear: a.clear
  };
};
var yo;
var xtt = (e = {}) => {
  if (e instanceof Qtt) {
    return {
      stdout: e,
      stdin: Ofe.stdin
    };
  }
  return e;
};
var vtt = (e, n) => {
  let t = _T.get(e);
  if (!t) {
    t = n();
    _T.set(e, t);
  }
  return t;
};
var Zan = G(async () => {
  await Oan();
  L1e();
  yo = Itt;
});
function X3(e) {
  let {
    items: n,
    children: t,
    style: a
  } = e;
  let [r, o] = Cy.useState(0);
  let c = Cy.useMemo(() => {
    return n.slice(r);
  }, [n, r]);
  Cy.useLayoutEffect(() => {
    o(n.length);
  }, [n.length]);
  let s = c.map((l, p) => {
    return t(l, r + p);
  });
  let A = Cy.useMemo(() => ({
    position: "absolute",
    flexDirection: "column",
    ...a
  }), [a]);
  return Cy.default.createElement("ink-box", {
    internal_static: true,
    style: A
  }, s);
}
var Cy;
var Jan = G(() => {
  Cy = nt(aa(), 1);
});
function Z1e({
  children: e,
  transform: n
}) {
  if (e === undefined || e === null) {
    return null;
  }
  return Kan.default.createElement("ink-text", {
    style: {
      flexGrow: 0,
      flexShrink: 1,
      flexDirection: "row"
    },
    internal_transform: n
  }, e);
}
var Kan;
var Pan = G(() => {
  Kan = nt(aa(), 1);
});
function J1e({
  count: e = 1
}) {
  return Tan.default.createElement("ink-text", null, `
`.repeat(e));
}
var Tan;
var Wan = G(() => {
  Tan = nt(aa(), 1);
});
function K1e() {
  return Xan.default.createElement(Pe, {
    flexGrow: 1
  });
}
var Xan;
var Van = G(() => {
  Xan = nt(aa(), 1);
  Sfe();
});
import { Buffer as Dtt } from "node:buffer";
var Ftt;
var $tt;
var ein;
var nin;
var Ntt = e => {
  return ["[a", "[b", "[c", "[d", "[e", "[2$", "[3$", "[5$", "[6$", "[7$", "[8$", "[Z"].includes(e);
};
var Gtt = e => {
  return ["Oa", "Ob", "Oc", "Od", "Oe", "[2^", "[3^", "[5^", "[6^", "[7^", "[8^"].includes(e);
};
var Ltt = (e = "") => {
  let n;
  if (Dtt.isBuffer(e)) {
    if (e[0] > 127 && e[1] === undefined) {
      e[0] -= 128;
      e = "" + String(e);
    } else {
      e = String(e);
    }
  } else if (e !== undefined && typeof e !== "string") {
    e = String(e);
  } else if (!e) {
    e = "";
  }
  let t = {
    name: "",
    ctrl: false,
    meta: false,
    shift: false,
    option: false,
    sequence: e,
    raw: e
  };
  t.sequence = t.sequence || e || t.name;
  if (e === "\r") {
    t.raw = undefined;
    t.name = "return";
  } else if (e === `
`) {
    t.name = "enter";
  } else if (e === "\t") {
    t.name = "tab";
  } else if (e === "\b" || e === "\b") {
    t.name = "backspace";
    t.meta = e.charAt(0) === "";
  } else if (e === "" || e === "") {
    t.name = "delete";
    t.meta = e.charAt(0) === "";
  } else if (e === "" || e === "") {
    t.name = "escape";
    t.meta = e.length === 2;
  } else if (e === " " || e === " ") {
    t.name = "space";
    t.meta = e.length === 2;
  } else if (e.length === 1 && e <= "") {
    t.name = String.fromCharCode(e.charCodeAt(0) + 97 - 1);
    t.ctrl = true;
  } else if (e.length === 1 && e >= "0" && e <= "9") {
    t.name = "number";
  } else if (e.length === 1 && e >= "a" && e <= "z") {
    t.name = e;
  } else if (e.length === 1 && e >= "A" && e <= "Z") {
    t.name = e.toLowerCase();
    t.shift = true;
  } else if (n = Ftt.exec(e)) {
    t.meta = true;
    t.shift = /^[A-Z]$/.test(n[1]);
  } else if (n = $tt.exec(e)) {
    let a = [...e];
    if (a[0] === "" && a[1] === "") {
      t.option = true;
    }
    let r = [n[1], n[2], n[4], n[6]].filter(Boolean).join("");
    let o = (n[3] || n[5] || 1) - 1;
    t.ctrl = !!(o & 4);
    t.meta = !!(o & 10);
    t.shift = !!(o & 1);
    t.code = r;
    t.name = ein[r];
    t.shift = Ntt(r) || t.shift;
    t.ctrl = Gtt(r) || t.ctrl;
  }
  return t;
};
var tin;
var ain = G(() => {
  Ftt = /^(?:\x1b)([a-zA-Z0-9])$/;
  $tt = /^(?:\x1b+)(O|N|\[|\[\[)(?:(\d+)(?:;(\d+))?([~^$])|(?:1;)?(\d+)?([a-zA-Z]))/;
  ein = {
    OP: "f1",
    OQ: "f2",
    OR: "f3",
    OS: "f4",
    "[11~": "f1",
    "[12~": "f2",
    "[13~": "f3",
    "[14~": "f4",
    "[[A": "f1",
    "[[B": "f2",
    "[[C": "f3",
    "[[D": "f4",
    "[[E": "f5",
    "[15~": "f5",
    "[17~": "f6",
    "[18~": "f7",
    "[19~": "f8",
    "[20~": "f9",
    "[21~": "f10",
    "[23~": "f11",
    "[24~": "f12",
    "[A": "up",
    "[B": "down",
    "[C": "right",
    "[D": "left",
    "[E": "clear",
    "[F": "end",
    "[H": "home",
    OA: "up",
    OB: "down",
    OC: "right",
    OD: "left",
    OE: "clear",
    OF: "end",
    OH: "home",
    "[1~": "home",
    "[2~": "insert",
    "[3~": "delete",
    "[4~": "end",
    "[5~": "pageup",
    "[6~": "pagedown",
    "[[5~": "pageup",
    "[[6~": "pagedown",
    "[7~": "home",
    "[8~": "end",
    "[a": "up",
    "[b": "down",
    "[c": "right",
    "[d": "left",
    "[e": "clear",
    "[2$": "insert",
    "[3$": "delete",
    "[5$": "pageup",
    "[6$": "pagedown",
    "[7$": "home",
    "[8$": "end",
    Oa: "up",
    Ob: "down",
    Oc: "right",
    Od: "left",
    Oe: "clear",
    "[2^": "insert",
    "[3^": "delete",
    "[5^": "pageup",
    "[6^": "pagedown",
    "[7^": "home",
    "[8^": "end",
    "[Z": "tab"
  };
  nin = [...Object.values(ein), "backspace"];
  tin = Ltt;
});
var iin;
var Mtt = () => iin.useContext(Lfe);
var xm;
var Zfe = G(() => {
  iin = nt(aa(), 1);
  q1e();
  xm = Mtt;
});
var P1e;
var qtt = (e, n = {}) => {
  let {
    stdin: t,
    setRawMode: a,
    internal_exitOnCtrlC: r,
    internal_eventEmitter: o
  } = xm();
  P1e.useEffect(() => {
    if (n.isActive === false) {
      return;
    }
    a(true);
    return () => {
      a(false);
    };
  }, [n.isActive, a]);
  P1e.useEffect(() => {
    if (n.isActive === false) {
      return;
    }
    let c = s => {
      let A = tin(s);
      let l = {
        upArrow: A.name === "up",
        downArrow: A.name === "down",
        leftArrow: A.name === "left",
        rightArrow: A.name === "right",
        pageDown: A.name === "pagedown",
        pageUp: A.name === "pageup",
        return: A.name === "return",
        escape: A.name === "escape",
        ctrl: A.ctrl,
        shift: A.shift,
        tab: A.name === "tab",
        backspace: A.name === "backspace",
        delete: A.name === "delete",
        meta: A.meta || A.name === "escape" || A.option
      };
      let p = A.ctrl ? A.name : A.sequence;
      if (nin.includes(A.name)) {
        p = "";
      }
      if (p.startsWith("")) {
        p = p.slice(1);
      }
      if (p.length === 1 && typeof p[0] === "string" && /[A-Z]/.test(p[0])) {
        l.shift = true;
      }
      if (p !== "c" || !l.ctrl || !r) {
        By.batchedUpdates(() => {
          e(p, l);
        });
      }
    };
    o?.on("input", c);
    return () => {
      o?.removeListener("input", c);
    };
  }, [n.isActive, t, r, e]);
};
var rd;
var rin = G(async () => {
  P1e = nt(aa(), 1);
  ain();
  await g1e();
  Zfe();
  rd = qtt;
});
var oin;
var jtt = () => oin.useContext(Gfe);
var Jfe;
var cin = G(() => {
  oin = nt(aa(), 1);
  M1e();
  Jfe = jtt;
});
var sin;
var Utt = () => sin.useContext(Mfe);
var Cs;
var Ain = G(() => {
  sin = nt(aa(), 1);
  j1e();
  Cs = Utt;
});
var lin;
var Stt = () => lin.useContext(qfe);
var pin;
var min = G(() => {
  lin = nt(aa(), 1);
  U1e();
  pin = Stt;
});
var CC;
var ztt = ({
  isActive: e = true,
  autoFocus: n = false,
  id: t
} = {}) => {
  let {
    isRawModeSupported: a,
    setRawMode: r
  } = xm();
  let {
    activeId: o,
    add: c,
    remove: s,
    activate: A,
    deactivate: l,
    focus: p
  } = CC.useContext(CT);
  let g = CC.useMemo(() => {
    return t ?? Math.random().toString().slice(2, 7);
  }, [t]);
  CC.useEffect(() => {
    c(g, {
      autoFocus: n
    });
    return () => {
      s(g);
    };
  }, [g, n]);
  CC.useEffect(() => {
    if (e) {
      A(g);
    } else {
      l(g);
    }
  }, [e, g]);
  CC.useEffect(() => {
    if (!a || !e) {
      return;
    }
    r(true);
    return () => {
      r(false);
    };
  }, [e]);
  return {
    isFocused: Boolean(g) && o === g,
    focus: p
  };
};
var Kfe;
var uin = G(() => {
  CC = nt(aa(), 1);
  jfe();
  Zfe();
  Kfe = ztt;
});
var din;
var Rtt = () => {
  let e = din.useContext(CT);
  return {
    enableFocus: e.enableFocus,
    disableFocus: e.disableFocus,
    focusNext: e.focusNext,
    focusPrevious: e.focusPrevious,
    focus: e.focus
  };
};
var gin;
var bin = G(() => {
  din = nt(aa(), 1);
  jfe();
  gin = Rtt;
});
var Htt = e => ({
  width: e.yogaNode?.getComputedWidth() ?? 0,
  height: e.yogaNode?.getComputedHeight() ?? 0
});
var fin;
var hin = G(() => {
  fin = Htt;
});
var yin = {};
$e(yin, {
  useStdout: () => Cs,
  useStdin: () => xm,
  useStderr: () => pin,
  useInput: () => rd,
  useFocusManager: () => gin,
  useFocus: () => Kfe,
  useApp: () => Jfe,
  render: () => yo,
  measureElement: () => fin,
  Transform: () => Z1e,
  Text: () => Re,
  Static: () => X3,
  Spacer: () => K1e,
  Newline: () => J1e,
  Box: () => Pe
});
var ua = G(async () => {
  await Zan();
  Sfe();
  H1e();
  Jan();
  Pan();
  Wan();
  Van();
  await rin();
  cin();
  Zfe();
  Ain();
  min();
  uin();
  bin();
  hin();
});
function win(e, n, t) {
  var a = null;
  if (t !== undefined) {
    a = "" + t;
  }
  if (n.key !== undefined) {
    a = "" + n.key;
  }
  if ("key" in n) {
    t = {};
    for (var r in n) {
      if (r !== "key") {
        t[r] = n[r];
      }
    }
  } else {
    t = n;
  }
  n = t.ref;
  return {
    $$typeof: Ytt,
    type: e,
    key: a,
    ref: n !== undefined ? n : null,
    props: t
  };
}
var Ytt;
var Ott;
var rr;
var P;
var kn;
var Jn = G(() => {
  Ytt = Symbol.for("react.transitional.element");
  Ott = Symbol.for("react.fragment");
  rr = Ott;
  P = win;
  kn = win;
});
function sp() {
  let {
    stdout: e
  } = Cs();
  let n = xT.useCallback(() => ({
    height: e.rows,
    width: e.columns
  }), [e]);
  let [t, a] = xT.useState(n);
  xT.useEffect(() => {
    function r() {
      a(n());
    }
    e.on("resize", r);
    return () => {
      e.off("resize", r);
    };
  }, [e, n]);
  return t;
}
var xT;
var a6 = G(async () => {
  await ua();
  xT = nt(aa(), 1);
});
import { homedir as Xtt } from "os";
import { resolve as Vtt } from "path";
function eat(e) {
  return e.replace(/^~(?=$|\/|\\)/, Xtt());
}
var wc = e => {
  return Vtt(eat(e));
};
var Ey = () => {};
import { stat as nat, unlink as tat, readFile as aat } from "fs/promises";
class Vfe {
  pendingDecisionProvider;
  fileChangeTracker;
  ignoreService;
  constructor(e, n, t) {
    this.pendingDecisionProvider = e;
    this.fileChangeTracker = n;
    this.ignoreService = t;
  }
  async execute(e) {
    let n = e.path;
    let t = wc(n);
    if (this.ignoreService) {
      if (await this.ignoreService.isCursorIgnored(t)) {
        return new Io({
          result: {
            case: "permissionDenied",
            value: new Xf({
              path: t
            })
          }
        });
      }
    }
    if (this.pendingDecisionProvider) {
      let c = await this.pendingDecisionProvider.requestApproval({
        type: "delete",
        details: {
          path: t
        }
      });
      if (!c.approved) {
        return new Io({
          result: {
            case: "rejected",
            value: new oB({
              path: t,
              reason: c.reason || ""
            })
          }
        });
      }
    }
    let a;
    try {
      a = await nat(t);
    } catch (c) {
      if (c.code === "ENOENT") {
        return new Io({
          result: {
            case: "fileNotFound",
            value: new bg({
              path: t
            })
          }
        });
      }
      return new Io({
        result: {
          case: "error",
          value: new Vf({
            path: t,
            error: c.message
          })
        }
      });
    }
    if (!a.isFile()) {
      let c = a.isDirectory() ? "directory" : "other";
      return new Io({
        result: {
          case: "notFile",
          value: new iB({
            path: t,
            actualType: c
          })
        }
      });
    }
    let r = a.size;
    let o;
    if (this.fileChangeTracker) {
      try {
        o = await aat(t, "utf-8");
      } catch {}
    }
    try {
      await tat(t);
    } catch (c) {
      if (c.code === "EACCES") {
        return new Io({
          result: {
            case: "permissionDenied",
            value: new Xf({
              path: t
            })
          }
        });
      }
      if (c.code === "EBUSY") {
        return new Io({
          result: {
            case: "fileBusy",
            value: new rB({
              path: t
            })
          }
        });
      }
      return new Io({
        result: {
          case: "error",
          value: new Vf({
            path: t,
            error: c.message
          })
        }
      });
    }
    if (this.fileChangeTracker && o !== undefined) {
      this.fileChangeTracker.trackChange(t, o, undefined);
    }
    return new Io({
      result: {
        case: "success",
        value: new gg({
          path: t,
          deletedFile: t,
          fileSize: BigInt(r)
        })
      }
    });
  }
}
var T1e = G(() => {
  kee();
  Ey();
});
import { spawn as iat } from "child_process";
import { relative as rat, resolve as oat } from "path";
function W1e(e) {
  return e.replace(/\r\n/g, `
`).replace(/\r/g, `
`).split(`
`);
}
function cat(e, n, t) {
  let a = e.trim();
  let r = a !== "" ? W1e(a) : [];
  let o = r.slice(0, n);
  return {
    files: o,
    totalFiles: r.length,
    clientTruncated: r.length > o.length,
    ripgrepTruncated: r.length >= t
  };
}
function sat(e, n, t) {
  let a = e.trim();
  let r = a !== "" ? W1e(a) : [];
  let o = [];
  for (let s of r) {
    if (s === "" || s === undefined) {
      continue;
    }
    let A = s.lastIndexOf(":");
    if (A <= 0) {
      continue;
    }
    let l = s.substring(A + 1).trim();
    let p = parseInt(l, 10);
    if (!Number.isFinite(p)) {
      continue;
    }
    let g = s.substring(0, A);
    o.push({
      file: g,
      count: p
    });
  }
  let c = o.slice(0, n);
  return {
    counts: c,
    totalFiles: o.length,
    totalMatches: o.reduce((s, A) => s + A.count, 0),
    clientTruncated: o.length > c.length,
    ripgrepTruncated: o.length >= t
  };
}
function Aat(e, n, t) {
  let a = e.trim() === "" ? [] : W1e(e);
  if (a.length > 0 && a[a.length - 1] === "") {
    a.pop();
  }
  let r = new Map();
  let o = undefined;
  let c = 0;
  for (let A = 0; A < a.length; A++) {
    let l = a[A];
    if (l === undefined) {
      continue;
    }
    if (l === "--") {
      continue;
    }
    if (l === "") {
      o = undefined;
      continue;
    }
    if (!o) {
      o = l;
      continue;
    }
    let p = /^(\d+)([:\-])(.*)$/.exec(l);
    if (!p) {
      continue;
    }
    let g = p[1];
    let b = p[2];
    let f = p[3] ?? "";
    let h = parseInt(g, 10);
    if (!Number.isFinite(h)) {
      continue;
    }
    let y = b === "-";
    if (y === false) {
      c++;
    }
    if (A >= n) {
      continue;
    }
    let w = r.get(o) ?? {
      file: o,
      matches: []
    };
    w.matches.push({
      lineNumber: h,
      content: f,
      isContextLine: y
    });
    r.set(o, w);
  }
  return {
    byFile: r,
    totalLines: a.length,
    totalMatchedLines: c,
    clientTruncated: a.length > n,
    ripgrepTruncated: a.length >= t
  };
}
class bl {
  ignoreService;
  rgPath;
  static MAIN_TIMEOUT_MS = 25000;
  static FORCE_KILL_TIMEOUT_MS = 5000;
  static HARD_MAX_OUTPUT_LINES = 10000;
  static CLIENT_LIMIT_LINES = 2000;
  constructor(e, n) {
    this.ignoreService = e;
    this.rgPath = n;
  }
  computeRelativeTarget(e, n) {
    let t = oat(e);
    if (t === n) {
      return ".";
    }
    return rat(n, t);
  }
  buildArgs(e, n, t) {
    let a = [];
    let r = this.ignoreService.listCursorIgnoreFilesByRoot(e);
    for (let c of r) {
      a.push("--ignore-file", c);
    }
    if (t === "content") {
      a.push("-n", "--heading");
      if (n.contextBefore !== undefined) {
        a.push("--before-context", String(n.contextBefore));
      }
      if (n.contextAfter !== undefined) {
        a.push("--after-context", String(n.contextAfter));
      }
      if (n.context !== undefined && n.contextBefore === undefined && n.contextAfter === undefined) {
        a.push("--before-context", String(n.context), "--after-context", String(n.context));
      }
    } else if (t === "files_with_matches") {
      a.push("-l");
    } else if (t === "count") {
      a.push("-c");
    } else {
      let c = t;
      throw new Error(`Unknown output mode: ${t}`);
    }
    if (n.caseInsensitive === true) {
      a.push("--ignore-case");
    } else {
      a.push("--case-sensitive");
    }
    if (n.type) {
      a.push("--type", n.type);
    }
    if (n.glob) {
      a.push("-g", n.glob);
    }
    if (n.multiline) {
      a.push("--multiline", "--multiline-dotall");
    }
    let o = n.sort ?? "modified";
    if (o !== "none") {
      let c = n.sortAscending === true ? "--sort" : "--sortr";
      a.push(c, o);
    }
    a.push("--no-config", "--color=never");
    a.push("--regexp", n.pattern);
    a.push("--");
    a.push(n.path ? this.computeRelativeTarget(n.path, e) : ".");
    return a;
  }
  computeContentMaxResults(e) {
    if (e.headLimit && e.headLimit > 0) {
      return e.headLimit;
    } else {
      return bl.HARD_MAX_OUTPUT_LINES;
    }
  }
  async runFilesMode(e, n) {
    let t = this.buildArgs(e, n, "files_with_matches");
    let a = await this.executeRg(e, t, this.computeContentMaxResults(n));
    if (a.stderr !== "") {
      throw new Error(a.stderr);
    }
    let {
      files: r,
      totalFiles: o,
      clientTruncated: c,
      ripgrepTruncated: s
    } = cat(a.stdout, bl.CLIENT_LIMIT_LINES, bl.HARD_MAX_OUTPUT_LINES);
    let A = new AB({
      files: r,
      totalFiles: o,
      clientTruncated: c,
      ripgrepTruncated: s
    });
    return new Yl({
      result: {
        case: "files",
        value: A
      }
    });
  }
  async runCountMode(e, n) {
    let t = this.buildArgs(e, n, "count");
    let a = await this.executeRg(e, t, this.computeContentMaxResults(n));
    if (a.stderr !== "") {
      throw new Error(a.stderr);
    }
    let {
      counts: r,
      totalFiles: o,
      totalMatches: c,
      clientTruncated: s,
      ripgrepTruncated: A
    } = sat(a.stdout, bl.CLIENT_LIMIT_LINES, bl.HARD_MAX_OUTPUT_LINES);
    let l = new cB({
      counts: r.map(p => new sB({
        file: p.file,
        count: p.count
      })),
      totalFiles: o,
      totalMatches: c,
      clientTruncated: s,
      ripgrepTruncated: A
    });
    return new Yl({
      result: {
        case: "count",
        value: l
      }
    });
  }
  async runContentMode(e, n) {
    let t = this.buildArgs(e, n, "content");
    let a = await this.executeRg(e, t, this.computeContentMaxResults(n));
    if (a.stderr !== "") {
      throw new Error(a.stderr);
    }
    let {
      byFile: r,
      totalLines: o,
      totalMatchedLines: c,
      clientTruncated: s,
      ripgrepTruncated: A
    } = Aat(a.stdout, bl.CLIENT_LIMIT_LINES, bl.HARD_MAX_OUTPUT_LINES);
    let l = Array.from(r.values());
    let p = new wg({
      matches: l.map(g => new lB({
        file: g.file,
        matches: g.matches.map(b => new pB({
          lineNumber: b.lineNumber,
          content: b.content,
          isContextLine: b.isContextLine
        }))
      })),
      totalLines: o,
      totalMatchedLines: c,
      clientTruncated: s,
      ripgrepTruncated: A
    });
    return new Yl({
      result: {
        case: "content",
        value: p
      }
    });
  }
  async executeRg(e, n, t) {
    t = t ?? bl.HARD_MAX_OUTPUT_LINES;
    return new Promise((o, c) => {
      let s = false;
      let A = iat(this.rgPath, n, {
        cwd: e
      });
      let l = [];
      let p = [];
      let g = 0;
      let b = 0;
      let f = 0;
      let h = false;
      setTimeout(() => {
        if (!s) {
          try {
            c(new Error(`Timed out after ${bl.MAIN_TIMEOUT_MS / 1000}s`));
            A.kill();
          } catch {}
        }
      }, bl.MAIN_TIMEOUT_MS);
      A.stdout?.on("data", y => {
        g += y.length;
        if (t !== undefined && h !== true) {
          let w = -1;
          let C = 0;
          for (let I = 0; I < y.length; I++) {
            if (y[I] === 10) {
              C++;
              if (f + C >= t) {
                w = I + 1;
                h = true;
                try {
                  A.kill();
                } catch {}
                break;
              }
            }
          }
          f += C;
          let Q = w >= 0 ? y.subarray(0, w) : y;
          if (g <= 8388608) {
            l.push(Q);
          }
        } else if (h !== true && g <= 8388608) {
          l.push(y);
        }
      });
      A.stderr?.on("data", y => {
        b += y.length;
        if (b <= 8388608) {
          p.push(y);
        }
      });
      A.on("error", y => {
        c(y);
      });
      A.on("close", y => {
        s = true;
        let w = Buffer.concat(l).toString("utf8");
        let C = Buffer.concat(p).toString("utf8");
        o({
          stdout: w,
          stderr: C,
          exitCode: y ?? 0
        });
      });
    });
  }
  async execute(e) {
    let n = process.cwd();
    let t = e.outputMode ?? "content";
    try {
      let a;
      if (t === "content") {
        a = await this.runContentMode(n, e);
      } else if (t === "files_with_matches") {
        a = await this.runFilesMode(n, e);
      } else if (t === "count") {
        a = await this.runCountMode(n, e);
      } else {
        let o = t;
        throw new Error(`Unknown output mode: ${t}`);
      }
      let r = new yg({
        pattern: e.pattern,
        path: e.path,
        outputMode: t,
        workspaceResults: {
          [n]: a
        }
      });
      return new hA({
        result: {
          case: "success",
          value: r
        }
      });
    } catch (a) {
      return new hA({
        result: {
          case: "error",
          value: new hg({
            error: a instanceof Error ? a.message : String(a)
          })
        }
      });
    }
  }
}
var X1e = G(() => {
  Qee();
});
class ehe {
  pendingDecisionProvider;
  constructor(e) {
    this.pendingDecisionProvider = e;
  }
  async execute(e) {
    let n = e.url;
    try {
      if (this.pendingDecisionProvider) {
        if (!(await this.pendingDecisionProvider.requestApproval({
          type: "http",
          details: {
            url: n,
            method: "GET",
            headers: {},
            body: ""
          }
        })).approved) {
          return new gs({
            result: {
              case: "rejected",
              value: {
                url: n
              }
            }
          });
        }
      }
      let t = await fetch(n);
      if (!t.ok) {
        return new gs({
          result: {
            case: "statusError",
            value: new mB({
              url: n,
              status: t.status,
              statusText: t.statusText
            })
          }
        });
      }
      let a = await t.text();
      return new gs({
        result: {
          case: "success",
          value: new _g({
            url: n,
            status: t.status,
            statusText: t.statusText,
            contentType: t.headers.get("content-type") || "unknown",
            contentLength: a.length,
            text: a
          })
        }
      });
    } catch (t) {
      return new gs({
        result: {
          case: "networkError",
          value: new Cg({
            url: n,
            error: t instanceof Error ? t.message : "Unknown error occurred"
          })
        }
      });
    }
  }
}
var V1e = G(() => {
  Iee();
});
