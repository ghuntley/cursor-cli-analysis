var can = he((mTt, $fe) => {
  var ntt = ran();
  var Ffe = new WeakMap();
  var oan = (e, n = {}) => {
    if (typeof e !== "function") {
      throw new TypeError("Expected a function");
    }
    let t;
    let a = 0;
    let r = e.displayName || e.name || "<anonymous>";
    let o = function (...c) {
      Ffe.set(o, ++a);
      if (a === 1) {
        t = e.apply(this, c);
        e = null;
      } else if (n.throw === true) {
        throw new Error(`Function \`${r}\` can only be called once`);
      }
      return t;
    };
    ntt(o, e);
    Ffe.set(o, a);
    return o;
  };
  $fe.exports = oan;
  $fe.exports.default = oan;
  $fe.exports.callCount = e => {
    if (!Ffe.has(e)) {
      throw new Error(`The given function \`${e.name}\` is not wrapped by the \`onetime\` package`);
    }
    return Ffe.get(e);
  };
});
import ttt from "node:process";
var san;
var Aan;
var att;
var lan;
var pan = G(() => {
  san = nt(can(), 1);
  Aan = nt(sDe(), 1);
  att = san.default(() => {
    Aan.default(() => {
      ttt.stderr.write("[?25h");
    }, {
      alwaysLast: true
    });
  });
  lan = att;
});
import man from "node:process";
var Nfe = false;
var wT;
var BT;
var G1e = G(() => {
  pan();
  wT = {};
  wT.show = (e = man.stderr) => {
    if (!e.isTTY) {
      return;
    }
    Nfe = false;
    e.write("[?25h");
  };
  wT.hide = (e = man.stderr) => {
    if (!e.isTTY) {
      return;
    }
    lan();
    Nfe = true;
    e.write("[?25l");
  };
  wT.toggle = (e, n) => {
    if (e !== undefined) {
      Nfe = e;
    }
    if (Nfe) {
      wT.show(n);
    } else {
      wT.hide(n);
    }
  };
  BT = wT;
});
var itt = (e, {
  showCursor: n = false
} = {}) => {
  let t = 0;
  let a = "";
  let r = false;
  let o = c => {
    if (!n && !r) {
      BT.hide();
      r = true;
    }
    let s = `${c}
`;
    if (s === a) {
      return;
    }
    a = s;
    e.write(z3.eraseLines(t) + s);
    t = s.split(`
`).length;
  };
  o.clear = () => {
    e.write(z3.eraseLines(t));
    a = "";
    t = 0;
  };
  o.done = () => {
    a = "";
    t = 0;
    if (!n) {
      BT.show();
      r = false;
    }
  };
  o.sync = c => {
    let s = `${c}
`;
    a = s;
    t = s.split(`
`).length;
  };
  return o;
};
var rtt;
var uan;
var dan = G(() => {
  tDe();
  G1e();
  rtt = {
    create: itt
  };
  uan = rtt;
});
var ott;
var _T;
var L1e = G(() => {
  ott = new WeakMap();
  _T = ott;
});
var gan;
var ban;
var Gfe;
var M1e = G(() => {
  gan = nt(aa(), 1);
  ban = gan.createContext({
    exit() {}
  });
  ban.displayName = "InternalAppContext";
  Gfe = ban;
});
import { EventEmitter as ctt } from "node:events";
import stt from "node:process";
var fan;
var han;
var Lfe;
var q1e = G(() => {
  fan = nt(aa(), 1);
  han = fan.createContext({
    stdin: stt.stdin,
    internal_eventEmitter: new ctt(),
    setRawMode() {},
    isRawModeSupported: false,
    internal_exitOnCtrlC: true
  });
  han.displayName = "InternalStdinContext";
  Lfe = han;
});
import Att from "node:process";
var yan;
var wan;
var Mfe;
var j1e = G(() => {
  yan = nt(aa(), 1);
  wan = yan.createContext({
    stdout: Att.stdout,
    write() {}
  });
  wan.displayName = "InternalStdoutContext";
  Mfe = wan;
});
import ltt from "node:process";
var Ban;
var _an;
var qfe;
var U1e = G(() => {
  Ban = nt(aa(), 1);
  _an = Ban.createContext({
    stderr: ltt.stderr,
    write() {}
  });
  _an.displayName = "InternalStderrContext";
  qfe = _an;
});
var Can;
var kan;
var CT;
var jfe = G(() => {
  Can = nt(aa(), 1);
  kan = Can.createContext({
    activeId: undefined,
    add() {},
    remove() {},
    activate() {},
    deactivate() {},
    enableFocus() {},
    disableFocus() {},
    focusNext() {},
    focusPrevious() {},
    focus() {}
  });
  kan.displayName = "InternalFocusContext";
  CT = kan;
});
