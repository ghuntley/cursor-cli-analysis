var ptn = he((Bfe, u1e) => {
  (function e(n, t) {
    if (typeof Bfe === "object" && typeof u1e === "object") {
      u1e.exports = t();
    } else if (typeof define === "function" && define.amd) {
      define([], t);
    } else if (typeof Bfe === "object") {
      Bfe.ReactDevToolsBackend = t();
    } else {
      n.ReactDevToolsBackend = t();
    }
  })(self, () => {
    return (() => {
      var e = {
        786: (r, o, c) => {
          var s;
          function A(me) {
            if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
              A = function be(ne) {
                return typeof ne;
              };
            } else {
              A = function be(ne) {
                if (ne && typeof Symbol === "function" && ne.constructor === Symbol && ne !== Symbol.prototype) {
                  return "symbol";
                } else {
                  return typeof ne;
                }
              };
            }
            return A(me);
          }
          var l = c(206);
          var p = c(189);
          var g = Object.assign;
          var b = p.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
          var f = Symbol.for("react.context");
          var h = Symbol.for("react.memo_cache_sentinel");
          var y = Object.prototype.hasOwnProperty;
          var w = [];
          var C = null;
          function Q() {
            if (C === null) {
              var me = new Map();
              try {
                U.useContext({
                  _currentValue: null
                });
                U.useState(null);
                U.useReducer(function (ee) {
                  return ee;
                }, null);
                U.useRef(null);
                if (typeof U.useCacheRefresh === "function") {
                  U.useCacheRefresh();
                }
                U.useLayoutEffect(function () {});
                U.useInsertionEffect(function () {});
                U.useEffect(function () {});
                U.useImperativeHandle(undefined, function () {
                  return null;
                });
                U.useDebugValue(null);
                U.useCallback(function () {});
                U.useTransition();
                U.useSyncExternalStore(function () {
                  return function () {};
                }, function () {
                  return null;
                }, function () {
                  return null;
                });
                U.useDeferredValue(null);
                U.useMemo(function () {
                  return null;
                });
                U.useOptimistic(null, function (ee) {
                  return ee;
                });
                U.useFormState(function (ee) {
                  return ee;
                }, null);
                U.useActionState(function (ee) {
                  return ee;
                }, null);
                U.useHostTransitionStatus();
                if (typeof U.useMemoCache === "function") {
                  U.useMemoCache(0);
                }
                if (typeof U.use === "function") {
                  U.use({
                    $$typeof: f,
                    _currentValue: null
                  });
                  U.use({
                    then: function ee() {},
                    status: "fulfilled",
                    value: null
                  });
                  try {
                    U.use({
                      then: function ee() {}
                    });
                  } catch (ee) {}
                }
                U.useId();
                if (typeof U.useEffectEvent === "function") {
                  U.useEffectEvent(function () {});
                }
              } finally {
                var be = w;
                w = [];
              }
              for (var ne = 0; ne < be.length; ne++) {
                var T = be[ne];
                me.set(T.primitive, l.parse(T.stackError));
              }
              C = me;
            }
            return C;
          }
          var I = null;
          var M = null;
          var v = null;
          function F() {
            var me = M;
            if (me !== null) {
              M = me.next;
            }
            return me;
          }
          function E(me) {
            if (I === null) {
              return me._currentValue;
            }
            if (v === null) {
              throw Error("Context reads do not line up with context dependencies. This is a bug in React Debug Tools.");
            }
            if (y.call(v, "memoizedValue")) {
              me = v.memoizedValue;
              v = v.next;
            } else {
              me = me._currentValue;
            }
            return me;
          }
          var z = Error("Suspense Exception: This is not a real error! It's an implementation detail of `use` to interrupt the current render. You must either rethrow it immediately, or move the `use` call outside of the `try/catch` block. Capturing without rethrowing will lead to unexpected behavior.\n\nTo handle async errors, wrap your component in an error boundary, or call the promise's `.catch` method and pass the result to `use`.");
          var U = {
            readContext: E,
            use: function me(be) {
              if (be !== null && A(be) === "object") {
                if (typeof be.then === "function") {
                  switch (be.status) {
                    case "fulfilled":
                      var ne = be.value;
                      w.push({
                        displayName: null,
                        primitive: "Promise",
                        stackError: Error(),
                        value: ne,
                        debugInfo: be._debugInfo === undefined ? null : be._debugInfo,
                        dispatcherHookName: "Use"
                      });
                      return ne;
                    case "rejected":
                      throw be.reason;
                  }
                  w.push({
                    displayName: null,
                    primitive: "Unresolved",
                    stackError: Error(),
                    value: be,
                    debugInfo: be._debugInfo === undefined ? null : be._debugInfo,
                    dispatcherHookName: "Use"
                  });
                  throw z;
                }
                if (be.$$typeof === f) {
                  ne = E(be);
                  w.push({
                    displayName: be.displayName || "Context",
                    primitive: "Context (use)",
                    stackError: Error(),
                    value: ne,
                    debugInfo: null,
                    dispatcherHookName: "Use"
                  });
                  return ne;
                }
              }
              throw Error("An unsupported type was passed to use(): " + String(be));
            },
            useCallback: function me(be) {
              var ne = F();
              w.push({
                displayName: null,
                primitive: "Callback",
                stackError: Error(),
                value: ne !== null ? ne.memoizedState[0] : be,
                debugInfo: null,
                dispatcherHookName: "Callback"
              });
              return be;
            },
            useContext: function me(be) {
              var ne = E(be);
              w.push({
                displayName: be.displayName || null,
                primitive: "Context",
                stackError: Error(),
                value: ne,
                debugInfo: null,
                dispatcherHookName: "Context"
              });
              return ne;
            },
            useEffect: function me(be) {
              F();
              w.push({
                displayName: null,
                primitive: "Effect",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "Effect"
              });
            },
            useImperativeHandle: function me(be) {
              F();
              var ne = undefined;
              if (be !== null && A(be) === "object") {
                ne = be.current;
              }
              w.push({
                displayName: null,
                primitive: "ImperativeHandle",
                stackError: Error(),
                value: ne,
                debugInfo: null,
                dispatcherHookName: "ImperativeHandle"
              });
            },
            useLayoutEffect: function me(be) {
              F();
              w.push({
                displayName: null,
                primitive: "LayoutEffect",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "LayoutEffect"
              });
            },
            useInsertionEffect: function me(be) {
              F();
              w.push({
                displayName: null,
                primitive: "InsertionEffect",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "InsertionEffect"
              });
            },
            useMemo: function me(be) {
              var ne = F();
              be = ne !== null ? ne.memoizedState[0] : be();
              w.push({
                displayName: null,
                primitive: "Memo",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "Memo"
              });
              return be;
            },
            useReducer: function me(be, ne, T) {
              be = F();
              ne = be !== null ? be.memoizedState : T !== undefined ? T(ne) : ne;
              w.push({
                displayName: null,
                primitive: "Reducer",
                stackError: Error(),
                value: ne,
                debugInfo: null,
                dispatcherHookName: "Reducer"
              });
              return [ne, function () {}];
            },
            useRef: function me(be) {
              var ne = F();
              be = ne !== null ? ne.memoizedState : {
                current: be
              };
              w.push({
                displayName: null,
                primitive: "Ref",
                stackError: Error(),
                value: be.current,
                debugInfo: null,
                dispatcherHookName: "Ref"
              });
              return be;
            },
            useState: function me(be) {
              var ne = F();
              be = ne !== null ? ne.memoizedState : typeof be === "function" ? be() : be;
              w.push({
                displayName: null,
                primitive: "State",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "State"
              });
              return [be, function () {}];
            },
            useDebugValue: function me(be, ne) {
              w.push({
                displayName: null,
                primitive: "DebugValue",
                stackError: Error(),
                value: typeof ne === "function" ? ne(be) : be,
                debugInfo: null,
                dispatcherHookName: "DebugValue"
              });
            },
            useDeferredValue: function me(be) {
              var ne = F();
              be = ne !== null ? ne.memoizedState : be;
              w.push({
                displayName: null,
                primitive: "DeferredValue",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "DeferredValue"
              });
              return be;
            },
            useTransition: function me() {
              var be = F();
              F();
              be = be !== null ? be.memoizedState : false;
              w.push({
                displayName: null,
                primitive: "Transition",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "Transition"
              });
              return [be, function () {}];
            },
            useSyncExternalStore: function me(be, ne) {
              F();
              F();
              be = ne();
              w.push({
                displayName: null,
                primitive: "SyncExternalStore",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "SyncExternalStore"
              });
              return be;
            },
            useId: function me() {
              var be = F();
              be = be !== null ? be.memoizedState : "";
              w.push({
                displayName: null,
                primitive: "Id",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "Id"
              });
              return be;
            },
            useHostTransitionStatus: function me() {
              var be = E({
                _currentValue: null
              });
              w.push({
                displayName: null,
                primitive: "HostTransitionStatus",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "HostTransitionStatus"
              });
              return be;
            },
            useFormState: function me(be, ne) {
              var T = F();
              F();
              F();
              be = Error();
              var ee = null;
              var Ge = null;
              if (T !== null) {
                ne = T.memoizedState;
                if (A(ne) === "object" && ne !== null && typeof ne.then === "function") {
                  switch (ne.status) {
                    case "fulfilled":
                      var Le = ne.value;
                      ee = ne._debugInfo === undefined ? null : ne._debugInfo;
                      break;
                    case "rejected":
                      Ge = ne.reason;
                      break;
                    default:
                      Ge = z;
                      ee = ne._debugInfo === undefined ? null : ne._debugInfo;
                      Le = ne;
                  }
                } else {
                  Le = ne;
                }
              } else {
                Le = ne;
              }
              w.push({
                displayName: null,
                primitive: "FormState",
                stackError: be,
                value: Le,
                debugInfo: ee,
                dispatcherHookName: "FormState"
              });
              if (Ge !== null) {
                throw Ge;
              }
              return [Le, function () {}, false];
            },
            useActionState: function me(be, ne) {
              var T = F();
              F();
              F();
              be = Error();
              var ee = null;
              var Ge = null;
              if (T !== null) {
                ne = T.memoizedState;
                if (A(ne) === "object" && ne !== null && typeof ne.then === "function") {
                  switch (ne.status) {
                    case "fulfilled":
                      var Le = ne.value;
                      ee = ne._debugInfo === undefined ? null : ne._debugInfo;
                      break;
                    case "rejected":
                      Ge = ne.reason;
                      break;
                    default:
                      Ge = z;
                      ee = ne._debugInfo === undefined ? null : ne._debugInfo;
                      Le = ne;
                  }
                } else {
                  Le = ne;
                }
              } else {
                Le = ne;
              }
              w.push({
                displayName: null,
                primitive: "ActionState",
                stackError: be,
                value: Le,
                debugInfo: ee,
                dispatcherHookName: "ActionState"
              });
              if (Ge !== null) {
                throw Ge;
              }
              return [Le, function () {}, false];
            },
            useOptimistic: function me(be) {
              var ne = F();
              be = ne !== null ? ne.memoizedState : be;
              w.push({
                displayName: null,
                primitive: "Optimistic",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "Optimistic"
              });
              return [be, function () {}];
            },
            useMemoCache: function me(be) {
              var ne = I;
              if (ne == null) {
                return [];
              }
              ne = ne.updateQueue != null ? ne.updateQueue.memoCache : null;
              if (ne == null) {
                return [];
              }
              var T = ne.data[ne.index];
              if (T === undefined) {
                T = ne.data[ne.index] = Array(be);
                for (var ee = 0; ee < be; ee++) {
                  T[ee] = h;
                }
              }
              ne.index++;
              return T;
            },
            useCacheRefresh: function me() {
              var be = F();
              w.push({
                displayName: null,
                primitive: "CacheRefresh",
                stackError: Error(),
                value: be !== null ? be.memoizedState : function () {},
                debugInfo: null,
                dispatcherHookName: "CacheRefresh"
              });
              return function () {};
            },
            useEffectEvent: function me(be) {
              F();
              w.push({
                displayName: null,
                primitive: "EffectEvent",
                stackError: Error(),
                value: be,
                debugInfo: null,
                dispatcherHookName: "EffectEvent"
              });
              return be;
            }
          };
          var Z = {
            get: function me(be, ne) {
              if (be.hasOwnProperty(ne)) {
                return be[ne];
              }
              be = Error("Missing method in Dispatcher: " + ne);
              be.name = "ReactDebugToolsUnsupportedHookError";
              throw be;
            }
          };
          var Y = typeof Proxy === "undefined" ? U : new Proxy(U, Z);
          var O = 0;
          function H(me, be, ne) {
            var T = be[ne].source;
            var ee = 0;
            e: for (; ee < me.length; ee++) {
              if (me[ee].source === T) {
                for (var Ge = ne + 1, Le = ee + 1; Ge < be.length && Le < me.length; Ge++, Le++) {
                  if (me[Le].source !== be[Ge].source) {
                    continue e;
                  }
                }
                return ee;
              }
            }
            return -1;
          }
          function j(me, be) {
            me = R(me);
            if (be === "HostTransitionStatus") {
              return me === be || me === "FormStatus";
            } else {
              return me === be;
            }
          }
          function R(me) {
            if (!me) {
              return "";
            }
            var be = me.lastIndexOf("[as ");
            if (be !== -1) {
              return R(me.slice(be + 4, -1));
            }
            be = me.lastIndexOf(".");
            be = be === -1 ? 0 : be + 1;
            if (me.slice(be).startsWith("unstable_")) {
              be += 9;
            }
            if (me.slice(be).startsWith("experimental_")) {
              be += 13;
            }
            if (me.slice(be, be + 3) === "use") {
              if (me.length - be === 3) {
                return "Use";
              }
              be += 3;
            }
            return me.slice(be);
          }
          function V(me, be) {
            var ne = [];
            var T = null;
            var ee = ne;
            var Ge = 0;
            var Le = [];
            for (var qe = 0; qe < be.length; qe++) {
              var _e = be[qe];
              var we = me;
              var ge = l.parse(_e.stackError);
              e: {
                var le = ge;
                var ve = H(le, we, O);
                if (ve !== -1) {
                  we = ve;
                } else {
                  for (var Be = 0; Be < we.length && Be < 5; Be++) {
                    ve = H(le, we, Be);
                    if (ve !== -1) {
                      O = Be;
                      we = ve;
                      break e;
                    }
                  }
                  we = -1;
                }
              }
              e: {
                le = ge;
                ve = Q().get(_e.primitive);
                if (ve !== undefined) {
                  for (Be = 0; Be < ve.length && Be < le.length; Be++) {
                    if (ve[Be].source !== le[Be].source) {
                      if (Be < le.length - 1 && j(le[Be].functionName, _e.dispatcherHookName)) {
                        Be++;
                      }
                      if (Be < le.length - 1 && j(le[Be].functionName, _e.dispatcherHookName)) {
                        Be++;
                      }
                      le = Be;
                      break e;
                    }
                  }
                }
                le = -1;
              }
              ge = we === -1 || le === -1 || we - le < 2 ? le === -1 ? [null, null] : [ge[le - 1], null] : [ge[le - 1], ge.slice(le, we - 1)];
              le = ge[0];
              ge = ge[1];
              we = _e.displayName;
              if (we === null && le !== null) {
                we = R(le.functionName) || R(_e.dispatcherHookName);
              }
              if (ge !== null) {
                le = 0;
                if (T !== null) {
                  while (le < ge.length && le < T.length && ge[ge.length - le - 1].source === T[T.length - le - 1].source) {
                    le++;
                  }
                  for (T = T.length - 1; T > le; T--) {
                    ee = Le.pop();
                  }
                }
                for (T = ge.length - le - 1; T >= 1; T--) {
                  le = [];
                  ve = ge[T];
                  ve = {
                    id: null,
                    isStateEditable: false,
                    name: R(ge[T - 1].functionName),
                    value: undefined,
                    subHooks: le,
                    debugInfo: null,
                    hookSource: {
                      lineNumber: ve.lineNumber,
                      columnNumber: ve.columnNumber,
                      functionName: ve.functionName,
                      fileName: ve.fileName
                    }
                  };
                  ee.push(ve);
                  Le.push(ee);
                  ee = le;
                }
                T = ge;
              }
              le = _e.primitive;
              ve = _e.debugInfo;
              _e = {
                id: le === "Context" || le === "Context (use)" || le === "DebugValue" || le === "Promise" || le === "Unresolved" || le === "HostTransitionStatus" ? null : Ge++,
                isStateEditable: le === "Reducer" || le === "State",
                name: we || le,
                value: _e.value,
                subHooks: [],
                debugInfo: ve,
                hookSource: null
              };
              we = {
                lineNumber: null,
                functionName: null,
                fileName: null,
                columnNumber: null
              };
              if (ge && ge.length >= 1) {
                ge = ge[0];
                we.lineNumber = ge.lineNumber;
                we.functionName = ge.functionName;
                we.fileName = ge.fileName;
                we.columnNumber = ge.columnNumber;
              }
              _e.hookSource = we;
              ee.push(_e);
            }
            oe(ne, null);
            return ne;
          }
          function oe(me, be) {
            var ne = [];
            for (var T = 0; T < me.length; T++) {
              var ee = me[T];
              if (ee.name === "DebugValue" && ee.subHooks.length === 0) {
                me.splice(T, 1);
                T--;
                ne.push(ee);
              } else {
                oe(ee.subHooks, ee);
              }
            }
            if (be !== null) {
              if (ne.length === 1) {
                be.value = ne[0].value;
              } else if (ne.length > 1) {
                be.value = ne.map(function (Ge) {
                  return Ge.value;
                });
              }
            }
          }
          function te(me) {
            if (me !== z) {
              if (me instanceof Error && me.name === "ReactDebugToolsUnsupportedHookError") {
                throw me;
              }
              var be = Error("Error rendering inspected component", {
                cause: me
              });
              be.name = "ReactDebugToolsRenderError";
              be.cause = me;
              throw be;
            }
          }
          function de(me, be, ne) {
            if (ne == null) {
              ne = b;
            }
            var T = ne.H;
            ne.H = Y;
            try {
              var ee = Error();
              me(be);
            } catch (Ge) {
              te(Ge);
            } finally {
              me = w;
              w = [];
              ne.H = T;
            }
            ne = l.parse(ee);
            return V(ne, me);
          }
          function Ne(me) {
            me.forEach(function (be, ne) {
              return ne._currentValue = be;
            });
          }
          s = de;
          o.inspectHooksOfFiber = function (me, be) {
            if (be == null) {
              be = b;
            }
            if (me.tag !== 0 && me.tag !== 15 && me.tag !== 11) {
              throw Error("Unknown Fiber. Needs to be a function component to inspect hooks.");
            }
            Q();
            M = me.memoizedState;
            I = me;
            if (y.call(I, "dependencies")) {
              var ne = I.dependencies;
              v = ne !== null ? ne.firstContext : null;
            } else if (y.call(I, "dependencies_old")) {
              ne = I.dependencies_old;
              v = ne !== null ? ne.firstContext : null;
            } else if (y.call(I, "dependencies_new")) {
              ne = I.dependencies_new;
              v = ne !== null ? ne.firstContext : null;
            } else if (y.call(I, "contextDependencies")) {
              ne = I.contextDependencies;
              v = ne !== null ? ne.first : null;
            } else {
              throw Error("Unsupported React version. This is a bug in React Debug Tools.");
            }
            ne = me.type;
            var T = me.memoizedProps;
            if (ne !== me.elementType && ne && ne.defaultProps) {
              T = g({}, T);
              var ee = ne.defaultProps;
              for (Ge in ee) {
                if (T[Ge] === undefined) {
                  T[Ge] = ee[Ge];
                }
              }
            }
            var Ge = new Map();
            try {
              if (v !== null && !y.call(v, "memoizedValue")) {
                for (ee = me; ee;) {
                  if (ee.tag === 10) {
                    var Le = ee.type;
                    if (Le._context !== undefined) {
                      Le = Le._context;
                    }
                    if (!Ge.has(Le)) {
                      Ge.set(Le, Le._currentValue);
                      Le._currentValue = ee.memoizedProps.value;
                    }
                  }
                  ee = ee.return;
                }
              }
              if (me.tag === 11) {
                var qe = ne.render;
                Le = T;
                var _e = me.ref;
                me = be;
                var we = me.H;
                me.H = Y;
                try {
                  var ge = Error();
                  qe(Le, _e);
                } catch (Be) {
                  te(Be);
                } finally {
                  var le = w;
                  w = [];
                  me.H = we;
                }
                var ve = l.parse(ge);
                return V(ve, le);
              }
              return de(ne, T, be);
            } finally {
              v = M = I = null;
              Ne(Ge);
            }
          };
        },
        987: (r, o, c) => {
          r.exports = c(786);
        },
        126: (r, o, c) => {
          var s = c(169);
          function A(K) {
            if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
              A = function Ee(Ke) {
                return typeof Ke;
              };
            } else {
              A = function Ee(Ke) {
                if (Ke && typeof Symbol === "function" && Ke.constructor === Symbol && Ke !== Symbol.prototype) {
                  return "symbol";
                } else {
                  return typeof Ke;
                }
              };
            }
            return A(K);
          }
          var l = Symbol.for("react.transitional.element");
          var p = Symbol.for("react.portal");
          var g = Symbol.for("react.fragment");
          var b = Symbol.for("react.strict_mode");
          var f = Symbol.for("react.profiler");
          var h = Symbol.for("react.consumer");
          var y = Symbol.for("react.context");
          var w = Symbol.for("react.forward_ref");
          var C = Symbol.for("react.suspense");
          var Q = Symbol.for("react.suspense_list");
          var I = Symbol.for("react.memo");
          var M = Symbol.for("react.lazy");
          var v = Symbol.for("react.activity");
          var F = Symbol.for("react.postpone");
          var E = Symbol.for("react.view_transition");
          var z = Symbol.iterator;
          function U(K) {
            if (K === null || A(K) !== "object") {
              return null;
            }
            K = z && K[z] || K["@@iterator"];
            if (typeof K === "function") {
              return K;
            } else {
              return null;
            }
          }
          var Z = {
            isMounted: function K() {
              return false;
            },
            enqueueForceUpdate: function K() {},
            enqueueReplaceState: function K() {},
            enqueueSetState: function K() {}
          };
          var Y = Object.assign;
          var O = {};
          function H(K, Ee, Ke) {
            this.props = K;
            this.context = Ee;
            this.refs = O;
            this.updater = Ke || Z;
          }
          H.prototype.isReactComponent = {};
          H.prototype.setState = function (K, Ee) {
            if (A(K) !== "object" && typeof K !== "function" && K != null) {
              throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
            }
            this.updater.enqueueSetState(this, K, Ee, "setState");
          };
          H.prototype.forceUpdate = function (K) {
            this.updater.enqueueForceUpdate(this, K, "forceUpdate");
          };
          function j() {}
          j.prototype = H.prototype;
          function R(K, Ee, Ke) {
            this.props = K;
            this.context = Ee;
            this.refs = O;
            this.updater = Ke || Z;
          }
          var V = R.prototype = new j();
          V.constructor = R;
          Y(V, H.prototype);
          V.isPureReactComponent = true;
          var oe = Array.isArray;
          function te() {}
          var de = {
            H: null,
            A: null,
            T: null,
            S: null,
            G: null
          };
          var Ne = Object.prototype.hasOwnProperty;
          function me(K, Ee, Ke, De, ze, je) {
            Ke = je.ref;
            return {
              $$typeof: l,
              type: K,
              key: Ee,
              ref: Ke !== undefined ? Ke : null,
              props: je
            };
          }
          function be(K, Ee) {
            return me(K.type, Ee, undefined, undefined, undefined, K.props);
          }
          function ne(K) {
            return A(K) === "object" && K !== null && K.$$typeof === l;
          }
          function T(K) {
            var Ee = {
              "=": "=0",
              ":": "=2"
            };
            return "$" + K.replace(/[=:]/g, function (Ke) {
              return Ee[Ke];
            });
          }
          var ee = /\/+/g;
          function Ge(K, Ee) {
            if (A(K) === "object" && K !== null && K.key != null) {
              return T("" + K.key);
            } else {
              return Ee.toString(36);
            }
          }
          function Le(K) {
            switch (K.status) {
              case "fulfilled":
                return K.value;
              case "rejected":
                throw K.reason;
              default:
                if (typeof K.status === "string") {
                  K.then(te, te);
                } else {
                  K.status = "pending";
                  K.then(function (Ee) {
                    if (K.status === "pending") {
                      K.status = "fulfilled";
                      K.value = Ee;
                    }
                  }, function (Ee) {
                    if (K.status === "pending") {
                      K.status = "rejected";
                      K.reason = Ee;
                    }
                  });
                }
                switch (K.status) {
                  case "fulfilled":
                    return K.value;
                  case "rejected":
                    throw K.reason;
                }
            }
            throw K;
          }
          function qe(K, Ee, Ke, De, ze) {
            var je = A(K);
            if (je === "undefined" || je === "boolean") {
              K = null;
            }
            var Je = false;
            if (K === null) {
              Je = true;
            } else {
              switch (je) {
                case "bigint":
                case "string":
                case "number":
                  Je = true;
                  break;
                case "object":
                  switch (K.$$typeof) {
                    case l:
                    case p:
                      Je = true;
                      break;
                    case M:
                      Je = K._init;
                      return qe(Je(K._payload), Ee, Ke, De, ze);
                  }
              }
            }
            if (Je) {
              ze = ze(K);
              Je = De === "" ? "." + Ge(K, 0) : De;
              if (oe(ze)) {
                Ke = "";
                if (Je != null) {
                  Ke = Je.replace(ee, "$&/") + "/";
                }
                qe(ze, Ee, Ke, "", function (Qn) {
                  return Qn;
                });
              } else if (ze != null) {
                if (ne(ze)) {
                  ze = be(ze, Ke + (ze.key == null || K && K.key === ze.key ? "" : ("" + ze.key).replace(ee, "$&/") + "/") + Je);
                }
                Ee.push(ze);
              }
              return 1;
            }
            Je = 0;
            var pn = De === "" ? "." : De + ":";
            if (oe(K)) {
              for (var sn = 0; sn < K.length; sn++) {
                De = K[sn];
                je = pn + Ge(De, sn);
                Je += qe(De, Ee, Ke, je, ze);
              }
            } else {
              sn = U(K);
              if (typeof sn === "function") {
                K = sn.call(K);
                sn = 0;
                while (!(De = K.next()).done) {
                  De = De.value;
                  je = pn + Ge(De, sn++);
                  Je += qe(De, Ee, Ke, je, ze);
                }
              } else if (je === "object") {
                if (typeof K.then === "function") {
                  return qe(Le(K), Ee, Ke, De, ze);
                }
                Ee = String(K);
                throw Error("Objects are not valid as a React child (found: " + (Ee === "[object Object]" ? "object with keys {" + Object.keys(K).join(", ") + "}" : Ee) + "). If you meant to render a collection of children, use an array instead.");
              }
            }
            return Je;
          }
          function _e(K, Ee, Ke) {
            if (K == null) {
              return K;
            }
            var De = [];
            var ze = 0;
            qe(K, De, "", "", function (je) {
              return Ee.call(Ke, je, ze++);
            });
            return De;
          }
          function we(K) {
            if (K._status === -1) {
              var Ee = K._result;
              Ee = Ee();
              Ee.then(function (Ke) {
                if (K._status === 0 || K._status === -1) {
                  K._status = 1;
                  K._result = Ke;
                }
              }, function (Ke) {
                if (K._status === 0 || K._status === -1) {
                  K._status = 2;
                  K._result = Ke;
                }
              });
              if (K._status === -1) {
                K._status = 0;
                K._result = Ee;
              }
            }
            if (K._status === 1) {
              return K._result.default;
            }
            throw K._result;
          }
          function ge(K, Ee) {
            return de.H.useOptimistic(K, Ee);
          }
          var le = typeof reportError === "function" ? reportError : function (K) {
            if ((typeof window === "undefined" ? "undefined" : A(window)) === "object" && typeof window.ErrorEvent === "function") {
              var Ee = new window.ErrorEvent("error", {
                bubbles: true,
                cancelable: true,
                message: A(K) === "object" && K !== null && typeof K.message === "string" ? String(K.message) : String(K),
                error: K
              });
              if (!window.dispatchEvent(Ee)) {
                return;
              }
            } else if ((typeof s === "undefined" ? "undefined" : A(s)) === "object" && typeof s.emit === "function") {
              s.emit("uncaughtException", K);
              return;
            }
            console.error(K);
          };
          function ve(K) {
            var Ee = de.T;
            var Ke = {
              types: Ee !== null ? Ee.types : null,
              gesture: null
            };
            de.T = Ke;
            try {
              var De = K();
              var ze = de.S;
              if (ze !== null) {
                ze(Ke, De);
              }
              if (A(De) === "object" && De !== null && typeof De.then === "function") {
                De.then(te, le);
              }
            } catch (je) {
              le(je);
            } finally {
              if (Ee !== null && Ke.types !== null) {
                Ee.types = Ke.types;
              }
              de.T = Ee;
            }
          }
          function Be(K) {
            var Ee = de.T;
            if (Ee !== null) {
              var Ke = Ee.types;
              if (Ke === null) {
                Ee.types = [K];
              } else if (Ke.indexOf(K) === -1) {
                Ke.push(K);
              }
            } else {
              ve(Be.bind(null, K));
            }
          }
          o.Children = {
            map: _e,
            forEach: function K(Ee, Ke, De) {
              _e(Ee, function () {
                Ke.apply(this, arguments);
              }, De);
            },
            count: function K(Ee) {
              var Ke = 0;
              _e(Ee, function () {
                Ke++;
              });
              return Ke;
            },
            toArray: function K(Ee) {
              return _e(Ee, function (Ke) {
                return Ke;
              }) || [];
            },
            only: function K(Ee) {
              if (!ne(Ee)) {
                throw Error("React.Children.only expected to receive a single React element child.");
              }
              return Ee;
            }
          };
          o.Component = H;
          o.Fragment = g;
          o.Profiler = f;
          o.PureComponent = R;
          o.StrictMode = b;
          o.Suspense = C;
          o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = de;
          o.__COMPILER_RUNTIME = {
            __proto__: null,
            c: function K(Ee) {
              return de.H.useMemoCache(Ee);
            }
          };
          o.cache = function (K) {
            return function () {
              return K.apply(null, arguments);
            };
          };
          o.cacheSignal = function () {
            return null;
          };
          o.cloneElement = function (K, Ee, Ke) {
            if (K === null || K === undefined) {
              throw Error("The argument must be a React element, but you passed " + K + ".");
            }
            var De = Y({}, K.props);
            var ze = K.key;
            var je = undefined;
            if (Ee != null) {
              if (Ee.ref !== undefined) {
                je = undefined;
              }
              if (Ee.key !== undefined) {
                ze = "" + Ee.key;
              }
              for (Je in Ee) {
                if (!!Ne.call(Ee, Je) && Je !== "key" && Je !== "__self" && Je !== "__source" && (Je !== "ref" || Ee.ref !== undefined)) {
                  De[Je] = Ee[Je];
                }
              }
            }
            var Je = arguments.length - 2;
            if (Je === 1) {
              De.children = Ke;
            } else if (Je > 1) {
              var pn = Array(Je);
              for (var sn = 0; sn < Je; sn++) {
                pn[sn] = arguments[sn + 2];
              }
              De.children = pn;
            }
            return me(K.type, ze, undefined, undefined, je, De);
          };
          o.createContext = function (K) {
            K = {
              $$typeof: y,
              _currentValue: K,
              _currentValue2: K,
              _threadCount: 0,
              Provider: null,
              Consumer: null
            };
            K.Provider = K;
            K.Consumer = {
              $$typeof: h,
              _context: K
            };
            return K;
          };
          o.createElement = function (K, Ee, Ke) {
            var De;
            var ze = {};
            var je = null;
            if (Ee != null) {
              if (Ee.key !== undefined) {
                je = "" + Ee.key;
              }
              for (De in Ee) {
                if (Ne.call(Ee, De) && De !== "key" && De !== "__self" && De !== "__source") {
                  ze[De] = Ee[De];
                }
              }
            }
            var Je = arguments.length - 2;
            if (Je === 1) {
              ze.children = Ke;
            } else if (Je > 1) {
              var pn = Array(Je);
              for (var sn = 0; sn < Je; sn++) {
                pn[sn] = arguments[sn + 2];
              }
              ze.children = pn;
            }
            if (K && K.defaultProps) {
              Je = K.defaultProps;
              for (De in Je) {
                if (ze[De] === undefined) {
                  ze[De] = Je[De];
                }
              }
            }
            return me(K, je, undefined, undefined, null, ze);
          };
          o.createRef = function () {
            return {
              current: null
            };
          };
          o.experimental_useEffectEvent = function (K) {
            return de.H.useEffectEvent(K);
          };
          o.experimental_useOptimistic = function (K, Ee) {
            return ge(K, Ee);
          };
          o.forwardRef = function (K) {
            return {
              $$typeof: w,
              render: K
            };
          };
          o.isValidElement = ne;
          o.lazy = function (K) {
            return {
              $$typeof: M,
              _payload: {
                _status: -1,
                _result: K
              },
              _init: we
            };
          };
          o.memo = function (K, Ee) {
            return {
              $$typeof: I,
              type: K,
              compare: Ee === undefined ? null : Ee
            };
          };
          o.startTransition = ve;
          o.unstable_Activity = v;
          o.unstable_SuspenseList = Q;
          o.unstable_ViewTransition = E;
          o.unstable_addTransitionType = Be;
          o.unstable_getCacheForType = function (K) {
            var Ee = de.A;
            if (Ee) {
              return Ee.getCacheForType(K);
            } else {
              return K();
            }
          };
          o.unstable_postpone = function (K) {
            K = Error(K);
            K.$$typeof = F;
            throw K;
          };
          o.unstable_startGestureTransition = function (K, Ee, Ke) {
            if (K == null) {
              throw Error("A Timeline is required as the first argument to startGestureTransition.");
            }
            var De = de.T;
            var ze = {
              types: null
            };
            ze.gesture = K;
            de.T = ze;
            try {
              Ee();
              var je = de.G;
              if (je !== null) {
                return je(ze, K, Ke);
              }
            } catch (Je) {
              le(Je);
            } finally {
              de.T = De;
            }
            return te;
          };
          o.unstable_useCacheRefresh = function () {
            return de.H.useCacheRefresh();
          };
          o.use = function (K) {
            return de.H.use(K);
          };
          o.useActionState = function (K, Ee, Ke) {
            return de.H.useActionState(K, Ee, Ke);
          };
          o.useCallback = function (K, Ee) {
            return de.H.useCallback(K, Ee);
          };
          o.useContext = function (K) {
            return de.H.useContext(K);
          };
          o.useDebugValue = function () {};
          o.useDeferredValue = function (K, Ee) {
            return de.H.useDeferredValue(K, Ee);
          };
          o.useEffect = function (K, Ee) {
            return de.H.useEffect(K, Ee);
          };
          o.useId = function () {
            return de.H.useId();
          };
          o.useImperativeHandle = function (K, Ee, Ke) {
            return de.H.useImperativeHandle(K, Ee, Ke);
          };
          o.useInsertionEffect = function (K, Ee) {
            return de.H.useInsertionEffect(K, Ee);
          };
          o.useLayoutEffect = function (K, Ee) {
            return de.H.useLayoutEffect(K, Ee);
          };
          o.useMemo = function (K, Ee) {
            return de.H.useMemo(K, Ee);
          };
          o.useOptimistic = ge;
          o.useReducer = function (K, Ee, Ke) {
            return de.H.useReducer(K, Ee, Ke);
          };
          o.useRef = function (K) {
            return de.H.useRef(K);
          };
          o.useState = function (K) {
            return de.H.useState(K);
          };
          o.useSyncExternalStore = function (K, Ee, Ke) {
            return de.H.useSyncExternalStore(K, Ee, Ke);
          };
          o.useTransition = function () {
            return de.H.useTransition();
          };
          o.version = "19.2.0-experimental-5d87cd22-20250704";
        },
        189: (r, o, c) => {
          r.exports = c(126);
        },
        206: function (r, o, c) {
          var s;
          var A;
          var l;
          function p(g) {
            if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
              p = function b(f) {
                return typeof f;
              };
            } else {
              p = function b(f) {
                if (f && typeof Symbol === "function" && f.constructor === Symbol && f !== Symbol.prototype) {
                  return "symbol";
                } else {
                  return typeof f;
                }
              };
            }
            return p(g);
          }
          (function (g, b) {
            A = [c(430)];
            s = b;
            l = typeof s === "function" ? s.apply(o, A) : s;
            if (l !== undefined) {
              r.exports = l;
            }
          })(this, function g(b) {
            var f = /(^|@)\S+:\d+/;
            var h = /^\s*at .*(\S+:\d+|\(native\))/m;
            var y = /^(eval@)?(\[native code])?$/;
            return {
              parse: function w(C) {
                if (typeof C.stacktrace !== "undefined" || typeof C["opera#sourceloc"] !== "undefined") {
                  return this.parseOpera(C);
                } else if (C.stack && C.stack.match(h)) {
                  return this.parseV8OrIE(C);
                } else if (C.stack) {
                  return this.parseFFOrSafari(C);
                } else {
                  throw new Error("Cannot parse given Error object");
                }
              },
              extractLocation: function w(C) {
                if (C.indexOf(":") === -1) {
                  return [C];
                }
                var Q = /(.+?)(?::(\d+))?(?::(\d+))?$/;
                var I = Q.exec(C.replace(/[()]/g, ""));
                return [I[1], I[2] || undefined, I[3] || undefined];
              },
              parseV8OrIE: function w(C) {
                var Q = C.stack.split(`
`).filter(function (I) {
                  return !!I.match(h);
                }, this);
                return Q.map(function (I) {
                  if (I.indexOf("(eval ") > -1) {
                    I = I.replace(/eval code/g, "eval").replace(/(\(eval at [^()]*)|(\),.*$)/g, "");
                  }
                  var M = I.replace(/^\s+/, "").replace(/\(eval code/g, "(");
                  var v = M.match(/ (\((.+):(\d+):(\d+)\)$)/);
                  M = v ? M.replace(v[0], "") : M;
                  var F = M.split(/\s+/).slice(1);
                  var E = this.extractLocation(v ? v[1] : F.pop());
                  var z = F.join(" ") || undefined;
                  var U = ["eval", "<anonymous>"].indexOf(E[0]) > -1 ? undefined : E[0];
                  return new b({
                    functionName: z,
                    fileName: U,
                    lineNumber: E[1],
                    columnNumber: E[2],
                    source: I
                  });
                }, this);
              },
              parseFFOrSafari: function w(C) {
                var Q = C.stack.split(`
`).filter(function (I) {
                  return !I.match(y);
                }, this);
                return Q.map(function (I) {
                  if (I.indexOf(" > eval") > -1) {
                    I = I.replace(/ line (\d+)(?: > eval line \d+)* > eval:\d+:\d+/g, ":$1");
                  }
                  if (I.indexOf("@") === -1 && I.indexOf(":") === -1) {
                    return new b({
                      functionName: I
                    });
                  } else {
                    var M = /((.*".+"[^@]*)?[^@]*)(?:@)/;
                    var v = I.match(M);
                    var F = v && v[1] ? v[1] : undefined;
                    var E = this.extractLocation(I.replace(M, ""));
                    return new b({
                      functionName: F,
                      fileName: E[0],
                      lineNumber: E[1],
                      columnNumber: E[2],
                      source: I
                    });
                  }
                }, this);
              },
              parseOpera: function w(C) {
                if (!C.stacktrace || C.message.indexOf(`
`) > -1 && C.message.split(`
`).length > C.stacktrace.split(`
`).length) {
                  return this.parseOpera9(C);
                } else if (!C.stack) {
                  return this.parseOpera10(C);
                } else {
                  return this.parseOpera11(C);
                }
              },
              parseOpera9: function w(C) {
                var Q = /Line (\d+).*script (?:in )?(\S+)/i;
                var I = C.message.split(`
`);
                var M = [];
                for (var v = 2, F = I.length; v < F; v += 2) {
                  var E = Q.exec(I[v]);
                  if (E) {
                    M.push(new b({
                      fileName: E[2],
                      lineNumber: E[1],
                      source: I[v]
                    }));
                  }
                }
                return M;
              },
              parseOpera10: function w(C) {
                var Q = /Line (\d+).*script (?:in )?(\S+)(?:: In function (\S+))?$/i;
                var I = C.stacktrace.split(`
`);
                var M = [];
                for (var v = 0, F = I.length; v < F; v += 2) {
                  var E = Q.exec(I[v]);
                  if (E) {
                    M.push(new b({
                      functionName: E[3] || undefined,
                      fileName: E[2],
                      lineNumber: E[1],
                      source: I[v]
                    }));
                  }
                }
                return M;
              },
              parseOpera11: function w(C) {
                var Q = C.stack.split(`
`).filter(function (I) {
                  return !!I.match(f) && !I.match(/^Error created at/);
                }, this);
                return Q.map(function (I) {
                  var M = I.split("@");
                  var v = this.extractLocation(M.pop());
                  var F = M.shift() || "";
                  var E = F.replace(/<anonymous function(: (\w+))?>/, "$2").replace(/\([^)]*\)/g, "") || undefined;
                  var z;
                  if (F.match(/\(([^)]*)\)/)) {
                    z = F.replace(/^[^(]+\(([^)]*)\)$/, "$1");
                  }
                  var U = z === undefined || z === "[arguments not available]" ? undefined : z.split(",");
                  return new b({
                    functionName: E,
                    args: U,
                    fileName: v[0],
                    lineNumber: v[1],
                    columnNumber: v[2],
                    source: I
                  });
                }, this);
              }
            };
          });
        },
        730: (r, o, c) => {
          function s(H, j) {
            if (!(H instanceof j)) {
              throw new TypeError("Cannot call a class as a function");
            }
          }
          function A(H, j) {
            for (var R = 0; R < j.length; R++) {
              var V = j[R];
              V.enumerable = V.enumerable || false;
              V.configurable = true;
              if ("value" in V) {
                V.writable = true;
              }
              Object.defineProperty(H, V.key, V);
            }
          }
          function l(H, j, R) {
            if (j) {
              A(H.prototype, j);
            }
            if (R) {
              A(H, R);
            }
            return H;
          }
          var p = c(695);
          var g = Symbol("max");
          var b = Symbol("length");
          var f = Symbol("lengthCalculator");
          var h = Symbol("allowStale");
          var y = Symbol("maxAge");
          var w = Symbol("dispose");
          var C = Symbol("noDisposeOnSet");
          var Q = Symbol("lruList");
          var I = Symbol("cache");
          var M = Symbol("updateAgeOnGet");
          var v = function H() {
            return 1;
          };
          var F = function () {
            function H(j) {
              s(this, H);
              if (typeof j === "number") {
                j = {
                  max: j
                };
              }
              if (!j) {
                j = {};
              }
              if (j.max && (typeof j.max !== "number" || j.max < 0)) {
                throw new TypeError("max must be a non-negative number");
              }
              var R = this[g] = j.max || Infinity;
              var V = j.length || v;
              this[f] = typeof V !== "function" ? v : V;
              this[h] = j.stale || false;
              if (j.maxAge && typeof j.maxAge !== "number") {
                throw new TypeError("maxAge must be a number");
              }
              this[y] = j.maxAge || 0;
              this[w] = j.dispose;
              this[C] = j.noDisposeOnSet || false;
              this[M] = j.updateAgeOnGet || false;
              this.reset();
            }
            return l(H, [{
              key: "max",
              get: function j() {
                return this[g];
              },
              set: function j(R) {
                if (typeof R !== "number" || R < 0) {
                  throw new TypeError("max must be a non-negative number");
                }
                this[g] = R || Infinity;
                U(this);
              }
            }, {
              key: "allowStale",
              get: function j() {
                return this[h];
              },
              set: function j(R) {
                this[h] = !!R;
              }
            }, {
              key: "maxAge",
              get: function j() {
                return this[y];
              },
              set: function j(R) {
                if (typeof R !== "number") {
                  throw new TypeError("maxAge must be a non-negative number");
                }
                this[y] = R;
                U(this);
              }
            }, {
              key: "lengthCalculator",
              get: function j() {
                return this[f];
              },
              set: function j(R) {
                var V = this;
                if (typeof R !== "function") {
                  R = v;
                }
                if (R !== this[f]) {
                  this[f] = R;
                  this[b] = 0;
                  this[Q].forEach(function (oe) {
                    oe.length = V[f](oe.value, oe.key);
                    V[b] += oe.length;
                  });
                }
                U(this);
              }
            }, {
              key: "length",
              get: function j() {
                return this[b];
              }
            }, {
              key: "itemCount",
              get: function j() {
                return this[Q].length;
              }
            }, {
              key: "rforEach",
              value: function j(R, V) {
                V = V || this;
                for (var oe = this[Q].tail; oe !== null;) {
                  var te = oe.prev;
                  O(this, R, oe, V);
                  oe = te;
                }
              }
            }, {
              key: "forEach",
              value: function j(R, V) {
                V = V || this;
                for (var oe = this[Q].head; oe !== null;) {
                  var te = oe.next;
                  O(this, R, oe, V);
                  oe = te;
                }
              }
            }, {
              key: "keys",
              value: function j() {
                return this[Q].toArray().map(function (R) {
                  return R.key;
                });
              }
            }, {
              key: "values",
              value: function j() {
                return this[Q].toArray().map(function (R) {
                  return R.value;
                });
              }
            }, {
              key: "reset",
              value: function j() {
                var R = this;
                if (this[w] && this[Q] && this[Q].length) {
                  this[Q].forEach(function (V) {
                    return R[w](V.key, V.value);
                  });
                }
                this[I] = new Map();
                this[Q] = new p();
                this[b] = 0;
              }
            }, {
              key: "dump",
              value: function j() {
                var R = this;
                return this[Q].map(function (V) {
                  if (z(R, V)) {
                    return false;
                  } else {
                    return {
                      k: V.key,
                      v: V.value,
                      e: V.now + (V.maxAge || 0)
                    };
                  }
                }).toArray().filter(function (V) {
                  return V;
                });
              }
            }, {
              key: "dumpLru",
              value: function j() {
                return this[Q];
              }
            }, {
              key: "set",
              value: function j(R, V, oe) {
                oe = oe || this[y];
                if (oe && typeof oe !== "number") {
                  throw new TypeError("maxAge must be a number");
                }
                var te = oe ? Date.now() : 0;
                var de = this[f](V, R);
                if (this[I].has(R)) {
                  if (de > this[g]) {
                    Z(this, this[I].get(R));
                    return false;
                  }
                  var Ne = this[I].get(R);
                  var me = Ne.value;
                  if (this[w]) {
                    if (!this[C]) {
                      this[w](R, me.value);
                    }
                  }
                  me.now = te;
                  me.maxAge = oe;
                  me.value = V;
                  this[b] += de - me.length;
                  me.length = de;
                  this.get(R);
                  U(this);
                  return true;
                }
                var be = new Y(R, V, de, te, oe);
                if (be.length > this[g]) {
                  if (this[w]) {
                    this[w](R, V);
                  }
                  return false;
                }
                this[b] += be.length;
                this[Q].unshift(be);
                this[I].set(R, this[Q].head);
                U(this);
                return true;
              }
            }, {
              key: "has",
              value: function j(R) {
                if (!this[I].has(R)) {
                  return false;
                }
                var V = this[I].get(R).value;
                return !z(this, V);
              }
            }, {
              key: "get",
              value: function j(R) {
                return E(this, R, true);
              }
            }, {
              key: "peek",
              value: function j(R) {
                return E(this, R, false);
              }
            }, {
              key: "pop",
              value: function j() {
                var R = this[Q].tail;
                if (!R) {
                  return null;
                }
                Z(this, R);
                return R.value;
              }
            }, {
              key: "del",
              value: function j(R) {
                Z(this, this[I].get(R));
              }
            }, {
              key: "load",
              value: function j(R) {
                this.reset();
                var V = Date.now();
                for (var oe = R.length - 1; oe >= 0; oe--) {
                  var te = R[oe];
                  var de = te.e || 0;
                  if (de === 0) {
                    this.set(te.k, te.v);
                  } else {
                    var Ne = de - V;
                    if (Ne > 0) {
                      this.set(te.k, te.v, Ne);
                    }
                  }
                }
              }
            }, {
              key: "prune",
              value: function j() {
                var R = this;
                this[I].forEach(function (V, oe) {
                  return E(R, oe, false);
                });
              }
            }]);
          }();
          var E = function H(j, R, V) {
            var oe = j[I].get(R);
            if (oe) {
              var te = oe.value;
              if (z(j, te)) {
                Z(j, oe);
                if (!j[h]) {
                  return;
                }
              } else if (V) {
                if (j[M]) {
                  oe.value.now = Date.now();
                }
                j[Q].unshiftNode(oe);
              }
              return te.value;
            }
          };
          var z = function H(j, R) {
            if (!R || !R.maxAge && !j[y]) {
              return false;
            }
            var V = Date.now() - R.now;
            if (R.maxAge) {
              return V > R.maxAge;
            } else {
              return j[y] && V > j[y];
            }
          };
          var U = function H(j) {
            if (j[b] > j[g]) {
              for (var R = j[Q].tail; j[b] > j[g] && R !== null;) {
                var V = R.prev;
                Z(j, R);
                R = V;
              }
            }
          };
          var Z = function H(j, R) {
            if (R) {
              var V = R.value;
              if (j[w]) {
                j[w](V.key, V.value);
              }
              j[b] -= V.length;
              j[I].delete(V.key);
              j[Q].removeNode(R);
            }
          };
          var Y = l(function H(j, R, V, oe, te) {
            s(this, H);
            this.key = j;
            this.value = R;
            this.length = V;
            this.now = oe;
            this.maxAge = te || 0;
          });
          var O = function H(j, R, V, oe) {
            var te = V.value;
            if (z(j, te)) {
              Z(j, V);
              if (!j[h]) {
                te = undefined;
              }
            }
            if (te) {
              R.call(oe, te.value, te.key, j);
            }
          };
          r.exports = F;
        },
        169: r => {
          var o = r.exports = {};
          var c;
          var s;
          function A() {
            throw new Error("setTimeout has not been defined");
          }
          function l() {
            throw new Error("clearTimeout has not been defined");
          }
          (function () {
            try {
              if (typeof setTimeout === "function") {
                c = setTimeout;
              } else {
                c = A;
              }
            } catch (M) {
              c = A;
            }
            try {
              if (typeof clearTimeout === "function") {
                s = clearTimeout;
              } else {
                s = l;
              }
            } catch (M) {
              s = l;
            }
          })();
          function p(M) {
            if (c === setTimeout) {
              return setTimeout(M, 0);
            }
            if ((c === A || !c) && setTimeout) {
              c = setTimeout;
              return setTimeout(M, 0);
            }
            try {
              return c(M, 0);
            } catch (v) {
              try {
                return c.call(null, M, 0);
              } catch (F) {
                return c.call(this, M, 0);
              }
            }
          }
          function g(M) {
            if (s === clearTimeout) {
              return clearTimeout(M);
            }
            if ((s === l || !s) && clearTimeout) {
              s = clearTimeout;
              return clearTimeout(M);
            }
            try {
              return s(M);
            } catch (v) {
              try {
                return s.call(null, M);
              } catch (F) {
                return s.call(this, M);
              }
            }
          }
          var b = [];
          var f = false;
          var h;
          var y = -1;
          function w() {
            if (!f || !h) {
              return;
            }
            f = false;
            if (h.length) {
              b = h.concat(b);
            } else {
              y = -1;
            }
            if (b.length) {
              C();
            }
          }
          function C() {
            if (f) {
              return;
            }
            var M = p(w);
            f = true;
            var v = b.length;
            while (v) {
              h = b;
              b = [];
              while (++y < v) {
                if (h) {
                  h[y].run();
                }
              }
              y = -1;
              v = b.length;
            }
            h = null;
            f = false;
            g(M);
          }
          o.nextTick = function (M) {
            var v = new Array(arguments.length - 1);
            if (arguments.length > 1) {
              for (var F = 1; F < arguments.length; F++) {
                v[F - 1] = arguments[F];
              }
            }
            b.push(new Q(M, v));
            if (b.length === 1 && !f) {
              p(C);
            }
          };
          function Q(M, v) {
            this.fun = M;
            this.array = v;
          }
          Q.prototype.run = function () {
            this.fun.apply(null, this.array);
          };
          o.title = "browser";
          o.browser = true;
          o.env = {};
          o.argv = [];
          o.version = "";
          o.versions = {};
          function I() {}
          o.on = I;
          o.addListener = I;
          o.once = I;
          o.off = I;
          o.removeListener = I;
          o.removeAllListeners = I;
          o.emit = I;
          o.prependListener = I;
          o.prependOnceListener = I;
          o.listeners = function (M) {
            return [];
          };
          o.binding = function (M) {
            throw new Error("process.binding is not supported");
          };
          o.cwd = function () {
            return "/";
          };
          o.chdir = function (M) {
            throw new Error("process.chdir is not supported");
          };
          o.umask = function () {
            return 0;
          };
        },
        430: function (r, o) {
          var c;
          var s;
          var A;
          function l(p) {
            if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
              l = function g(b) {
                return typeof b;
              };
            } else {
              l = function g(b) {
                if (b && typeof Symbol === "function" && b.constructor === Symbol && b !== Symbol.prototype) {
                  return "symbol";
                } else {
                  return typeof b;
                }
              };
            }
            return l(p);
          }
          (function (p, g) {
            s = [];
            c = g;
            A = typeof c === "function" ? c.apply(o, s) : c;
            if (A !== undefined) {
              r.exports = A;
            }
          })(this, function () {
            function p(F) {
              return !isNaN(parseFloat(F)) && isFinite(F);
            }
            function g(F) {
              return F.charAt(0).toUpperCase() + F.substring(1);
            }
            function b(F) {
              return function () {
                return this[F];
              };
            }
            var f = ["isConstructor", "isEval", "isNative", "isToplevel"];
            var h = ["columnNumber", "lineNumber"];
            var y = ["fileName", "functionName", "source"];
            var w = ["args"];
            var C = f.concat(h, y, w);
            function Q(F) {
              if (!F) {
                return;
              }
              for (var E = 0; E < C.length; E++) {
                if (F[C[E]] !== undefined) {
                  this["set" + g(C[E])](F[C[E]]);
                }
              }
            }
            Q.prototype = {
              getArgs: function F() {
                return this.args;
              },
              setArgs: function F(E) {
                if (Object.prototype.toString.call(E) !== "[object Array]") {
                  throw new TypeError("Args must be an Array");
                }
                this.args = E;
              },
              getEvalOrigin: function F() {
                return this.evalOrigin;
              },
              setEvalOrigin: function F(E) {
                if (E instanceof Q) {
                  this.evalOrigin = E;
                } else if (E instanceof Object) {
                  this.evalOrigin = new Q(E);
                } else {
                  throw new TypeError("Eval Origin must be an Object or StackFrame");
                }
              },
              toString: function F() {
                var E = this.getFileName() || "";
                var z = this.getLineNumber() || "";
                var U = this.getColumnNumber() || "";
                var Z = this.getFunctionName() || "";
                if (this.getIsEval()) {
                  if (E) {
                    return "[eval] (" + E + ":" + z + ":" + U + ")";
                  }
                  return "[eval]:" + z + ":" + U;
                }
                if (Z) {
                  return Z + " (" + E + ":" + z + ":" + U + ")";
                }
                return E + ":" + z + ":" + U;
              }
            };
            Q.fromString = function F(E) {
              var z = E.indexOf("(");
              var U = E.lastIndexOf(")");
              var Z = E.substring(0, z);
              var Y = E.substring(z + 1, U).split(",");
              var O = E.substring(U + 1);
              if (O.indexOf("@") === 0) {
                var H = /@(.+?)(?::(\d+))?(?::(\d+))?$/.exec(O, "");
                var j = H[1];
                var R = H[2];
                var V = H[3];
              }
              return new Q({
                functionName: Z,
                args: Y || undefined,
                fileName: j,
                lineNumber: R || undefined,
                columnNumber: V || undefined
              });
            };
            for (var I = 0; I < f.length; I++) {
              Q.prototype["get" + g(f[I])] = b(f[I]);
              Q.prototype["set" + g(f[I])] = function (F) {
                return function (E) {
                  this[F] = Boolean(E);
                };
              }(f[I]);
            }
            for (var M = 0; M < h.length; M++) {
              Q.prototype["get" + g(h[M])] = b(h[M]);
              Q.prototype["set" + g(h[M])] = function (F) {
                return function (E) {
                  if (!p(E)) {
                    throw new TypeError(F + " must be a Number");
                  }
                  this[F] = Number(E);
                };
              }(h[M]);
            }
            for (var v = 0; v < y.length; v++) {
              Q.prototype["get" + g(y[v])] = b(y[v]);
              Q.prototype["set" + g(y[v])] = function (F) {
                return function (E) {
                  this[F] = String(E);
                };
              }(y[v]);
            }
            return Q;
          });
        },
        476: r => {
          r.exports = function (o) {
            o.prototype[Symbol.iterator] = regeneratorRuntime.mark(function c() {
              var s;
              return regeneratorRuntime.wrap(function A(l) {
                while (true) {
                  switch (l.prev = l.next) {
                    case 0:
                      s = this.head;
                    case 1:
                      if (!s) {
                        l.next = 7;
                        break;
                      }
                      l.next = 4;
                      return s.value;
                    case 4:
                      s = s.next;
                      l.next = 1;
                      break;
                    case 7:
                    case "end":
                      return l.stop();
                  }
                }
              }, c, this);
            });
          };
        },
        695: (r, o, c) => {
          r.exports = s;
          s.Node = g;
          s.create = s;
          function s(b) {
            var f = this;
            if (!(f instanceof s)) {
              f = new s();
            }
            f.tail = null;
            f.head = null;
            f.length = 0;
            if (b && typeof b.forEach === "function") {
              b.forEach(function (w) {
                f.push(w);
              });
            } else if (arguments.length > 0) {
              for (var h = 0, y = arguments.length; h < y; h++) {
                f.push(arguments[h]);
              }
            }
            return f;
          }
          s.prototype.removeNode = function (b) {
            if (b.list !== this) {
              throw new Error("removing node which does not belong to this list");
            }
            var {
              next: f,
              prev: h
            } = b;
            if (f) {
              f.prev = h;
            }
            if (h) {
              h.next = f;
            }
            if (b === this.head) {
              this.head = f;
            }
            if (b === this.tail) {
              this.tail = h;
            }
            b.list.length--;
            b.next = null;
            b.prev = null;
            b.list = null;
            return f;
          };
          s.prototype.unshiftNode = function (b) {
            if (b === this.head) {
              return;
            }
            if (b.list) {
              b.list.removeNode(b);
            }
            var f = this.head;
            b.list = this;
            b.next = f;
            if (f) {
              f.prev = b;
            }
            this.head = b;
            if (!this.tail) {
              this.tail = b;
            }
            this.length++;
          };
          s.prototype.pushNode = function (b) {
            if (b === this.tail) {
              return;
            }
            if (b.list) {
              b.list.removeNode(b);
            }
            var f = this.tail;
            b.list = this;
            b.prev = f;
            if (f) {
              f.next = b;
            }
            this.tail = b;
            if (!this.head) {
              this.head = b;
            }
            this.length++;
          };
          s.prototype.push = function () {
            for (var b = 0, f = arguments.length; b < f; b++) {
              l(this, arguments[b]);
            }
            return this.length;
          };
          s.prototype.unshift = function () {
            for (var b = 0, f = arguments.length; b < f; b++) {
              p(this, arguments[b]);
            }
            return this.length;
          };
          s.prototype.pop = function () {
            if (!this.tail) {
              return;
            }
            var b = this.tail.value;
            this.tail = this.tail.prev;
            if (this.tail) {
              this.tail.next = null;
            } else {
              this.head = null;
            }
            this.length--;
            return b;
          };
          s.prototype.shift = function () {
            if (!this.head) {
              return;
            }
            var b = this.head.value;
            this.head = this.head.next;
            if (this.head) {
              this.head.prev = null;
            } else {
              this.tail = null;
            }
            this.length--;
            return b;
          };
          s.prototype.forEach = function (b, f) {
            f = f || this;
            for (var h = this.head, y = 0; h !== null; y++) {
              b.call(f, h.value, y, this);
              h = h.next;
            }
          };
          s.prototype.forEachReverse = function (b, f) {
            f = f || this;
            for (var h = this.tail, y = this.length - 1; h !== null; y--) {
              b.call(f, h.value, y, this);
              h = h.prev;
            }
          };
          s.prototype.get = function (b) {
            for (var f = 0, h = this.head; h !== null && f < b; f++) {
              h = h.next;
            }
            if (f === b && h !== null) {
              return h.value;
            }
          };
          s.prototype.getReverse = function (b) {
            for (var f = 0, h = this.tail; h !== null && f < b; f++) {
              h = h.prev;
            }
            if (f === b && h !== null) {
              return h.value;
            }
          };
          s.prototype.map = function (b, f) {
            f = f || this;
            var h = new s();
            for (var y = this.head; y !== null;) {
              h.push(b.call(f, y.value, this));
              y = y.next;
            }
            return h;
          };
          s.prototype.mapReverse = function (b, f) {
            f = f || this;
            var h = new s();
            for (var y = this.tail; y !== null;) {
              h.push(b.call(f, y.value, this));
              y = y.prev;
            }
            return h;
          };
          s.prototype.reduce = function (b, f) {
            var h;
            var y = this.head;
            if (arguments.length > 1) {
              h = f;
            } else if (this.head) {
              y = this.head.next;
              h = this.head.value;
            } else {
              throw new TypeError("Reduce of empty list with no initial value");
            }
            for (var w = 0; y !== null; w++) {
              h = b(h, y.value, w);
              y = y.next;
            }
            return h;
          };
          s.prototype.reduceReverse = function (b, f) {
            var h;
            var y = this.tail;
            if (arguments.length > 1) {
              h = f;
            } else if (this.tail) {
              y = this.tail.prev;
              h = this.tail.value;
            } else {
              throw new TypeError("Reduce of empty list with no initial value");
            }
            for (var w = this.length - 1; y !== null; w--) {
              h = b(h, y.value, w);
              y = y.prev;
            }
            return h;
          };
          s.prototype.toArray = function () {
            var b = new Array(this.length);
            for (var f = 0, h = this.head; h !== null; f++) {
              b[f] = h.value;
              h = h.next;
            }
            return b;
          };
          s.prototype.toArrayReverse = function () {
            var b = new Array(this.length);
            for (var f = 0, h = this.tail; h !== null; f++) {
              b[f] = h.value;
              h = h.prev;
            }
            return b;
          };
          s.prototype.slice = function (b, f) {
            f = f || this.length;
            if (f < 0) {
              f += this.length;
            }
            b = b || 0;
            if (b < 0) {
              b += this.length;
            }
            var h = new s();
            if (f < b || f < 0) {
              return h;
            }
            if (b < 0) {
              b = 0;
            }
            if (f > this.length) {
              f = this.length;
            }
            for (var y = 0, w = this.head; w !== null && y < b; y++) {
              w = w.next;
            }
            for (; w !== null && y < f; y++, w = w.next) {
              h.push(w.value);
            }
            return h;
          };
          s.prototype.sliceReverse = function (b, f) {
            f = f || this.length;
            if (f < 0) {
              f += this.length;
            }
            b = b || 0;
            if (b < 0) {
              b += this.length;
            }
            var h = new s();
            if (f < b || f < 0) {
              return h;
            }
            if (b < 0) {
              b = 0;
            }
            if (f > this.length) {
              f = this.length;
            }
            for (var y = this.length, w = this.tail; w !== null && y > f; y--) {
              w = w.prev;
            }
            for (; w !== null && y > b; y--, w = w.prev) {
              h.push(w.value);
            }
            return h;
          };
          s.prototype.splice = function (b, f) {
            if (b > this.length) {
              b = this.length - 1;
            }
            if (b < 0) {
              b = this.length + b;
            }
            for (var h = 0, y = this.head; y !== null && h < b; h++) {
              y = y.next;
            }
            var w = [];
            for (var h = 0; y && h < f; h++) {
              w.push(y.value);
              y = this.removeNode(y);
            }
            if (y === null) {
              y = this.tail;
            }
            if (y !== this.head && y !== this.tail) {
              y = y.prev;
            }
            for (var h = 2; h < arguments.length; h++) {
              y = A(this, y, arguments[h]);
            }
            return w;
          };
          s.prototype.reverse = function () {
            var b = this.head;
            var f = this.tail;
            for (var h = b; h !== null; h = h.prev) {
              var y = h.prev;
              h.prev = h.next;
              h.next = y;
            }
            this.head = f;
            this.tail = b;
            return this;
          };
          function A(b, f, h) {
            var y = f === b.head ? new g(h, null, f, b) : new g(h, f, f.next, b);
            if (y.next === null) {
              b.tail = y;
            }
            if (y.prev === null) {
              b.head = y;
            }
            b.length++;
            return y;
          }
          function l(b, f) {
            b.tail = new g(f, b.tail, null, b);
            if (!b.head) {
              b.head = b.tail;
            }
            b.length++;
          }
          function p(b, f) {
            b.head = new g(f, null, b.head, b);
            if (!b.tail) {
              b.tail = b.head;
            }
            b.length++;
          }
          function g(b, f, h, y) {
            if (!(this instanceof g)) {
              return new g(b, f, h, y);
            }
            this.list = y;
            this.value = b;
            if (f) {
              f.next = this;
              this.prev = f;
            } else {
              this.prev = null;
            }
            if (h) {
              h.prev = this;
              this.next = h;
            } else {
              this.next = null;
            }
          }
          try {
            c(476)(s);
          } catch (b) {}
        }
      };
      var n = {};
      function t(r) {
        var o = n[r];
        if (o !== undefined) {
          return o.exports;
        }
        var c = n[r] = {
          exports: {}
        };
        e[r].call(c.exports, c, c.exports, t);
        return c.exports;
      }
      (() => {
        t.n = r => {
          var o = r && r.__esModule ? () => r.default : () => r;
          t.d(o, {
            a: o
          });
          return o;
        };
      })();
      (() => {
        t.d = (r, o) => {
          for (var c in o) {
            if (t.o(o, c) && !t.o(r, c)) {
              Object.defineProperty(r, c, {
                enumerable: true,
                get: o[c]
              });
            }
          }
        };
      })();
      (() => {
        t.o = (r, o) => Object.prototype.hasOwnProperty.call(r, o);
      })();
      (() => {
        t.r = r => {
          if (typeof Symbol !== "undefined" && Symbol.toStringTag) {
            Object.defineProperty(r, Symbol.toStringTag, {
              value: "Module"
            });
          }
          Object.defineProperty(r, "__esModule", {
            value: true
          });
        };
      })();
      var a = {};
      (() => {
        t.r(a);
        t.d(a, {
          connectToDevTools: () => yu,
          connectWithCustomMessagingProtocol: () => Af,
          initialize: () => Yr
        });
        function r(_, D) {
          if (!(_ instanceof D)) {
            throw new TypeError("Cannot call a class as a function");
          }
        }
        function o(_, D) {
          for (var x = 0; x < D.length; x++) {
            var N = D[x];
            N.enumerable = N.enumerable || false;
            N.configurable = true;
            if ("value" in N) {
              N.writable = true;
            }
            Object.defineProperty(_, N.key, N);
          }
        }
        function c(_, D, x) {
          if (D) {
            o(_.prototype, D);
          }
          if (x) {
            o(_, x);
          }
          return _;
        }
        function s(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        var A = function () {
          function _() {
            r(this, _);
            s(this, "listenersMap", new Map());
          }
          return c(_, [{
            key: "addListener",
            value: function D(x, N) {
              var X = this.listenersMap.get(x);
              if (X === undefined) {
                this.listenersMap.set(x, [N]);
              } else {
                var ke = X.indexOf(N);
                if (ke < 0) {
                  X.push(N);
                }
              }
            }
          }, {
            key: "emit",
            value: function D(x) {
              var N = this.listenersMap.get(x);
              if (N !== undefined) {
                for (var X = arguments.length, ke = new Array(X > 1 ? X - 1 : 0), Se = 1; Se < X; Se++) {
                  ke[Se - 1] = arguments[Se];
                }
                if (N.length === 1) {
                  var ce = N[0];
                  ce.apply(null, ke);
                } else {
                  var xe = false;
                  var Ve = null;
                  var ln = Array.from(N);
                  for (var rn = 0; rn < ln.length; rn++) {
                    var En = ln[rn];
                    try {
                      En.apply(null, ke);
                    } catch (Un) {
                      if (Ve === null) {
                        xe = true;
                        Ve = Un;
                      }
                    }
                  }
                  if (xe) {
                    throw Ve;
                  }
                }
              }
            }
          }, {
            key: "removeAllListeners",
            value: function D() {
              this.listenersMap.clear();
            }
          }, {
            key: "removeListener",
            value: function D(x, N) {
              var X = this.listenersMap.get(x);
              if (X !== undefined) {
                var ke = X.indexOf(N);
                if (ke >= 0) {
                  X.splice(ke, 1);
                }
              }
            }
          }]);
        }();
        var l = "fmkadmapgofadopljbjfkapdkoienihi";
        var p = "dnjnjgbfilfphmojnmhliehogmojhclc";
        var g = "ikiahnapldjmdmpkmfhjdjilojjhgcbf";
        var b = false;
        var f = false;
        var h = 1;
        var y = 2;
        var w = 3;
        var C = 4;
        var Q = 5;
        var I = 6;
        var M = 7;
        var v = 1;
        var F = 2;
        var E = "React::DevTools::defaultTab";
        var z = "React::DevTools::componentFilters";
        var U = "React::DevTools::lastSelection";
        var Z = "React::DevTools::openInEditorUrl";
        var Y = "React::DevTools::openInEditorUrlPreset";
        var O = "React::DevTools::parseHookNames";
        var H = "React::DevTools::recordChangeDescriptions";
        var j = "React::DevTools::recordTimeline";
        var R = "React::DevTools::reloadAndProfile";
        var V = "React::DevTools::theme";
        var oe = "React::DevTools::traceUpdatesEnabled";
        var te = "React::DevTools::supportsProfiling";
        var de = 5;
        var Ne = "color: rgba(124, 124, 124, 0.75)";
        var me = "[2;38;2;124;124;124m%s[0m";
        var be = "[2;38;2;124;124;124m%s %o[0m";
        function ne(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            ne = function D(x) {
              return typeof x;
            };
          } else {
            ne = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return ne(_);
        }
        function T(_, D) {
          return _e(_) || qe(_, D) || Ge(_, D) || ee();
        }
        function ee() {
          throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function Ge(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return Le(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return Le(_, D);
          }
        }
        function Le(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function qe(_, D) {
          if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(_))) {
            return;
          }
          var x = [];
          var N = true;
          var X = false;
          var ke = undefined;
          try {
            for (var Se = _[Symbol.iterator](), ce; !(N = (ce = Se.next()).done); N = true) {
              x.push(ce.value);
              if (D && x.length === D) {
                break;
              }
            }
          } catch (xe) {
            X = true;
            ke = xe;
          } finally {
            try {
              if (!N && Se.return != null) {
                Se.return();
              }
            } finally {
              if (X) {
                throw ke;
              }
            }
          }
          return x;
        }
        function _e(_) {
          if (Array.isArray(_)) {
            return _;
          }
        }
        var we = function _(D, x) {
          var N = K(D);
          var X = K(x);
          var ke = N.pop();
          var Se = X.pop();
          var ce = je(N, X);
          if (ce !== 0) {
            return ce;
          }
          if (ke && Se) {
            return je(ke.split("."), Se.split("."));
          } else if (ke || Se) {
            if (ke) {
              return -1;
            } else {
              return 1;
            }
          }
          return 0;
        };
        var ge = function _(D) {
          return typeof D === "string" && /^[v\d]/.test(D) && Be.test(D);
        };
        var le = function _(D, x, N) {
          sn(N);
          var X = we(D, x);
          return Je[N].includes(X);
        };
        var ve = function _(D, x) {
          var N = x.match(/^([<>=~^]+)/);
          var X = N ? N[1] : "=";
          if (X !== "^" && X !== "~") {
            return le(D, x, X);
          }
          var ke = K(D);
          var Se = T(ke, 5);
          var ce = Se[0];
          var xe = Se[1];
          var Ve = Se[2];
          var ln = Se[4];
          var rn = K(x);
          var En = T(rn, 5);
          var Un = En[0];
          var Wn = En[1];
          var Ct = En[2];
          var Vn = En[4];
          var Gt = [ce, xe, Ve];
          var ga = [Un, Wn ?? "x", Ct ?? "x"];
          if (Vn) {
            if (!ln) {
              return false;
            }
            if (je(Gt, ga) !== 0) {
              return false;
            }
            if (je(ln.split("."), Vn.split(".")) === -1) {
              return false;
            }
          }
          var m = ga.findIndex(function (B) {
            return B !== "0";
          }) + 1;
          var d = X === "~" ? 2 : m > 1 ? m : 1;
          if (je(Gt.slice(0, d), ga.slice(0, d)) !== 0) {
            return false;
          }
          if (je(Gt.slice(d), ga.slice(d)) === -1) {
            return false;
          }
          return true;
        };
        var Be = /^[v^~<>=]*?(\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+)(?:\.([x*]|\d+))?(?:-([\da-z\-]+(?:\.[\da-z\-]+)*))?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i;
        var K = function _(D) {
          if (typeof D !== "string") {
            throw new TypeError("Invalid argument expected string");
          }
          var x = D.match(Be);
          if (!x) {
            throw new Error(`Invalid argument not valid semver ('${D}' received)`);
          }
          x.shift();
          return x;
        };
        var Ee = function _(D) {
          return D === "*" || D === "x" || D === "X";
        };
        var Ke = function _(D) {
          var x = parseInt(D, 10);
          if (isNaN(x)) {
            return D;
          } else {
            return x;
          }
        };
        var De = function _(D, x) {
          if (ne(D) !== ne(x)) {
            return [String(D), String(x)];
          } else {
            return [D, x];
          }
        };
        var ze = function _(D, x) {
          if (Ee(D) || Ee(x)) {
            return 0;
          }
          var N = De(Ke(D), Ke(x));
          var X = T(N, 2);
          var ke = X[0];
          var Se = X[1];
          if (ke > Se) {
            return 1;
          }
          if (ke < Se) {
            return -1;
          }
          return 0;
        };
        var je = function _(D, x) {
          for (var N = 0; N < Math.max(D.length, x.length); N++) {
            var X = ze(D[N] || "0", x[N] || "0");
            if (X !== 0) {
              return X;
            }
          }
          return 0;
        };
        var Je = {
          ">": [1],
          ">=": [0, 1],
          "=": [0],
          "<=": [-1, 0],
          "<": [-1]
        };
        var pn = Object.keys(Je);
        var sn = function _(D) {
          if (typeof D !== "string") {
            throw new TypeError(`Invalid operator type, expected string but got ${ne(D)}`);
          }
          if (pn.indexOf(D) === -1) {
            throw new Error(`Invalid operator, expected one of ${pn.join("|")}`);
          }
        };
        var Qn = t(730);
        var Gn = t.n(Qn);
        var On = true;
        var Pn = true;
        var Bn = false;
        var se = false;
        var Me = false;
        var Ye = false;
        var Ze = false;
        var yn = false;
        var In = false;
        var nn = null;
        var tn = null;
        var Mn = null;
        var $n = null;
        var Ln = null;
        var fn = null;
        var gn = null;
        var Cn = null;
        var jn = false;
        var It = null;
        var sa = null;
        var Mt = null;
        var Aa = null;
        var di = false;
        var un = false;
        var pe = false;
        var We = false;
        var Xe = null;
        var J = false;
        var q = null;
        var fe = null;
        var Fe = true;
        var cn = false;
        var Hn = false;
        var Xn = true;
        var jt = false;
        var ra = 5000;
        var _a = 250;
        var Bt = 5000;
        var da = false;
        var Ua = false;
        var na = null;
        var Na = true;
        var gi = false;
        var Ya = true;
        var or = true;
        var Ao = false;
        var Br = true;
        var Va = true;
        var mr = true;
        var Ci = true;
        var $a = false;
        var ic = false;
        var hn = false;
        var _n = null;
        var at = true;
        var it = !at && false;
        var pt = null;
        var gt = null;
        var ie = null;
        var ue = null;
        var ae = 10000;
        function ye(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            ye = function D(x) {
              return typeof x;
            };
          } else {
            ye = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return ye(_);
        }
        var Ue = Symbol.for("react.element");
        var mn = Na ? Symbol.for("react.transitional.element") : Ue;
        var An = Symbol.for("react.portal");
        var an = Symbol.for("react.fragment");
        var Dn = Symbol.for("react.strict_mode");
        var Fn = Symbol.for("react.profiler");
        var Kn = Symbol.for("react.consumer");
        var At = Symbol.for("react.context");
        var kt = Symbol.for("react.forward_ref");
        var ft = Symbol.for("react.suspense");
        var ct = Symbol.for("react.suspense_list");
        var Pt = Symbol.for("react.memo");
        var xt = Symbol.for("react.lazy");
        var St = Symbol.for("react.scope");
        var Xt = Symbol.for("react.activity");
        var oi = Symbol.for("react.legacy_hidden");
        var Ni = Symbol.for("react.tracing_marker");
        var Gi = Symbol.for("react.memo_cache_sentinel");
        var _t = Symbol.for("react.postpone");
        var ur = Symbol.for("react.view_transition");
        var Qt = Symbol.iterator;
        var Ma = "@@iterator";
        function dr(_) {
          if (_ === null || ye(_) !== "object") {
            return null;
          }
          var D = Qt && _[Qt] || _[Ma];
          if (typeof D === "function") {
            return D;
          }
          return null;
        }
        var qA = Symbol.asyncIterator;
        var lo = 1;
        var bi = 2;
        var Lo = 5;
        var Fs = 6;
        var cA = 7;
        var Qr = 8;
        var jA = 9;
        var sX = 10;
        var Ak = 11;
        var Ole = 12;
        var Zle = 13;
        var AX = 14;
        var tG = 15;
        var Jle = 16;
        var R_e = 17;
        var Kle = 1;
        var Ple = 2;
        var tw = 3;
        var lX = 4;
        var aG = 5;
        var Tle = 1;
        var Wle = Array.isArray;
        let sA = Wle;
        var aw = t(169);
        function lk(_, D) {
          var x = Object.keys(_);
          if (Object.getOwnPropertySymbols) {
            var N = Object.getOwnPropertySymbols(_);
            if (D) {
              N = N.filter(function (X) {
                return Object.getOwnPropertyDescriptor(_, X).enumerable;
              });
            }
            x.push.apply(x, N);
          }
          return x;
        }
        function pX(_) {
          for (var D = 1; D < arguments.length; D++) {
            var x = arguments[D] ?? {};
            if (D % 2) {
              lk(Object(x), true).forEach(function (N) {
                Xle(_, N, x[N]);
              });
            } else if (Object.getOwnPropertyDescriptors) {
              Object.defineProperties(_, Object.getOwnPropertyDescriptors(x));
            } else {
              lk(Object(x)).forEach(function (N) {
                Object.defineProperty(_, N, Object.getOwnPropertyDescriptor(x, N));
              });
            }
          }
          return _;
        }
        function Xle(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        function UA(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            UA = function D(x) {
              return typeof x;
            };
          } else {
            UA = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return UA(_);
        }
        function mX(_) {
          return uX(_) || iG(_) || nu(_) || Id();
        }
        function Id() {
          throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function nu(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return rG(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return rG(_, D);
          }
        }
        function iG(_) {
          if (typeof Symbol !== "undefined" && Symbol.iterator in Object(_)) {
            return Array.from(_);
          }
        }
        function uX(_) {
          if (Array.isArray(_)) {
            return rG(_);
          }
        }
        function rG(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        var pk = Object.prototype.hasOwnProperty;
        var xd = new WeakMap();
        var mk = new (Gn())({
          max: 1000
        });
        var Vle = Symbol.for("react.provider");
        function dX(_, D) {
          if (_.toString() > D.toString()) {
            return 1;
          } else if (D.toString() > _.toString()) {
            return -1;
          } else {
            return 0;
          }
        }
        function uk(_) {
          var D = new Set();
          var x = _;
          var N = function X() {
            var ke = [].concat(mX(Object.keys(x)), mX(Object.getOwnPropertySymbols(x)));
            var Se = Object.getOwnPropertyDescriptors(x);
            ke.forEach(function (ce) {
              if (Se[ce].enumerable) {
                D.add(ce);
              }
            });
            x = Object.getPrototypeOf(x);
          };
          while (x != null) {
            N();
          }
          return D;
        }
        function gX(_, D, x, N) {
          var X = _?.displayName;
          return X || `${x}(${oG(D, N)})`;
        }
        function oG(_, D = "Anonymous") {
          var x = xd.get(_);
          if (x != null) {
            return x;
          }
          var N = D;
          if (typeof _.displayName === "string") {
            N = _.displayName;
          } else if (typeof _.name === "string" && _.name !== "") {
            N = _.name;
          }
          xd.set(_, N);
          return N;
        }
        var Cc = 0;
        function cG() {
          return ++Cc;
        }
        function epe(_, D, x) {
          var N = "";
          for (var X = D; X <= x; X++) {
            N += String.fromCodePoint(_[X]);
          }
          return N;
        }
        function npe(_, D) {
          return ((_ & 1023) << 10) + (D & 1023) + 65536;
        }
        function bX(_) {
          var D = mk.get(_);
          if (D !== undefined) {
            return D;
          }
          var x = [];
          var N = 0;
          var X;
          while (N < _.length) {
            X = _.charCodeAt(N);
            if ((X & 63488) === 55296) {
              x.push(npe(X, _.charCodeAt(++N)));
            } else {
              x.push(X);
            }
            ++N;
          }
          mk.set(_, x);
          return x;
        }
        function tpe(_) {
          var D = _[0];
          var x = _[1];
          var N = [`operations for renderer:${D} and root:${x}`];
          var X = 2;
          var ke = [null];
          var Se = _[X++];
          var ce = X + Se;
          while (X < ce) {
            var xe = _[X++];
            var Ve = epe(_, X, X + xe - 1);
            ke.push(Ve);
            X += xe;
          }
          while (X < _.length) {
            var ln = _[X];
            switch (ln) {
              case h:
                {
                  var rn = _[X + 1];
                  var En = _[X + 2];
                  X += 3;
                  if (En === Ak) {
                    N.push(`Add new root node ${rn}`);
                    X++;
                    X++;
                    X++;
                    X++;
                  } else {
                    var Un = _[X];
                    X++;
                    X++;
                    var Wn = _[X];
                    var Ct = ke[Wn];
                    X++;
                    X++;
                    N.push(`Add node ${rn} (${Ct || "null"}) as child of ${Un}`);
                  }
                  break;
                }
              case y:
                {
                  var Vn = _[X + 1];
                  X += 2;
                  for (var Gt = 0; Gt < Vn; Gt++) {
                    var ga = _[X];
                    X += 1;
                    N.push(`Remove node ${ga}`);
                  }
                  break;
                }
              case I:
                {
                  X += 1;
                  N.push(`Remove root ${x}`);
                  break;
                }
              case M:
                {
                  var m = _[X + 1];
                  var d = _[X + 1];
                  X += 3;
                  N.push(`Mode ${d} set for subtree with root ${m}`);
                  break;
                }
              case w:
                {
                  var B = _[X + 1];
                  var k = _[X + 2];
                  X += 3;
                  var L = _.slice(X, X + k);
                  X += k;
                  N.push(`Re-order node ${B} children ${L.join(",")}`);
                  break;
                }
              case C:
                X += 3;
                break;
              case Q:
                var S = _[X + 1];
                var Ce = _[X + 2];
                var He = _[X + 3];
                X += 4;
                N.push(`Node ${S} has ${Ce} errors and ${He} warnings`);
                break;
              default:
                throw Error(`Unsupported Bridge operation "${ln}"`);
            }
          }
          console.log(N.join(`
  `));
        }
        function iw() {
          return [{
            type: Kle,
            value: cA,
            isEnabled: true
          }];
        }
        function ape() {
          try {
            var _ = localStorageGetItem(LOCAL_STORAGE_COMPONENT_FILTER_PREFERENCES_KEY);
            if (_ != null) {
              var D = JSON.parse(_);
              return sG(D);
            }
          } catch (x) {}
          return iw();
        }
        function H_e(_) {
          localStorageSetItem(LOCAL_STORAGE_COMPONENT_FILTER_PREFERENCES_KEY, JSON.stringify(sG(_)));
        }
        function sG(_) {
          if (!Array.isArray(_)) {
            return _;
          }
          return _.filter(function (D) {
            return D.type !== tw;
          });
        }
        function ipe() {
          if (typeof aw.env.EDITOR_URL === "string") {
            return aw.env.EDITOR_URL;
          } else {
            return "";
          }
        }
        function rpe() {
          try {
            var _ = localStorageGetItem(LOCAL_STORAGE_OPEN_IN_EDITOR_URL);
            if (_ != null) {
              return JSON.parse(_);
            }
          } catch (D) {}
          return ipe();
        }
        function AG(_, D) {
          if (_ === null) {
            return {
              formattedDisplayName: null,
              hocDisplayNames: null,
              compiledWithForget: false
            };
          }
          if (_.startsWith("Forget(")) {
            var x = _.slice(7, _.length - 1);
            var N = AG(x, D);
            var X = N.formattedDisplayName;
            var ke = N.hocDisplayNames;
            return {
              formattedDisplayName: X,
              hocDisplayNames: ke,
              compiledWithForget: true
            };
          }
          var Se = null;
          switch (D) {
            case ElementTypeClass:
            case ElementTypeForwardRef:
            case ElementTypeFunction:
            case ElementTypeMemo:
            case ElementTypeVirtual:
              if (_.indexOf("(") >= 0) {
                var ce = _.match(/[^()]+/g);
                if (ce != null) {
                  _ = ce.pop();
                  Se = ce;
                }
              }
              break;
            default:
              break;
          }
          return {
            formattedDisplayName: _,
            hocDisplayNames: Se,
            compiledWithForget: false
          };
        }
        function Y_e(_, D) {
          for (var x in _) {
            if (!(x in D)) {
              return true;
            }
          }
          for (var N in D) {
            if (_[N] !== D[N]) {
              return true;
            }
          }
          return false;
        }
        function SA(_, D) {
          return D.reduce(function (x, N) {
            if (x) {
              if (pk.call(x, N)) {
                return x[N];
              }
              if (typeof x[Symbol.iterator] === "function") {
                return Array.from(x)[N];
              }
            }
            return null;
          }, _);
        }
        function Jb(_, D) {
          var x = D.length;
          var N = D[x - 1];
          if (_ != null) {
            var X = SA(_, D.slice(0, x - 1));
            if (X) {
              if (sA(X)) {
                X.splice(N, 1);
              } else {
                delete X[N];
              }
            }
          }
        }
        function rw(_, D, x) {
          var N = D.length;
          if (_ != null) {
            var X = SA(_, D.slice(0, N - 1));
            if (X) {
              var ke = D[N - 1];
              var Se = x[N - 1];
              X[Se] = X[ke];
              if (sA(X)) {
                X.splice(ke, 1);
              } else {
                delete X[ke];
              }
            }
          }
        }
        function dk(_, D, x) {
          var N = D.length;
          var X = D[N - 1];
          if (_ != null) {
            var ke = SA(_, D.slice(0, N - 1));
            if (ke) {
              ke[X] = x;
            }
          }
        }
        function fX(_) {
          if ("name" in _ && "message" in _) {
            while (_) {
              if (Object.prototype.toString.call(_) === "[object Error]") {
                return true;
              }
              _ = Object.getPrototypeOf(_);
            }
          }
          return false;
        }
        function hX(_) {
          if (_ === null) {
            return "null";
          } else if (_ === undefined) {
            return "undefined";
          }
          if (typeof HTMLElement !== "undefined" && _ instanceof HTMLElement) {
            return "html_element";
          }
          var D = UA(_);
          switch (D) {
            case "bigint":
              return "bigint";
            case "boolean":
              return "boolean";
            case "function":
              return "function";
            case "number":
              if (Number.isNaN(_)) {
                return "nan";
              } else if (!Number.isFinite(_)) {
                return "infinity";
              } else {
                return "number";
              }
            case "object":
              if (_.$$typeof === mn || _.$$typeof === Ue) {
                return "react_element";
              }
              if (sA(_)) {
                return "array";
              } else if (ArrayBuffer.isView(_)) {
                if (pk.call(_.constructor, "BYTES_PER_ELEMENT")) {
                  return "typed_array";
                } else {
                  return "data_view";
                }
              } else if (_.constructor && _.constructor.name === "ArrayBuffer") {
                return "array_buffer";
              } else if (typeof _[Symbol.iterator] === "function") {
                var x = _[Symbol.iterator]();
                if (!x) ;else if (x === _) {
                  return "opaque_iterator";
                } else {
                  return "iterator";
                }
              } else if (_.constructor && _.constructor.name === "RegExp") {
                return "regexp";
              } else if (typeof _.then === "function") {
                return "thenable";
              } else if (fX(_)) {
                return "error";
              } else {
                var N = Object.prototype.toString.call(_);
                if (N === "[object Date]") {
                  return "date";
                } else if (N === "[object HTMLAllCollection]") {
                  return "html_all_collection";
                }
              }
              if (!yX(_)) {
                return "class_instance";
              }
              return "object";
            case "string":
              return "string";
            case "symbol":
              return "symbol";
            case "undefined":
              if (Object.prototype.toString.call(_) === "[object HTMLAllCollection]") {
                return "html_all_collection";
              }
              return "undefined";
            default:
              return "unknown";
          }
        }
        function tu(_) {
          if (UA(_) === "object" && _ !== null) {
            var D = _.$$typeof;
            switch (D) {
              case mn:
              case Ue:
                var x = _.type;
                switch (x) {
                  case an:
                  case Fn:
                  case Dn:
                  case ft:
                  case ct:
                  case ur:
                    return x;
                  default:
                    var N = x && x.$$typeof;
                    switch (N) {
                      case At:
                      case kt:
                      case xt:
                      case Pt:
                        return N;
                      case Kn:
                        return N;
                      default:
                        return D;
                    }
                }
              case An:
                return D;
            }
          }
          return;
        }
        function lG(_) {
          var D = tu(_);
          switch (D) {
            case Kn:
              return "ContextConsumer";
            case Vle:
              return "ContextProvider";
            case At:
              return "Context";
            case kt:
              return "ForwardRef";
            case an:
              return "Fragment";
            case xt:
              return "Lazy";
            case Pt:
              return "Memo";
            case An:
              return "Portal";
            case Fn:
              return "Profiler";
            case Dn:
              return "StrictMode";
            case ft:
              return "Suspense";
            case ct:
              return "SuspenseList";
            case ur:
              return "ViewTransition";
            case Ni:
              return "TracingMarker";
            default:
              var x = _.type;
              if (typeof x === "string") {
                return x;
              } else if (typeof x === "function") {
                return oG(x, "Anonymous");
              } else if (x != null) {
                return "NotImplementedInDevtools";
              } else {
                return "Element";
              }
          }
        }
        var gk = 50;
        function zc(_, D = gk) {
          if (_.length > D) {
            return _.slice(0, D) + "…";
          } else {
            return _;
          }
        }
        function pa(_, D) {
          if (_ != null && pk.call(_, Li.type)) {
            if (D) {
              return _[Li.preview_long];
            } else {
              return _[Li.preview_short];
            }
          }
          var x = hX(_);
          switch (x) {
            case "html_element":
              return `<${zc(_.tagName.toLowerCase())} />`;
            case "function":
              if (typeof _.name === "function" || _.name === "") {
                return "() => {}";
              }
              return `${zc(_.name)}() {}`;
            case "string":
              return `"${_}"`;
            case "bigint":
              return zc(_.toString() + "n");
            case "regexp":
              return zc(_.toString());
            case "symbol":
              return zc(_.toString());
            case "react_element":
              return `<${zc(lG(_) || "Unknown")} />`;
            case "array_buffer":
              return `ArrayBuffer(${_.byteLength})`;
            case "data_view":
              return `DataView(${_.buffer.byteLength})`;
            case "array":
              if (D) {
                var N = "";
                for (var X = 0; X < _.length; X++) {
                  if (X > 0) {
                    N += ", ";
                  }
                  N += pa(_[X], false);
                  if (N.length > gk) {
                    break;
                  }
                }
                return `[${zc(N)}]`;
              } else {
                var ke = pk.call(_, Li.size) ? _[Li.size] : _.length;
                return `Array(${ke})`;
              }
            case "typed_array":
              var Se = `${_.constructor.name}(${_.length})`;
              if (D) {
                var ce = "";
                for (var xe = 0; xe < _.length; xe++) {
                  if (xe > 0) {
                    ce += ", ";
                  }
                  ce += _[xe];
                  if (ce.length > gk) {
                    break;
                  }
                }
                return `${Se} [${zc(ce)}]`;
              } else {
                return Se;
              }
            case "iterator":
              var Ve = _.constructor.name;
              if (D) {
                var ln = Array.from(_);
                var rn = "";
                for (var En = 0; En < ln.length; En++) {
                  var Un = ln[En];
                  if (En > 0) {
                    rn += ", ";
                  }
                  if (sA(Un)) {
                    var Wn = pa(Un[0], true);
                    var Ct = pa(Un[1], false);
                    rn += `${Wn} => ${Ct}`;
                  } else {
                    rn += pa(Un, false);
                  }
                  if (rn.length > gk) {
                    break;
                  }
                }
                return `${Ve}(${_.size}) {${zc(rn)}}`;
              } else {
                return `${Ve}(${_.size})`;
              }
            case "opaque_iterator":
              return _[Symbol.toStringTag];
            case "date":
              return _.toString();
            case "class_instance":
              try {
                var Vn = _.constructor.name;
                if (typeof Vn === "string") {
                  return Vn;
                }
                Vn = Object.getPrototypeOf(_).constructor.name;
                if (typeof Vn === "string") {
                  return Vn;
                }
                try {
                  return zc(String(_));
                } catch (Ce) {
                  return "unserializable";
                }
              } catch (Ce) {
                return "unserializable";
              }
            case "thenable":
              var Gt;
              if (yX(_)) {
                Gt = "Thenable";
              } else {
                var ga = _.constructor.name;
                if (typeof ga !== "string") {
                  ga = Object.getPrototypeOf(_).constructor.name;
                }
                if (typeof ga === "string") {
                  Gt = ga;
                } else {
                  Gt = "Thenable";
                }
              }
              switch (_.status) {
                case "pending":
                  return `pending ${Gt}`;
                case "fulfilled":
                  if (D) {
                    var m = pa(_.value, false);
                    return `fulfilled ${Gt} {${zc(m)}}`;
                  } else {
                    return `fulfilled ${Gt} {…}`;
                  }
                case "rejected":
                  if (D) {
                    var d = pa(_.reason, false);
                    return `rejected ${Gt} {${zc(d)}}`;
                  } else {
                    return `rejected ${Gt} {…}`;
                  }
                default:
                  return Gt;
              }
            case "object":
              if (D) {
                var B = Array.from(uk(_)).sort(dX);
                var k = "";
                for (var L = 0; L < B.length; L++) {
                  var S = B[L];
                  if (L > 0) {
                    k += ", ";
                  }
                  k += `${S.toString()}: ${pa(_[S], false)}`;
                  if (k.length > gk) {
                    break;
                  }
                }
                return `{${zc(k)}}`;
              } else {
                return "{…}";
              }
            case "error":
              return zc(String(_));
            case "boolean":
            case "number":
            case "infinity":
            case "nan":
            case "null":
            case "undefined":
              return String(_);
            default:
              try {
                return zc(String(_));
              } catch (Ce) {
                return "unserializable";
              }
          }
        }
        var yX = function _(D) {
          var x = Object.getPrototypeOf(D);
          if (!x) {
            return true;
          }
          var N = Object.getPrototypeOf(x);
          return !N;
        };
        function ope(_) {
          var D = AG(_.displayName, _.type);
          var x = D.formattedDisplayName;
          var N = D.hocDisplayNames;
          var X = D.compiledWithForget;
          return pX(pX({}, _), {}, {
            displayName: x,
            hocDisplayNames: N,
            compiledWithForget: X
          });
        }
        function O_e(_) {
          try {
            return new URL(_).toString();
          } catch (D) {
            return _;
          }
        }
        function wX() {
          var _ = false;
          try {
            localStorage.getItem("test");
            _ = true;
          } catch (D) {}
          return _ && sw();
        }
        function cpe() {
          return sessionStorageGetItem(SESSION_STORAGE_RELOAD_AND_PROFILE_KEY) === "true";
        }
        function spe() {
          return {
            recordChangeDescriptions: sessionStorageGetItem(SESSION_STORAGE_RECORD_CHANGE_DESCRIPTIONS_KEY) === "true",
            recordTimeline: sessionStorageGetItem(SESSION_STORAGE_RECORD_TIMELINE_KEY) === "true"
          };
        }
        function Z_e(_, D) {
          sessionStorageSetItem(SESSION_STORAGE_RELOAD_AND_PROFILE_KEY, "true");
          sessionStorageSetItem(SESSION_STORAGE_RECORD_CHANGE_DESCRIPTIONS_KEY, _ ? "true" : "false");
          sessionStorageSetItem(SESSION_STORAGE_RECORD_TIMELINE_KEY, D ? "true" : "false");
        }
        function BX() {
          sessionStorageRemoveItem(SESSION_STORAGE_RELOAD_AND_PROFILE_KEY);
          sessionStorageRemoveItem(SESSION_STORAGE_RECORD_CHANGE_DESCRIPTIONS_KEY);
          sessionStorageRemoveItem(SESSION_STORAGE_RECORD_TIMELINE_KEY);
        }
        function ow(_, D) {
          var x = Object.keys(_);
          if (Object.getOwnPropertySymbols) {
            var N = Object.getOwnPropertySymbols(_);
            if (D) {
              N = N.filter(function (X) {
                return Object.getOwnPropertyDescriptor(_, X).enumerable;
              });
            }
            x.push.apply(x, N);
          }
          return x;
        }
        function qr(_) {
          for (var D = 1; D < arguments.length; D++) {
            var x = arguments[D] ?? {};
            if (D % 2) {
              ow(Object(x), true).forEach(function (N) {
                au(_, N, x[N]);
              });
            } else if (Object.getOwnPropertyDescriptors) {
              Object.defineProperties(_, Object.getOwnPropertyDescriptors(x));
            } else {
              ow(Object(x)).forEach(function (N) {
                Object.defineProperty(_, N, Object.getOwnPropertyDescriptor(x, N));
              });
            }
          }
          return _;
        }
        function au(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        function pG(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            pG = function D(x) {
              return typeof x;
            };
          } else {
            pG = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return pG(_);
        }
        var Li = {
          inspectable: Symbol("inspectable"),
          inspected: Symbol("inspected"),
          name: Symbol("name"),
          preview_long: Symbol("preview_long"),
          preview_short: Symbol("preview_short"),
          readonly: Symbol("readonly"),
          size: Symbol("size"),
          type: Symbol("type"),
          unserializable: Symbol("unserializable")
        };
        var xp = 2;
        function zA(_, D, x, N, X) {
          N.push(X);
          var ke = {
            inspectable: D,
            type: _,
            preview_long: pa(x, true),
            preview_short: pa(x, false),
            name: typeof x.constructor !== "function" || typeof x.constructor.name !== "string" || x.constructor.name === "Object" ? "" : x.constructor.name
          };
          if (_ === "array" || _ === "typed_array") {
            ke.size = x.length;
          } else if (_ === "object") {
            ke.size = Object.keys(x).length;
          }
          if (_ === "iterator" || _ === "typed_array") {
            ke.readonly = true;
          }
          return ke;
        }
        function El(_, D, x, N, X, ke = 0) {
          var Se = hX(_);
          var ce;
          switch (Se) {
            case "html_element":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: _.tagName,
                type: Se
              };
            case "function":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: typeof _.name === "function" || !_.name ? "function" : _.name,
                type: Se
              };
            case "string":
              ce = X(N);
              if (ce) {
                return _;
              } else if (_.length <= 500) {
                return _;
              } else {
                return _.slice(0, 500) + "...";
              }
            case "bigint":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: _.toString(),
                type: Se
              };
            case "symbol":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: _.toString(),
                type: Se
              };
            case "react_element":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: lG(_) || "Unknown",
                type: Se
              };
            case "array_buffer":
            case "data_view":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: Se === "data_view" ? "DataView" : "ArrayBuffer",
                size: _.byteLength,
                type: Se
              };
            case "array":
              ce = X(N);
              if (ke >= xp && !ce) {
                return zA(Se, true, _, D, N);
              }
              var xe = [];
              for (var Ve = 0; Ve < _.length; Ve++) {
                xe[Ve] = _X(_, Ve, D, x, N.concat([Ve]), X, ce ? 1 : ke + 1);
              }
              return xe;
            case "html_all_collection":
            case "typed_array":
            case "iterator":
              ce = X(N);
              if (ke >= xp && !ce) {
                return zA(Se, true, _, D, N);
              } else {
                var ln = {
                  unserializable: true,
                  type: Se,
                  readonly: true,
                  size: Se === "typed_array" ? _.length : undefined,
                  preview_short: pa(_, false),
                  preview_long: pa(_, true),
                  name: typeof _.constructor !== "function" || typeof _.constructor.name !== "string" || _.constructor.name === "Object" ? "" : _.constructor.name
                };
                Array.from(_).forEach(function (Vn, Gt) {
                  return ln[Gt] = El(Vn, D, x, N.concat([Gt]), X, ce ? 1 : ke + 1);
                });
                x.push(N);
                return ln;
              }
            case "opaque_iterator":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: _[Symbol.toStringTag],
                type: Se
              };
            case "date":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: _.toString(),
                type: Se
              };
            case "regexp":
              D.push(N);
              return {
                inspectable: false,
                preview_short: pa(_, false),
                preview_long: pa(_, true),
                name: _.toString(),
                type: Se
              };
            case "thenable":
              ce = X(N);
              if (ke >= xp && !ce) {
                return {
                  inspectable: _.status === "fulfilled" || _.status === "rejected",
                  preview_short: pa(_, false),
                  preview_long: pa(_, true),
                  name: _.toString(),
                  type: Se
                };
              }
              switch (_.status) {
                case "fulfilled":
                  {
                    var rn = {
                      unserializable: true,
                      type: Se,
                      preview_short: pa(_, false),
                      preview_long: pa(_, true),
                      name: "fulfilled Thenable"
                    };
                    rn.value = El(_.value, D, x, N.concat(["value"]), X, ce ? 1 : ke + 1);
                    x.push(N);
                    return rn;
                  }
                case "rejected":
                  {
                    var En = {
                      unserializable: true,
                      type: Se,
                      preview_short: pa(_, false),
                      preview_long: pa(_, true),
                      name: "rejected Thenable"
                    };
                    En.reason = El(_.reason, D, x, N.concat(["reason"]), X, ce ? 1 : ke + 1);
                    x.push(N);
                    return En;
                  }
                default:
                  D.push(N);
                  return {
                    inspectable: false,
                    preview_short: pa(_, false),
                    preview_long: pa(_, true),
                    name: _.toString(),
                    type: Se
                  };
              }
            case "object":
              ce = X(N);
              if (ke >= xp && !ce) {
                return zA(Se, true, _, D, N);
              } else {
                var Un = {};
                uk(_).forEach(function (Vn) {
                  var Gt = Vn.toString();
                  Un[Gt] = _X(_, Vn, D, x, N.concat([Gt]), X, ce ? 1 : ke + 1);
                });
                return Un;
              }
            case "class_instance":
              {
                ce = X(N);
                if (ke >= xp && !ce) {
                  return zA(Se, true, _, D, N);
                }
                var Wn = {
                  unserializable: true,
                  type: Se,
                  readonly: true,
                  preview_short: pa(_, false),
                  preview_long: pa(_, true),
                  name: typeof _.constructor !== "function" || typeof _.constructor.name !== "string" ? "" : _.constructor.name
                };
                uk(_).forEach(function (Vn) {
                  var Gt = Vn.toString();
                  Wn[Gt] = El(_[Vn], D, x, N.concat([Gt]), X, ce ? 1 : ke + 1);
                });
                x.push(N);
                return Wn;
              }
            case "error":
              {
                ce = X(N);
                if (ke >= xp && !ce) {
                  return zA(Se, true, _, D, N);
                }
                var Ct = {
                  unserializable: true,
                  type: Se,
                  readonly: true,
                  preview_short: pa(_, false),
                  preview_long: pa(_, true),
                  name: _.name
                };
                Ct.message = El(_.message, D, x, N.concat(["message"]), X, ce ? 1 : ke + 1);
                Ct.stack = El(_.stack, D, x, N.concat(["stack"]), X, ce ? 1 : ke + 1);
                if ("cause" in _) {
                  Ct.cause = El(_.cause, D, x, N.concat(["cause"]), X, ce ? 1 : ke + 1);
                }
                uk(_).forEach(function (Vn) {
                  var Gt = Vn.toString();
                  Ct[Gt] = El(_[Vn], D, x, N.concat([Gt]), X, ce ? 1 : ke + 1);
                });
                x.push(N);
                return Ct;
              }
            case "infinity":
            case "nan":
            case "undefined":
              D.push(N);
              return {
                type: Se
              };
            default:
              return _;
          }
        }
        function _X(_, D, x, N, X, ke, Se = 0) {
          try {
            return El(_[D], x, N, X, ke, Se);
          } catch (xe) {
            var ce = "";
            if (pG(xe) === "object" && xe !== null && typeof xe.stack === "string") {
              ce = xe.stack;
            } else if (typeof xe === "string") {
              ce = xe;
            }
            x.push(X);
            return {
              inspectable: false,
              preview_short: "[Exception]",
              preview_long: ce ? "[Exception: " + ce + "]" : "[Exception]",
              name: ce,
              type: "unknown"
            };
          }
        }
        function mG(_, D, x, N) {
          var X = getInObject(_, x);
          if (X != null) {
            if (!X[Li.unserializable]) {
              delete X[Li.inspectable];
              delete X[Li.inspected];
              delete X[Li.name];
              delete X[Li.preview_long];
              delete X[Li.preview_short];
              delete X[Li.readonly];
              delete X[Li.size];
              delete X[Li.type];
            }
          }
          if (N !== null && D.unserializable.length > 0) {
            var ke = D.unserializable[0];
            var Se = ke.length === x.length;
            for (var ce = 0; ce < x.length; ce++) {
              if (x[ce] !== ke[ce]) {
                Se = false;
                break;
              }
            }
            if (Se) {
              CX(N, N);
            }
          }
          setInObject(_, x, N);
        }
        function iu(_, D, x) {
          D.forEach(function (N) {
            var X = N.length;
            var ke = N[X - 1];
            var Se = getInObject(_, N.slice(0, X - 1));
            if (!Se || !Se.hasOwnProperty(ke)) {
              return;
            }
            var ce = Se[ke];
            if (!ce) {
              return;
            } else if (ce.type === "infinity") {
              Se[ke] = Infinity;
            } else if (ce.type === "nan") {
              Se[ke] = NaN;
            } else if (ce.type === "undefined") {
              Se[ke] = undefined;
            } else {
              var xe = {
                [Li.inspectable]: !!ce.inspectable,
                [Li.inspected]: false,
                [Li.name]: ce.name,
                [Li.preview_long]: ce.preview_long,
                [Li.preview_short]: ce.preview_short,
                [Li.size]: ce.size,
                [Li.readonly]: !!ce.readonly,
                [Li.type]: ce.type
              };
              Se[ke] = xe;
            }
          });
          x.forEach(function (N) {
            var X = N.length;
            var ke = N[X - 1];
            var Se = getInObject(_, N.slice(0, X - 1));
            if (!Se || !Se.hasOwnProperty(ke)) {
              return;
            }
            var ce = Se[ke];
            var xe = qr({}, ce);
            CX(xe, ce);
            Se[ke] = xe;
          });
          return _;
        }
        function CX(_, D) {
          var x;
          Object.defineProperties(_, (x = {}, au(x, Li.inspected, {
            configurable: true,
            enumerable: false,
            value: !!D.inspected
          }), au(x, Li.name, {
            configurable: true,
            enumerable: false,
            value: D.name
          }), au(x, Li.preview_long, {
            configurable: true,
            enumerable: false,
            value: D.preview_long
          }), au(x, Li.preview_short, {
            configurable: true,
            enumerable: false,
            value: D.preview_short
          }), au(x, Li.size, {
            configurable: true,
            enumerable: false,
            value: D.size
          }), au(x, Li.readonly, {
            configurable: true,
            enumerable: false,
            value: !!D.readonly
          }), au(x, Li.type, {
            configurable: true,
            enumerable: false,
            value: D.type
          }), au(x, Li.unserializable, {
            configurable: true,
            enumerable: false,
            value: !!D.unserializable
          }), x));
          delete _.inspected;
          delete _.name;
          delete _.preview_long;
          delete _.preview_short;
          delete _.size;
          delete _.readonly;
          delete _.type;
          delete _.unserializable;
        }
        var kX = Array.isArray;
        function Ape(_) {
          return kX(_);
        }
        let vp = Ape;
        function Kb(_) {
          var D = Error.prepareStackTrace;
          Error.prepareStackTrace = undefined;
          var x = _.stack;
          Error.prepareStackTrace = D;
          return bk(x);
        }
        function bk(_) {
          if (_.startsWith(`Error: react-stack-top-frame
`)) {
            _ = _.slice(29);
          }
          var D = _.indexOf(`
`);
          if (D !== -1) {
            _ = _.slice(D + 1);
          }
          D = _.indexOf("react_stack_bottom_frame");
          if (D === -1) {
            D = _.indexOf("react-stack-bottom-frame");
          }
          if (D !== -1) {
            D = _.lastIndexOf(`
`, D);
          }
          if (D !== -1) {
            _ = _.slice(0, D);
          } else {
            return "";
          }
          return _;
        }
        function EX(_, D) {
          var x;
          if (typeof Symbol === "undefined" || _[Symbol.iterator] == null) {
            if (Array.isArray(_) || (x = QX(_)) || D && _ && typeof _.length === "number") {
              if (x) {
                _ = x;
              }
              var N = 0;
              var X = function xe() {};
              return {
                s: X,
                n: function xe() {
                  if (N >= _.length) {
                    return {
                      done: true
                    };
                  }
                  return {
                    done: false,
                    value: _[N++]
                  };
                },
                e: function xe(Ve) {
                  throw Ve;
                },
                f: X
              };
            }
            throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
          }
          var ke = true;
          var Se = false;
          var ce;
          return {
            s: function xe() {
              x = _[Symbol.iterator]();
            },
            n: function xe() {
              var Ve = x.next();
              ke = Ve.done;
              return Ve;
            },
            e: function xe(Ve) {
              Se = true;
              ce = Ve;
            },
            f: function xe() {
              try {
                if (!ke && x.return != null) {
                  x.return();
                }
              } finally {
                if (Se) {
                  throw ce;
                }
              }
            }
          };
        }
        function lpe(_, D) {
          return xX(_) || Ql(_, D) || QX(_, D) || J_e();
        }
        function J_e() {
          throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function QX(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return IX(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return IX(_, D);
          }
        }
        function IX(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function Ql(_, D) {
          if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(_))) {
            return;
          }
          var x = [];
          var N = true;
          var X = false;
          var ke = undefined;
          try {
            for (var Se = _[Symbol.iterator](), ce; !(N = (ce = Se.next()).done); N = true) {
              x.push(ce.value);
              if (D && x.length === D) {
                break;
              }
            }
          } catch (xe) {
            X = true;
            ke = xe;
          } finally {
            try {
              if (!N && Se.return != null) {
                Se.return();
              }
            } finally {
              if (X) {
                throw ke;
              }
            }
          }
          return x;
        }
        function xX(_) {
          if (Array.isArray(_)) {
            return _;
          }
        }
        function cw(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            cw = function D(x) {
              return typeof x;
            };
          } else {
            cw = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return cw(_);
        }
        function ppe(_, D) {
          var x = Object.keys(_);
          if (Object.getOwnPropertySymbols) {
            var N = Object.getOwnPropertySymbols(_);
            if (D) {
              N = N.filter(function (X) {
                return Object.getOwnPropertyDescriptor(_, X).enumerable;
              });
            }
            x.push.apply(x, N);
          }
          return x;
        }
        function fk(_) {
          for (var D = 1; D < arguments.length; D++) {
            var x = arguments[D] ?? {};
            if (D % 2) {
              ppe(Object(x), true).forEach(function (N) {
                cs(_, N, x[N]);
              });
            } else if (Object.getOwnPropertyDescriptors) {
              Object.defineProperties(_, Object.getOwnPropertyDescriptors(x));
            } else {
              ppe(Object(x)).forEach(function (N) {
                Object.defineProperty(_, N, Object.getOwnPropertyDescriptor(x, N));
              });
            }
          }
          return _;
        }
        function cs(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        var mpe = "999.9.9";
        function $s(_) {
          if (_ == null || _ === "") {
            return false;
          }
          return AA(_, mpe);
        }
        function ru(_, D, x = []) {
          if (_ !== null) {
            var N = [];
            var X = [];
            var ke = El(_, N, X, x, D);
            return {
              data: ke,
              cleaned: N,
              unserializable: X
            };
          } else {
            return null;
          }
        }
        function Dp(_, D, x = 0) {
          var N = D[x];
          var X = vp(_) ? _.slice() : fk({}, _);
          if (x + 1 === D.length) {
            if (vp(X)) {
              X.splice(N, 1);
            } else {
              delete X[N];
            }
          } else {
            X[N] = Dp(_[N], D, x + 1);
          }
          return X;
        }
        function ou(_, D, x, N = 0) {
          var X = D[N];
          var ke = vp(_) ? _.slice() : fk({}, _);
          if (N + 1 === D.length) {
            var Se = x[N];
            ke[Se] = ke[X];
            if (vp(ke)) {
              ke.splice(X, 1);
            } else {
              delete ke[X];
            }
          } else {
            ke[X] = ou(_[X], D, x, N + 1);
          }
          return ke;
        }
        function Fp(_, D, x, N = 0) {
          if (N >= D.length) {
            return x;
          }
          var X = D[N];
          var ke = vp(_) ? _.slice() : fk({}, _);
          ke[X] = Fp(_[X], D, x, N + 1);
          return ke;
        }
        function vX(_) {
          var D = null;
          var x = null;
          var N = _.current;
          if (N != null) {
            var X = N.stateNode;
            if (X != null) {
              D = X.effectDuration ?? null;
              x = X.passiveEffectDuration ?? null;
            }
          }
          return {
            effectDuration: D,
            passiveEffectDuration: x
          };
        }
        function uG(_) {
          if (_ === undefined) {
            return "undefined";
          }
          if (typeof _ === "function") {
            return _.toString();
          }
          var D = new Set();
          return JSON.stringify(_, function (x, N) {
            if (cw(N) === "object" && N !== null) {
              if (D.has(N)) {
                return;
              }
              D.add(N);
            }
            if (typeof N === "bigint") {
              return N.toString() + "n";
            }
            return N;
          }, 2);
        }
        function Il(_) {
          try {
            return String(_);
          } catch (D) {
            if (cw(_) === "object") {
              return "[object Object]";
            }
            throw D;
          }
        }
        function DX(_) {
          for (var D = arguments.length, x = new Array(D > 1 ? D - 1 : 0), N = 1; N < D; N++) {
            x[N - 1] = arguments[N];
          }
          var X = x.slice();
          var ke = Il(_);
          if (typeof _ === "string") {
            if (X.length) {
              var Se = /(%?)(%([jds]))/g;
              ke = ke.replace(Se, function (xe, Ve, ln, rn) {
                var En = X.shift();
                switch (rn) {
                  case "s":
                    En += "";
                    break;
                  case "d":
                  case "i":
                    En = parseInt(En, 10).toString();
                    break;
                  case "f":
                    En = parseFloat(En).toString();
                    break;
                }
                if (!Ve) {
                  return En;
                }
                X.unshift(En);
                return xe;
              });
            }
          }
          if (X.length) {
            for (var ce = 0; ce < X.length; ce++) {
              ke += " " + Il(X[ce]);
            }
          }
          ke = ke.replace(/%{2,2}/g, "%");
          return String(ke);
        }
        function sw() {
          return !!window.document && !!window.document.featurePolicy && !!window.document.featurePolicy.allowsFeature("sync-xhr");
        }
        function Aw(_ = "", D = "") {
          return we(_, D) === 1;
        }
        function AA(_ = "", D = "") {
          return we(_, D) > -1;
        }
        var Pb = function _() {
          return window.document == null;
        };
        function FX(_) {
          if (_.indexOf(":") === -1) {
            return null;
          }
          var D = _.replace(/^\(+/, "").replace(/\)+$/, "");
          var x = /(at )?(.+?)(?::(\d+))?(?::(\d+))?$/.exec(D);
          if (x == null) {
            return null;
          }
          var N = lpe(x, 5);
          var X = N[2];
          var ke = N[3];
          var Se = N[4];
          return {
            sourceURL: X,
            line: ke,
            column: Se
          };
        }
        var hk = /^\s*at .*(\S+:\d+|\(native\))/m;
        function upe(_) {
          var D = _.split(`
`);
          var x = EX(D);
          var N;
          try {
            for (x.s(); !(N = x.n()).done;) {
              var X = N.value;
              var ke = X.trim();
              var Se = ke.match(/ (\(.+\)$)/);
              var ce = Se ? Se[1] : ke;
              var xe = FX(ce);
              if (xe == null) {
                continue;
              }
              var {
                sourceURL: Ve,
                line: ln
              } = xe;
              var rn = ln === undefined ? "1" : ln;
              var En = xe.column;
              var Un = En === undefined ? "1" : En;
              return {
                sourceURL: Ve,
                line: parseInt(rn, 10),
                column: parseInt(Un, 10)
              };
            }
          } catch (Wn) {
            x.e(Wn);
          } finally {
            x.f();
          }
          return null;
        }
        function dG(_) {
          var D = _.split(`
`);
          var x = EX(D);
          var N;
          try {
            for (x.s(); !(N = x.n()).done;) {
              var X = N.value;
              var ke = X.trim();
              var Se = ke.replace(/((.*".+"[^@]*)?[^@]*)(?:@)/, "");
              var ce = FX(Se);
              if (ce == null) {
                continue;
              }
              var {
                sourceURL: xe,
                line: Ve
              } = ce;
              var ln = Ve === undefined ? "1" : Ve;
              var rn = ce.column;
              var En = rn === undefined ? "1" : rn;
              return {
                sourceURL: xe,
                line: parseInt(ln, 10),
                column: parseInt(En, 10)
              };
            }
          } catch (Un) {
            x.e(Un);
          } finally {
            x.f();
          }
          return null;
        }
        function gG(_) {
          if (_.match(hk)) {
            return upe(_);
          }
          return dG(_);
        }
        var lw = null;
        function $X(_, D) {
          var x = null;
          for (var N = 0; N < D.length; N++) {
            var X = D[N];
            var ke = X.getFunctionName();
            if (ke != null && (ke.includes("react_stack_bottom_frame") || ke.includes("react-stack-bottom-frame"))) {
              lw = x;
              break;
            } else {
              var Se = X.getScriptNameOrSourceURL();
              var ce = typeof X.getEnclosingLineNumber === "function" ? X.getEnclosingLineNumber() : X.getLineNumber();
              var xe = typeof X.getEnclosingColumnNumber === "function" ? X.getEnclosingColumnNumber() : X.getColumnNumber();
              if (!Se || !ce || !xe) {
                continue;
              }
              x = {
                sourceURL: Se,
                line: ce,
                column: xe
              };
            }
          }
          var Ve = _.name || "Error";
          var ln = _.message || "";
          var rn = Ve + ": " + ln;
          for (var En = 0; En < D.length; En++) {
            rn += `
    at ${D[En].toString()}`;
          }
          return rn;
        }
        function NX(_) {
          lw = null;
          var D = Error.prepareStackTrace;
          Error.prepareStackTrace = $X;
          var x;
          try {
            x = _.stack;
          } catch (X) {
            Error.prepareStackTrace = undefined;
            x = _.stack;
          } finally {
            Error.prepareStackTrace = D;
          }
          if (lw !== null) {
            return lw;
          }
          if (x == null) {
            return null;
          }
          var N = bk(x);
          return gG(N);
        }
        function pw(_) {
          return Math.round(_ * 1000) / 1000;
        }
        function GX(_, D) {
          return bpe(_) || gpe(_, D) || dpe(_, D) || lA();
        }
        function lA() {
          throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function dpe(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return Ns(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return Ns(_, D);
          }
        }
        function Ns(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function gpe(_, D) {
          if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(_))) {
            return;
          }
          var x = [];
          var N = true;
          var X = false;
          var ke = undefined;
          try {
            for (var Se = _[Symbol.iterator](), ce; !(N = (ce = Se.next()).done); N = true) {
              x.push(ce.value);
              if (D && x.length === D) {
                break;
              }
            }
          } catch (xe) {
            X = true;
            ke = xe;
          } finally {
            try {
              if (!N && Se.return != null) {
                Se.return();
              }
            } finally {
              if (X) {
                throw ke;
              }
            }
          }
          return x;
        }
        function bpe(_) {
          if (Array.isArray(_)) {
            return _;
          }
        }
        function fpe(_) {
          if (!_.ownerDocument) {
            return null;
          }
          return _.ownerDocument.defaultView;
        }
        function cu(_) {
          var D = fpe(_);
          if (D) {
            return D.frameElement;
          }
          return null;
        }
        function hpe(_) {
          var D = LX(_);
          return bG([_.getBoundingClientRect(), {
            top: D.borderTop,
            left: D.borderLeft,
            bottom: D.borderBottom,
            right: D.borderRight,
            width: 0,
            height: 0
          }]);
        }
        function bG(_) {
          return _.reduce(function (D, x) {
            if (D == null) {
              return x;
            }
            return {
              top: D.top + x.top,
              left: D.left + x.left,
              width: D.width,
              height: D.height,
              bottom: D.bottom + x.bottom,
              right: D.right + x.right
            };
          });
        }
        function vd(_, D) {
          var x = cu(_);
          if (x && x !== D) {
            var N = [_.getBoundingClientRect()];
            var X = x;
            var ke = false;
            while (X) {
              var Se = hpe(X);
              N.push(Se);
              X = cu(X);
              if (ke) {
                break;
              }
              if (X && fpe(X) === D) {
                ke = true;
              }
            }
            return bG(N);
          } else {
            return _.getBoundingClientRect();
          }
        }
        function LX(_) {
          var D = window.getComputedStyle(_);
          return {
            borderLeft: parseInt(D.borderLeftWidth, 10),
            borderRight: parseInt(D.borderRightWidth, 10),
            borderTop: parseInt(D.borderTopWidth, 10),
            borderBottom: parseInt(D.borderBottomWidth, 10),
            marginLeft: parseInt(D.marginLeft, 10),
            marginRight: parseInt(D.marginRight, 10),
            marginTop: parseInt(D.marginTop, 10),
            marginBottom: parseInt(D.marginBottom, 10),
            paddingLeft: parseInt(D.paddingLeft, 10),
            paddingRight: parseInt(D.paddingRight, 10),
            paddingTop: parseInt(D.paddingTop, 10),
            paddingBottom: parseInt(D.paddingBottom, 10)
          };
        }
        function ype(_) {
          if (!_) {
            return {
              baseComponentName: "",
              hocNames: []
            };
          }
          var D = /([A-Z][a-zA-Z0-9]*?)\((.*)\)/g;
          var x = [];
          var N = _;
          var X;
          while ((X = D.exec(N)) != null) {
            if (Array.isArray(X)) {
              var ke = X;
              var Se = GX(ke, 3);
              var ce = Se[1];
              var xe = Se[2];
              x.push(ce);
              N = xe;
            }
          }
          return {
            baseComponentName: N,
            hocNames: x
          };
        }
        function fG(_, D) {
          if (!(_ instanceof D)) {
            throw new TypeError("Cannot call a class as a function");
          }
        }
        function MX(_, D) {
          for (var x = 0; x < D.length; x++) {
            var N = D[x];
            N.enumerable = N.enumerable || false;
            N.configurable = true;
            if ("value" in N) {
              N.writable = true;
            }
            Object.defineProperty(_, N.key, N);
          }
        }
        function yk(_, D, x) {
          if (D) {
            MX(_.prototype, D);
          }
          if (x) {
            MX(_, x);
          }
          return _;
        }
        var $p = Object.assign;
        var K_e = function () {
          function _(D, x) {
            fG(this, _);
            this.node = D.createElement("div");
            this.border = D.createElement("div");
            this.padding = D.createElement("div");
            this.content = D.createElement("div");
            this.border.style.borderColor = su.border;
            this.padding.style.borderColor = su.padding;
            this.content.style.backgroundColor = su.background;
            $p(this.node.style, {
              borderColor: su.margin,
              pointerEvents: "none",
              position: "fixed"
            });
            this.node.style.zIndex = "10000000";
            this.node.appendChild(this.border);
            this.border.appendChild(this.padding);
            this.padding.appendChild(this.content);
            x.appendChild(this.node);
          }
          return yk(_, [{
            key: "remove",
            value: function D() {
              if (this.node.parentNode) {
                this.node.parentNode.removeChild(this.node);
              }
            }
          }, {
            key: "update",
            value: function D(x, N) {
              hG(N, "margin", this.node);
              hG(N, "border", this.border);
              hG(N, "padding", this.padding);
              $p(this.content.style, {
                height: x.height - N.borderTop - N.borderBottom - N.paddingTop - N.paddingBottom + "px",
                width: x.width - N.borderLeft - N.borderRight - N.paddingLeft - N.paddingRight + "px"
              });
              $p(this.node.style, {
                top: x.top - N.marginTop + "px",
                left: x.left - N.marginLeft + "px"
              });
            }
          }]);
        }();
        var P_e = function () {
          function _(D, x) {
            fG(this, _);
            this.tip = D.createElement("div");
            $p(this.tip.style, {
              display: "flex",
              flexFlow: "row nowrap",
              backgroundColor: "#333740",
              borderRadius: "2px",
              fontFamily: "\"SFMono-Regular\", Consolas, \"Liberation Mono\", Menlo, Courier, monospace",
              fontWeight: "bold",
              padding: "3px 5px",
              pointerEvents: "none",
              position: "fixed",
              fontSize: "12px",
              whiteSpace: "nowrap"
            });
            this.nameSpan = D.createElement("span");
            this.tip.appendChild(this.nameSpan);
            $p(this.nameSpan.style, {
              color: "#ee78e6",
              borderRight: "1px solid #aaaaaa",
              paddingRight: "0.5rem",
              marginRight: "0.5rem"
            });
            this.dimSpan = D.createElement("span");
            this.tip.appendChild(this.dimSpan);
            $p(this.dimSpan.style, {
              color: "#d7d7d7"
            });
            this.tip.style.zIndex = "10000000";
            x.appendChild(this.tip);
          }
          return yk(_, [{
            key: "remove",
            value: function D() {
              if (this.tip.parentNode) {
                this.tip.parentNode.removeChild(this.tip);
              }
            }
          }, {
            key: "updateText",
            value: function D(x, N, X) {
              this.nameSpan.textContent = x;
              this.dimSpan.textContent = Math.round(N) + "px × " + Math.round(X) + "px";
            }
          }, {
            key: "updatePosition",
            value: function D(x, N) {
              var X = this.tip.getBoundingClientRect();
              var ke = wpe(x, N, {
                width: X.width,
                height: X.height
              });
              $p(this.tip.style, ke.style);
            }
          }]);
        }();
        var T_e = function () {
          function _(D) {
            fG(this, _);
            var x = window.__REACT_DEVTOOLS_TARGET_WINDOW__ || window;
            this.window = x;
            var N = window.__REACT_DEVTOOLS_TARGET_WINDOW__ || window;
            this.tipBoundsWindow = N;
            var X = x.document;
            this.container = X.createElement("div");
            this.container.style.zIndex = "10000000";
            this.tip = new P_e(X, this.container);
            this.rects = [];
            this.agent = D;
            X.body.appendChild(this.container);
          }
          return yk(_, [{
            key: "remove",
            value: function D() {
              this.tip.remove();
              this.rects.forEach(function (x) {
                x.remove();
              });
              this.rects.length = 0;
              if (this.container.parentNode) {
                this.container.parentNode.removeChild(this.container);
              }
            }
          }, {
            key: "inspect",
            value: function D(x, N) {
              var X = this;
              var ke = x.filter(function (rn) {
                return rn.nodeType === Node.ELEMENT_NODE;
              });
              while (this.rects.length > ke.length) {
                var Se = this.rects.pop();
                Se.remove();
              }
              if (ke.length === 0) {
                return;
              }
              while (this.rects.length < ke.length) {
                this.rects.push(new K_e(this.window.document, this.container));
              }
              var ce = {
                top: Number.POSITIVE_INFINITY,
                right: Number.NEGATIVE_INFINITY,
                bottom: Number.NEGATIVE_INFINITY,
                left: Number.POSITIVE_INFINITY
              };
              ke.forEach(function (rn, En) {
                var Un = vd(rn, X.window);
                var Wn = LX(rn);
                ce.top = Math.min(ce.top, Un.top - Wn.marginTop);
                ce.right = Math.max(ce.right, Un.left + Un.width + Wn.marginRight);
                ce.bottom = Math.max(ce.bottom, Un.top + Un.height + Wn.marginBottom);
                ce.left = Math.min(ce.left, Un.left - Wn.marginLeft);
                var Ct = X.rects[En];
                Ct.update(Un, Wn);
              });
              if (!N) {
                N = ke[0].nodeName.toLowerCase();
                var xe = ke[0];
                var Ve = this.agent.getComponentNameForHostInstance(xe);
                if (Ve) {
                  N += " (in " + Ve + ")";
                }
              }
              this.tip.updateText(N, ce.right - ce.left, ce.bottom - ce.top);
              var ln = vd(this.tipBoundsWindow.document.documentElement, this.window);
              this.tip.updatePosition({
                top: ce.top,
                left: ce.left,
                height: ce.bottom - ce.top,
                width: ce.right - ce.left
              }, {
                top: ln.top + this.tipBoundsWindow.scrollY,
                left: ln.left + this.tipBoundsWindow.scrollX,
                height: this.tipBoundsWindow.innerHeight,
                width: this.tipBoundsWindow.innerWidth
              });
            }
          }]);
        }();
        function wpe(_, D, x) {
          var N = Math.max(x.height, 20);
          var X = Math.max(x.width, 60);
          var ke = 5;
          var Se;
          if (_.top + _.height + N <= D.top + D.height) {
            if (_.top + _.height < D.top + 0) {
              Se = D.top + ke;
            } else {
              Se = _.top + _.height + ke;
            }
          } else if (_.top - N <= D.top + D.height) {
            if (_.top - N - ke < D.top + ke) {
              Se = D.top + ke;
            } else {
              Se = _.top - N - ke;
            }
          } else {
            Se = D.top + D.height - N - ke;
          }
          var ce = _.left + ke;
          if (_.left < D.left) {
            ce = D.left + ke;
          }
          if (_.left + X > D.left + D.width) {
            ce = D.left + D.width - X - ke;
          }
          Se += "px";
          ce += "px";
          return {
            style: {
              top: Se,
              left: ce
            }
          };
        }
        function hG(_, D, x) {
          $p(x.style, {
            borderTopWidth: _[D + "Top"] + "px",
            borderLeftWidth: _[D + "Left"] + "px",
            borderRightWidth: _[D + "Right"] + "px",
            borderBottomWidth: _[D + "Bottom"] + "px",
            borderStyle: "solid"
          });
        }
        var su = {
          background: "rgba(120, 170, 210, 0.7)",
          padding: "rgba(77, 200, 0, 0.3)",
          margin: "rgba(255, 155, 0, 0.3)",
          border: "rgba(255, 200, 50, 0.3)"
        };
        var yG = 2000;
        var wk = null;
        var Tb = null;
        function Bpe(_) {
          _.emit("hideNativeHighlight");
        }
        function _pe() {
          wk = null;
          if (Tb !== null) {
            Tb.remove();
            Tb = null;
          }
        }
        function Wb(_) {
          if (Pb()) {
            return Bpe(_);
          } else {
            return _pe();
          }
        }
        function Cpe(_, D) {
          D.emit("showNativeHighlight", _);
        }
        function Bk(_, D, x, N) {
          if (wk !== null) {
            clearTimeout(wk);
          }
          if (Tb === null) {
            Tb = new T_e(x);
          }
          Tb.inspect(_, D);
          if (N) {
            wk = setTimeout(function () {
              return Wb(x);
            }, yG);
          }
        }
        function qX(_, D, x, N) {
          if (Pb()) {
            return Cpe(_, x);
          } else {
            return Bk(_, D, x, N);
          }
        }
        var _k = new Set();
        function Ji(_, D) {
          _.addListener("clearHostInstanceHighlight", Se);
          _.addListener("highlightHostInstance", ce);
          _.addListener("shutdown", X);
          _.addListener("startInspectingHost", x);
          _.addListener("stopInspectingHost", X);
          function x() {
            N(window);
          }
          function N(Vn) {
            if (Vn && typeof Vn.addEventListener === "function") {
              Vn.addEventListener("click", xe, true);
              Vn.addEventListener("mousedown", Ve, true);
              Vn.addEventListener("mouseover", Ve, true);
              Vn.addEventListener("mouseup", Ve, true);
              Vn.addEventListener("pointerdown", ln, true);
              Vn.addEventListener("pointermove", En, true);
              Vn.addEventListener("pointerup", Un, true);
            } else {
              D.emit("startInspectingNative");
            }
          }
          function X() {
            Wb(D);
            ke(window);
            _k.forEach(function (Vn) {
              try {
                ke(Vn.contentWindow);
              } catch (Gt) {}
            });
            _k = new Set();
          }
          function ke(Vn) {
            if (Vn && typeof Vn.removeEventListener === "function") {
              Vn.removeEventListener("click", xe, true);
              Vn.removeEventListener("mousedown", Ve, true);
              Vn.removeEventListener("mouseover", Ve, true);
              Vn.removeEventListener("mouseup", Ve, true);
              Vn.removeEventListener("pointerdown", ln, true);
              Vn.removeEventListener("pointermove", En, true);
              Vn.removeEventListener("pointerup", Un, true);
            } else {
              D.emit("stopInspectingNative");
            }
          }
          function Se() {
            Wb(D);
          }
          function ce(Vn) {
            var {
              displayName: Gt,
              hideAfterTimeout: ga,
              id: m,
              openBuiltinElementsPanel: d,
              rendererID: B,
              scrollIntoView: k
            } = Vn;
            var L = D.rendererInterfaces[B];
            if (L == null) {
              console.warn(`Invalid renderer id "${B}" for element "${m}"`);
              Wb(D);
              return;
            }
            if (!L.hasElementWithId(m)) {
              Wb(D);
              return;
            }
            var S = L.findHostInstancesForElementID(m);
            if (S != null && S[0] != null) {
              var Ce = S[0];
              if (k && typeof Ce.scrollIntoView === "function") {
                Ce.scrollIntoView({
                  block: "nearest",
                  inline: "nearest"
                });
              }
              qX(S, Gt, D, ga);
              if (d) {
                window.__REACT_DEVTOOLS_GLOBAL_HOOK__.$0 = Ce;
                _.send("syncSelectionToBuiltinElementsPanel");
              }
            } else {
              Wb(D);
            }
          }
          function xe(Vn) {
            Vn.preventDefault();
            Vn.stopPropagation();
            X();
            _.send("stopInspectingHost", true);
          }
          function Ve(Vn) {
            Vn.preventDefault();
            Vn.stopPropagation();
          }
          function ln(Vn) {
            Vn.preventDefault();
            Vn.stopPropagation();
            Wn(Ct(Vn));
          }
          var rn = null;
          function En(Vn) {
            Vn.preventDefault();
            Vn.stopPropagation();
            var Gt = Ct(Vn);
            if (rn === Gt) {
              return;
            }
            rn = Gt;
            if (Gt.tagName === "IFRAME") {
              var ga = Gt;
              try {
                if (!_k.has(ga)) {
                  var m = ga.contentWindow;
                  N(m);
                  _k.add(ga);
                }
              } catch (d) {}
            }
            qX([Gt], null, D, false);
            Wn(Gt);
          }
          function Un(Vn) {
            Vn.preventDefault();
            Vn.stopPropagation();
          }
          var Wn = function Vn(Gt) {
            var ga = D.getIDForHostInstance(Gt);
            if (ga !== null) {
              _.send("selectElement", ga);
            }
          };
          function Ct(Vn) {
            if (Vn.composed) {
              return Vn.composedPath()[0];
            }
            return Vn.target;
          }
        }
        function wG(_) {
          return V_e(_) || X_e(_) || kpe(_) || W_e();
        }
        function W_e() {
          throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function kpe(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return jX(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return jX(_, D);
          }
        }
        function X_e(_) {
          if (typeof Symbol !== "undefined" && Symbol.iterator in Object(_)) {
            return Array.from(_);
          }
        }
        function V_e(_) {
          if (Array.isArray(_)) {
            return jX(_);
          }
        }
        function jX(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        var Epe = ["#37afa9", "#63b19e", "#80b393", "#97b488", "#abb67d", "#beb771", "#cfb965", "#dfba57", "#efbb49", "#febc38"];
        var po = null;
        function Au(_, D) {
          var x = [];
          Ipe(_, function (X) {
            var {
              color: ke,
              node: Se
            } = X;
            x.push({
              node: Se,
              color: ke
            });
          });
          D.emit("drawTraceUpdates", x);
          var N = Ck(_);
          D.emit("drawGroupedTraceUpdatesWithNames", N);
        }
        function Qpe(_) {
          if (po === null) {
            $pe();
          }
          var D = window.devicePixelRatio || 1;
          var x = po;
          x.width = window.innerWidth * D;
          x.height = window.innerHeight * D;
          x.style.width = `${window.innerWidth}px`;
          x.style.height = `${window.innerHeight}px`;
          var N = x.getContext("2d");
          N.scale(D, D);
          N.clearRect(0, 0, x.width / D, x.height / D);
          var X = Ck(_);
          X.forEach(function (ke) {
            Xb(N, ke);
            UX(N, ke);
          });
          if (po !== null) {
            if (_.size === 0 && po.matches(":popover-open")) {
              po.hidePopover();
              return;
            }
            if (po.matches(":popover-open")) {
              po.hidePopover();
            }
            po.showPopover();
          }
        }
        function Ck(_) {
          var D = new Map();
          Ipe(_, function (x) {
            var N;
            var X = x.rect;
            var ke = x.color;
            var Se = x.displayName;
            var ce = x.count;
            if (!X) {
              return;
            }
            var xe = `${X.left},${X.top}`;
            if (!D.has(xe)) {
              D.set(xe, []);
            }
            if ((N = D.get(xe)) !== null && N !== undefined) {
              N.push({
                rect: X,
                color: ke,
                displayName: Se,
                count: ce
              });
            }
          });
          return Array.from(D.values()).sort(function (x, N) {
            var X = Math.max.apply(Math, wG(x.map(function (Se) {
              return Se.count;
            })));
            var ke = Math.max.apply(Math, wG(N.map(function (Se) {
              return Se.count;
            })));
            return X - ke;
          });
        }
        function Xb(_, D) {
          D.forEach(function (x) {
            var {
              color: N,
              rect: X
            } = x;
            _.beginPath();
            _.strokeStyle = N;
            _.rect(X.left, X.top, X.width - 1, X.height - 1);
            _.stroke();
          });
        }
        function UX(_, D) {
          var x = D.map(function (N) {
            var {
              displayName: X,
              count: ke
            } = N;
            if (X) {
              return `${X}${ke > 1 ? ` x${ke}` : ""}`;
            } else {
              return "";
            }
          }).filter(Boolean).join(", ");
          if (x) {
            xpe(_, D[0].rect, x, D[0].color);
          }
        }
        function SX(_, D) {
          if (Pb()) {
            return Au(_, D);
          } else {
            return Qpe(_);
          }
        }
        function Ipe(_, D) {
          _.forEach(function (x, N) {
            var X = Math.min(Epe.length - 1, x.count - 1);
            var ke = Epe[X];
            D({
              color: ke,
              node: N,
              count: x.count,
              displayName: x.displayName,
              expirationTime: x.expirationTime,
              lastMeasuredAt: x.lastMeasuredAt,
              rect: x.rect
            });
          });
        }
        function xpe(_, D, x, N) {
          var {
            left: X,
            top: ke
          } = D;
          _.font = "10px monospace";
          _.textBaseline = "middle";
          _.textAlign = "center";
          var Se = 2;
          var ce = 14;
          var xe = _.measureText(x);
          var Ve = xe.width + Se * 2;
          var ln = ce;
          var rn = X;
          var En = ke - ln;
          _.fillStyle = N;
          _.fillRect(rn, En, Ve, ln);
          _.fillStyle = "#000000";
          _.fillText(x, rn + Ve / 2, En + ln / 2);
        }
        function vpe(_) {
          _.emit("disableTraceUpdates");
        }
        function Dpe() {
          if (po !== null) {
            if (po.matches(":popover-open")) {
              po.hidePopover();
            }
            if (po.parentNode != null) {
              po.parentNode.removeChild(po);
            }
            po = null;
          }
        }
        function Fpe(_) {
          if (Pb()) {
            return vpe(_);
          } else {
            return Dpe();
          }
        }
        function $pe() {
          po = window.document.createElement("canvas");
          po.setAttribute("popover", "manual");
          po.style.cssText = `
    xx-background-color: red;
    xx-opacity: 0.5;
    bottom: 0;
    left: 0;
    pointer-events: none;
    position: fixed;
    right: 0;
    top: 0;
    background-color: transparent;
    outline: none;
    box-shadow: none;
    border: none;
  `;
          var _ = window.document.documentElement;
          _.insertBefore(po, _.firstChild);
        }
        function mw(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            mw = function D(x) {
              return typeof x;
            };
          } else {
            mw = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return mw(_);
        }
        var ei = 250;
        var zX = 3000;
        var eCe = 250;
        var BG = new Map([["Forget", "✨"], ["Memo", "🧠"]]);
        var Vb = (typeof performance === "undefined" ? "undefined" : mw(performance)) === "object" && typeof performance.now === "function" ? function () {
          return performance.now();
        } : function () {
          return Date.now();
        };
        var xl = new Map();
        var uw = null;
        var Dd = null;
        var RX = false;
        var lu = null;
        function Fd(_) {
          uw = _;
          uw.addListener("traceUpdates", YX);
        }
        function HX(_) {
          RX = _;
          if (!RX) {
            xl.clear();
            if (Dd !== null) {
              cancelAnimationFrame(Dd);
              Dd = null;
            }
            if (lu !== null) {
              clearTimeout(lu);
              lu = null;
            }
            Fpe(uw);
          }
        }
        function YX(_) {
          if (!RX) {
            return;
          }
          _.forEach(function (D) {
            var x = xl.get(D);
            var N = Vb();
            var X = x != null ? x.lastMeasuredAt : 0;
            var ke = x != null ? x.rect : null;
            if (ke === null || X + eCe < N) {
              X = N;
              ke = OX(D);
            }
            var Se = uw.getComponentNameForHostInstance(D);
            if (Se) {
              var ce = ype(Se);
              var xe = ce.baseComponentName;
              var Ve = ce.hocNames;
              var ln = Ve.map(function (En) {
                return BG.get(En) || "";
              }).join("");
              var rn = ln ? `${ln}${xe}` : xe;
              Se = rn;
            }
            xl.set(D, {
              count: x != null ? x.count + 1 : 1,
              expirationTime: x != null ? Math.min(N + zX, x.expirationTime + ei) : N + ei,
              lastMeasuredAt: X,
              rect: ke,
              displayName: Se
            });
          });
          if (lu !== null) {
            clearTimeout(lu);
            lu = null;
          }
          if (Dd === null) {
            Dd = requestAnimationFrame(_G);
          }
        }
        function _G() {
          Dd = null;
          lu = null;
          var _ = Vb();
          var D = Number.MAX_VALUE;
          xl.forEach(function (x, N) {
            if (x.expirationTime < _) {
              xl.delete(N);
            } else {
              D = Math.min(D, x.expirationTime);
            }
          });
          SX(xl, uw);
          if (D !== Number.MAX_VALUE) {
            lu = setTimeout(_G, D - _);
          }
        }
        function OX(_) {
          if (!_ || typeof _.getBoundingClientRect !== "function") {
            return null;
          }
          var D = window.__REACT_DEVTOOLS_TARGET_WINDOW__ || window;
          return vd(_, D);
        }
        function vl(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            vl = function D(x) {
              return typeof x;
            };
          } else {
            vl = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return vl(_);
        }
        function ZX(_) {
          return CG(_) || tCe(_) || Npe(_) || nCe();
        }
        function nCe() {
          throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function Npe(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return ma(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return ma(_, D);
          }
        }
        function tCe(_) {
          if (typeof Symbol !== "undefined" && Symbol.iterator in Object(_)) {
            return Array.from(_);
          }
        }
        function CG(_) {
          if (Array.isArray(_)) {
            return ma(_);
          }
        }
        function ma(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function aCe(_, D) {
          if (!(_ instanceof D)) {
            throw new TypeError("Cannot call a class as a function");
          }
        }
        function Gpe(_, D) {
          for (var x = 0; x < D.length; x++) {
            var N = D[x];
            N.enumerable = N.enumerable || false;
            N.configurable = true;
            if ("value" in N) {
              N.writable = true;
            }
            Object.defineProperty(_, N.key, N);
          }
        }
        function Lpe(_, D, x) {
          if (D) {
            Gpe(_.prototype, D);
          }
          if (x) {
            Gpe(_, x);
          }
          return _;
        }
        function kk(_, D, x) {
          function N() {
            if (typeof Reflect === "undefined" || !Reflect.construct) {
              return false;
            }
            if (Reflect.construct.sham) {
              return false;
            }
            if (typeof Proxy === "function") {
              return true;
            }
            try {
              return !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
            } catch (X) {
              return false;
            }
          }
          D = kG(D);
          return iCe(_, N() ? Reflect.construct(D, x || [], kG(_).constructor) : D.apply(_, x));
        }
        function iCe(_, D) {
          if (D && (vl(D) === "object" || typeof D === "function")) {
            return D;
          }
          return rCe(_);
        }
        function rCe(_) {
          if (_ === undefined) {
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }
          return _;
        }
        function kG(_) {
          kG = Object.setPrototypeOf ? Object.getPrototypeOf : function D(x) {
            return x.__proto__ || Object.getPrototypeOf(x);
          };
          return kG(_);
        }
        function oCe(_, D) {
          if (typeof D !== "function" && D !== null) {
            throw new TypeError("Super expression must either be null or a function");
          }
          _.prototype = Object.create(D && D.prototype, {
            constructor: {
              value: _,
              writable: true,
              configurable: true
            }
          });
          if (D) {
            JX(_, D);
          }
        }
        function JX(_, D) {
          JX = Object.setPrototypeOf || function x(N, X) {
            N.__proto__ = X;
            return N;
          };
          return JX(_, D);
        }
        function $d(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        var KX = [{
          version: 0,
          minNpmVersion: "\"<4.11.0\"",
          maxNpmVersion: "\"<4.11.0\""
        }, {
          version: 1,
          minNpmVersion: "4.13.0",
          maxNpmVersion: "4.21.0"
        }, {
          version: 2,
          minNpmVersion: "4.22.0",
          maxNpmVersion: null
        }];
        var EG = KX[KX.length - 1];
        var Mpe = function (_) {
          function D(x) {
            var N;
            aCe(this, D);
            N = kk(this, D);
            $d(N, "_isShutdown", false);
            $d(N, "_messageQueue", []);
            $d(N, "_scheduledFlush", false);
            $d(N, "_wallUnlisten", null);
            $d(N, "_flush", function () {
              try {
                if (N._messageQueue.length) {
                  for (var X = 0; X < N._messageQueue.length; X += 2) {
                    var ke;
                    (ke = N._wall).send.apply(ke, [N._messageQueue[X]].concat(ZX(N._messageQueue[X + 1])));
                  }
                  N._messageQueue.length = 0;
                }
              } finally {
                N._scheduledFlush = false;
              }
            });
            $d(N, "overrideValueAtPath", function (X) {
              var {
                id: ke,
                path: Se,
                rendererID: ce,
                type: xe,
                value: Ve
              } = X;
              switch (xe) {
                case "context":
                  N.send("overrideContext", {
                    id: ke,
                    path: Se,
                    rendererID: ce,
                    wasForwarded: true,
                    value: Ve
                  });
                  break;
                case "hooks":
                  N.send("overrideHookState", {
                    id: ke,
                    path: Se,
                    rendererID: ce,
                    wasForwarded: true,
                    value: Ve
                  });
                  break;
                case "props":
                  N.send("overrideProps", {
                    id: ke,
                    path: Se,
                    rendererID: ce,
                    wasForwarded: true,
                    value: Ve
                  });
                  break;
                case "state":
                  N.send("overrideState", {
                    id: ke,
                    path: Se,
                    rendererID: ce,
                    wasForwarded: true,
                    value: Ve
                  });
                  break;
              }
            });
            N._wall = x;
            N._wallUnlisten = x.listen(function (X) {
              if (X && X.event) {
                N.emit(X.event, X.payload);
              }
            }) || null;
            N.addListener("overrideValueAtPath", N.overrideValueAtPath);
            return N;
          }
          oCe(D, _);
          return Lpe(D, [{
            key: "wall",
            get: function x() {
              return this._wall;
            }
          }, {
            key: "send",
            value: function x(N) {
              if (this._isShutdown) {
                console.warn(`Cannot send message "${N}" through a Bridge that has been shutdown.`);
                return;
              }
              for (var X = arguments.length, ke = new Array(X > 1 ? X - 1 : 0), Se = 1; Se < X; Se++) {
                ke[Se - 1] = arguments[Se];
              }
              this._messageQueue.push(N, ke);
              if (!this._scheduledFlush) {
                this._scheduledFlush = true;
                if (typeof devtoolsJestTestScheduler === "function") {
                  devtoolsJestTestScheduler(this._flush);
                } else {
                  queueMicrotask(this._flush);
                }
              }
            }
          }, {
            key: "shutdown",
            value: function x() {
              if (this._isShutdown) {
                console.warn("Bridge was already shutdown.");
                return;
              }
              this.emit("shutdown");
              this.send("shutdown");
              this._isShutdown = true;
              this.addListener = function () {};
              this.emit = function () {};
              this.removeAllListeners();
              var N = this._wallUnlisten;
              if (N) {
                N();
              }
              do {
                this._flush();
              } while (this._messageQueue.length);
            }
          }]);
        }(A);
        let qpe = Mpe;
        function x3e(_) {
          try {
            return localStorage.getItem(_);
          } catch (D) {
            return null;
          }
        }
        function dw(_) {
          try {
            localStorage.removeItem(_);
          } catch (D) {}
        }
        function Nd(_, D) {
          try {
            return localStorage.setItem(_, D);
          } catch (x) {}
        }
        function Rc(_) {
          try {
            return sessionStorage.getItem(_);
          } catch (D) {
            return null;
          }
        }
        function Gd(_) {
          try {
            sessionStorage.removeItem(_);
          } catch (D) {}
        }
        function RA(_, D) {
          try {
            return sessionStorage.setItem(_, D);
          } catch (x) {}
        }
        function QG(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            QG = function D(x) {
              return typeof x;
            };
          } else {
            QG = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return QG(_);
        }
        function cCe(_, D) {
          if (!(_ instanceof D)) {
            throw new TypeError("Cannot call a class as a function");
          }
        }
        function Mo(_, D) {
          for (var x = 0; x < D.length; x++) {
            var N = D[x];
            N.enumerable = N.enumerable || false;
            N.configurable = true;
            if ("value" in N) {
              N.writable = true;
            }
            Object.defineProperty(_, N.key, N);
          }
        }
        function pu(_, D, x) {
          if (D) {
            Mo(_.prototype, D);
          }
          if (x) {
            Mo(_, x);
          }
          return _;
        }
        function sCe(_, D, x) {
          function N() {
            if (typeof Reflect === "undefined" || !Reflect.construct) {
              return false;
            }
            if (Reflect.construct.sham) {
              return false;
            }
            if (typeof Proxy === "function") {
              return true;
            }
            try {
              return !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {}));
            } catch (X) {
              return false;
            }
          }
          D = IG(D);
          return ACe(_, N() ? Reflect.construct(D, x || [], IG(_).constructor) : D.apply(_, x));
        }
        function ACe(_, D) {
          if (D && (QG(D) === "object" || typeof D === "function")) {
            return D;
          }
          return lCe(_);
        }
        function lCe(_) {
          if (_ === undefined) {
            throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
          }
          return _;
        }
        function IG(_) {
          IG = Object.setPrototypeOf ? Object.getPrototypeOf : function D(x) {
            return x.__proto__ || Object.getPrototypeOf(x);
          };
          return IG(_);
        }
        function jpe(_, D) {
          if (typeof D !== "function" && D !== null) {
            throw new TypeError("Super expression must either be null or a function");
          }
          _.prototype = Object.create(D && D.prototype, {
            constructor: {
              value: _,
              writable: true,
              configurable: true
            }
          });
          if (D) {
            PX(_, D);
          }
        }
        function PX(_, D) {
          PX = Object.setPrototypeOf || function x(N, X) {
            N.__proto__ = X;
            return N;
          };
          return PX(_, D);
        }
        function wa(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        var Upe = function _(D) {
          if (b) {
            var x;
            for (var N = arguments.length, X = new Array(N > 1 ? N - 1 : 0), ke = 1; ke < N; ke++) {
              X[ke - 1] = arguments[ke];
            }
            (x = console).log.apply(x, [`%cAgent %c${D}`, "color: purple; font-weight: bold;", "font-weight: bold;"].concat(X));
          }
        };
        var ef = function (_) {
          function D(x) {
            var N;
            var X = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            var ke = arguments.length > 2 ? arguments[2] : undefined;
            cCe(this, D);
            N = sCe(this, D);
            wa(N, "_isProfiling", false);
            wa(N, "_rendererInterfaces", {});
            wa(N, "_persistedSelection", null);
            wa(N, "_persistedSelectionMatch", null);
            wa(N, "_traceUpdatesEnabled", false);
            wa(N, "clearErrorsAndWarnings", function (ce) {
              var xe = ce.rendererID;
              var Ve = N._rendererInterfaces[xe];
              if (Ve == null) {
                console.warn(`Invalid renderer id "${xe}"`);
              } else {
                Ve.clearErrorsAndWarnings();
              }
            });
            wa(N, "clearErrorsForElementID", function (ce) {
              var {
                id: xe,
                rendererID: Ve
              } = ce;
              var ln = N._rendererInterfaces[Ve];
              if (ln == null) {
                console.warn(`Invalid renderer id "${Ve}"`);
              } else {
                ln.clearErrorsForElementID(xe);
              }
            });
            wa(N, "clearWarningsForElementID", function (ce) {
              var {
                id: xe,
                rendererID: Ve
              } = ce;
              var ln = N._rendererInterfaces[Ve];
              if (ln == null) {
                console.warn(`Invalid renderer id "${Ve}"`);
              } else {
                ln.clearWarningsForElementID(xe);
              }
            });
            wa(N, "copyElementPath", function (ce) {
              var {
                id: xe,
                path: Ve,
                rendererID: ln
              } = ce;
              var rn = N._rendererInterfaces[ln];
              if (rn == null) {
                console.warn(`Invalid renderer id "${ln}" for element "${xe}"`);
              } else {
                var En = rn.getSerializedElementValueByPath(xe, Ve);
                if (En != null) {
                  N._bridge.send("saveToClipboard", En);
                } else {
                  console.warn(`Unable to obtain serialized value for element "${xe}"`);
                }
              }
            });
            wa(N, "deletePath", function (ce) {
              var {
                hookID: xe,
                id: Ve,
                path: ln,
                rendererID: rn,
                type: En
              } = ce;
              var Un = N._rendererInterfaces[rn];
              if (Un == null) {
                console.warn(`Invalid renderer id "${rn}" for element "${Ve}"`);
              } else {
                Un.deletePath(En, Ve, xe, ln);
              }
            });
            wa(N, "getBackendVersion", function () {
              var ce = "6.1.5-5d87cd2244";
              if (ce) {
                N._bridge.send("backendVersion", ce);
              }
            });
            wa(N, "getBridgeProtocol", function () {
              N._bridge.send("bridgeProtocol", EG);
            });
            wa(N, "getProfilingData", function (ce) {
              var xe = ce.rendererID;
              var Ve = N._rendererInterfaces[xe];
              if (Ve == null) {
                console.warn(`Invalid renderer id "${xe}"`);
              }
              N._bridge.send("profilingData", Ve.getProfilingData());
            });
            wa(N, "getProfilingStatus", function () {
              N._bridge.send("profilingStatus", N._isProfiling);
            });
            wa(N, "getOwnersList", function (ce) {
              var {
                id: xe,
                rendererID: Ve
              } = ce;
              var ln = N._rendererInterfaces[Ve];
              if (ln == null) {
                console.warn(`Invalid renderer id "${Ve}" for element "${xe}"`);
              } else {
                var rn = ln.getOwnersList(xe);
                N._bridge.send("ownersList", {
                  id: xe,
                  owners: rn
                });
              }
            });
            wa(N, "inspectElement", function (ce) {
              var {
                forceFullData: xe,
                id: Ve,
                path: ln,
                rendererID: rn,
                requestID: En
              } = ce;
              var Un = N._rendererInterfaces[rn];
              if (Un == null) {
                console.warn(`Invalid renderer id "${rn}" for element "${Ve}"`);
              } else {
                N._bridge.send("inspectedElement", Un.inspectElement(En, Ve, ln, xe));
                if (N._persistedSelectionMatch === null || N._persistedSelectionMatch.id !== Ve) {
                  N._persistedSelection = null;
                  N._persistedSelectionMatch = null;
                  Un.setTrackedPath(null);
                  N._lastSelectedElementID = Ve;
                  N._lastSelectedRendererID = rn;
                  if (!N._persistSelectionTimerScheduled) {
                    N._persistSelectionTimerScheduled = true;
                    setTimeout(N._persistSelection, 1000);
                  }
                }
              }
            });
            wa(N, "logElementToConsole", function (ce) {
              var {
                id: xe,
                rendererID: Ve
              } = ce;
              var ln = N._rendererInterfaces[Ve];
              if (ln == null) {
                console.warn(`Invalid renderer id "${Ve}" for element "${xe}"`);
              } else {
                ln.logElementToConsole(xe);
              }
            });
            wa(N, "overrideError", function (ce) {
              var {
                id: xe,
                rendererID: Ve,
                forceError: ln
              } = ce;
              var rn = N._rendererInterfaces[Ve];
              if (rn == null) {
                console.warn(`Invalid renderer id "${Ve}" for element "${xe}"`);
              } else {
                rn.overrideError(xe, ln);
              }
            });
            wa(N, "overrideSuspense", function (ce) {
              var {
                id: xe,
                rendererID: Ve,
                forceFallback: ln
              } = ce;
              var rn = N._rendererInterfaces[Ve];
              if (rn == null) {
                console.warn(`Invalid renderer id "${Ve}" for element "${xe}"`);
              } else {
                rn.overrideSuspense(xe, ln);
              }
            });
            wa(N, "overrideValueAtPath", function (ce) {
              var {
                hookID: xe,
                id: Ve,
                path: ln,
                rendererID: rn,
                type: En,
                value: Un
              } = ce;
              var Wn = N._rendererInterfaces[rn];
              if (Wn == null) {
                console.warn(`Invalid renderer id "${rn}" for element "${Ve}"`);
              } else {
                Wn.overrideValueAtPath(En, Ve, xe, ln, Un);
              }
            });
            wa(N, "overrideContext", function (ce) {
              var {
                id: xe,
                path: Ve,
                rendererID: ln,
                wasForwarded: rn,
                value: En
              } = ce;
              if (!rn) {
                N.overrideValueAtPath({
                  id: xe,
                  path: Ve,
                  rendererID: ln,
                  type: "context",
                  value: En
                });
              }
            });
            wa(N, "overrideHookState", function (ce) {
              var {
                id: xe,
                hookID: Ve,
                path: ln,
                rendererID: rn,
                wasForwarded: En,
                value: Un
              } = ce;
              if (!En) {
                N.overrideValueAtPath({
                  id: xe,
                  path: ln,
                  rendererID: rn,
                  type: "hooks",
                  value: Un
                });
              }
            });
            wa(N, "overrideProps", function (ce) {
              var {
                id: xe,
                path: Ve,
                rendererID: ln,
                wasForwarded: rn,
                value: En
              } = ce;
              if (!rn) {
                N.overrideValueAtPath({
                  id: xe,
                  path: Ve,
                  rendererID: ln,
                  type: "props",
                  value: En
                });
              }
            });
            wa(N, "overrideState", function (ce) {
              var {
                id: xe,
                path: Ve,
                rendererID: ln,
                wasForwarded: rn,
                value: En
              } = ce;
              if (!rn) {
                N.overrideValueAtPath({
                  id: xe,
                  path: Ve,
                  rendererID: ln,
                  type: "state",
                  value: En
                });
              }
            });
            wa(N, "onReloadAndProfileSupportedByHost", function () {
              N._bridge.send("isReloadAndProfileSupportedByBackend", true);
            });
            wa(N, "reloadAndProfile", function (ce) {
              var {
                recordChangeDescriptions: xe,
                recordTimeline: Ve
              } = ce;
              if (typeof N._onReloadAndProfile === "function") {
                N._onReloadAndProfile(xe, Ve);
              }
              N._bridge.send("reloadAppForProfiling");
            });
            wa(N, "renamePath", function (ce) {
              var {
                hookID: xe,
                id: Ve,
                newPath: ln,
                oldPath: rn,
                rendererID: En,
                type: Un
              } = ce;
              var Wn = N._rendererInterfaces[En];
              if (Wn == null) {
                console.warn(`Invalid renderer id "${En}" for element "${Ve}"`);
              } else {
                Wn.renamePath(Un, Ve, xe, rn, ln);
              }
            });
            wa(N, "setTraceUpdatesEnabled", function (ce) {
              N._traceUpdatesEnabled = ce;
              HX(ce);
              for (var xe in N._rendererInterfaces) {
                var Ve = N._rendererInterfaces[xe];
                Ve.setTraceUpdatesEnabled(ce);
              }
            });
            wa(N, "syncSelectionFromBuiltinElementsPanel", function () {
              var ce = window.__REACT_DEVTOOLS_GLOBAL_HOOK__.$0;
              if (ce == null) {
                return;
              }
              N.selectNode(ce);
            });
            wa(N, "shutdown", function () {
              N.emit("shutdown");
              N._bridge.removeAllListeners();
              N.removeAllListeners();
            });
            wa(N, "startProfiling", function (ce) {
              var {
                recordChangeDescriptions: xe,
                recordTimeline: Ve
              } = ce;
              N._isProfiling = true;
              for (var ln in N._rendererInterfaces) {
                var rn = N._rendererInterfaces[ln];
                rn.startProfiling(xe, Ve);
              }
              N._bridge.send("profilingStatus", N._isProfiling);
            });
            wa(N, "stopProfiling", function () {
              N._isProfiling = false;
              for (var ce in N._rendererInterfaces) {
                var xe = N._rendererInterfaces[ce];
                xe.stopProfiling();
              }
              N._bridge.send("profilingStatus", N._isProfiling);
            });
            wa(N, "stopInspectingNative", function (ce) {
              N._bridge.send("stopInspectingHost", ce);
            });
            wa(N, "storeAsGlobal", function (ce) {
              var {
                count: xe,
                id: Ve,
                path: ln,
                rendererID: rn
              } = ce;
              var En = N._rendererInterfaces[rn];
              if (En == null) {
                console.warn(`Invalid renderer id "${rn}" for element "${Ve}"`);
              } else {
                En.storeAsGlobal(Ve, ln, xe);
              }
            });
            wa(N, "updateHookSettings", function (ce) {
              N.emit("updateHookSettings", ce);
            });
            wa(N, "getHookSettings", function () {
              N.emit("getHookSettings");
            });
            wa(N, "onHookSettings", function (ce) {
              N._bridge.send("hookSettings", ce);
            });
            wa(N, "updateComponentFilters", function (ce) {
              for (var xe in N._rendererInterfaces) {
                var Ve = +xe;
                var ln = N._rendererInterfaces[Ve];
                if (N._lastSelectedRendererID === Ve) {
                  var rn = ln.getPathForElement(N._lastSelectedElementID);
                  if (rn !== null) {
                    ln.setTrackedPath(rn);
                    N._persistedSelection = {
                      rendererID: Ve,
                      path: rn
                    };
                  }
                }
                ln.updateComponentFilters(ce);
              }
            });
            wa(N, "getEnvironmentNames", function () {
              var ce = null;
              for (var xe in N._rendererInterfaces) {
                var Ve = N._rendererInterfaces[+xe];
                var ln = Ve.getEnvironmentNames();
                if (ce === null) {
                  ce = ln;
                } else {
                  for (var rn = 0; rn < ln.length; rn++) {
                    if (ce.indexOf(ln[rn]) === -1) {
                      ce.push(ln[rn]);
                    }
                  }
                }
              }
              N._bridge.send("environmentNames", ce || []);
            });
            wa(N, "onTraceUpdates", function (ce) {
              N.emit("traceUpdates", ce);
            });
            wa(N, "onFastRefreshScheduled", function () {
              if (b) {
                Upe("onFastRefreshScheduled");
              }
              N._bridge.send("fastRefreshScheduled");
            });
            wa(N, "onHookOperations", function (ce) {
              if (b) {
                Upe("onHookOperations", `(${ce.length}) [${ce.join(", ")}]`);
              }
              N._bridge.send("operations", ce);
              if (N._persistedSelection !== null) {
                var xe = ce[0];
                if (N._persistedSelection.rendererID === xe) {
                  var Ve = N._rendererInterfaces[xe];
                  if (Ve == null) {
                    console.warn(`Invalid renderer id "${xe}"`);
                  } else {
                    var ln = N._persistedSelectionMatch;
                    var rn = Ve.getBestMatchForTrackedPath();
                    N._persistedSelectionMatch = rn;
                    var En = ln !== null ? ln.id : null;
                    var Un = rn !== null ? rn.id : null;
                    if (En !== Un) {
                      if (Un !== null) {
                        N._bridge.send("selectElement", Un);
                      }
                    }
                    if (rn !== null && rn.isFullMatch) {
                      N._persistedSelection = null;
                      N._persistedSelectionMatch = null;
                      Ve.setTrackedPath(null);
                    }
                  }
                }
              }
            });
            wa(N, "getIfHasUnsupportedRendererVersion", function () {
              N.emit("getIfHasUnsupportedRendererVersion");
            });
            wa(N, "_persistSelectionTimerScheduled", false);
            wa(N, "_lastSelectedRendererID", -1);
            wa(N, "_lastSelectedElementID", -1);
            wa(N, "_persistSelection", function () {
              N._persistSelectionTimerScheduled = false;
              var {
                _lastSelectedRendererID: ce,
                _lastSelectedElementID: xe
              } = N;
              var Ve = N._rendererInterfaces[ce];
              var ln = Ve != null ? Ve.getPathForElement(xe) : null;
              if (ln !== null) {
                RA(U, JSON.stringify({
                  rendererID: ce,
                  path: ln
                }));
              } else {
                Gd(U);
              }
            });
            N._isProfiling = X;
            N._onReloadAndProfile = ke;
            var Se = Rc(U);
            if (Se != null) {
              N._persistedSelection = JSON.parse(Se);
            }
            N._bridge = x;
            x.addListener("clearErrorsAndWarnings", N.clearErrorsAndWarnings);
            x.addListener("clearErrorsForElementID", N.clearErrorsForElementID);
            x.addListener("clearWarningsForElementID", N.clearWarningsForElementID);
            x.addListener("copyElementPath", N.copyElementPath);
            x.addListener("deletePath", N.deletePath);
            x.addListener("getBackendVersion", N.getBackendVersion);
            x.addListener("getBridgeProtocol", N.getBridgeProtocol);
            x.addListener("getProfilingData", N.getProfilingData);
            x.addListener("getProfilingStatus", N.getProfilingStatus);
            x.addListener("getOwnersList", N.getOwnersList);
            x.addListener("inspectElement", N.inspectElement);
            x.addListener("logElementToConsole", N.logElementToConsole);
            x.addListener("overrideError", N.overrideError);
            x.addListener("overrideSuspense", N.overrideSuspense);
            x.addListener("overrideValueAtPath", N.overrideValueAtPath);
            x.addListener("reloadAndProfile", N.reloadAndProfile);
            x.addListener("renamePath", N.renamePath);
            x.addListener("setTraceUpdatesEnabled", N.setTraceUpdatesEnabled);
            x.addListener("startProfiling", N.startProfiling);
            x.addListener("stopProfiling", N.stopProfiling);
            x.addListener("storeAsGlobal", N.storeAsGlobal);
            x.addListener("syncSelectionFromBuiltinElementsPanel", N.syncSelectionFromBuiltinElementsPanel);
            x.addListener("shutdown", N.shutdown);
            x.addListener("updateHookSettings", N.updateHookSettings);
            x.addListener("getHookSettings", N.getHookSettings);
            x.addListener("updateComponentFilters", N.updateComponentFilters);
            x.addListener("getEnvironmentNames", N.getEnvironmentNames);
            x.addListener("getIfHasUnsupportedRendererVersion", N.getIfHasUnsupportedRendererVersion);
            x.addListener("overrideContext", N.overrideContext);
            x.addListener("overrideHookState", N.overrideHookState);
            x.addListener("overrideProps", N.overrideProps);
            x.addListener("overrideState", N.overrideState);
            Ji(x, N);
            Fd(N);
            x.send("backendInitialized");
            if (N._isProfiling) {
              x.send("profilingStatus", true);
            }
            return N;
          }
          jpe(D, _);
          return pu(D, [{
            key: "rendererInterfaces",
            get: function x() {
              return this._rendererInterfaces;
            }
          }, {
            key: "getInstanceAndStyle",
            value: function x(N) {
              var {
                id: X,
                rendererID: ke
              } = N;
              var Se = this._rendererInterfaces[ke];
              if (Se == null) {
                console.warn(`Invalid renderer id "${ke}"`);
                return null;
              }
              return Se.getInstanceAndStyle(X);
            }
          }, {
            key: "getIDForHostInstance",
            value: function x(N) {
              if (Pb() || typeof N.nodeType !== "number") {
                for (var X in this._rendererInterfaces) {
                  var ke = this._rendererInterfaces[X];
                  try {
                    var Se = ke.getElementIDForHostInstance(N);
                    if (Se != null) {
                      return Se;
                    }
                  } catch (En) {}
                }
                return null;
              } else {
                var ce = null;
                var xe = null;
                for (var Ve in this._rendererInterfaces) {
                  var ln = this._rendererInterfaces[Ve];
                  var rn = ln.getNearestMountedDOMNode(N);
                  if (rn !== null) {
                    if (rn === N) {
                      ce = rn;
                      xe = ln;
                      break;
                    }
                    if (ce === null || ce.contains(rn)) {
                      ce = rn;
                      xe = ln;
                    }
                  }
                }
                if (xe != null && ce != null) {
                  try {
                    return xe.getElementIDForHostInstance(ce);
                  } catch (En) {}
                }
                return null;
              }
            }
          }, {
            key: "getComponentNameForHostInstance",
            value: function x(N) {
              if (Pb() || typeof N.nodeType !== "number") {
                for (var X in this._rendererInterfaces) {
                  var ke = this._rendererInterfaces[X];
                  try {
                    var Se = ke.getElementIDForHostInstance(N);
                    if (Se) {
                      return ke.getDisplayNameForElementID(Se);
                    }
                  } catch (Un) {}
                }
                return null;
              } else {
                var ce = null;
                var xe = null;
                for (var Ve in this._rendererInterfaces) {
                  var ln = this._rendererInterfaces[Ve];
                  var rn = ln.getNearestMountedDOMNode(N);
                  if (rn !== null) {
                    if (rn === N) {
                      ce = rn;
                      xe = ln;
                      break;
                    }
                    if (ce === null || ce.contains(rn)) {
                      ce = rn;
                      xe = ln;
                    }
                  }
                }
                if (xe != null && ce != null) {
                  try {
                    var En = xe.getElementIDForHostInstance(ce);
                    if (En) {
                      return xe.getDisplayNameForElementID(En);
                    }
                  } catch (Un) {}
                }
                return null;
              }
            }
          }, {
            key: "selectNode",
            value: function x(N) {
              var X = this.getIDForHostInstance(N);
              if (X !== null) {
                this._bridge.send("selectElement", X);
              }
            }
          }, {
            key: "registerRendererInterface",
            value: function x(N, X) {
              this._rendererInterfaces[N] = X;
              X.setTraceUpdatesEnabled(this._traceUpdatesEnabled);
              var ke = this._persistedSelection;
              if (ke !== null && ke.rendererID === N) {
                X.setTrackedPath(ke.path);
              }
            }
          }, {
            key: "onUnsupportedRenderer",
            value: function x() {
              this._bridge.send("unsupportedRendererVersion");
            }
          }]);
        }(A);
        function Ld(_, D) {
          var x = Object.keys(_);
          if (Object.getOwnPropertySymbols) {
            var N = Object.getOwnPropertySymbols(_);
            if (D) {
              N = N.filter(function (X) {
                return Object.getOwnPropertyDescriptor(_, X).enumerable;
              });
            }
            x.push.apply(x, N);
          }
          return x;
        }
        function Gs(_) {
          for (var D = 1; D < arguments.length; D++) {
            var x = arguments[D] ?? {};
            if (D % 2) {
              Ld(Object(x), true).forEach(function (N) {
                pCe(_, N, x[N]);
              });
            } else if (Object.getOwnPropertyDescriptors) {
              Object.defineProperties(_, Object.getOwnPropertyDescriptors(x));
            } else {
              Ld(Object(x)).forEach(function (N) {
                Object.defineProperty(_, N, Object.getOwnPropertyDescriptor(x, N));
              });
            }
          }
          return _;
        }
        function pCe(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        var Ek = 0;
        var gw;
        var Spe;
        var zpe;
        var Rpe;
        var bw;
        var Hpe;
        var Ype;
        function Ope() {}
        Ope.__reactDisabledLog = true;
        function mCe() {
          if (Ek === 0) {
            gw = console.log;
            Spe = console.info;
            zpe = console.warn;
            Rpe = console.error;
            bw = console.group;
            Hpe = console.groupCollapsed;
            Ype = console.groupEnd;
            var _ = {
              configurable: true,
              enumerable: true,
              value: Ope,
              writable: true
            };
            Object.defineProperties(console, {
              info: _,
              log: _,
              warn: _,
              error: _,
              group: _,
              groupCollapsed: _,
              groupEnd: _
            });
          }
          Ek++;
        }
        function uCe() {
          Ek--;
          if (Ek === 0) {
            var _ = {
              configurable: true,
              enumerable: true,
              writable: true
            };
            Object.defineProperties(console, {
              log: Gs(Gs({}, _), {}, {
                value: gw
              }),
              info: Gs(Gs({}, _), {}, {
                value: Spe
              }),
              warn: Gs(Gs({}, _), {}, {
                value: zpe
              }),
              error: Gs(Gs({}, _), {}, {
                value: Rpe
              }),
              group: Gs(Gs({}, _), {}, {
                value: bw
              }),
              groupCollapsed: Gs(Gs({}, _), {}, {
                value: Hpe
              }),
              groupEnd: Gs(Gs({}, _), {}, {
                value: Ype
              })
            });
          }
          if (Ek < 0) {
            console.error("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
          }
        }
        function dCe(_, D) {
          return hCe(_) || fCe(_, D) || bCe(_, D) || gCe();
        }
        function gCe() {
          throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function bCe(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return Zpe(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return Zpe(_, D);
          }
        }
        function Zpe(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function fCe(_, D) {
          if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(_))) {
            return;
          }
          var x = [];
          var N = true;
          var X = false;
          var ke = undefined;
          try {
            for (var Se = _[Symbol.iterator](), ce; !(N = (ce = Se.next()).done); N = true) {
              x.push(ce.value);
              if (D && x.length === D) {
                break;
              }
            }
          } catch (xe) {
            X = true;
            ke = xe;
          } finally {
            try {
              if (!N && Se.return != null) {
                Se.return();
              }
            } finally {
              if (X) {
                throw ke;
              }
            }
          }
          return x;
        }
        function hCe(_) {
          if (Array.isArray(_)) {
            return _;
          }
        }
        function xG(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            xG = function D(x) {
              return typeof x;
            };
          } else {
            xG = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return xG(_);
        }
        var vG;
        function Ls(_) {
          if (vG === undefined) {
            try {
              throw Error();
            } catch (N) {
              var D = N.stack.trim().match(/\n( *(at )?)/);
              vG = D && D[1] || "";
            }
          }
          var x = "";
          x = " (<anonymous>)";
          return `
${vG}${_}${x}`;
        }
        function yCe(_, D) {
          return Ls(_ + (D ? " [" + D + "]" : ""));
        }
        var TX = false;
        var v3e;
        if (false) {
          var D3e;
        }
        function Jpe(_, D, x) {
          if (!_ || TX) {
            return "";
          }
          if (false) {
            var N;
          }
          var X = Error.prepareStackTrace;
          Error.prepareStackTrace = undefined;
          TX = true;
          var ke = x.H;
          x.H = null;
          mCe();
          try {
            var Se = {
              DetermineComponentFrameRoot: function m() {
                var d;
                try {
                  if (D) {
                    var B = function L() {
                      throw Error();
                    };
                    Object.defineProperty(B.prototype, "props", {
                      set: function L() {
                        throw Error();
                      }
                    });
                    if ((typeof Reflect === "undefined" ? "undefined" : xG(Reflect)) === "object" && Reflect.construct) {
                      try {
                        Reflect.construct(B, []);
                      } catch (L) {
                        d = L;
                      }
                      Reflect.construct(_, [], B);
                    } else {
                      try {
                        B.call();
                      } catch (L) {
                        d = L;
                      }
                      _.call(B.prototype);
                    }
                  } else {
                    try {
                      throw Error();
                    } catch (L) {
                      d = L;
                    }
                    var k = _();
                    if (k && typeof k.catch === "function") {
                      k.catch(function () {});
                    }
                  }
                } catch (L) {
                  if (L && d && typeof L.stack === "string") {
                    return [L.stack, d.stack];
                  }
                }
                return [null, null];
              }
            };
            Se.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var ce = Object.getOwnPropertyDescriptor(Se.DetermineComponentFrameRoot, "name");
            if (ce && ce.configurable) {
              Object.defineProperty(Se.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
              });
            }
            var xe = Se.DetermineComponentFrameRoot();
            var Ve = dCe(xe, 2);
            var ln = Ve[0];
            var rn = Ve[1];
            if (ln && rn) {
              var En = ln.split(`
`);
              var Un = rn.split(`
`);
              var Wn = 0;
              var Ct = 0;
              while (Wn < En.length && !En[Wn].includes("DetermineComponentFrameRoot")) {
                Wn++;
              }
              while (Ct < Un.length && !Un[Ct].includes("DetermineComponentFrameRoot")) {
                Ct++;
              }
              if (Wn === En.length || Ct === Un.length) {
                Wn = En.length - 1;
                Ct = Un.length - 1;
                while (Wn >= 1 && Ct >= 0 && En[Wn] !== Un[Ct]) {
                  Ct--;
                }
              }
              for (; Wn >= 1 && Ct >= 0; Wn--, Ct--) {
                if (En[Wn] !== Un[Ct]) {
                  if (Wn !== 1 || Ct !== 1) {
                    do {
                      Wn--;
                      Ct--;
                      if (Ct < 0 || En[Wn] !== Un[Ct]) {
                        var Vn = `
${En[Wn].replace(" at new ", " at ")}`;
                        if (_.displayName && Vn.includes("<anonymous>")) {
                          Vn = Vn.replace("<anonymous>", _.displayName);
                        }
                        return Vn;
                      }
                    } while (Wn >= 1 && Ct >= 0);
                  }
                  break;
                }
              }
            }
          } finally {
            TX = false;
            Error.prepareStackTrace = X;
            x.H = ke;
            uCe();
          }
          var Gt = _ ? _.displayName || _.name : "";
          var ga = Gt ? Ls(Gt) : "";
          return ga;
        }
        function Kpe(_, D) {
          return Jpe(_, true, D);
        }
        function WX(_, D) {
          return Jpe(_, false, D);
        }
        function wCe(_) {
          try {
            var D = "";
            if (!_.owner && typeof _.name === "string") {
              return Ls(_.name);
            }
            var x = _;
            while (x) {
              var N = x.debugStack;
              if (N != null) {
                x = x.owner;
                if (x) {
                  D += `
${Kb(N)}`;
                }
              } else {
                break;
              }
            }
            return D;
          } catch (X) {
            return `
Error generating stack: ${X.message}
${X.stack}`;
          }
        }
        var Md = new WeakMap();
        function Ppe(_) {
          return BCe(_) || VX(_) || XX(_) || Tpe();
        }
        function Tpe() {
          throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function XX(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return eV(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return eV(_, D);
          }
        }
        function VX(_) {
          if (typeof Symbol !== "undefined" && Symbol.iterator in Object(_)) {
            return Array.from(_);
          }
        }
        function BCe(_) {
          if (Array.isArray(_)) {
            return eV(_);
          }
        }
        function eV(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function _Ce(_) {
          return !!_.debugTask;
        }
        function CCe(_, D, x, N) {
          var X = x.getCurrentComponentInfo;
          function ke(ce) {
            if (X === undefined) {
              return null;
            }
            var xe = X();
            if (xe === null) {
              return null;
            }
            if (_Ce(xe)) {
              return null;
            }
            var Ve = xe.debugStack != null;
            var ln = "";
            if (Ve) {
              var rn = Kb(ce);
              if (rn) {
                ln += `
${rn}`;
              }
              ln += wCe(xe);
            }
            return {
              enableOwnerStacks: Ve,
              componentStack: ln
            };
          }
          function Se(ce, xe) {
            if (X === undefined) {
              return;
            }
            var Ve = X();
            if (Ve === null) {
              return;
            }
            if (xe.length > 3 && typeof xe[0] === "string" && xe[0].startsWith("%c%s%c ") && typeof xe[1] === "string" && typeof xe[2] === "string" && typeof xe[3] === "string") {
              var ln = xe[0].slice(7);
              var rn = xe[2].trim();
              xe = xe.slice(4);
              if (rn !== Ve.env) {
                xe.unshift("[" + rn + "] " + ln);
              } else {
                xe.unshift(ln);
              }
            }
            var En = DX.apply(undefined, Ppe(xe));
            var Un = Md.get(Ve);
            if (Un === undefined) {
              Un = {
                errors: new Map(),
                errorsCount: 0,
                warnings: new Map(),
                warningsCount: 0
              };
              Md.set(Ve, Un);
            }
            var Wn = ce === "error" ? Un.errors : Un.warnings;
            var Ct = Wn.get(En) || 0;
            Wn.set(En, Ct + 1);
            if (ce === "error") {
              Un.errorsCount++;
            } else {
              Un.warningsCount++;
            }
          }
          return {
            cleanup: function ce() {},
            clearErrorsAndWarnings: function ce() {},
            clearErrorsForElementID: function ce() {},
            clearWarningsForElementID: function ce() {},
            getSerializedElementValueByPath: function ce() {},
            deletePath: function ce() {},
            findHostInstancesForElementID: function ce() {
              return null;
            },
            flushInitialOperations: function ce() {},
            getBestMatchForTrackedPath: function ce() {
              return null;
            },
            getComponentStack: ke,
            getDisplayNameForElementID: function ce() {
              return null;
            },
            getNearestMountedDOMNode: function ce() {
              return null;
            },
            getElementIDForHostInstance: function ce() {
              return null;
            },
            getInstanceAndStyle: function ce() {
              return {
                instance: null,
                style: null
              };
            },
            getOwnersList: function ce() {
              return null;
            },
            getPathForElement: function ce() {
              return null;
            },
            getProfilingData: function ce() {
              throw new Error("getProfilingData not supported by this renderer");
            },
            handleCommitFiberRoot: function ce() {},
            handleCommitFiberUnmount: function ce() {},
            handlePostCommitFiberRoot: function ce() {},
            hasElementWithId: function ce() {
              return false;
            },
            inspectElement: function ce(xe, Ve, ln) {
              return {
                id: Ve,
                responseID: xe,
                type: "not-found"
              };
            },
            logElementToConsole: function ce() {},
            getElementAttributeByPath: function ce() {},
            getElementSourceFunctionById: function ce() {},
            onErrorOrWarning: Se,
            overrideError: function ce() {},
            overrideSuspense: function ce() {},
            overrideValueAtPath: function ce() {},
            renamePath: function ce() {},
            renderer: x,
            setTraceUpdatesEnabled: function ce() {},
            setTrackedPath: function ce() {},
            startProfiling: function ce() {},
            stopProfiling: function ce() {},
            storeAsGlobal: function ce() {},
            updateComponentFilters: function ce() {},
            getEnvironmentNames: function ce() {
              return [];
            }
          };
        }
        var Wpe = t(987);
        var nV = 60111;
        var tV = "Symbol(react.concurrent_mode)";
        var aV = 60110;
        var DG = "Symbol(react.context)";
        var kCe = "Symbol(react.server_context)";
        var iV = "Symbol(react.async_mode)";
        var F3e = "Symbol(react.transitional.element)";
        var $3e = 60103;
        var N3e = "Symbol(react.element)";
        var G3e = 60129;
        var L3e = "Symbol(react.debug_trace_mode)";
        var ECe = 60112;
        var QCe = "Symbol(react.forward_ref)";
        var M3e = 60107;
        var q3e = "Symbol(react.fragment)";
        var j3e = 60116;
        var ICe = "Symbol(react.lazy)";
        var xCe = 60115;
        var vCe = "Symbol(react.memo)";
        var Np = 60106;
        var DCe = "Symbol(react.portal)";
        var FG = 60114;
        var rV = "Symbol(react.profiler)";
        var $G = 60109;
        var NG = "Symbol(react.provider)";
        var Xpe = "Symbol(react.consumer)";
        var Vpe = 60119;
        var eme = "Symbol(react.scope)";
        var oV = 60108;
        var cV = "Symbol(react.strict_mode)";
        var U3e = 60113;
        var FCe = "Symbol(react.suspense)";
        var S3e = 60120;
        var rc = "Symbol(react.suspense_list)";
        var $Ce = "Symbol(react.server_context.defaultValue)";
        var nme = Symbol.for("react.memo_cache_sentinel");
        var NCe = false;
        var tme = false;
        var Qk = false;
        function sV(_, D) {
          return _ === D && (_ !== 0 || 1 / _ === 1 / D) || _ !== _ && D !== D;
        }
        var fw = typeof Object.is === "function" ? Object.is : sV;
        let hw = fw;
        var pA = Object.prototype.hasOwnProperty;
        let GCe = pA;
        function AV(_, D, x) {
          var {
            HostHoistable: N,
            HostSingleton: X,
            HostComponent: ke,
            LazyComponent: Se,
            SuspenseComponent: ce,
            SuspenseListComponent: xe,
            FunctionComponent: Ve,
            IndeterminateComponent: ln,
            SimpleMemoComponent: rn,
            ForwardRef: En,
            ClassComponent: Un,
            ViewTransitionComponent: Wn,
            ActivityComponent: Ct
          } = _;
          switch (D.tag) {
            case N:
            case X:
            case ke:
              return Ls(D.type);
            case Se:
              return Ls("Lazy");
            case ce:
              return Ls("Suspense");
            case xe:
              return Ls("SuspenseList");
            case Wn:
              return Ls("ViewTransition");
            case Ct:
              return Ls("Activity");
            case Ve:
            case ln:
            case rn:
              return WX(D.type, x);
            case En:
              return WX(D.type.render, x);
            case Un:
              return Kpe(D.type, x);
            default:
              return "";
          }
        }
        function GG(_, D, x) {
          try {
            var N = "";
            var X = D;
            do {
              N += AV(_, X, x);
              var ke = X._debugInfo;
              if (ke) {
                for (var Se = ke.length - 1; Se >= 0; Se--) {
                  var ce = ke[Se];
                  if (typeof ce.name === "string") {
                    N += yCe(ce.name, ce.env);
                  }
                }
              }
              X = X.return;
            } while (X);
            return N;
          } catch (xe) {
            return `
Error generating stack: ${xe.message}
${xe.stack}`;
          }
        }
        function LG(_, D, x) {
          try {
            var N = AV(_, D, x);
            if (N !== "") {
              return N.slice(1);
            }
          } catch (X) {
            console.error(X);
          }
          return null;
        }
        function MG(_) {
          return !!_._debugTask;
        }
        function lV(_) {
          return _._debugStack !== undefined;
        }
        function LCe(_, D, x) {
          var {
            HostHoistable: N,
            HostSingleton: X,
            HostText: ke,
            HostComponent: Se,
            SuspenseComponent: ce,
            SuspenseListComponent: xe,
            ViewTransitionComponent: Ve,
            ActivityComponent: ln
          } = _;
          try {
            var rn = "";
            if (D.tag === ke) {
              D = D.return;
            }
            switch (D.tag) {
              case N:
              case X:
              case Se:
                rn += Ls(D.type);
                break;
              case ce:
                rn += Ls("Suspense");
                break;
              case xe:
                rn += Ls("SuspenseList");
                break;
              case Ve:
                rn += Ls("ViewTransition");
                break;
              case ln:
                rn += Ls("Activity");
                break;
            }
            var En = D;
            while (En) {
              if (typeof En.tag === "number") {
                var Un = En;
                En = Un._debugOwner;
                var Wn = Un._debugStack;
                if (En && Wn) {
                  if (typeof Wn !== "string") {
                    Wn = Kb(Wn);
                  }
                  if (Wn !== "") {
                    rn += `
${Wn}`;
                  }
                }
              } else if (En.debugStack != null) {
                var Ct = En.debugStack;
                En = En.owner;
                if (En && Ct) {
                  rn += `
${Kb(Ct)}`;
                }
              } else {
                break;
              }
            }
            return rn;
          } catch (Vn) {
            return `
Error generating stack: ${Vn.message}
${Vn.stack}`;
          }
        }
        var pV = new Map();
        function Dl(_) {
          var D = new Set();
          var x = {};
          qG(_, D, x);
          return {
            sources: Array.from(D).sort(),
            resolvedStyles: x
          };
        }
        function qG(_, D, x) {
          if (_ == null) {
            return;
          }
          if (sA(_)) {
            _.forEach(function (N) {
              if (N == null) {
                return;
              }
              if (sA(N)) {
                qG(N, D, x);
              } else {
                ame(N, D, x);
              }
            });
          } else {
            ame(_, D, x);
          }
          x = Object.fromEntries(Object.entries(x).sort());
        }
        function ame(_, D, x) {
          var N = Object.keys(_);
          N.forEach(function (X) {
            var ke = _[X];
            if (typeof ke === "string") {
              if (X === ke) {
                D.add(X);
              } else {
                var Se = mV(ke);
                if (Se != null) {
                  x[X] = Se;
                }
              }
            } else {
              var ce = {};
              x[X] = ce;
              qG([ke], D, ce);
            }
          });
        }
        function mV(_) {
          if (pV.has(_)) {
            return pV.get(_);
          }
          for (var D = 0; D < document.styleSheets.length; D++) {
            var x = document.styleSheets[D];
            var N = null;
            try {
              N = x.cssRules;
            } catch (En) {
              continue;
            }
            for (var X = 0; X < N.length; X++) {
              if (!(N[X] instanceof CSSStyleRule)) {
                continue;
              }
              var ke = N[X];
              var Se = ke.cssText;
              var ce = ke.selectorText;
              var xe = ke.style;
              if (ce != null) {
                if (ce.startsWith(`.${_}`)) {
                  var Ve = Se.match(/{ *([a-z\-]+):/);
                  if (Ve !== null) {
                    var ln = Ve[1];
                    var rn = xe.getPropertyValue(ln);
                    pV.set(_, rn);
                    return rn;
                  } else {
                    return null;
                  }
                }
              }
            }
          }
          return null;
        }
        var z3e = "https://github.com/facebook/react/blob/main/packages/react-devtools/CHANGELOG.md";
        var R3e = "https://reactjs.org/blog/2019/08/15/new-react-devtools.html#how-do-i-get-the-old-version-back";
        var H3e = "https://fburl.com/react-devtools-workplace-group";
        var yw = {
          light: {
            "--color-attribute-name": "#ef6632",
            "--color-attribute-name-not-editable": "#23272f",
            "--color-attribute-name-inverted": "rgba(255, 255, 255, 0.7)",
            "--color-attribute-value": "#1a1aa6",
            "--color-attribute-value-inverted": "#ffffff",
            "--color-attribute-editable-value": "#1a1aa6",
            "--color-background": "#ffffff",
            "--color-background-hover": "rgba(0, 136, 250, 0.1)",
            "--color-background-inactive": "#e5e5e5",
            "--color-background-invalid": "#fff0f0",
            "--color-background-selected": "#0088fa",
            "--color-button-background": "#ffffff",
            "--color-button-background-focus": "#ededed",
            "--color-button-background-hover": "rgba(0, 0, 0, 0.2)",
            "--color-button": "#5f6673",
            "--color-button-disabled": "#cfd1d5",
            "--color-button-active": "#0088fa",
            "--color-button-focus": "#23272f",
            "--color-button-hover": "#23272f",
            "--color-border": "#eeeeee",
            "--color-commit-did-not-render-fill": "#cfd1d5",
            "--color-commit-did-not-render-fill-text": "#000000",
            "--color-commit-did-not-render-pattern": "#cfd1d5",
            "--color-commit-did-not-render-pattern-text": "#333333",
            "--color-commit-gradient-0": "#37afa9",
            "--color-commit-gradient-1": "#63b19e",
            "--color-commit-gradient-2": "#80b393",
            "--color-commit-gradient-3": "#97b488",
            "--color-commit-gradient-4": "#abb67d",
            "--color-commit-gradient-5": "#beb771",
            "--color-commit-gradient-6": "#cfb965",
            "--color-commit-gradient-7": "#dfba57",
            "--color-commit-gradient-8": "#efbb49",
            "--color-commit-gradient-9": "#febc38",
            "--color-commit-gradient-text": "#000000",
            "--color-component-name": "#6a51b2",
            "--color-component-name-inverted": "#ffffff",
            "--color-component-badge-background": "#e6e6e6",
            "--color-component-badge-background-inverted": "rgba(255, 255, 255, 0.25)",
            "--color-component-badge-count": "#777d88",
            "--color-component-badge-count-inverted": "rgba(255, 255, 255, 0.7)",
            "--color-console-error-badge-text": "#ffffff",
            "--color-console-error-background": "#fff0f0",
            "--color-console-error-border": "#ffd6d6",
            "--color-console-error-icon": "#eb3941",
            "--color-console-error-text": "#fe2e31",
            "--color-console-warning-badge-text": "#000000",
            "--color-console-warning-background": "#fffbe5",
            "--color-console-warning-border": "#fff5c1",
            "--color-console-warning-icon": "#f4bd00",
            "--color-console-warning-text": "#64460c",
            "--color-context-background": "rgba(0,0,0,.9)",
            "--color-context-background-hover": "rgba(255, 255, 255, 0.1)",
            "--color-context-background-selected": "#178fb9",
            "--color-context-border": "#3d424a",
            "--color-context-text": "#ffffff",
            "--color-context-text-selected": "#ffffff",
            "--color-dim": "#777d88",
            "--color-dimmer": "#cfd1d5",
            "--color-dimmest": "#eff0f1",
            "--color-error-background": "hsl(0, 100%, 97%)",
            "--color-error-border": "hsl(0, 100%, 92%)",
            "--color-error-text": "#ff0000",
            "--color-expand-collapse-toggle": "#777d88",
            "--color-forget-badge-background": "#2683e2",
            "--color-forget-badge-background-inverted": "#1a6bbc",
            "--color-forget-text": "#fff",
            "--color-link": "#0000ff",
            "--color-modal-background": "rgba(255, 255, 255, 0.75)",
            "--color-bridge-version-npm-background": "#eff0f1",
            "--color-bridge-version-npm-text": "#000000",
            "--color-bridge-version-number": "#0088fa",
            "--color-primitive-hook-badge-background": "#e5e5e5",
            "--color-primitive-hook-badge-text": "#5f6673",
            "--color-record-active": "#fc3a4b",
            "--color-record-hover": "#3578e5",
            "--color-record-inactive": "#0088fa",
            "--color-resize-bar": "#eeeeee",
            "--color-resize-bar-active": "#dcdcdc",
            "--color-resize-bar-border": "#d1d1d1",
            "--color-resize-bar-dot": "#333333",
            "--color-timeline-internal-module": "#d1d1d1",
            "--color-timeline-internal-module-hover": "#c9c9c9",
            "--color-timeline-internal-module-text": "#444",
            "--color-timeline-native-event": "#ccc",
            "--color-timeline-native-event-hover": "#aaa",
            "--color-timeline-network-primary": "#fcf3dc",
            "--color-timeline-network-primary-hover": "#f0e7d1",
            "--color-timeline-network-secondary": "#efc457",
            "--color-timeline-network-secondary-hover": "#e3ba52",
            "--color-timeline-priority-background": "#f6f6f6",
            "--color-timeline-priority-border": "#eeeeee",
            "--color-timeline-user-timing": "#c9cacd",
            "--color-timeline-user-timing-hover": "#93959a",
            "--color-timeline-react-idle": "#d3e5f6",
            "--color-timeline-react-idle-hover": "#c3d9ef",
            "--color-timeline-react-render": "#9fc3f3",
            "--color-timeline-react-render-hover": "#83afe9",
            "--color-timeline-react-render-text": "#11365e",
            "--color-timeline-react-commit": "#c88ff0",
            "--color-timeline-react-commit-hover": "#b281d6",
            "--color-timeline-react-commit-text": "#3e2c4a",
            "--color-timeline-react-layout-effects": "#b281d6",
            "--color-timeline-react-layout-effects-hover": "#9d71bd",
            "--color-timeline-react-layout-effects-text": "#3e2c4a",
            "--color-timeline-react-passive-effects": "#b281d6",
            "--color-timeline-react-passive-effects-hover": "#9d71bd",
            "--color-timeline-react-passive-effects-text": "#3e2c4a",
            "--color-timeline-react-schedule": "#9fc3f3",
            "--color-timeline-react-schedule-hover": "#2683E2",
            "--color-timeline-react-suspense-rejected": "#f1cc14",
            "--color-timeline-react-suspense-rejected-hover": "#ffdf37",
            "--color-timeline-react-suspense-resolved": "#a6e59f",
            "--color-timeline-react-suspense-resolved-hover": "#89d281",
            "--color-timeline-react-suspense-unresolved": "#c9cacd",
            "--color-timeline-react-suspense-unresolved-hover": "#93959a",
            "--color-timeline-thrown-error": "#ee1638",
            "--color-timeline-thrown-error-hover": "#da1030",
            "--color-timeline-text-color": "#000000",
            "--color-timeline-text-dim-color": "#ccc",
            "--color-timeline-react-work-border": "#eeeeee",
            "--color-search-match": "yellow",
            "--color-search-match-current": "#f7923b",
            "--color-selected-tree-highlight-active": "rgba(0, 136, 250, 0.1)",
            "--color-selected-tree-highlight-inactive": "rgba(0, 0, 0, 0.05)",
            "--color-scroll-caret": "rgba(150, 150, 150, 0.5)",
            "--color-tab-selected-border": "#0088fa",
            "--color-text": "#000000",
            "--color-text-invalid": "#ff0000",
            "--color-text-selected": "#ffffff",
            "--color-toggle-background-invalid": "#fc3a4b",
            "--color-toggle-background-on": "#0088fa",
            "--color-toggle-background-off": "#cfd1d5",
            "--color-toggle-text": "#ffffff",
            "--color-warning-background": "#fb3655",
            "--color-warning-background-hover": "#f82042",
            "--color-warning-text-color": "#ffffff",
            "--color-warning-text-color-inverted": "#fd4d69",
            "--color-scroll-thumb": "#c2c2c2",
            "--color-scroll-track": "#fafafa",
            "--color-tooltip-background": "rgba(0, 0, 0, 0.9)",
            "--color-tooltip-text": "#ffffff"
          },
          dark: {
            "--color-attribute-name": "#9d87d2",
            "--color-attribute-name-not-editable": "#ededed",
            "--color-attribute-name-inverted": "#282828",
            "--color-attribute-value": "#cedae0",
            "--color-attribute-value-inverted": "#ffffff",
            "--color-attribute-editable-value": "yellow",
            "--color-background": "#282c34",
            "--color-background-hover": "rgba(255, 255, 255, 0.1)",
            "--color-background-inactive": "#3d424a",
            "--color-background-invalid": "#5c0000",
            "--color-background-selected": "#178fb9",
            "--color-button-background": "#282c34",
            "--color-button-background-focus": "#3d424a",
            "--color-button-background-hover": "rgba(255, 255, 255, 0.2)",
            "--color-button": "#afb3b9",
            "--color-button-active": "#61dafb",
            "--color-button-disabled": "#4f5766",
            "--color-button-focus": "#a2e9fc",
            "--color-button-hover": "#ededed",
            "--color-border": "#3d424a",
            "--color-commit-did-not-render-fill": "#777d88",
            "--color-commit-did-not-render-fill-text": "#000000",
            "--color-commit-did-not-render-pattern": "#666c77",
            "--color-commit-did-not-render-pattern-text": "#ffffff",
            "--color-commit-gradient-0": "#37afa9",
            "--color-commit-gradient-1": "#63b19e",
            "--color-commit-gradient-2": "#80b393",
            "--color-commit-gradient-3": "#97b488",
            "--color-commit-gradient-4": "#abb67d",
            "--color-commit-gradient-5": "#beb771",
            "--color-commit-gradient-6": "#cfb965",
            "--color-commit-gradient-7": "#dfba57",
            "--color-commit-gradient-8": "#efbb49",
            "--color-commit-gradient-9": "#febc38",
            "--color-commit-gradient-text": "#000000",
            "--color-component-name": "#61dafb",
            "--color-component-name-inverted": "#282828",
            "--color-component-badge-background": "#5e6167",
            "--color-component-badge-background-inverted": "#46494e",
            "--color-component-badge-count": "#8f949d",
            "--color-component-badge-count-inverted": "rgba(255, 255, 255, 0.85)",
            "--color-console-error-badge-text": "#000000",
            "--color-console-error-background": "#290000",
            "--color-console-error-border": "#5c0000",
            "--color-console-error-icon": "#eb3941",
            "--color-console-error-text": "#fc7f7f",
            "--color-console-warning-badge-text": "#000000",
            "--color-console-warning-background": "#332b00",
            "--color-console-warning-border": "#665500",
            "--color-console-warning-icon": "#f4bd00",
            "--color-console-warning-text": "#f5f2ed",
            "--color-context-background": "rgba(255,255,255,.95)",
            "--color-context-background-hover": "rgba(0, 136, 250, 0.1)",
            "--color-context-background-selected": "#0088fa",
            "--color-context-border": "#eeeeee",
            "--color-context-text": "#000000",
            "--color-context-text-selected": "#ffffff",
            "--color-dim": "#8f949d",
            "--color-dimmer": "#777d88",
            "--color-dimmest": "#4f5766",
            "--color-error-background": "#200",
            "--color-error-border": "#900",
            "--color-error-text": "#f55",
            "--color-expand-collapse-toggle": "#8f949d",
            "--color-forget-badge-background": "#2683e2",
            "--color-forget-badge-background-inverted": "#1a6bbc",
            "--color-forget-text": "#fff",
            "--color-link": "#61dafb",
            "--color-modal-background": "rgba(0, 0, 0, 0.75)",
            "--color-bridge-version-npm-background": "rgba(0, 0, 0, 0.25)",
            "--color-bridge-version-npm-text": "#ffffff",
            "--color-bridge-version-number": "yellow",
            "--color-primitive-hook-badge-background": "rgba(0, 0, 0, 0.25)",
            "--color-primitive-hook-badge-text": "rgba(255, 255, 255, 0.7)",
            "--color-record-active": "#fc3a4b",
            "--color-record-hover": "#a2e9fc",
            "--color-record-inactive": "#61dafb",
            "--color-resize-bar": "#282c34",
            "--color-resize-bar-active": "#31363f",
            "--color-resize-bar-border": "#3d424a",
            "--color-resize-bar-dot": "#cfd1d5",
            "--color-timeline-internal-module": "#303542",
            "--color-timeline-internal-module-hover": "#363b4a",
            "--color-timeline-internal-module-text": "#7f8899",
            "--color-timeline-native-event": "#b2b2b2",
            "--color-timeline-native-event-hover": "#949494",
            "--color-timeline-network-primary": "#fcf3dc",
            "--color-timeline-network-primary-hover": "#e3dbc5",
            "--color-timeline-network-secondary": "#efc457",
            "--color-timeline-network-secondary-hover": "#d6af4d",
            "--color-timeline-priority-background": "#1d2129",
            "--color-timeline-priority-border": "#282c34",
            "--color-timeline-user-timing": "#c9cacd",
            "--color-timeline-user-timing-hover": "#93959a",
            "--color-timeline-react-idle": "#3d485b",
            "--color-timeline-react-idle-hover": "#465269",
            "--color-timeline-react-render": "#2683E2",
            "--color-timeline-react-render-hover": "#1a76d4",
            "--color-timeline-react-render-text": "#11365e",
            "--color-timeline-react-commit": "#731fad",
            "--color-timeline-react-commit-hover": "#611b94",
            "--color-timeline-react-commit-text": "#e5c1ff",
            "--color-timeline-react-layout-effects": "#611b94",
            "--color-timeline-react-layout-effects-hover": "#51167a",
            "--color-timeline-react-layout-effects-text": "#e5c1ff",
            "--color-timeline-react-passive-effects": "#611b94",
            "--color-timeline-react-passive-effects-hover": "#51167a",
            "--color-timeline-react-passive-effects-text": "#e5c1ff",
            "--color-timeline-react-schedule": "#2683E2",
            "--color-timeline-react-schedule-hover": "#1a76d4",
            "--color-timeline-react-suspense-rejected": "#f1cc14",
            "--color-timeline-react-suspense-rejected-hover": "#e4c00f",
            "--color-timeline-react-suspense-resolved": "#a6e59f",
            "--color-timeline-react-suspense-resolved-hover": "#89d281",
            "--color-timeline-react-suspense-unresolved": "#c9cacd",
            "--color-timeline-react-suspense-unresolved-hover": "#93959a",
            "--color-timeline-thrown-error": "#fb3655",
            "--color-timeline-thrown-error-hover": "#f82042",
            "--color-timeline-text-color": "#282c34",
            "--color-timeline-text-dim-color": "#555b66",
            "--color-timeline-react-work-border": "#3d424a",
            "--color-search-match": "yellow",
            "--color-search-match-current": "#f7923b",
            "--color-selected-tree-highlight-active": "rgba(23, 143, 185, 0.15)",
            "--color-selected-tree-highlight-inactive": "rgba(255, 255, 255, 0.05)",
            "--color-scroll-caret": "#4f5766",
            "--color-shadow": "rgba(0, 0, 0, 0.5)",
            "--color-tab-selected-border": "#178fb9",
            "--color-text": "#ffffff",
            "--color-text-invalid": "#ff8080",
            "--color-text-selected": "#ffffff",
            "--color-toggle-background-invalid": "#fc3a4b",
            "--color-toggle-background-on": "#178fb9",
            "--color-toggle-background-off": "#777d88",
            "--color-toggle-text": "#ffffff",
            "--color-warning-background": "#ee1638",
            "--color-warning-background-hover": "#da1030",
            "--color-warning-text-color": "#ffffff",
            "--color-warning-text-color-inverted": "#ee1638",
            "--color-scroll-thumb": "#afb3b9",
            "--color-scroll-track": "#313640",
            "--color-tooltip-background": "rgba(255, 255, 255, 0.95)",
            "--color-tooltip-text": "#000000"
          },
          compact: {
            "--font-size-monospace-small": "9px",
            "--font-size-monospace-normal": "11px",
            "--font-size-monospace-large": "15px",
            "--font-size-sans-small": "10px",
            "--font-size-sans-normal": "12px",
            "--font-size-sans-large": "14px",
            "--line-height-data": "18px"
          },
          comfortable: {
            "--font-size-monospace-small": "10px",
            "--font-size-monospace-normal": "13px",
            "--font-size-monospace-large": "17px",
            "--font-size-sans-small": "12px",
            "--font-size-sans-normal": "14px",
            "--font-size-sans-large": "16px",
            "--line-height-data": "22px"
          }
        };
        var HA = parseInt(yw.comfortable["--line-height-data"], 10);
        var ime = parseInt(yw.compact["--line-height-data"], 10);
        var uV = 31;
        var dV = 1;
        var MCe = 60;
        function nf(_, D) {
          return OA(_) || YA(_, D) || jG(_, D) || ww();
        }
        function ww() {
          throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function jG(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return Ik(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return Ik(_, D);
          }
        }
        function Ik(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function YA(_, D) {
          if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(_))) {
            return;
          }
          var x = [];
          var N = true;
          var X = false;
          var ke = undefined;
          try {
            for (var Se = _[Symbol.iterator](), ce; !(N = (ce = Se.next()).done); N = true) {
              x.push(ce.value);
              if (D && x.length === D) {
                break;
              }
            }
          } catch (xe) {
            X = true;
            ke = xe;
          } finally {
            try {
              if (!N && Se.return != null) {
                Se.return();
              }
            } finally {
              if (X) {
                throw ke;
              }
            }
          }
          return x;
        }
        function OA(_) {
          if (Array.isArray(_)) {
            return _;
          }
        }
        function Fl(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            Fl = function D(x) {
              return typeof x;
            };
          } else {
            Fl = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return Fl(_);
        }
        var Gp = 10;
        var ZA = null;
        var oc = typeof performance !== "undefined" && typeof performance.mark === "function" && typeof performance.clearMarks === "function";
        var yi = false;
        if (oc) {
          var mu = "__v3";
          var xk = {};
          Object.defineProperty(xk, "startTime", {
            get: function _() {
              yi = true;
              return 0;
            },
            set: function _() {}
          });
          try {
            performance.mark(mu, xk);
          } catch (_) {} finally {
            performance.clearMarks(mu);
          }
        }
        if (yi) {
          ZA = performance;
        }
        var ss = (typeof performance === "undefined" ? "undefined" : Fl(performance)) === "object" && typeof performance.now === "function" ? function () {
          return performance.now();
        } : function () {
          return Date.now();
        };
        function cc(_) {
          ZA = _;
          oc = _ !== null;
          yi = _ !== null;
        }
        function Mi(_) {
          var {
            getDisplayNameForFiber: D,
            getIsProfiling: x,
            getLaneLabelMap: N,
            workTagMap: X,
            currentDispatcherRef: ke,
            reactVersion: Se
          } = _;
          var ce = 0;
          var xe = null;
          var Ve = [];
          var ln = null;
          var rn = new Map();
          var En = false;
          var Un = false;
          function Wn() {
            var vt = ss();
            if (ln) {
              if (ln.startTime === 0) {
                ln.startTime = vt - Gp;
              }
              return vt - ln.startTime;
            }
            return 0;
          }
          function Ct() {
            if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ !== "undefined" && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.getInternalModuleRanges === "function") {
              var vt = __REACT_DEVTOOLS_GLOBAL_HOOK__.getInternalModuleRanges();
              if (vp(vt)) {
                return vt;
              }
            }
            return null;
          }
          function Vn() {
            return ln;
          }
          function Gt(vt) {
            var Jt = [];
            var Za = 1;
            for (var vi = 0; vi < uV; vi++) {
              if (Za & vt) {
                Jt.push(Za);
              }
              Za *= 2;
            }
            return Jt;
          }
          var ga = typeof N === "function" ? N() : null;
          function m() {
            d(`--react-version-${Se}`);
            d(`--profiler-version-${dV}`);
            var vt = Ct();
            if (vt) {
              for (var Jt = 0; Jt < vt.length; Jt++) {
                var Za = vt[Jt];
                if (vp(Za) && Za.length === 2) {
                  var vi = nf(vt[Jt], 2);
                  var _r = vi[0];
                  var Ir = vi[1];
                  d(`--react-internal-module-start-${_r}`);
                  d(`--react-internal-module-stop-${Ir}`);
                }
              }
            }
            if (ga != null) {
              var Ec = Array.from(ga.values()).join(",");
              d(`--react-lane-labels-${Ec}`);
            }
          }
          function d(vt) {
            ZA.mark(vt);
            ZA.clearMarks(vt);
          }
          function B(vt, Jt) {
            var Za = 0;
            if (Ve.length > 0) {
              var vi = Ve[Ve.length - 1];
              Za = vi.type === "render-idle" ? vi.depth : vi.depth + 1;
            }
            var _r = Gt(Jt);
            var Ir = {
              type: vt,
              batchUID: ce,
              depth: Za,
              lanes: _r,
              timestamp: Wn(),
              duration: 0
            };
            Ve.push(Ir);
            if (ln) {
              var Ec = ln;
              var Ss = Ec.batchUIDToMeasuresMap;
              var xr = Ec.laneToReactMeasureMap;
              var Qc = Ss.get(ce);
              if (Qc != null) {
                Qc.push(Ir);
              } else {
                Ss.set(ce, [Ir]);
              }
              _r.forEach(function (Cr) {
                Qc = xr.get(Cr);
                if (Qc) {
                  Qc.push(Ir);
                }
              });
            }
          }
          function k(vt) {
            var Jt = Wn();
            if (Ve.length === 0) {
              console.error("Unexpected type \"%s\" completed at %sms while currentReactMeasuresStack is empty.", vt, Jt);
              return;
            }
            var Za = Ve.pop();
            if (Za.type !== vt) {
              console.error("Unexpected type \"%s\" completed at %sms before \"%s\" completed.", vt, Jt, Za.type);
            }
            Za.duration = Jt - Za.timestamp;
            if (ln) {
              ln.duration = Wn() + Gp;
            }
          }
          function L(vt) {
            if (!En) {
              return;
            }
            B("commit", vt);
            Un = true;
            if (yi) {
              d(`--commit-start-${vt}`);
              m();
            }
          }
          function S() {
            if (!En) {
              return;
            }
            k("commit");
            k("render-idle");
            if (yi) {
              d("--commit-stop");
            }
          }
          function Ce(vt) {
            if (!En) {
              return;
            }
            var Jt = D(vt) || "Unknown";
            xe = {
              componentName: Jt,
              duration: 0,
              timestamp: Wn(),
              type: "render",
              warning: null
            };
            if (yi) {
              d(`--component-render-start-${Jt}`);
            }
          }
          function He() {
            if (!En) {
              return;
            }
            if (xe) {
              if (ln) {
                ln.componentMeasures.push(xe);
              }
              xe.duration = Wn() - xe.timestamp;
              xe = null;
            }
            if (yi) {
              d("--component-render-stop");
            }
          }
          function bn(vt) {
            if (!En) {
              return;
            }
            var Jt = D(vt) || "Unknown";
            xe = {
              componentName: Jt,
              duration: 0,
              timestamp: Wn(),
              type: "layout-effect-mount",
              warning: null
            };
            if (yi) {
              d(`--component-layout-effect-mount-start-${Jt}`);
            }
          }
          function zn() {
            if (!En) {
              return;
            }
            if (xe) {
              if (ln) {
                ln.componentMeasures.push(xe);
              }
              xe.duration = Wn() - xe.timestamp;
              xe = null;
            }
            if (yi) {
              d("--component-layout-effect-mount-stop");
            }
          }
          function Zn(vt) {
            if (!En) {
              return;
            }
            var Jt = D(vt) || "Unknown";
            xe = {
              componentName: Jt,
              duration: 0,
              timestamp: Wn(),
              type: "layout-effect-unmount",
              warning: null
            };
            if (yi) {
              d(`--component-layout-effect-unmount-start-${Jt}`);
            }
          }
          function ht() {
            if (!En) {
              return;
            }
            if (xe) {
              if (ln) {
                ln.componentMeasures.push(xe);
              }
              xe.duration = Wn() - xe.timestamp;
              xe = null;
            }
            if (yi) {
              d("--component-layout-effect-unmount-stop");
            }
          }
          function dt(vt) {
            if (!En) {
              return;
            }
            var Jt = D(vt) || "Unknown";
            xe = {
              componentName: Jt,
              duration: 0,
              timestamp: Wn(),
              type: "passive-effect-mount",
              warning: null
            };
            if (yi) {
              d(`--component-passive-effect-mount-start-${Jt}`);
            }
          }
          function Ot() {
            if (!En) {
              return;
            }
            if (xe) {
              if (ln) {
                ln.componentMeasures.push(xe);
              }
              xe.duration = Wn() - xe.timestamp;
              xe = null;
            }
            if (yi) {
              d("--component-passive-effect-mount-stop");
            }
          }
          function Oa(vt) {
            if (!En) {
              return;
            }
            var Jt = D(vt) || "Unknown";
            xe = {
              componentName: Jt,
              duration: 0,
              timestamp: Wn(),
              type: "passive-effect-unmount",
              warning: null
            };
            if (yi) {
              d(`--component-passive-effect-unmount-start-${Jt}`);
            }
          }
          function Ki() {
            if (!En) {
              return;
            }
            if (xe) {
              if (ln) {
                ln.componentMeasures.push(xe);
              }
              xe.duration = Wn() - xe.timestamp;
              xe = null;
            }
            if (yi) {
              d("--component-passive-effect-unmount-stop");
            }
          }
          function zt(vt, Jt, Za) {
            if (!En) {
              return;
            }
            var vi = D(vt) || "Unknown";
            var _r = vt.alternate === null ? "mount" : "update";
            var Ir = "";
            if (Jt !== null && Fl(Jt) === "object" && typeof Jt.message === "string") {
              Ir = Jt.message;
            } else if (typeof Jt === "string") {
              Ir = Jt;
            }
            if (ln) {
              ln.thrownErrors.push({
                componentName: vi,
                message: Ir,
                phase: _r,
                timestamp: Wn(),
                type: "thrown-error"
              });
            }
            if (yi) {
              d(`--error-${vi}-${_r}-${Ir}`);
            }
          }
          var Te = typeof WeakMap === "function" ? WeakMap : Map;
          var Oe = new Te();
          var on = 0;
          function Sn(vt) {
            if (!Oe.has(vt)) {
              Oe.set(vt, on++);
            }
            return Oe.get(vt);
          }
          function Ut(vt, Jt, Za) {
            if (!En) {
              return;
            }
            var vi = Oe.has(Jt) ? "resuspend" : "suspend";
            var _r = Sn(Jt);
            var Ir = D(vt) || "Unknown";
            var Ec = vt.alternate === null ? "mount" : "update";
            var Ss = Jt.displayName || "";
            var xr = null;
            xr = {
              componentName: Ir,
              depth: 0,
              duration: 0,
              id: `${_r}`,
              phase: Ec,
              promiseName: Ss,
              resolution: "unresolved",
              timestamp: Wn(),
              type: "suspense",
              warning: null
            };
            if (ln) {
              ln.suspenseEvents.push(xr);
            }
            if (yi) {
              d(`--suspense-${vi}-${_r}-${Ir}-${Ec}-${Za}-${Ss}`);
              Jt.then(function () {
                if (xr) {
                  xr.duration = Wn() - xr.timestamp;
                  xr.resolution = "resolved";
                }
                if (yi) {
                  d(`--suspense-resolved-${_r}-${Ir}`);
                }
              }, function () {
                if (xr) {
                  xr.duration = Wn() - xr.timestamp;
                  xr.resolution = "rejected";
                }
                if (yi) {
                  d(`--suspense-rejected-${_r}-${Ir}`);
                }
              });
            }
          }
          function Ga(vt) {
            if (!En) {
              return;
            }
            B("layout-effects", vt);
            if (yi) {
              d(`--layout-effects-start-${vt}`);
            }
          }
          function Ht() {
            if (!En) {
              return;
            }
            k("layout-effects");
            if (yi) {
              d("--layout-effects-stop");
            }
          }
          function ha(vt) {
            if (!En) {
              return;
            }
            B("passive-effects", vt);
            if (yi) {
              d(`--passive-effects-start-${vt}`);
            }
          }
          function br() {
            if (!En) {
              return;
            }
            k("passive-effects");
            if (yi) {
              d("--passive-effects-stop");
            }
          }
          function fa(vt) {
            if (!En) {
              return;
            }
            if (Un) {
              Un = false;
              ce++;
            }
            if (Ve.length === 0 || Ve[Ve.length - 1].type !== "render-idle") {
              B("render-idle", vt);
            }
            B("render", vt);
            if (yi) {
              d(`--render-start-${vt}`);
            }
          }
          function Pi() {
            if (!En) {
              return;
            }
            k("render");
            if (yi) {
              d("--render-yield");
            }
          }
          function ji() {
            if (!En) {
              return;
            }
            k("render");
            if (yi) {
              d("--render-stop");
            }
          }
          function Uo(vt) {
            if (!En) {
              return;
            }
            if (ln) {
              ln.schedulingEvents.push({
                lanes: Gt(vt),
                timestamp: Wn(),
                type: "schedule-render",
                warning: null
              });
            }
            if (yi) {
              d(`--schedule-render-${vt}`);
            }
          }
          function Nl(vt, Jt) {
            if (!En) {
              return;
            }
            var Za = D(vt) || "Unknown";
            if (ln) {
              ln.schedulingEvents.push({
                componentName: Za,
                lanes: Gt(Jt),
                timestamp: Wn(),
                type: "schedule-force-update",
                warning: null
              });
            }
            if (yi) {
              d(`--schedule-forced-update-${Jt}-${Za}`);
            }
          }
          function Sd(vt) {
            var Jt = [];
            var Za = vt;
            while (Za !== null) {
              Jt.push(Za);
              Za = Za.return;
            }
            return Jt;
          }
          function zd(vt, Jt) {
            if (!En) {
              return;
            }
            var Za = D(vt) || "Unknown";
            if (ln) {
              var vi = {
                componentName: Za,
                lanes: Gt(Jt),
                timestamp: Wn(),
                type: "schedule-state-update",
                warning: null
              };
              rn.set(vi, Sd(vt));
              ln.schedulingEvents.push(vi);
            }
            if (yi) {
              d(`--schedule-state-update-${Jt}-${Za}`);
            }
          }
          function lf(vt, Jt = false) {
            if (En !== vt) {
              En = vt;
              if (En) {
                var Za = new Map();
                if (yi) {
                  var vi = Ct();
                  if (vi) {
                    for (var _r = 0; _r < vi.length; _r++) {
                      var Ir = vi[_r];
                      if (vp(Ir) && Ir.length === 2) {
                        var Ec = nf(vi[_r], 2);
                        var Ss = Ec[0];
                        var xr = Ec[1];
                        d(`--react-internal-module-start-${Ss}`);
                        d(`--react-internal-module-stop-${xr}`);
                      }
                    }
                  }
                }
                var Qc = new Map();
                var Cr = 1;
                for (var Rn = 0; Rn < uV; Rn++) {
                  Qc.set(Cr, []);
                  Cr *= 2;
                }
                ce = 0;
                xe = null;
                Ve = [];
                rn = new Map();
                if (Jt) {
                  ln = {
                    internalModuleSourceToRanges: Za,
                    laneToLabelMap: ga || new Map(),
                    reactVersion: Se,
                    componentMeasures: [],
                    schedulingEvents: [],
                    suspenseEvents: [],
                    thrownErrors: [],
                    batchUIDToMeasuresMap: new Map(),
                    duration: 0,
                    laneToReactMeasureMap: Qc,
                    startTime: 0,
                    flamechart: [],
                    nativeEvents: [],
                    networkMeasures: [],
                    otherUserTimingMarks: [],
                    snapshots: [],
                    snapshotHeight: 0
                  };
                }
                Un = true;
              } else {
                if (ln !== null) {
                  ln.schedulingEvents.forEach(function (Yn) {
                    if (Yn.type === "schedule-state-update") {
                      var rt = rn.get(Yn);
                      if (rt && ke != null) {
                        Yn.componentStack = rt.reduce(function (mt, Yt) {
                          return mt + AV(X, Yt, ke);
                        }, "");
                      }
                    }
                  });
                }
                rn.clear();
              }
            }
          }
          return {
            getTimelineData: Vn,
            profilingHooks: {
              markCommitStarted: L,
              markCommitStopped: S,
              markComponentRenderStarted: Ce,
              markComponentRenderStopped: He,
              markComponentPassiveEffectMountStarted: dt,
              markComponentPassiveEffectMountStopped: Ot,
              markComponentPassiveEffectUnmountStarted: Oa,
              markComponentPassiveEffectUnmountStopped: Ki,
              markComponentLayoutEffectMountStarted: bn,
              markComponentLayoutEffectMountStopped: zn,
              markComponentLayoutEffectUnmountStarted: Zn,
              markComponentLayoutEffectUnmountStopped: ht,
              markComponentErrored: zt,
              markComponentSuspended: Ut,
              markLayoutEffectsStarted: Ga,
              markLayoutEffectsStopped: Ht,
              markPassiveEffectsStarted: ha,
              markPassiveEffectsStopped: br,
              markRenderStarted: fa,
              markRenderYielded: Pi,
              markRenderStopped: ji,
              markRenderScheduled: Uo,
              markForceUpdateScheduled: Nl,
              markStateUpdateScheduled: zd
            },
            toggleProfilingStatus: lf
          };
        }
        function tf(_, D) {
          if (_ == null) {
            return {};
          }
          var x = Lp(_, D);
          var N;
          var X;
          if (Object.getOwnPropertySymbols) {
            var ke = Object.getOwnPropertySymbols(_);
            for (X = 0; X < ke.length; X++) {
              N = ke[X];
              if (D.indexOf(N) >= 0) {
                continue;
              }
              if (!Object.prototype.propertyIsEnumerable.call(_, N)) {
                continue;
              }
              x[N] = _[N];
            }
          }
          return x;
        }
        function Lp(_, D) {
          if (_ == null) {
            return {};
          }
          var x = {};
          var N = Object.keys(_);
          var X;
          var ke;
          for (ke = 0; ke < N.length; ke++) {
            X = N[ke];
            if (D.indexOf(X) >= 0) {
              continue;
            }
            x[X] = _[X];
          }
          return x;
        }
        function UG(_, D) {
          var x = Object.keys(_);
          if (Object.getOwnPropertySymbols) {
            var N = Object.getOwnPropertySymbols(_);
            if (D) {
              N = N.filter(function (X) {
                return Object.getOwnPropertyDescriptor(_, X).enumerable;
              });
            }
            x.push.apply(x, N);
          }
          return x;
        }
        function Hc(_) {
          for (var D = 1; D < arguments.length; D++) {
            var x = arguments[D] ?? {};
            if (D % 2) {
              UG(Object(x), true).forEach(function (N) {
                SG(_, N, x[N]);
              });
            } else if (Object.getOwnPropertyDescriptors) {
              Object.defineProperties(_, Object.getOwnPropertyDescriptors(x));
            } else {
              UG(Object(x)).forEach(function (N) {
                Object.defineProperty(_, N, Object.getOwnPropertyDescriptor(x, N));
              });
            }
          }
          return _;
        }
        function SG(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        function uu(_) {
          return jCe(_) || qCe(_) || jr(_) || du();
        }
        function du() {
          throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function qCe(_) {
          if (typeof Symbol !== "undefined" && Symbol.iterator in Object(_)) {
            return Array.from(_);
          }
        }
        function jCe(_) {
          if (Array.isArray(_)) {
            return _w(_);
          }
        }
        function Bw(_, D) {
          var x;
          if (typeof Symbol === "undefined" || _[Symbol.iterator] == null) {
            if (Array.isArray(_) || (x = jr(_)) || D && _ && typeof _.length === "number") {
              if (x) {
                _ = x;
              }
              var N = 0;
              var X = function xe() {};
              return {
                s: X,
                n: function xe() {
                  if (N >= _.length) {
                    return {
                      done: true
                    };
                  }
                  return {
                    done: false,
                    value: _[N++]
                  };
                },
                e: function xe(Ve) {
                  throw Ve;
                },
                f: X
              };
            }
            throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
          }
          var ke = true;
          var Se = false;
          var ce;
          return {
            s: function xe() {
              x = _[Symbol.iterator]();
            },
            n: function xe() {
              var Ve = x.next();
              ke = Ve.done;
              return Ve;
            },
            e: function xe(Ve) {
              Se = true;
              ce = Ve;
            },
            f: function xe() {
              try {
                if (!ke && x.return != null) {
                  x.return();
                }
              } finally {
                if (Se) {
                  throw ce;
                }
              }
            }
          };
        }
        function jr(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return _w(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return _w(_, D);
          }
        }
        function _w(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function kc(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            kc = function D(x) {
              return typeof x;
            };
          } else {
            kc = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return kc(_);
        }
        var gV = Object.prototype.toString;
        function zG(_) {
          return gV.call(_) === "[object Error]";
        }
        var sc = 0;
        var qo = 1;
        var As = 2;
        function Cw(_) {
          return {
            kind: sc,
            id: cG(),
            parent: null,
            firstChild: null,
            nextSibling: null,
            source: null,
            logCount: 0,
            treeBaseDuration: 0,
            data: _
          };
        }
        function kw(_) {
          return {
            kind: As,
            id: 0,
            parent: null,
            firstChild: null,
            nextSibling: null,
            source: null,
            logCount: 0,
            treeBaseDuration: 0,
            data: _
          };
        }
        function af(_) {
          return {
            kind: qo,
            id: cG(),
            parent: null,
            firstChild: null,
            nextSibling: null,
            source: null,
            logCount: 0,
            treeBaseDuration: 0,
            data: _
          };
        }
        function vk(_) {
          if (_.currentDispatcherRef === undefined) {
            return;
          }
          var D = _.currentDispatcherRef;
          if (typeof D.H === "undefined" && typeof D.current !== "undefined") {
            return {
              get H() {
                return D.current;
              },
              set H(x) {
                D.current = x;
              }
            };
          }
          return D;
        }
        function rf(_) {
          if (_.flags !== undefined) {
            return _.flags;
          } else {
            return _.effectTag;
          }
        }
        var bV = (typeof performance === "undefined" ? "undefined" : kc(performance)) === "object" && typeof performance.now === "function" ? function () {
          return performance.now();
        } : function () {
          return Date.now();
        };
        function Dk(_) {
          var D = {
            ImmediatePriority: 99,
            UserBlockingPriority: 98,
            NormalPriority: 97,
            LowPriority: 96,
            IdlePriority: 95,
            NoPriority: 90
          };
          if (Aw(_, "17.0.2")) {
            D = {
              ImmediatePriority: 1,
              UserBlockingPriority: 2,
              NormalPriority: 3,
              LowPriority: 4,
              IdlePriority: 5,
              NoPriority: 0
            };
          }
          var x = 0;
          if (AA(_, "18.0.0-alpha")) {
            x = 24;
          } else if (AA(_, "16.9.0")) {
            x = 1;
          } else if (AA(_, "16.3.0")) {
            x = 2;
          }
          var N = null;
          if (Aw(_, "17.0.1")) {
            N = {
              CacheComponent: 24,
              ClassComponent: 1,
              ContextConsumer: 9,
              ContextProvider: 10,
              CoroutineComponent: -1,
              CoroutineHandlerPhase: -1,
              DehydratedSuspenseComponent: 18,
              ForwardRef: 11,
              Fragment: 7,
              FunctionComponent: 0,
              HostComponent: 5,
              HostPortal: 4,
              HostRoot: 3,
              HostHoistable: 26,
              HostSingleton: 27,
              HostText: 6,
              IncompleteClassComponent: 17,
              IncompleteFunctionComponent: 28,
              IndeterminateComponent: 2,
              LazyComponent: 16,
              LegacyHiddenComponent: 23,
              MemoComponent: 14,
              Mode: 8,
              OffscreenComponent: 22,
              Profiler: 12,
              ScopeComponent: 21,
              SimpleMemoComponent: 15,
              SuspenseComponent: 13,
              SuspenseListComponent: 19,
              TracingMarkerComponent: 25,
              YieldComponent: -1,
              Throw: 29,
              ViewTransitionComponent: 30,
              ActivityComponent: 31
            };
          } else if (AA(_, "17.0.0-alpha")) {
            N = {
              CacheComponent: -1,
              ClassComponent: 1,
              ContextConsumer: 9,
              ContextProvider: 10,
              CoroutineComponent: -1,
              CoroutineHandlerPhase: -1,
              DehydratedSuspenseComponent: 18,
              ForwardRef: 11,
              Fragment: 7,
              FunctionComponent: 0,
              HostComponent: 5,
              HostPortal: 4,
              HostRoot: 3,
              HostHoistable: -1,
              HostSingleton: -1,
              HostText: 6,
              IncompleteClassComponent: 17,
              IncompleteFunctionComponent: -1,
              IndeterminateComponent: 2,
              LazyComponent: 16,
              LegacyHiddenComponent: 24,
              MemoComponent: 14,
              Mode: 8,
              OffscreenComponent: 23,
              Profiler: 12,
              ScopeComponent: 21,
              SimpleMemoComponent: 15,
              SuspenseComponent: 13,
              SuspenseListComponent: 19,
              TracingMarkerComponent: -1,
              YieldComponent: -1,
              Throw: -1,
              ViewTransitionComponent: -1,
              ActivityComponent: -1
            };
          } else if (AA(_, "16.6.0-beta.0")) {
            N = {
              CacheComponent: -1,
              ClassComponent: 1,
              ContextConsumer: 9,
              ContextProvider: 10,
              CoroutineComponent: -1,
              CoroutineHandlerPhase: -1,
              DehydratedSuspenseComponent: 18,
              ForwardRef: 11,
              Fragment: 7,
              FunctionComponent: 0,
              HostComponent: 5,
              HostPortal: 4,
              HostRoot: 3,
              HostHoistable: -1,
              HostSingleton: -1,
              HostText: 6,
              IncompleteClassComponent: 17,
              IncompleteFunctionComponent: -1,
              IndeterminateComponent: 2,
              LazyComponent: 16,
              LegacyHiddenComponent: -1,
              MemoComponent: 14,
              Mode: 8,
              OffscreenComponent: -1,
              Profiler: 12,
              ScopeComponent: -1,
              SimpleMemoComponent: 15,
              SuspenseComponent: 13,
              SuspenseListComponent: 19,
              TracingMarkerComponent: -1,
              YieldComponent: -1,
              Throw: -1,
              ViewTransitionComponent: -1,
              ActivityComponent: -1
            };
          } else if (AA(_, "16.4.3-alpha")) {
            N = {
              CacheComponent: -1,
              ClassComponent: 2,
              ContextConsumer: 11,
              ContextProvider: 12,
              CoroutineComponent: -1,
              CoroutineHandlerPhase: -1,
              DehydratedSuspenseComponent: -1,
              ForwardRef: 13,
              Fragment: 9,
              FunctionComponent: 0,
              HostComponent: 7,
              HostPortal: 6,
              HostRoot: 5,
              HostHoistable: -1,
              HostSingleton: -1,
              HostText: 8,
              IncompleteClassComponent: -1,
              IncompleteFunctionComponent: -1,
              IndeterminateComponent: 4,
              LazyComponent: -1,
              LegacyHiddenComponent: -1,
              MemoComponent: -1,
              Mode: 10,
              OffscreenComponent: -1,
              Profiler: 15,
              ScopeComponent: -1,
              SimpleMemoComponent: -1,
              SuspenseComponent: 16,
              SuspenseListComponent: -1,
              TracingMarkerComponent: -1,
              YieldComponent: -1,
              Throw: -1,
              ViewTransitionComponent: -1,
              ActivityComponent: -1
            };
          } else {
            N = {
              CacheComponent: -1,
              ClassComponent: 2,
              ContextConsumer: 12,
              ContextProvider: 13,
              CoroutineComponent: 7,
              CoroutineHandlerPhase: 8,
              DehydratedSuspenseComponent: -1,
              ForwardRef: 14,
              Fragment: 10,
              FunctionComponent: 1,
              HostComponent: 5,
              HostPortal: 4,
              HostRoot: 3,
              HostHoistable: -1,
              HostSingleton: -1,
              HostText: 6,
              IncompleteClassComponent: -1,
              IncompleteFunctionComponent: -1,
              IndeterminateComponent: 0,
              LazyComponent: -1,
              LegacyHiddenComponent: -1,
              MemoComponent: -1,
              Mode: 11,
              OffscreenComponent: -1,
              Profiler: 15,
              ScopeComponent: -1,
              SimpleMemoComponent: -1,
              SuspenseComponent: 16,
              SuspenseListComponent: -1,
              TracingMarkerComponent: -1,
              YieldComponent: 9,
              Throw: -1,
              ViewTransitionComponent: -1,
              ActivityComponent: -1
            };
          }
          function X(zt) {
            var Te = kc(zt) === "object" && zt !== null ? zt.$$typeof : zt;
            if (kc(Te) === "symbol") {
              return Te.toString();
            } else {
              return Te;
            }
          }
          var ke = N;
          var Se = ke.CacheComponent;
          var ce = ke.ClassComponent;
          var xe = ke.IncompleteClassComponent;
          var Ve = ke.IncompleteFunctionComponent;
          var ln = ke.FunctionComponent;
          var rn = ke.IndeterminateComponent;
          var En = ke.ForwardRef;
          var Un = ke.HostRoot;
          var Wn = ke.HostHoistable;
          var Ct = ke.HostSingleton;
          var Vn = ke.HostComponent;
          var Gt = ke.HostPortal;
          var ga = ke.HostText;
          var m = ke.Fragment;
          var d = ke.LazyComponent;
          var B = ke.LegacyHiddenComponent;
          var k = ke.MemoComponent;
          var L = ke.OffscreenComponent;
          var S = ke.Profiler;
          var Ce = ke.ScopeComponent;
          var He = ke.SimpleMemoComponent;
          var bn = ke.SuspenseComponent;
          var zn = ke.SuspenseListComponent;
          var Zn = ke.TracingMarkerComponent;
          var ht = ke.Throw;
          var dt = ke.ViewTransitionComponent;
          var Ot = ke.ActivityComponent;
          function Oa(zt) {
            var Te = X(zt);
            switch (Te) {
              case xCe:
              case vCe:
                return Oa(zt.type);
              case ECe:
              case QCe:
                return zt.render;
              default:
                return zt;
            }
          }
          function Ki(zt) {
            var Sn;
            var Ga = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
            var Ht = zt.elementType;
            var ha = zt.type;
            var br = zt.tag;
            var fa = ha;
            if (kc(ha) === "object" && ha !== null) {
              fa = Oa(ha);
            }
            var Pi = null;
            if (!Ga && (zt.updateQueue?.memoCache != null || Array.isArray(zt.memoizedState?.memoizedState) && zt.memoizedState.memoizedState[0]?.[nme] || ((Sn = zt.memoizedState) === null || Sn === undefined ? undefined : Sn.memoizedState?.[nme]))) {
              var ji = Ki(zt, true);
              if (ji == null) {
                return null;
              }
              return `Forget(${ji})`;
            }
            switch (br) {
              case Ot:
                return "Activity";
              case Se:
                return "Cache";
              case ce:
              case xe:
              case Ve:
              case ln:
              case rn:
                return oG(fa);
              case En:
                return gX(Ht, fa, "ForwardRef", "Anonymous");
              case Un:
                var Uo = zt.stateNode;
                if (Uo != null && Uo._debugRootType !== null) {
                  return Uo._debugRootType;
                }
                return null;
              case Vn:
              case Ct:
              case Wn:
                return ha;
              case Gt:
              case ga:
                return null;
              case m:
                return "Fragment";
              case d:
                return "Lazy";
              case k:
              case He:
                return gX(Ht, fa, "Memo", "Anonymous");
              case bn:
                return "Suspense";
              case B:
                return "LegacyHidden";
              case L:
                return "Offscreen";
              case Ce:
                return "Scope";
              case zn:
                return "SuspenseList";
              case S:
                return "Profiler";
              case Zn:
                return "TracingMarker";
              case dt:
                return "ViewTransition";
              case ht:
                return "Error";
              default:
                var Nl = X(ha);
                switch (Nl) {
                  case nV:
                  case tV:
                  case iV:
                    return null;
                  case $G:
                  case NG:
                    Pi = zt.type._context || zt.type.context;
                    return `${Pi.displayName || "Context"}.Provider`;
                  case aV:
                  case DG:
                  case kCe:
                    if (zt.type._context === undefined && zt.type.Provider === zt.type) {
                      Pi = zt.type;
                      return `${Pi.displayName || "Context"}.Provider`;
                    }
                    Pi = zt.type._context || zt.type;
                    return `${Pi.displayName || "Context"}.Consumer`;
                  case Xpe:
                    Pi = zt.type._context;
                    return `${Pi.displayName || "Context"}.Consumer`;
                  case oV:
                  case cV:
                    return null;
                  case FG:
                  case rV:
                    return `Profiler(${zt.memoizedProps.id})`;
                  case Vpe:
                  case eme:
                    return "Scope";
                  default:
                    return null;
                }
            }
          }
          return {
            getDisplayNameForFiber: Ki,
            getTypeSymbol: X,
            ReactPriorityLevels: D,
            ReactTypeOfWork: N,
            StrictModeBits: x
          };
        }
        var of = new Set();
        var mA = new Map();
        var gr = new Map();
        var Ms = new Map();
        var ls = new Map();
        function gu(_) {
          if (kc(_) === "object" && _ !== null) {
            if (kc(_.canonical) === "object" && _.canonical !== null) {
              if (kc(_.canonical.publicInstance) === "object" && _.canonical.publicInstance !== null) {
                return _.canonical.publicInstance;
              }
            }
            if (typeof _._nativeTag === "number") {
              return _._nativeTag;
            }
          }
          return _;
        }
        function fV(_) {
          if (kc(_) !== "object" || _ === null) {
            return null;
          }
          if (_.canonical != null && typeof _.canonical.nativeTag === "number") {
            return _.canonical.nativeTag;
          }
          if (typeof _._nativeTag === "number") {
            return _._nativeTag;
          }
          return null;
        }
        function bu(_, D) {
          var x = gu(D);
          Ms.set(x, _);
        }
        function RG(_, D) {
          var x = gu(D);
          if (Ms.get(x) === _) {
            Ms.delete(x);
          }
        }
        function cf(_, D) {
          var x = D && D.instance;
          if (x) {
            var N = gu(x);
            var X = ls.get(N);
            if (X === undefined) {
              X = new Set();
              ls.set(N, X);
              Ms.set(N, _);
            }
            X.add(_);
          }
        }
        function Fk(_, D) {
          var x = D && D.instance;
          if (x) {
            var N = gu(x);
            var X = ls.get(N);
            if (X !== undefined) {
              X.delete(_);
              if (X.size === 0) {
                ls.delete(N);
                Ms.delete(N);
              } else if (Ms.get(N) === _) {
                var ke = Bw(X);
                var Se;
                try {
                  for (ke.s(); !(Se = ke.n()).done;) {
                    var ce = Se.value;
                    Ms.set(ce, _);
                    break;
                  }
                } catch (xe) {
                  ke.e(xe);
                } finally {
                  ke.f();
                }
              }
            }
          }
        }
        function qd(_, D, x, N, X, ke) {
          var Se = x.reconcilerVersion || x.version;
          var ce = Dk(Se);
          var xe = ce.getDisplayNameForFiber;
          var Ve = ce.getTypeSymbol;
          var ln = ce.ReactPriorityLevels;
          var rn = ce.ReactTypeOfWork;
          var En = ce.StrictModeBits;
          var Un = rn.ActivityComponent;
          var Wn = rn.CacheComponent;
          var Ct = rn.ClassComponent;
          var Vn = rn.ContextConsumer;
          var Gt = rn.DehydratedSuspenseComponent;
          var ga = rn.ForwardRef;
          var m = rn.Fragment;
          var d = rn.FunctionComponent;
          var B = rn.HostRoot;
          var k = rn.HostHoistable;
          var L = rn.HostSingleton;
          var S = rn.HostPortal;
          var Ce = rn.HostComponent;
          var He = rn.HostText;
          var bn = rn.IncompleteClassComponent;
          var zn = rn.IncompleteFunctionComponent;
          var Zn = rn.IndeterminateComponent;
          var ht = rn.LegacyHiddenComponent;
          var dt = rn.MemoComponent;
          var Ot = rn.OffscreenComponent;
          var Oa = rn.SimpleMemoComponent;
          var Ki = rn.SuspenseComponent;
          var zt = rn.SuspenseListComponent;
          var Te = rn.TracingMarkerComponent;
          var Oe = rn.Throw;
          var on = rn.ViewTransitionComponent;
          var Sn = ln.ImmediatePriority;
          var Ut = ln.UserBlockingPriority;
          var Ga = ln.NormalPriority;
          var Ht = ln.LowPriority;
          var ha = ln.IdlePriority;
          var br = ln.NoPriority;
          var fa = x.getLaneLabelMap;
          var Pi = x.injectProfilingHooks;
          var ji = x.overrideHookState;
          var Uo = x.overrideHookStateDeletePath;
          var Nl = x.overrideHookStateRenamePath;
          var Sd = x.overrideProps;
          var zd = x.overridePropsDeletePath;
          var lf = x.overridePropsRenamePath;
          var vt = x.scheduleRefresh;
          var Jt = x.setErrorHandler;
          var Za = x.setSuspenseHandler;
          var vi = x.scheduleUpdate;
          var _r = x.getCurrentFiber;
          var Ir = typeof Jt === "function" && typeof vi === "function";
          var Ec = typeof Za === "function" && typeof vi === "function";
          if (typeof vt === "function") {
            x.scheduleRefresh = function () {
              try {
                _.emit("fastRefreshScheduled");
              } finally {
                return vt.apply(undefined, arguments);
              }
            };
          }
          var Ss = null;
          var xr = null;
          if (typeof Pi === "function") {
            var Qc = Mi({
              getDisplayNameForFiber: xe,
              getIsProfiling: function W() {
                return PA;
              },
              getLaneLabelMap: fa,
              currentDispatcherRef: vk(x),
              workTagMap: rn,
              reactVersion: Se
            });
            Pi(Qc.profilingHooks);
            Ss = Qc.getTimelineData;
            xr = Qc.toggleProfilingStatus;
          }
          var Cr = new WeakMap();
          var Rn = false;
          function Yn() {
            var W = false;
            var re = Bw(gr.values());
            var Ie;
            try {
              for (re.s(); !(Ie = re.n()).done;) {
                var Qe = Ie.value;
                if (Qe.kind === sc) {
                  var en = Qe.data;
                  var qn = Cr.get(en);
                  var et = qk(Qe, qn);
                  if (et) {
                    W = true;
                    fi(Qe.id);
                  }
                }
              }
            } catch (wt) {
              re.e(wt);
            } finally {
              re.f();
            }
            if (W) {
              $w();
            }
          }
          function rt() {
            var W = Bw(gr.values());
            var re;
            try {
              for (W.s(); !(re = W.n()).done;) {
                var Ie = re.value;
                if (Ie.kind === sc) {
                  var Qe = Ie.data;
                  Cr.delete(Qe);
                  if (Qe.alternate) {
                    Cr.delete(Qe.alternate);
                  }
                } else {
                  Md.delete(Ie.data);
                }
                var en = qk(Ie, undefined);
                if (en) {
                  fi(Ie.id);
                }
              }
            } catch (qn) {
              W.e(qn);
            } finally {
              W.f();
            }
            $w();
          }
          function mt(W, re) {
            var Ie = gr.get(W);
            if (Ie !== undefined) {
              var Qe;
              if (Ie.kind === sc) {
                var en = Ie.data;
                Qe = Cr.get(en);
                if (Qe === undefined && en.alternate !== null) {
                  Qe = Cr.get(en.alternate);
                }
              } else {
                var qn = Ie.data;
                Qe = Md.get(qn);
              }
              if (Qe !== undefined) {
                if (re === "error") {
                  Qe.errors.clear();
                  Qe.errorsCount = 0;
                } else {
                  Qe.warnings.clear();
                  Qe.warningsCount = 0;
                }
                var et = qk(Ie, Qe);
                if (et) {
                  $w();
                  fi(Ie.id);
                }
              }
            }
          }
          function Yt(W) {
            mt(W, "error");
          }
          function ii(W) {
            mt(W, "warn");
          }
          function fi(W) {
            if (dA !== null && dA.id === W) {
              CV = true;
            }
          }
          function vr(W) {
            if (_r == null) {
              return null;
            }
            var re = _r();
            if (re === null) {
              return null;
            }
            if (MG(re)) {
              return null;
            }
            var Ie = vk(x);
            if (Ie === undefined) {
              return null;
            }
            var Qe = lV(re);
            var en = "";
            if (Qe) {
              var qn = Kb(W);
              if (qn) {
                en += `
${qn}`;
              }
              en += LCe(rn, re, Ie);
            } else {
              en = GG(rn, re, Ie);
            }
            return {
              enableOwnerStacks: Qe,
              componentStack: en
            };
          }
          function Yc(W, re) {
            if (_r == null) {
              return;
            }
            var Ie = _r();
            if (Ie === null) {
              return;
            }
            if (W === "error") {
              if (ps.get(Ie) === true || Ie.alternate !== null && ps.get(Ie.alternate) === true) {
                return;
              }
            }
            var Qe = DX.apply(undefined, uu(re));
            var en = Cr.get(Ie);
            if (en === undefined && Ie.alternate !== null) {
              en = Cr.get(Ie.alternate);
              if (en !== undefined) {
                Cr.set(Ie, en);
              }
            }
            if (en === undefined) {
              en = {
                errors: new Map(),
                errorsCount: 0,
                warnings: new Map(),
                warningsCount: 0
              };
              Cr.set(Ie, en);
            }
            var qn = W === "error" ? en.errors : en.warnings;
            var et = qn.get(Qe) || 0;
            qn.set(Qe, et + 1);
            if (W === "error") {
              en.errorsCount++;
            } else {
              en.warningsCount++;
            }
            Rn = true;
          }
          function Ur(W, re, Ie, Qe = "") {
            if (b) {
              var en = re.kind === qo ? re.data.name || "null" : re.data.tag + ":" + (xe(re.data) || "null");
              var qn = re.kind === As ? "<no id>" : re.id;
              var et = Ie === null ? "" : Ie.kind === qo ? Ie.data.name || "null" : Ie.data.tag + ":" + (xe(Ie.data) || "null");
              var wt = Ie === null || Ie.kind === As ? "<no id>" : Ie.id;
              console.groupCollapsed(`[renderer] %c${W} %c${en} (${qn}) %c${Ie ? `${et} (${wt})` : ""} %c${Qe}`, "color: red; font-weight: bold;", "color: blue;", "color: purple;", "color: black;");
              console.log(new Error().stack.split(`
`).slice(1).join(`
`));
              console.groupEnd();
            }
          }
          function Sp(W, re = 0) {
            if (b) {
              var Ie = (W.kind !== qo ? xe(W.data) : W.data.name) || "";
              console.log("  ".repeat(re) + "- " + (W.kind === As ? 0 : W.id) + " (" + Ie + ")", "parent", W.parent === null ? " " : W.parent.kind === As ? 0 : W.parent.id, "next", W.nextSibling === null ? " " : W.nextSibling.id);
              var Qe = W.firstChild;
              while (Qe !== null) {
                Sp(Qe, re + 1);
                Qe = Qe.nextSibling;
              }
            }
          }
          var Gl = new Set();
          var mme = new Set();
          var KG = new Set();
          var yV = new Set();
          var PG = false;
          var wV = new Set();
          function SCe(W) {
            KG.clear();
            Gl.clear();
            mme.clear();
            yV.clear();
            W.forEach(function (re) {
              if (!re.isEnabled) {
                return;
              }
              switch (re.type) {
                case Ple:
                  if (re.isValid && re.value !== "") {
                    Gl.add(new RegExp(re.value, "i"));
                  }
                  break;
                case Kle:
                  KG.add(re.value);
                  break;
                case tw:
                  if (re.isValid && re.value !== "") {
                    mme.add(new RegExp(re.value, "i"));
                  }
                  break;
                case lX:
                  Gl.add(new RegExp("\\("));
                  break;
                case aG:
                  yV.add(re.value);
                  break;
                default:
                  console.warn(`Invalid component filter type "${re.type}"`);
                  break;
              }
            });
          }
          if (window.__REACT_DEVTOOLS_COMPONENT_FILTERS__ != null) {
            var H2n = sG(window.__REACT_DEVTOOLS_COMPONENT_FILTERS__);
            SCe(H2n);
          } else {
            SCe(iw());
          }
          function Y2n(W) {
            if (PA) {
              throw Error("Cannot modify filter preferences while profiling");
            }
            _.getFiberRoots(D).forEach(function (re) {
              var Ie = mA.get(re);
              if (Ie === undefined) {
                throw new Error("Expected the root instance to already exist when applying filters");
              }
              Oc = Ie;
              JCe(Ie);
              mA.delete(re);
              $w(re);
              Oc = null;
            });
            SCe(W);
            tL.clear();
            _.getFiberRoots(D).forEach(function (re) {
              var Ie = re.current;
              var Qe = Cw(Ie);
              mA.set(re, Qe);
              gr.set(Qe.id, Qe);
              if (zp !== null) {
                Ml = true;
              }
              Oc = Qe;
              Cme(Oc.id, re.current);
              eL(re.current, false);
              $w(re);
              Oc = null;
            });
            $w();
            Rn = false;
          }
          function O2n() {
            return Array.from(of);
          }
          function zCe(W, re) {
            if (KG.has(Lo)) {
              return true;
            }
            if (Gl.size > 0) {
              var Ie = W.name;
              if (Ie != null) {
                var Qe = Bw(Gl);
                var en;
                try {
                  for (Qe.s(); !(en = Qe.n()).done;) {
                    var qn = en.value;
                    if (qn.test(Ie)) {
                      return true;
                    }
                  }
                } catch (et) {
                  Qe.e(et);
                } finally {
                  Qe.f();
                }
              }
            }
            if ((W.env == null || yV.has(W.env)) && (re === null || yV.has(re))) {
              return true;
            }
            return false;
          }
          function ume(W) {
            var {
              tag: re,
              type: Ie,
              key: Qe
            } = W;
            switch (re) {
              case Gt:
                return true;
              case S:
              case He:
              case ht:
              case Ot:
              case Oe:
                return true;
              case B:
                return false;
              case m:
                return Qe === null;
              default:
                var en = Ve(Ie);
                switch (en) {
                  case nV:
                  case tV:
                  case iV:
                  case oV:
                  case cV:
                    return true;
                  default:
                    break;
                }
            }
            var qn = TG(W);
            if (KG.has(qn)) {
              return true;
            }
            if (Gl.size > 0) {
              var et = xe(W);
              if (et != null) {
                var wt = Bw(Gl);
                var Dt;
                try {
                  for (wt.s(); !(Dt = wt.n()).done;) {
                    var Tt = Dt.value;
                    if (Tt.test(et)) {
                      return true;
                    }
                  }
                } catch (La) {
                  wt.e(La);
                } finally {
                  wt.f();
                }
              }
            }
            if (yV.has("Client")) {
              switch (re) {
                case Ct:
                case bn:
                case zn:
                case d:
                case Zn:
                case ga:
                case dt:
                case Oa:
                  return true;
              }
            }
            return false;
          }
          function TG(W) {
            var {
              type: re,
              tag: Ie
            } = W;
            switch (Ie) {
              case Un:
                return R_e;
              case Ct:
              case bn:
                return lo;
              case zn:
              case d:
              case Zn:
                return Lo;
              case ga:
                return Fs;
              case B:
                return Ak;
              case Ce:
              case k:
              case L:
                return cA;
              case S:
              case He:
              case m:
                return jA;
              case dt:
              case Oa:
                return Qr;
              case Ki:
                return Ole;
              case zt:
                return Zle;
              case Te:
                return AX;
              case on:
                return Jle;
              default:
                var Qe = Ve(re);
                switch (Qe) {
                  case nV:
                  case tV:
                  case iV:
                    return jA;
                  case $G:
                  case NG:
                    return bi;
                  case aV:
                  case DG:
                    return bi;
                  case oV:
                  case cV:
                    return jA;
                  case FG:
                  case rV:
                    return sX;
                  default:
                    return jA;
                }
            }
          }
          var Oc = null;
          function RCe(W, re) {
            if (ps.size > 0) {
              ps.delete(re);
              if (re.alternate) {
                ps.delete(re.alternate);
              }
              if (ps.size === 0 && Jt != null) {
                Jt(ike);
              }
            }
            if (Ll.size > 0) {
              Ll.delete(re);
              if (re.alternate) {
                Ll.delete(re.alternate);
              }
              if (Ll.size === 0 && Za != null) {
                Za(o6e);
              }
            }
            if (re.tag === k) {
              Fk(W, re.memoizedState);
            } else if (re.tag === Ce || re.tag === He || re.tag === L) {
              RG(W, re.stateNode);
            }
            for (var Ie = re.child; Ie !== null; Ie = Ie.sibling) {
              if (ume(Ie)) {
                RCe(W, Ie);
              }
            }
          }
          function Z2n(W, re) {
            switch (re.tag) {
              case Ct:
                if (W === null) {
                  return {
                    context: null,
                    didHooksChange: false,
                    isFirstMount: true,
                    props: null,
                    state: null
                  };
                } else {
                  var Ie = {
                    context: Y3e(W, re),
                    didHooksChange: false,
                    isFirstMount: false,
                    props: HCe(W.memoizedProps, re.memoizedProps),
                    state: HCe(W.memoizedState, re.memoizedState)
                  };
                  return Ie;
                }
              case zn:
              case d:
              case Zn:
              case ga:
              case dt:
              case Oa:
                if (W === null) {
                  return {
                    context: null,
                    didHooksChange: false,
                    isFirstMount: true,
                    props: null,
                    state: null
                  };
                } else {
                  var Qe = P2n(W.memoizedState, re.memoizedState);
                  var en = {
                    context: Y3e(W, re),
                    didHooksChange: Qe !== null && Qe.length > 0,
                    isFirstMount: false,
                    props: HCe(W.memoizedProps, re.memoizedProps),
                    state: null,
                    hooks: Qe
                  };
                  return en;
                }
              default:
                return null;
            }
          }
          function Y3e(W, re) {
            var Ie = W.dependencies && W.dependencies.firstContext;
            var Qe = re.dependencies && re.dependencies.firstContext;
            while (Ie && Qe) {
              if (Ie.context !== Qe.context) {
                return false;
              }
              if (!hw(Ie.memoizedValue, Qe.memoizedValue)) {
                return true;
              }
              Ie = Ie.next;
              Qe = Qe.next;
            }
            return false;
          }
          function J2n(W) {
            var re = W.queue;
            if (!re) {
              return false;
            }
            var Ie = GCe.bind(re);
            if (Ie("pending")) {
              return true;
            }
            return Ie("value") && Ie("getSnapshot") && typeof re.getSnapshot === "function";
          }
          function K2n(W, re) {
            var Ie = W.memoizedState;
            var Qe = re.memoizedState;
            if (J2n(W)) {
              return Ie !== Qe;
            }
            return false;
          }
          function P2n(W, re) {
            if (W == null || re == null) {
              return null;
            }
            var Ie = [];
            var Qe = 0;
            while (re !== null) {
              if (K2n(W, re)) {
                Ie.push(Qe);
              }
              re = re.next;
              W = W.next;
              Qe++;
            }
            return Ie;
          }
          function HCe(W, re) {
            if (W == null || re == null) {
              return null;
            }
            var Ie = new Set([].concat(uu(Object.keys(W)), uu(Object.keys(re))));
            var Qe = [];
            var en = Bw(Ie);
            var qn;
            try {
              for (en.s(); !(qn = en.n()).done;) {
                var et = qn.value;
                if (W[et] !== re[et]) {
                  Qe.push(et);
                }
              }
            } catch (wt) {
              en.e(wt);
            } finally {
              en.f();
            }
            return Qe;
          }
          function YCe(W, re) {
            switch (re.tag) {
              case Ct:
              case d:
              case Vn:
              case dt:
              case Oa:
              case ga:
                var Ie = 1;
                return (rf(re) & Ie) === Ie;
              default:
                return W.memoizedProps !== re.memoizedProps || W.memoizedState !== re.memoizedState || W.ref !== re.ref;
            }
          }
          var Lk = [];
          var Mk = [];
          var dme = [];
          var BV = new Map();
          var gme = 0;
          var WG = null;
          function Ja(W) {
            Lk.push(W);
          }
          function OCe() {
            if (PA) {
              if (wu != null && wu.durations.length > 0) {
                return false;
              }
            }
            return Lk.length === 0 && Mk.length === 0 && WG === null;
          }
          function T2n(W) {
            if (OCe()) {
              return;
            }
            if (dme !== null) {
              dme.push(W);
            } else {
              _.emit("operations", W);
            }
          }
          function qk(W, re) {
            if (re === undefined) {
              if (W.logCount === 0) {
                return false;
              }
              W.logCount = 0;
              Ja(Q);
              Ja(W.id);
              Ja(0);
              Ja(0);
              return true;
            } else {
              var Ie = re.errorsCount + re.warningsCount;
              if (W.logCount === Ie) {
                return false;
              }
              W.logCount = Ie;
              Ja(Q);
              Ja(W.id);
              Ja(re.errorsCount);
              Ja(re.warningsCount);
              return true;
            }
          }
          function $w(W) {
            if (OCe()) {
              return;
            }
            var re = Mk.length + (WG === null ? 0 : 1);
            var Ie = new Array(3 + gme + (re > 0 ? 2 + re : 0) + Lk.length);
            var Qe = 0;
            Ie[Qe++] = D;
            if (Oc === null) {
              Ie[Qe++] = -1;
            } else {
              Ie[Qe++] = Oc.id;
            }
            Ie[Qe++] = gme;
            BV.forEach(function (et, wt) {
              var Dt = et.encodedString;
              var Tt = Dt.length;
              Ie[Qe++] = Tt;
              for (var La = 0; La < Tt; La++) {
                Ie[Qe + La] = Dt[La];
              }
              Qe += Tt;
            });
            if (re > 0) {
              Ie[Qe++] = y;
              Ie[Qe++] = re;
              for (var en = 0; en < Mk.length; en++) {
                Ie[Qe++] = Mk[en];
              }
              if (WG !== null) {
                Ie[Qe] = WG;
                Qe++;
              }
            }
            for (var qn = 0; qn < Lk.length; qn++) {
              Ie[Qe + qn] = Lk[qn];
            }
            Qe += Lk.length;
            T2n(Ie);
            Lk.length = 0;
            Mk.length = 0;
            WG = null;
            BV.clear();
            gme = 0;
          }
          function bme(W) {
            if (W === null) {
              return 0;
            }
            var re = BV.get(W);
            if (re !== undefined) {
              return re.id;
            }
            var Ie = BV.size + 1;
            var Qe = bX(W);
            BV.set(W, {
              encodedString: Qe,
              id: Ie
            });
            gme += Qe.length + 1;
            return Ie;
          }
          function W2n(W, re) {
            var Ie = W.tag === B;
            var Qe;
            if (Ie) {
              var en = mA.get(W.stateNode);
              if (en === undefined) {
                throw new Error("The root should have been registered at this point");
              }
              Qe = en;
            } else {
              Qe = Cw(W);
            }
            gr.set(Qe.id, Qe);
            var qn = Qe.id;
            if (b) {
              Ur("recordMount()", Qe, re);
            }
            var et = W.hasOwnProperty("treeBaseDuration");
            if (Ie) {
              var wt = W.hasOwnProperty("_debugOwner");
              var Dt = 0;
              if (et) {
                Dt = v;
                if (typeof Pi === "function") {
                  Dt |= F;
                }
              }
              var Tt = x.bundleType === 0;
              Ja(h);
              Ja(qn);
              Ja(Ak);
              Ja((W.mode & En) !== 0 ? 1 : 0);
              Ja(Dt);
              Ja(!Tt && En !== 0 ? 1 : 0);
              Ja(wt ? 1 : 0);
              if (PA) {
                if (nL !== null) {
                  nL.set(qn, cke(W));
                }
              }
            } else {
              var La = W.key;
              var Di = xe(W);
              var fr = TG(W);
              var mi = fme(W);
              var cr = nke(re, mi);
              if (cr !== null && mi === W._debugOwner && W._debugStack != null && cr.source === null) {
                cr.source = W._debugStack;
              }
              var Ei = cr === null ? 0 : cr.id;
              var So = re ? re.kind === As ? re.parent.id : re.id : 0;
              var ms = bme(Di);
              var Dr = La === null ? null : String(La);
              var TA = bme(Dr);
              Ja(h);
              Ja(qn);
              Ja(fr);
              Ja(So);
              Ja(Ei);
              Ja(ms);
              Ja(TA);
              if ((W.mode & En) !== 0) {
                var xc = null;
                var gA = re;
                while (gA !== null) {
                  if (gA.kind === sc) {
                    xc = gA.data;
                    break;
                  }
                  gA = gA.parent;
                }
                if (xc === null || (xc.mode & En) === 0) {
                  Ja(M);
                  Ja(qn);
                  Ja(Tle);
                }
              }
            }
            var Or = Cr.get(W);
            if (Or === undefined && W.alternate !== null) {
              Or = Cr.get(W.alternate);
            }
            qk(Qe, Or);
            if (et) {
              T3e(Qe, null);
            }
            return Qe;
          }
          function O3e(W, re, Ie) {
            var Qe = W.id;
            gr.set(Qe, W);
            var en = W.data;
            var qn = typeof en.key === "string" ? en.key : null;
            var et = en.env;
            var wt = en.name || "";
            if (typeof et === "string") {
              if (Ie !== null) {
                wt = Ie + "(" + wt + ")";
              }
              wt = et + "(" + wt + ")";
            }
            var Dt = tG;
            var Tt = fme(en);
            var La = nke(re, Tt);
            if (La !== null && Tt === en.owner && en.debugStack != null && La.source === null) {
              La.source = en.debugStack;
            }
            var Di = La === null ? 0 : La.id;
            var fr = re ? re.kind === As ? re.parent.id : re.id : 0;
            var mi = bme(wt);
            var cr = qn === null ? null : String(qn);
            var Ei = bme(cr);
            Ja(h);
            Ja(Qe);
            Ja(Dt);
            Ja(fr);
            Ja(Di);
            Ja(mi);
            Ja(Ei);
            var So = Md.get(en);
            qk(W, So);
          }
          function X2n(W) {
            var re = W.data;
            if (b) {
              Ur("recordUnmount()", W, ki);
            }
            if (Nw === W) {
              rke(null);
            }
            var Ie = W.id;
            var Qe = re.tag === B;
            if (Qe) {
              WG = Ie;
            } else {
              Mk.push(Ie);
            }
            gr.delete(W.id);
            RCe(W, re);
          }
          var Sr = null;
          var Ic = null;
          var ki = null;
          function _V(W) {
            var re = ki;
            if (re === null) {
              return;
            }
            W.parent = re;
            if (Ic === null) {
              Ic = W;
              re.firstChild = W;
            } else {
              Ic.nextSibling = W;
              Ic = W;
            }
            W.nextSibling = null;
          }
          function Z3e(W, re) {
            J3e(W, re);
            _V(W);
          }
          function J3e(W, re) {
            if (W.parent === null) {
              if (Sr === W) {
                throw new Error("Remaining children should not have items with no parent");
              } else if (W.nextSibling !== null) {
                throw new Error("A deleted instance should not have next siblings");
              }
              return;
            }
            var Ie = ki;
            if (Ie === null) {
              throw new Error("Should not have a parent if we are at the root");
            }
            if (W.parent !== Ie) {
              throw new Error("Cannot remove a node from a different parent than is being reconciled.");
            }
            if (re === null) {
              if (Sr !== W) {
                throw new Error("Expected a placed child to be moved from the remaining set.");
              }
              Sr = W.nextSibling;
            } else {
              re.nextSibling = W.nextSibling;
            }
            W.nextSibling = null;
            W.parent = null;
          }
          function ZCe() {
            var W = Sr;
            while (W !== null) {
              JCe(W);
              W = Sr;
            }
          }
          function XG(W, re, Ie, Qe, en) {
            var qn = F8n(W, ki);
            var et = ki;
            var wt = Ic;
            var Dt = Sr;
            ki = W;
            Ic = null;
            Sr = null;
            try {
              P3e(re, Ie, Qe, en + 1);
              W3e(W);
            } finally {
              ki = et;
              Ic = wt;
              Sr = Dt;
              c6e(qn);
            }
          }
          function V2n(W) {
            if (Nw === W) {
              rke(null);
            }
            var re = W.id;
            Mk.push(re);
          }
          function K3e(W, re) {
            if (W != null) {
              var Ie = W[re];
              for (var Qe = re + 1; Qe < W.length; Qe++) {
                var en = W[Qe];
                if (typeof en.env === "string") {
                  if (Ie.env !== en.env) {
                    return en.env;
                  } else {
                    return null;
                  }
                }
              }
            }
            return null;
          }
          function P3e(W, re, Ie, Qe) {
            var en = W;
            var qn = null;
            var et = W;
            while (en !== null && en !== re) {
              var wt = 0;
              if (en._debugInfo) {
                for (var Dt = 0; Dt < en._debugInfo.length; Dt++) {
                  var Tt = en._debugInfo[Dt];
                  if (typeof Tt.name !== "string") {
                    continue;
                  }
                  var La = Tt;
                  var Di = K3e(en._debugInfo, Dt);
                  if (La.env != null) {
                    of.add(La.env);
                  }
                  if (Di !== null) {
                    of.add(Di);
                  }
                  if (zCe(La, Di)) {
                    continue;
                  }
                  if (wt === Qe) {
                    if (qn === null || qn.data !== Tt) {
                      if (qn !== null) {
                        XG(qn, et, en, Ie, Qe);
                      }
                      qn = af(La);
                      O3e(qn, ki, Di);
                      _V(qn);
                      et = en;
                    }
                    wt++;
                    break;
                  } else {
                    wt++;
                  }
                }
              }
              if (wt === Qe) {
                if (qn !== null) {
                  XG(qn, et, en, Ie, Qe);
                  qn = null;
                }
                eL(en, Ie);
              }
              en = en.sibling;
            }
            if (qn !== null) {
              XG(qn, et, null, Ie, Qe);
            }
          }
          function VG(W, re) {
            P3e(W, null, re, 0);
          }
          function eL(W, re) {
            var Ie = !ume(W);
            var Qe = null;
            if (Ie) {
              Qe = W2n(W, ki);
              _V(Qe);
              if (b) {
                Ur("mountFiberRecursively()", Qe, ki);
              }
            } else if (ki !== null && ki.kind === qo) {
              if (ki.data === W._debugOwner && W._debugStack != null && ki.source === null) {
                ki.source = W._debugStack;
              }
              Qe = kw(W);
              _V(Qe);
              if (b) {
                Ur("mountFiberRecursively()", Qe, ki);
              }
            }
            var en = oke(W, Qe);
            var qn = ki;
            var et = Ic;
            var wt = Sr;
            if (Qe !== null) {
              ki = Qe;
              Ic = null;
              Sr = null;
            }
            try {
              if (PG) {
                if (re) {
                  var Dt = TG(W);
                  if (Dt === cA) {
                    wV.add(W.stateNode);
                    re = false;
                  }
                }
              }
              if (W.tag === k) {
                var Tt = ki;
                if (Tt === null) {
                  throw new Error("Did not expect a host hoistable to be the root");
                }
                cf(Tt, W.memoizedState);
              } else if (W.tag === Ce || W.tag === He || W.tag === L) {
                var La = ki;
                if (La === null) {
                  throw new Error("Did not expect a host hoistable to be the root");
                }
                bu(La, W.stateNode);
              }
              if (W.tag === Ki) {
                var Di = W.memoizedState !== null;
                if (Di) {
                  var fr = W.child;
                  var mi = fr ? fr.sibling : null;
                  if (mi) {
                    var cr = mi.child;
                    if (cr !== null) {
                      oke(mi, null);
                      VG(cr, re);
                    }
                  }
                } else {
                  var Ei = null;
                  var So = Ot === -1;
                  if (So) {
                    Ei = W.child;
                  } else if (W.child !== null) {
                    Ei = W.child.child;
                    oke(W.child, null);
                  }
                  if (Ei !== null) {
                    VG(Ei, re);
                  }
                }
              } else if (W.child !== null) {
                VG(W.child, re);
              }
            } finally {
              if (Qe !== null) {
                ki = qn;
                Ic = et;
                Sr = wt;
              }
            }
            c6e(en);
          }
          function JCe(W) {
            if (b) {
              Ur("unmountInstanceRecursively()", W, ki);
            }
            var re = ki;
            var Ie = Ic;
            var Qe = Sr;
            ki = W;
            Ic = null;
            Sr = W.firstChild;
            W.firstChild = null;
            try {
              ZCe();
            } finally {
              ki = re;
              Ic = Ie;
              Sr = Qe;
            }
            if (W.kind === sc) {
              X2n(W);
            } else if (W.kind === qo) {
              V2n(W);
            } else {
              RCe(W, W.data);
            }
            J3e(W, null);
          }
          function T3e(W, re) {
            var {
              id: Ie,
              data: Qe
            } = W;
            var en = Qe.actualDuration;
            var qn = Qe.treeBaseDuration;
            W.treeBaseDuration = qn || 0;
            if (PA) {
              if (re == null || qn !== re.treeBaseDuration) {
                var et = Math.floor((qn || 0) * 1000);
                Ja(C);
                Ja(Ie);
                Ja(et);
              }
              if (re == null || YCe(re, Qe)) {
                if (en != null) {
                  var wt = en;
                  var Dt = Qe.child;
                  while (Dt !== null) {
                    wt -= Dt.actualDuration || 0;
                    Dt = Dt.sibling;
                  }
                  var Tt = wu;
                  Tt.durations.push(Ie, en, wt);
                  Tt.maxActualDuration = Math.max(Tt.maxActualDuration, en);
                  if (QV) {
                    var La = Z2n(re, Qe);
                    if (La !== null) {
                      if (Tt.changeDescriptions !== null) {
                        Tt.changeDescriptions.set(Ie, La);
                      }
                    }
                  }
                }
              }
              var Di = Oc.data.stateNode;
              var fr = Di.memoizedUpdaters;
              if (fr != null && (fr.has(Qe) || Qe.alternate !== null && fr.has(Qe.alternate))) {
                var mi = wu;
                if (mi.updaters === null) {
                  mi.updaters = [];
                }
                mi.updaters.push(VCe(W));
              }
            }
          }
          function W3e(W) {
            var re = W.id;
            var Ie = 0;
            for (var Qe = W.firstChild; Qe !== null; Qe = Qe.nextSibling) {
              Ie += Qe.treeBaseDuration;
            }
            if (PA) {
              var en = W.treeBaseDuration;
              if (Ie !== en) {
                var qn = Math.floor((Ie || 0) * 1000);
                Ja(C);
                Ja(re);
                Ja(qn);
              }
            }
            W.treeBaseDuration = Ie;
          }
          function X3e(W) {
            if (b) {
              if (W.firstChild !== null) {
                Ur("recordResetChildren()", W.firstChild, W);
              }
            }
            var re = [];
            var Ie = W.firstChild;
            while (Ie !== null) {
              if (Ie.kind === As) {
                for (var Qe = W.firstChild; Qe !== null; Qe = Qe.nextSibling) {
                  re.push(Qe.id);
                }
              } else {
                re.push(Ie.id);
              }
              Ie = Ie.nextSibling;
            }
            var en = re.length;
            if (en < 2) {
              return;
            }
            Ja(w);
            Ja(W.id);
            Ja(en);
            for (var qn = 0; qn < re.length; qn++) {
              Ja(re[qn]);
            }
          }
          function KCe(W, re, Ie, Qe, en, qn) {
            var et = ki;
            var wt = Ic;
            var Dt = Sr;
            ki = W;
            Ic = null;
            Sr = W.firstChild;
            W.firstChild = null;
            try {
              if (V3e(re, Ie, Qe, en, qn + 1)) {
                X3e(W);
              }
              var Tt = Md.get(W.data);
              qk(W, Tt);
              W3e(W);
            } finally {
              ZCe();
              ki = et;
              Ic = wt;
              Sr = Dt;
            }
          }
          function V3e(W, re, Ie, Qe, en) {
            var qn = false;
            var et = W;
            var wt = Ie;
            var Dt = null;
            var Tt = false;
            var La = W;
            var Di = Ie;
            while (et !== null && et !== re) {
              var fr = 0;
              if (et._debugInfo) {
                for (var mi = 0; mi < et._debugInfo.length; mi++) {
                  var cr = et._debugInfo[mi];
                  if (typeof cr.name !== "string") {
                    continue;
                  }
                  var Ei = cr;
                  var So = K3e(et._debugInfo, mi);
                  if (Ei.env != null) {
                    of.add(Ei.env);
                  }
                  if (So !== null) {
                    of.add(So);
                  }
                  if (zCe(Ei, So)) {
                    continue;
                  }
                  if (fr === en) {
                    if (Dt === null || Dt.data !== Ei) {
                      if (Dt !== null) {
                        if (Tt) {
                          XG(Dt, La, et, Qe, en);
                        } else {
                          KCe(Dt, La, et, Di, Qe, en);
                        }
                      }
                      var ms = null;
                      var Dr = Sr;
                      if (Ei.key != null) {
                        Dr = Sr;
                        while (Dr !== null) {
                          if (Dr.kind === qo && Dr.data.key === Ei.key) {
                            break;
                          }
                          ms = Dr;
                          Dr = Dr.nextSibling;
                        }
                      }
                      if (Dr !== null && Dr.kind === qo && Dr.data.name === Ei.name && Dr.data.env === Ei.env && Dr.data.key === Ei.key) {
                        Dr.data = Ei;
                        Z3e(Dr, ms);
                        Dt = Dr;
                        Tt = false;
                      } else {
                        var TA = af(Ei);
                        O3e(TA, ki, So);
                        _V(TA);
                        Dt = TA;
                        Tt = true;
                        qn = true;
                      }
                      La = et;
                      Di = wt;
                    }
                    fr++;
                    break;
                  } else {
                    fr++;
                  }
                }
              }
              if (fr === en) {
                if (Dt !== null) {
                  if (Tt) {
                    XG(Dt, La, et, Qe, en);
                  } else {
                    KCe(Dt, La, et, Di, Qe, en);
                  }
                  Dt = null;
                }
                var xc = undefined;
                if (wt === et) {
                  xc = et;
                } else {
                  xc = et.alternate;
                }
                var gA = null;
                var Or = null;
                if (xc !== null) {
                  Or = Sr;
                  while (Or !== null) {
                    if (Or.data === xc) {
                      break;
                    }
                    gA = Or;
                    Or = Or.nextSibling;
                  }
                }
                if (Or !== null) {
                  var Rd = Or;
                  if (xc !== wt) {
                    qn = true;
                  }
                  Z3e(Rd, gA);
                  if (TCe(Rd, et, xc, Qe)) {
                    qn = true;
                  }
                } else if (xc !== null && ume(et)) {
                  if (TCe(null, et, xc, Qe)) {
                    qn = true;
                  }
                } else {
                  eL(et, Qe);
                  qn = true;
                }
              }
              et = et.sibling;
              if (!qn && wt !== null) {
                wt = wt.sibling;
              }
            }
            if (Dt !== null) {
              if (Tt) {
                XG(Dt, La, null, Qe, en);
              } else {
                KCe(Dt, La, null, Di, Qe, en);
              }
            }
            if (wt !== null) {
              qn = true;
            }
            return qn;
          }
          function PCe(W, re, Ie) {
            if (W === null) {
              return re !== null;
            }
            return V3e(W, null, re, Ie, 0);
          }
          function TCe(W, re, Ie, Qe) {
            if (b) {
              if (W !== null) {
                Ur("updateFiberRecursively()", W, ki);
              }
            }
            if (PG) {
              var en = TG(re);
              if (Qe) {
                if (en === cA) {
                  wV.add(re.stateNode);
                  Qe = false;
                }
              } else if (en === Lo || en === lo || en === bi || en === Qr || en === Fs) {
                Qe = YCe(Ie, re);
              }
            }
            var qn = ki;
            var et = Ic;
            var wt = Sr;
            if (W !== null) {
              W.data = re;
              if (dA !== null && dA.id === W.id && YCe(Ie, re)) {
                CV = true;
              }
              ki = W;
              Ic = null;
              Sr = W.firstChild;
              W.firstChild = null;
            }
            try {
              if (re.tag === k && Ie.memoizedState !== re.memoizedState) {
                var Dt = ki;
                if (Dt === null) {
                  throw new Error("Did not expect a host hoistable to be the root");
                }
                Fk(Dt, Ie.memoizedState);
                cf(Dt, re.memoizedState);
              } else if ((re.tag === Ce || re.tag === He || re.tag === L) && Ie.stateNode !== re.stateNode) {
                var Tt = ki;
                if (Tt === null) {
                  throw new Error("Did not expect a host hoistable to be the root");
                }
                RG(Tt, Ie.stateNode);
                bu(Tt, re.stateNode);
              }
              var La = re.tag === Ki;
              var Di = false;
              var fr = La && Ie.memoizedState !== null;
              var mi = La && re.memoizedState !== null;
              if (fr && mi) {
                var cr = re.child;
                var Ei = cr ? cr.sibling : null;
                var So = Ie.child;
                var ms = So ? So.sibling : null;
                if (ms == null && Ei != null) {
                  VG(Ei, Qe);
                  Di = true;
                }
                if (Ei != null && ms != null && PCe(Ei, ms, Qe)) {
                  Di = true;
                }
              } else if (fr && !mi) {
                var Dr = re.child;
                if (Dr !== null) {
                  VG(Dr, Qe);
                }
                Di = true;
              } else if (!fr && mi) {
                var TA = re.child;
                var xc = TA ? TA.sibling : null;
                if (xc != null) {
                  VG(xc, Qe);
                  Di = true;
                }
              } else if (re.child !== Ie.child) {
                if (PCe(re.child, Ie.child, Qe)) {
                  Di = true;
                }
              } else if (W !== null) {
                W.firstChild = Sr;
                Sr = null;
                if (PG) {
                  if (Qe) {
                    var gA = n6e(W);
                    gA.forEach(function (aL) {
                      wV.add(aL);
                    });
                  }
                }
              } else if (PCe(re.child, Ie.child, false)) {
                throw new Error("The children should not have changed if we pass in the same set.");
              }
              if (W !== null) {
                var Or = Cr.get(W.data);
                if (Or === undefined && W.data.alternate) {
                  Or = Cr.get(W.data.alternate);
                }
                qk(W, Or);
                var Rd = re.hasOwnProperty("treeBaseDuration");
                if (Rd) {
                  T3e(W, Ie);
                }
              }
              if (Di) {
                if (W !== null) {
                  X3e(W);
                  return false;
                } else {
                  return true;
                }
              } else {
                return false;
              }
            } finally {
              if (W !== null) {
                ZCe();
                ki = qn;
                Ic = et;
                Sr = wt;
              }
            }
          }
          function e8n() {
            PA = false;
          }
          function WCe(W) {
            if (W.memoizedInteractions != null) {
              return true;
            } else if (W.current != null && W.current.hasOwnProperty("treeBaseDuration")) {
              return true;
            } else {
              return false;
            }
          }
          function n8n() {
            var W = dme;
            dme = null;
            if (W !== null && W.length > 0) {
              W.forEach(function (re) {
                _.emit("operations", re);
              });
            } else {
              if (zp !== null) {
                Ml = true;
              }
              _.getFiberRoots(D).forEach(function (re) {
                var Ie = re.current;
                var Qe = Cw(Ie);
                mA.set(re, Qe);
                gr.set(Qe.id, Qe);
                Oc = Qe;
                Cme(Oc.id, re.current);
                if (PA && WCe(re)) {
                  wu = {
                    changeDescriptions: QV ? new Map() : null,
                    durations: [],
                    commitTime: bV() - tke,
                    maxActualDuration: 0,
                    priorityLevel: null,
                    updaters: null,
                    effectDuration: null,
                    passiveEffectDuration: null
                  };
                }
                eL(re.current, false);
                $w(re);
                Rn = false;
                Oc = null;
              });
            }
          }
          function t8n(W) {}
          function a8n(W) {
            if (PA && WCe(W)) {
              if (wu !== null) {
                var re = vX(W);
                var Ie = re.effectDuration;
                var Qe = re.passiveEffectDuration;
                wu.effectDuration = Ie;
                wu.passiveEffectDuration = Qe;
              }
            }
            if (Rn) {
              Yn();
            }
          }
          function i8n(W, re) {
            var Ie = W.current;
            var Qe = null;
            var en = mA.get(W);
            if (!en) {
              en = Cw(Ie);
              mA.set(W, en);
              gr.set(en.id, en);
            } else {
              Qe = en.data;
            }
            Oc = en;
            if (zp !== null) {
              Ml = true;
            }
            if (PG) {
              wV.clear();
            }
            var qn = WCe(W);
            if (PA && qn) {
              wu = {
                changeDescriptions: QV ? new Map() : null,
                durations: [],
                commitTime: bV() - tke,
                maxActualDuration: 0,
                priorityLevel: re == null ? null : L8n(re),
                updaters: null,
                effectDuration: null,
                passiveEffectDuration: null
              };
            }
            if (Qe !== null) {
              var et = Qe.memoizedState != null && Qe.memoizedState.element != null && Qe.memoizedState.isDehydrated !== true;
              var wt = Ie.memoizedState != null && Ie.memoizedState.element != null && Ie.memoizedState.isDehydrated !== true;
              if (!et && wt) {
                Cme(Oc.id, Ie);
                eL(Ie, false);
              } else if (et && wt) {
                TCe(en, Ie, Qe, false);
              } else if (et && !wt) {
                JCe(en);
                $8n(Oc.id);
                mA.delete(W);
              }
            } else {
              Cme(Oc.id, Ie);
              eL(Ie, false);
            }
            if (PA && qn) {
              if (!OCe()) {
                var Dt = IV.get(Oc.id);
                if (Dt != null) {
                  Dt.push(wu);
                } else {
                  IV.set(Oc.id, [wu]);
                }
              }
            }
            $w(W);
            Rn = false;
            if (PG) {
              _.emit("traceUpdates", wV);
            }
            Oc = null;
          }
          function r8n(W) {
            if (W.tag === k) {
              var re = W.memoizedState;
              if (kc(re) === "object" && re !== null && re.instance != null) {
                return re.instance;
              }
            }
            return null;
          }
          function e6e(W, re) {
            if (W.kind !== qo) {
              var Ie = W.data;
              o8n(Ie, re);
              return;
            }
            for (var Qe = W.firstChild; Qe !== null; Qe = Qe.nextSibling) {
              e6e(Qe, re);
            }
          }
          function o8n(W, re) {
            var Ie = W;
            while (true) {
              if (Ie.tag === Ce || Ie.tag === He || Ie.tag === L || Ie.tag === k) {
                var Qe = Ie.stateNode || r8n(Ie);
                if (Qe) {
                  re.push(Qe);
                }
              } else if (Ie.child) {
                Ie.child.return = Ie;
                Ie = Ie.child;
                continue;
              }
              if (Ie === W) {
                return;
              }
              while (!Ie.sibling) {
                if (!Ie.return || Ie.return === W) {
                  return;
                }
                Ie = Ie.return;
              }
              Ie.sibling.return = Ie.return;
              Ie = Ie.sibling;
            }
          }
          function n6e(W) {
            var re = [];
            e6e(W, re);
            return re;
          }
          function t6e(W) {
            try {
              var re = gr.get(W);
              if (re === undefined) {
                console.warn(`Could not find DevToolsInstance with id "${W}"`);
                return null;
              }
              return n6e(re);
            } catch (Ie) {
              return null;
            }
          }
          function XCe(W) {
            var re = gr.get(W);
            if (re === undefined) {
              return null;
            }
            if (re.kind === sc) {
              return xe(re.data);
            } else {
              return re.data.name || "";
            }
          }
          function c8n(W) {
            var re = W;
            while (re && !Ms.has(re)) {
              re = re.parentNode;
            }
            return re;
          }
          function s8n(W) {
            var re = Ms.get(W);
            if (re !== undefined) {
              if (re.kind === As) {
                return re.parent.id;
              }
              return re.id;
            }
            return null;
          }
          function A8n(W, re) {
            if (kV(W)) {
              return SA(dA, re);
            }
            return;
          }
          function l8n(W) {
            var re = gr.get(W);
            if (re === undefined) {
              console.warn(`Could not find DevToolsInstance with id "${W}"`);
              return null;
            }
            if (re.kind !== sc) {
              return null;
            }
            var Ie = re.data;
            var Qe = Ie.elementType;
            var en = Ie.tag;
            var qn = Ie.type;
            switch (en) {
              case Ct:
              case bn:
              case zn:
              case Zn:
              case d:
                return qn;
              case ga:
                return qn.render;
              case dt:
              case Oa:
                if (Qe != null && Qe.type != null) {
                  return Qe.type;
                } else {
                  return qn;
                }
              default:
                return null;
            }
          }
          function VCe(W) {
            if (W.kind === sc) {
              var re = W.data;
              return {
                displayName: xe(re) || "Anonymous",
                id: W.id,
                key: re.key,
                type: TG(re)
              };
            } else {
              var Ie = W.data;
              return {
                displayName: Ie.name || "Anonymous",
                id: W.id,
                key: Ie.key == null ? null : Ie.key,
                type: tG
              };
            }
          }
          function p8n(W) {
            var re = gr.get(W);
            if (re === undefined) {
              console.warn(`Could not find DevToolsInstance with id "${W}"`);
              return null;
            }
            var Ie = VCe(re);
            var Qe = eke(re);
            if (Qe === null) {
              return [Ie];
            }
            Qe.unshift(Ie);
            Qe.reverse();
            return Qe;
          }
          function eke(W) {
            var re = fme(W.data);
            if (re === null) {
              return null;
            }
            var Ie = [];
            var Qe = W.parent;
            while (Qe !== null && re !== null) {
              var en = nke(Qe, re);
              if (en !== null) {
                Ie.push(VCe(en));
                re = fme(re);
                Qe = en.parent;
              } else {
                break;
              }
            }
            return Ie;
          }
          function fme(W) {
            if (W == null) {
              return null;
            }
            if (typeof W.tag === "number") {
              var re = W;
              W = re._debugOwner;
            } else {
              var Ie = W;
              W = Ie.owner;
            }
            while (W) {
              if (typeof W.tag === "number") {
                var Qe = W;
                if (!ume(Qe)) {
                  return Qe;
                }
                W = Qe._debugOwner;
              } else {
                var en = W;
                if (!zCe(en, null)) {
                  return en;
                }
                W = en.owner;
              }
            }
            return null;
          }
          function nke(W, re) {
            if (re == null) {
              return null;
            }
            while (W !== null) {
              if (W.data === re || W.data === re.alternate) {
                if (W.kind === As) {
                  return null;
                }
                return W;
              }
              W = W.parent;
            }
            return null;
          }
          function m8n(W) {
            var re = null;
            var Ie = null;
            var Qe = gr.get(W);
            if (Qe === undefined) {
              console.warn(`Could not find DevToolsInstance with id "${W}"`);
              return {
                instance: re,
                style: Ie
              };
            }
            if (Qe.kind !== sc) {
              return {
                instance: re,
                style: Ie
              };
            }
            var en = Qe.data;
            if (en !== null) {
              re = en.stateNode;
              if (en.memoizedProps !== null) {
                Ie = en.memoizedProps.style;
              }
            }
            return {
              instance: re,
              style: Ie
            };
          }
          function hme(W) {
            var {
              tag: re,
              type: Ie
            } = W;
            switch (re) {
              case Ct:
              case bn:
                var Qe = W.stateNode;
                return typeof Ie.getDerivedStateFromError === "function" || Qe !== null && typeof Qe.componentDidCatch === "function";
              default:
                return false;
            }
          }
          function a6e(W) {
            var re = gr.get(W);
            if (re === undefined) {
              console.warn(`Could not find DevToolsInstance with id "${W}"`);
              return null;
            }
            if (re.kind === qo) {
              return d8n(re);
            }
            if (re.kind === sc) {
              return u8n(re);
            }
            throw new Error("Unsupported instance kind");
          }
          function u8n(W) {
            var re = W.data;
            if (re == null) {
              return null;
            }
            var {
              stateNode: Ie,
              key: Qe,
              memoizedProps: en,
              memoizedState: qn,
              dependencies: et,
              tag: wt,
              type: Dt
            } = re;
            var Tt = TG(re);
            var La = (wt === d || wt === Oa || wt === ga) && (!!qn || !!et);
            var Di = !La && wt !== Wn;
            var fr = Ve(Dt);
            var mi = false;
            var cr = null;
            if (wt === Ct || wt === d || wt === bn || wt === zn || wt === Zn || wt === dt || wt === ga || wt === Oa) {
              mi = true;
              if (Ie && Ie.context != null) {
                var Ei = Tt === lo && !Dt.contextTypes && !Dt.contextType;
                if (!Ei) {
                  cr = Ie.context;
                }
              }
            } else if ((fr === aV || fr === DG) && (Dt._context !== undefined || Dt.Provider !== Dt)) {
              var So = Dt._context || Dt;
              cr = So._currentValue || null;
              var ms = re.return;
              while (ms !== null) {
                var Dr = ms.type;
                var TA = Ve(Dr);
                if (TA === $G || TA === NG) {
                  var xc = Dr._context || Dr.context;
                  if (xc === So) {
                    cr = ms.memoizedProps.value;
                    break;
                  }
                }
                ms = ms.return;
              }
            } else if (fr === Xpe) {
              var gA = Dt._context;
              cr = gA._currentValue || null;
              var Or = re.return;
              while (Or !== null) {
                var Rd = Or.type;
                var aL = Ve(Rd);
                if (aL === DG) {
                  var Uk = Rd;
                  if (Uk === gA) {
                    cr = Or.memoizedProps.value;
                    break;
                  }
                }
                Or = Or.return;
              }
            }
            var xV = false;
            if (cr !== null) {
              xV = !!Dt.contextTypes;
              cr = {
                value: cr
              };
            }
            var S8n = eke(W);
            var p6e = null;
            if (La) {
              var ske = {};
              for (var Ake in console) {
                try {
                  ske[Ake] = console[Ake];
                  console[Ake] = function () {};
                } catch (H8n) {}
              }
              try {
                p6e = Wpe.inspectHooksOfFiber(re, vk(x));
              } finally {
                for (var m6e in ske) {
                  try {
                    console[m6e] = ske[m6e];
                  } catch (H8n) {}
                }
              }
            }
            var u6e = null;
            var vV = re;
            var d6e = false;
            var g6e = false;
            while (vV.return !== null) {
              var b6e = vV;
              vV = vV.return;
              if (b6e.tag === Ki) {
                g6e = true;
              } else if (hme(b6e)) {
                d6e = true;
              }
            }
            var lke = vV.stateNode;
            if (lke != null && lke._debugRootType !== null) {
              u6e = lke._debugRootType;
            }
            var z8n = wt === Ki && qn !== null;
            var f6e = false;
            if (hme(re)) {
              var R8n = 128;
              f6e = (re.flags & R8n) !== 0 || ps.get(re) === true || re.alternate !== null && ps.get(re.alternate) === true;
            }
            var h6e = {
              stylex: null
            };
            if (tme) {
              if (en != null && en.hasOwnProperty("xstyle")) {
                h6e.stylex = Dl(en.xstyle);
              }
            }
            var y6e = null;
            if (mi) {
              y6e = j8n(W);
            }
            var iL = Cr.get(re);
            if (iL === undefined && re.alternate !== null) {
              iL = Cr.get(re.alternate);
            }
            var w6e = null;
            if (Tt === cA) {
              w6e = fV(re.stateNode);
            }
            return {
              id: W.id,
              canEditHooks: typeof ji === "function",
              canEditFunctionProps: typeof Sd === "function",
              canEditHooksAndDeletePaths: typeof Uo === "function",
              canEditHooksAndRenamePaths: typeof Nl === "function",
              canEditFunctionPropsDeletePaths: typeof zd === "function",
              canEditFunctionPropsRenamePaths: typeof lf === "function",
              canToggleError: Ir && d6e,
              isErrored: f6e,
              canToggleSuspense: Ec && g6e && (!z8n || Ll.has(re) || re.alternate !== null && Ll.has(re.alternate)),
              canViewSource: mi,
              source: y6e,
              hasLegacyContext: xV,
              key: Qe ?? null,
              type: Tt,
              context: cr,
              hooks: p6e,
              props: en,
              state: Di ? qn : null,
              errors: iL === undefined ? [] : Array.from(iL.errors.entries()),
              warnings: iL === undefined ? [] : Array.from(iL.warnings.entries()),
              owners: S8n,
              rootType: u6e,
              rendererPackageName: x.rendererPackageName,
              rendererVersion: x.version,
              plugins: h6e,
              nativeTag: w6e
            };
          }
          function d8n(W) {
            var re = true;
            var Ie = l6e(W);
            var Qe = W.data;
            var en = typeof Qe.key === "string" ? Qe.key : null;
            var qn = Qe.props == null ? null : Qe.props;
            var et = eke(W);
            var wt = null;
            var Dt = false;
            var Tt = false;
            var La = ake(W);
            if (La !== null) {
              var Di = La;
              while (Di.return !== null) {
                var fr = Di;
                Di = Di.return;
                if (fr.tag === Ki) {
                  Tt = true;
                } else if (hme(fr)) {
                  Dt = true;
                }
              }
              var mi = Di.stateNode;
              if (mi != null && mi._debugRootType !== null) {
                wt = mi._debugRootType;
              }
            }
            var cr = {
              stylex: null
            };
            var Ei = Md.get(Qe);
            return {
              id: W.id,
              canEditHooks: false,
              canEditFunctionProps: false,
              canEditHooksAndDeletePaths: false,
              canEditHooksAndRenamePaths: false,
              canEditFunctionPropsDeletePaths: false,
              canEditFunctionPropsRenamePaths: false,
              canToggleError: Ir && Dt,
              isErrored: false,
              canToggleSuspense: Ec && Tt,
              canViewSource: re,
              source: Ie,
              hasLegacyContext: false,
              key: en,
              type: tG,
              context: null,
              hooks: null,
              props: qn,
              state: null,
              errors: Ei === undefined ? [] : Array.from(Ei.errors.entries()),
              warnings: Ei === undefined ? [] : Array.from(Ei.warnings.entries()),
              owners: et,
              rootType: wt,
              rendererPackageName: x.rendererPackageName,
              rendererVersion: x.version,
              plugins: cr,
              nativeTag: null
            };
          }
          var dA = null;
          var CV = false;
          var yme = {};
          function kV(W) {
            return dA !== null && dA.id === W;
          }
          function g8n(W) {
            return kV(W) && !CV;
          }
          function b8n(W) {
            var re = yme;
            W.forEach(function (Ie) {
              if (!re[Ie]) {
                re[Ie] = {};
              }
              re = re[Ie];
            });
          }
          function EV(W, re) {
            return function Ie(Qe) {
              switch (re) {
                case "hooks":
                  if (Qe.length === 1) {
                    return true;
                  }
                  if (Qe[Qe.length - 2] === "hookSource" && Qe[Qe.length - 1] === "fileName") {
                    return true;
                  }
                  if (Qe[Qe.length - 1] === "subHooks" || Qe[Qe.length - 2] === "subHooks") {
                    return true;
                  }
                  break;
                default:
                  break;
              }
              var en = W === null ? yme : yme[W];
              if (!en) {
                return false;
              }
              for (var qn = 0; qn < Qe.length; qn++) {
                en = en[Qe[qn]];
                if (!en) {
                  return false;
                }
              }
              return true;
            };
          }
          function f8n(W) {
            var {
              hooks: re,
              id: Ie,
              props: Qe
            } = W;
            var en = gr.get(Ie);
            if (en === undefined) {
              console.warn(`Could not find DevToolsInstance with id "${Ie}"`);
              return;
            }
            if (en.kind !== sc) {
              return;
            }
            var qn = en.data;
            var et = qn.elementType;
            var wt = qn.stateNode;
            var Dt = qn.tag;
            var Tt = qn.type;
            switch (Dt) {
              case Ct:
              case bn:
              case Zn:
                N.$r = wt;
                break;
              case zn:
              case d:
                N.$r = {
                  hooks: re,
                  props: Qe,
                  type: Tt
                };
                break;
              case ga:
                N.$r = {
                  hooks: re,
                  props: Qe,
                  type: Tt.render
                };
                break;
              case dt:
              case Oa:
                N.$r = {
                  hooks: re,
                  props: Qe,
                  type: et != null && et.type != null ? et.type : Tt
                };
                break;
              default:
                N.$r = null;
                break;
            }
          }
          function h8n(W, re, Ie) {
            if (kV(W)) {
              var Qe = SA(dA, re);
              var en = `\$reactTemp${Ie}`;
              window[en] = Qe;
              console.log(en);
              console.log(Qe);
            }
          }
          function y8n(W, re) {
            if (kV(W)) {
              var Ie = SA(dA, re);
              return uG(Ie);
            }
          }
          function w8n(W, re, Ie, Qe) {
            if (Ie !== null) {
              b8n(Ie);
            }
            if (kV(re) && !Qe) {
              if (!CV) {
                if (Ie !== null) {
                  var en = null;
                  if (Ie[0] === "hooks") {
                    en = "hooks";
                  }
                  return {
                    id: re,
                    responseID: W,
                    type: "hydrated-path",
                    path: Ie,
                    value: ru(SA(dA, Ie), EV(null, en), Ie)
                  };
                } else {
                  return {
                    id: re,
                    responseID: W,
                    type: "no-change"
                  };
                }
              }
            } else {
              yme = {};
            }
            CV = false;
            try {
              dA = a6e(re);
            } catch (Tt) {
              if (Tt.name === "ReactDebugToolsRenderError") {
                var qn = "Error rendering inspected element.";
                var et;
                console.error(`${qn}

`, Tt);
                if (Tt.cause != null) {
                  var wt = XCe(re);
                  console.error(`${"React DevTools encountered an error while trying to inspect hooks. This is most likely caused by an error in current inspected component" + (wt != null ? `: "${wt}".` : ".")}
The error thrown in the component is: 

`, Tt.cause);
                  if (Tt.cause instanceof Error) {
                    qn = Tt.cause.message || qn;
                    et = Tt.cause.stack;
                  }
                }
                return {
                  type: "error",
                  errorType: "user",
                  id: re,
                  responseID: W,
                  message: qn,
                  stack: et
                };
              }
              if (Tt.name === "ReactDebugToolsUnsupportedHookError") {
                return {
                  type: "error",
                  errorType: "unknown-hook",
                  id: re,
                  responseID: W,
                  message: "Unsupported hook in the react-debug-tools package: " + Tt.message
                };
              }
              console.error(`Error inspecting element.

`, Tt);
              return {
                type: "error",
                errorType: "uncaught",
                id: re,
                responseID: W,
                message: Tt.message,
                stack: Tt.stack
              };
            }
            if (dA === null) {
              return {
                id: re,
                responseID: W,
                type: "not-found"
              };
            }
            f8n(dA);
            var Dt = Hc({}, dA);
            Dt.context = ru(Dt.context, EV("context", null));
            Dt.hooks = ru(Dt.hooks, EV("hooks", "hooks"));
            Dt.props = ru(Dt.props, EV("props", null));
            Dt.state = ru(Dt.state, EV("state", null));
            return {
              id: re,
              responseID: W,
              type: "full-data",
              value: Dt
            };
          }
          function B8n(W) {
            var re = g8n(W) ? dA : a6e(W);
            if (re === null) {
              console.warn(`Could not find DevToolsInstance with id "${W}"`);
              return;
            }
            var Ie = XCe(W);
            var Qe = typeof console.groupCollapsed === "function";
            if (Qe) {
              console.groupCollapsed(`[Click to expand] %c<${Ie || "Component"} />`, "color: var(--dom-tag-name-color); font-weight: normal;");
            }
            if (re.props !== null) {
              console.log("Props:", re.props);
            }
            if (re.state !== null) {
              console.log("State:", re.state);
            }
            if (re.hooks !== null) {
              console.log("Hooks:", re.hooks);
            }
            var en = t6e(W);
            if (en !== null) {
              console.log("Nodes:", en);
            }
            if (window.chrome || /firefox/i.test(navigator.userAgent)) {
              console.log("Right-click any value to save it as a global variable for further inspection.");
            }
            if (Qe) {
              console.groupEnd();
            }
          }
          function _8n(W, re, Ie, Qe) {
            var en = gr.get(re);
            if (en === undefined) {
              console.warn(`Could not find DevToolsInstance with id "${re}"`);
              return;
            }
            if (en.kind !== sc) {
              return;
            }
            var qn = en.data;
            if (qn !== null) {
              var et = qn.stateNode;
              switch (W) {
                case "context":
                  Qe = Qe.slice(1);
                  switch (qn.tag) {
                    case Ct:
                      if (Qe.length === 0) ;else {
                        Jb(et.context, Qe);
                      }
                      et.forceUpdate();
                      break;
                    case d:
                      break;
                  }
                  break;
                case "hooks":
                  if (typeof Uo === "function") {
                    Uo(qn, Ie, Qe);
                  }
                  break;
                case "props":
                  if (et === null) {
                    if (typeof zd === "function") {
                      zd(qn, Qe);
                    }
                  } else {
                    qn.pendingProps = Dp(et.props, Qe);
                    et.forceUpdate();
                  }
                  break;
                case "state":
                  Jb(et.state, Qe);
                  et.forceUpdate();
                  break;
              }
            }
          }
          function C8n(W, re, Ie, Qe, en) {
            var qn = gr.get(re);
            if (qn === undefined) {
              console.warn(`Could not find DevToolsInstance with id "${re}"`);
              return;
            }
            if (qn.kind !== sc) {
              return;
            }
            var et = qn.data;
            if (et !== null) {
              var wt = et.stateNode;
              switch (W) {
                case "context":
                  Qe = Qe.slice(1);
                  en = en.slice(1);
                  switch (et.tag) {
                    case Ct:
                      if (Qe.length === 0) ;else {
                        rw(wt.context, Qe, en);
                      }
                      wt.forceUpdate();
                      break;
                    case d:
                      break;
                  }
                  break;
                case "hooks":
                  if (typeof Nl === "function") {
                    Nl(et, Ie, Qe, en);
                  }
                  break;
                case "props":
                  if (wt === null) {
                    if (typeof lf === "function") {
                      lf(et, Qe, en);
                    }
                  } else {
                    et.pendingProps = ou(wt.props, Qe, en);
                    wt.forceUpdate();
                  }
                  break;
                case "state":
                  rw(wt.state, Qe, en);
                  wt.forceUpdate();
                  break;
              }
            }
          }
          function k8n(W, re, Ie, Qe, en) {
            var qn = gr.get(re);
            if (qn === undefined) {
              console.warn(`Could not find DevToolsInstance with id "${re}"`);
              return;
            }
            if (qn.kind !== sc) {
              return;
            }
            var et = qn.data;
            if (et !== null) {
              var wt = et.stateNode;
              switch (W) {
                case "context":
                  Qe = Qe.slice(1);
                  switch (et.tag) {
                    case Ct:
                      if (Qe.length === 0) {
                        wt.context = en;
                      } else {
                        dk(wt.context, Qe, en);
                      }
                      wt.forceUpdate();
                      break;
                    case d:
                      break;
                  }
                  break;
                case "hooks":
                  if (typeof ji === "function") {
                    ji(et, Ie, Qe, en);
                  }
                  break;
                case "props":
                  switch (et.tag) {
                    case Ct:
                      et.pendingProps = Fp(wt.props, Qe, en);
                      wt.forceUpdate();
                      break;
                    default:
                      if (typeof Sd === "function") {
                        Sd(et, Qe, en);
                      }
                      break;
                  }
                  break;
                case "state":
                  switch (et.tag) {
                    case Ct:
                      dk(wt.state, Qe, en);
                      wt.forceUpdate();
                      break;
                  }
                  break;
              }
            }
          }
          var wu = null;
          var nL = null;
          var wme = null;
          var PA = false;
          var tke = 0;
          var QV = false;
          var Bme = false;
          var IV = null;
          function E8n() {
            var W = [];
            if (IV === null) {
              throw Error("getProfilingData() called before any profiling data was recorded");
            }
            IV.forEach(function (Dt, Tt) {
              var La = [];
              var Di = nL !== null && nL.get(Tt) || "Unknown";
              var fr = wme !== null && wme.get(Tt) || [];
              Dt.forEach(function (mi, cr) {
                var {
                  changeDescriptions: Ei,
                  durations: So,
                  effectDuration: ms,
                  maxActualDuration: Dr,
                  passiveEffectDuration: TA,
                  priorityLevel: xc,
                  commitTime: gA,
                  updaters: Or
                } = mi;
                var Rd = [];
                var aL = [];
                for (var Uk = 0; Uk < So.length; Uk += 3) {
                  var xV = So[Uk];
                  Rd.push([xV, pw(So[Uk + 1])]);
                  aL.push([xV, pw(So[Uk + 2])]);
                }
                La.push({
                  changeDescriptions: Ei !== null ? Array.from(Ei.entries()) : null,
                  duration: pw(Dr),
                  effectDuration: ms !== null ? pw(ms) : null,
                  fiberActualDurations: Rd,
                  fiberSelfDurations: aL,
                  passiveEffectDuration: TA !== null ? pw(TA) : null,
                  priorityLevel: xc,
                  timestamp: gA,
                  updaters: Or
                });
              });
              W.push({
                commitData: La,
                displayName: Di,
                initialTreeBaseDurations: fr,
                rootID: Tt
              });
            });
            var re = null;
            if (typeof Ss === "function") {
              var Ie = Ss();
              if (Ie) {
                var {
                  batchUIDToMeasuresMap: Qe,
                  internalModuleSourceToRanges: en,
                  laneToLabelMap: qn,
                  laneToReactMeasureMap: et
                } = Ie;
                var wt = tf(Ie, ["batchUIDToMeasuresMap", "internalModuleSourceToRanges", "laneToLabelMap", "laneToReactMeasureMap"]);
                re = Hc(Hc({}, wt), {}, {
                  batchUIDToMeasuresKeyValueArray: Array.from(Qe.entries()),
                  internalModuleSourceToRanges: Array.from(en.entries()),
                  laneToLabelKeyValueArray: Array.from(qn.entries()),
                  laneToReactMeasureKeyValueArray: Array.from(et.entries())
                });
              }
            }
            return {
              dataForRoots: W,
              rendererID: D,
              timelineData: re
            };
          }
          function i6e(W, re) {
            if (W.kind !== As) {
              re.push([W.id, W.treeBaseDuration]);
            }
            for (var Ie = W.firstChild; Ie !== null; Ie = Ie.nextSibling) {
              i6e(Ie, re);
            }
          }
          function r6e(W, re) {
            if (PA) {
              return;
            }
            QV = W;
            Bme = re;
            nL = new Map();
            wme = new Map();
            _.getFiberRoots(D).forEach(function (Ie) {
              var Qe = mA.get(Ie);
              if (Qe === undefined) {
                throw new Error("Expected the root instance to already exist when starting profiling");
              }
              var en = Qe.id;
              nL.set(en, cke(Ie.current));
              var qn = [];
              i6e(Qe, qn);
              wme.set(en, qn);
            });
            PA = true;
            tke = bV();
            IV = new Map();
            if (xr !== null) {
              xr(true, Bme);
            }
          }
          function Q8n() {
            PA = false;
            QV = false;
            if (xr !== null) {
              xr(false, Bme);
            }
            Bme = false;
          }
          if (X) {
            r6e(ke.recordChangeDescriptions, ke.recordTimeline);
          }
          function ake(W) {
            if (W.kind === qo) {
              var re = W;
              while (re.kind === qo) {
                if (re.firstChild === null) {
                  return null;
                }
                re = re.firstChild;
              }
              return re.data.return;
            } else {
              return W.data;
            }
          }
          function ike() {
            return null;
          }
          var ps = new Map();
          function I8n(W) {
            if (typeof Jt !== "function") {
              throw new Error("Expected overrideError() to not get called for earlier React versions.");
            }
            var re = ps.get(W);
            if (re === false) {
              ps.delete(W);
              if (ps.size === 0) {
                Jt(ike);
              }
              return false;
            }
            if (re === undefined && W.alternate !== null) {
              re = ps.get(W.alternate);
              if (re === false) {
                ps.delete(W.alternate);
                if (ps.size === 0) {
                  Jt(ike);
                }
              }
            }
            if (re === undefined) {
              return false;
            }
            return re;
          }
          function x8n(W, re) {
            if (typeof Jt !== "function" || typeof vi !== "function") {
              throw new Error("Expected overrideError() to not get called for earlier React versions.");
            }
            var Ie = gr.get(W);
            if (Ie === undefined) {
              return;
            }
            var Qe = ake(Ie);
            if (Qe === null) {
              return;
            }
            var en = Qe;
            while (!hme(en)) {
              if (en.return === null) {
                return;
              }
              en = en.return;
            }
            ps.set(en, re);
            if (en.alternate !== null) {
              ps.delete(en.alternate);
            }
            if (ps.size === 1) {
              Jt(I8n);
            }
            vi(en);
          }
          function o6e() {
            return false;
          }
          var Ll = new Set();
          function v8n(W) {
            return Ll.has(W) || W.alternate !== null && Ll.has(W.alternate);
          }
          function D8n(W, re) {
            if (typeof Za !== "function" || typeof vi !== "function") {
              throw new Error("Expected overrideSuspense() to not get called for earlier React versions.");
            }
            var Ie = gr.get(W);
            if (Ie === undefined) {
              return;
            }
            var Qe = ake(Ie);
            if (Qe === null) {
              return;
            }
            var en = Qe;
            while (en.tag !== Ki) {
              if (en.return === null) {
                return;
              }
              en = en.return;
            }
            if (en.alternate !== null) {
              Ll.delete(en.alternate);
            }
            if (re) {
              Ll.add(en);
              if (Ll.size === 1) {
                Za(v8n);
              }
            } else {
              Ll.delete(en);
              if (Ll.size === 0) {
                Za(o6e);
              }
            }
            vi(en);
          }
          var zp = null;
          var jk = null;
          var Nw = null;
          var Gw = -1;
          var Ml = false;
          function rke(W) {
            if (W === null) {
              jk = null;
              Nw = null;
              Gw = -1;
              Ml = false;
            }
            zp = W;
          }
          function oke(W, re) {
            if (zp === null || !Ml) {
              return false;
            }
            var Ie = W.return;
            var Qe = Ie !== null ? Ie.alternate : null;
            if (jk === Ie || jk === Qe && Qe !== null) {
              var en = s6e(W);
              var qn = zp[Gw + 1];
              if (qn === undefined) {
                throw new Error("Expected to see a frame at the next depth.");
              }
              if (en.index === qn.index && en.key === qn.key && en.displayName === qn.displayName) {
                jk = W;
                if (re !== null && re.kind === sc) {
                  Nw = re;
                }
                Gw++;
                if (Gw === zp.length - 1) {
                  Ml = false;
                } else {
                  Ml = true;
                }
                return false;
              }
            }
            if (jk === null && re === null) {
              return true;
            }
            Ml = false;
            return true;
          }
          function F8n(W, re) {
            if (zp === null || !Ml) {
              return false;
            }
            if (Nw === re) {
              var Ie = A6e(W);
              var Qe = zp[Gw + 1];
              if (Qe === undefined) {
                throw new Error("Expected to see a frame at the next depth.");
              }
              if (Ie.index === Qe.index && Ie.key === Qe.key && Ie.displayName === Qe.displayName) {
                jk = null;
                Nw = W;
                Gw++;
                if (Gw === zp.length - 1) {
                  Ml = false;
                } else {
                  Ml = true;
                }
                return false;
              }
            }
            if (jk !== null) {
              return true;
            }
            Ml = false;
            return true;
          }
          function c6e(W) {
            Ml = W;
          }
          var _me = new Map();
          var tL = new Map();
          function Cme(W, re) {
            var Ie = cke(re);
            var Qe = tL.get(Ie) || 0;
            tL.set(Ie, Qe + 1);
            var en = `${Ie}:${Qe}`;
            _me.set(W, en);
          }
          function $8n(W) {
            var re = _me.get(W);
            if (re === undefined) {
              throw new Error("Expected root pseudo key to be known.");
            }
            var Ie = re.slice(0, re.lastIndexOf(":"));
            var Qe = tL.get(Ie);
            if (Qe === undefined) {
              throw new Error("Expected counter to be known.");
            }
            if (Qe > 1) {
              tL.set(Ie, Qe - 1);
            } else {
              tL.delete(Ie);
            }
            _me.delete(W);
          }
          function cke(W) {
            var re = null;
            var Ie = null;
            var Qe = W.child;
            for (var en = 0; en < 3; en++) {
              if (Qe === null) {
                break;
              }
              var qn = xe(Qe);
              if (qn !== null) {
                if (typeof Qe.type === "function") {
                  re = qn;
                } else if (Ie === null) {
                  Ie = qn;
                }
              }
              if (re !== null) {
                break;
              }
              Qe = Qe.child;
            }
            return re || Ie || "Anonymous";
          }
          function s6e(W) {
            var re = W.key;
            var Ie = xe(W);
            var Qe = W.index;
            switch (W.tag) {
              case B:
                var en = mA.get(W.stateNode);
                if (en === undefined) {
                  throw new Error("Expected the root instance to exist when computing a path");
                }
                var qn = _me.get(en.id);
                if (qn === undefined) {
                  throw new Error("Expected mounted root to have known pseudo key.");
                }
                Ie = qn;
                break;
              case Ce:
                Ie = W.type;
                break;
              default:
                break;
            }
            return {
              displayName: Ie,
              key: re,
              index: Qe
            };
          }
          function A6e(W) {
            return {
              displayName: W.data.name || "",
              key: W.data.key == null ? null : W.data.key,
              index: -1
            };
          }
          function N8n(W) {
            var re = gr.get(W);
            if (re === undefined) {
              return null;
            }
            var Ie = [];
            var Qe = re;
            while (Qe.kind === qo) {
              Ie.push(A6e(Qe));
              if (Qe.parent === null) {
                return null;
              }
              Qe = Qe.parent;
            }
            var en = Qe.data;
            while (en !== null) {
              Ie.push(s6e(en));
              en = en.return;
            }
            Ie.reverse();
            return Ie;
          }
          function G8n() {
            if (zp === null) {
              return null;
            }
            if (Nw === null) {
              return null;
            }
            return {
              id: Nw.id,
              isFullMatch: Gw === zp.length - 1
            };
          }
          var L8n = function W(re) {
            if (re == null) {
              return "Unknown";
            }
            switch (re) {
              case Sn:
                return "Immediate";
              case Ut:
                return "User-Blocking";
              case Ga:
                return "Normal";
              case Ht:
                return "Low";
              case ha:
                return "Idle";
              case br:
              default:
                return "Unknown";
            }
          };
          function M8n(W) {
            PG = W;
          }
          function q8n(W) {
            return gr.has(W);
          }
          function j8n(W) {
            var re = l6e(W);
            if (re !== null) {
              return re;
            }
            var Ie = vk(x);
            var Qe = Ie == null ? null : LG(rn, W.data, Ie);
            if (Qe === null) {
              return null;
            }
            var en = gG(Qe);
            W.source = en;
            return en;
          }
          function l6e(W) {
            var re = W.source;
            if (re === null) {
              return null;
            }
            if (W.kind === qo) {
              var Ie = W.data.debugLocation;
              if (Ie != null) {
                re = Ie;
              }
            }
            if (zG(re)) {
              return W.source = NX(re);
            }
            if (typeof re === "string") {
              var Qe = re.lastIndexOf(`
`);
              var en = Qe === -1 ? re : re.slice(Qe + 1);
              return W.source = gG(en);
            }
            return re;
          }
          var U8n = {};
          return Hc({
            cleanup: e8n,
            clearErrorsAndWarnings: rt,
            clearErrorsForElementID: Yt,
            clearWarningsForElementID: ii,
            getSerializedElementValueByPath: y8n,
            deletePath: _8n,
            findHostInstancesForElementID: t6e,
            flushInitialOperations: n8n,
            getBestMatchForTrackedPath: G8n,
            getDisplayNameForElementID: XCe,
            getNearestMountedDOMNode: c8n,
            getElementIDForHostInstance: s8n,
            getInstanceAndStyle: m8n,
            getOwnersList: p8n,
            getPathForElement: N8n,
            getProfilingData: E8n,
            handleCommitFiberRoot: i8n,
            handleCommitFiberUnmount: t8n,
            handlePostCommitFiberRoot: a8n,
            hasElementWithId: q8n,
            inspectElement: w8n,
            logElementToConsole: B8n,
            getComponentStack: vr,
            getElementAttributeByPath: A8n,
            getElementSourceFunctionById: l8n,
            onErrorOrWarning: Yc,
            overrideError: x8n,
            overrideSuspense: D8n,
            overrideValueAtPath: k8n,
            renamePath: C8n,
            renderer: x,
            setTraceUpdatesEnabled: M8n,
            setTrackedPath: rke,
            startProfiling: r6e,
            stopProfiling: Q8n,
            storeAsGlobal: h8n,
            updateComponentFilters: Y2n,
            getEnvironmentNames: O2n
          }, U8n);
        }
        function Wa(_, D, x) {
          var N = _[D];
          _[D] = function (X) {
            return x.call(this, N, arguments);
          };
          return N;
        }
        function er(_, D) {
          var x = {};
          for (var N in D) {
            x[N] = Wa(_, N, D[N]);
          }
          return x;
        }
        function mo(_, D) {
          for (var x in D) {
            _[x] = D[x];
          }
        }
        function JA(_) {
          if (typeof _.forceUpdate === "function") {
            _.forceUpdate();
          } else if (_.updater != null && typeof _.updater.enqueueForceUpdate === "function") {
            _.updater.enqueueForceUpdate(this, function () {}, "forceUpdate");
          }
        }
        function sf(_, D) {
          var x = Object.keys(_);
          if (Object.getOwnPropertySymbols) {
            var N = Object.getOwnPropertySymbols(_);
            if (D) {
              N = N.filter(function (X) {
                return Object.getOwnPropertyDescriptor(_, X).enumerable;
              });
            }
            x.push.apply(x, N);
          }
          return x;
        }
        function KA(_) {
          for (var D = 1; D < arguments.length; D++) {
            var x = arguments[D] ?? {};
            if (D % 2) {
              sf(Object(x), true).forEach(function (N) {
                HG(_, N, x[N]);
              });
            } else if (Object.getOwnPropertyDescriptors) {
              Object.defineProperties(_, Object.getOwnPropertyDescriptors(x));
            } else {
              sf(Object(x)).forEach(function (N) {
                Object.defineProperty(_, N, Object.getOwnPropertyDescriptor(x, N));
              });
            }
          }
          return _;
        }
        function HG(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        function fu(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            fu = function D(x) {
              return typeof x;
            };
          } else {
            fu = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return fu(_);
        }
        function Mp(_) {
          var D = null;
          var x = null;
          if (_._currentElement != null) {
            if (_._currentElement.key) {
              x = String(_._currentElement.key);
            }
            var N = _._currentElement.type;
            if (typeof N === "string") {
              D = N;
            } else if (typeof N === "function") {
              D = oG(N);
            }
          }
          return {
            displayName: D,
            key: x
          };
        }
        function qp(_) {
          if (_._currentElement != null) {
            var D = _._currentElement.type;
            if (typeof D === "function") {
              var x = _.getPublicInstance();
              if (x !== null) {
                return lo;
              } else {
                return Lo;
              }
            } else if (typeof D === "string") {
              return cA;
            }
          }
          return jA;
        }
        function jd(_) {
          var D = [];
          if (fu(_) !== "object") ;else if (_._currentElement === null || _._currentElement === false) ;else if (_._renderedComponent) {
            var x = _._renderedComponent;
            if (qp(x) !== jA) {
              D.push(x);
            }
          } else if (_._renderedChildren) {
            var N = _._renderedChildren;
            for (var X in N) {
              var ke = N[X];
              if (qp(ke) !== jA) {
                D.push(ke);
              }
            }
          }
          return D;
        }
        function rme(_, D, x, N) {
          var X = new Map();
          var ke = new WeakMap();
          var Se = new WeakMap();
          var ce = null;
          var xe;
          var Ve = function Rn(Yn) {
            return null;
          };
          if (x.ComponentTree) {
            ce = function Rn(Yn) {
              var rt = x.ComponentTree.getClosestInstanceFromNode(Yn);
              return ke.get(rt) || null;
            };
            xe = function Rn(Yn) {
              var rt = X.get(Yn);
              return x.ComponentTree.getNodeFromInstance(rt);
            };
            Ve = function Rn(Yn) {
              var rt = x.ComponentTree.getClosestInstanceFromNode(Yn);
              if (rt != null) {
                return x.ComponentTree.getNodeFromInstance(rt);
              }
              return null;
            };
          } else if (x.Mount.getID && x.Mount.getNode) {
            ce = function Rn(Yn) {
              return null;
            };
            xe = function Rn(Yn) {
              return null;
            };
          }
          function ln(Rn) {
            var Yn = X.get(Rn);
            if (Yn) {
              return Mp(Yn).displayName;
            } else {
              return null;
            }
          }
          function rn(Rn) {
            if (fu(Rn) !== "object" || Rn === null) {
              throw new Error("Invalid internal instance: " + Rn);
            }
            if (!ke.has(Rn)) {
              var Yn = cG();
              ke.set(Rn, Yn);
              X.set(Yn, Rn);
            }
            return ke.get(Rn);
          }
          function En(Rn, Yn) {
            if (Rn.length !== Yn.length) {
              return false;
            }
            for (var rt = 0; rt < Rn.length; rt++) {
              if (Rn[rt] !== Yn[rt]) {
                return false;
              }
            }
            return true;
          }
          var Un = [];
          var Wn = null;
          if (x.Reconciler) {
            Wn = er(x.Reconciler, {
              mountComponent: function Rn(Yn, rt) {
                var mt = rt[0];
                var Yt = rt[3];
                if (qp(mt) === jA) {
                  return Yn.apply(this, rt);
                }
                if (Yt._topLevelWrapper === undefined) {
                  return Yn.apply(this, rt);
                }
                var ii = rn(mt);
                var fi = Un.length > 0 ? Un[Un.length - 1] : 0;
                Vn(mt, ii, fi);
                Un.push(ii);
                Se.set(mt, rn(Yt._topLevelWrapper));
                try {
                  var vr = Yn.apply(this, rt);
                  Un.pop();
                  return vr;
                } catch (Ur) {
                  Un = [];
                  throw Ur;
                } finally {
                  if (Un.length === 0) {
                    var Yc = Se.get(mt);
                    if (Yc === undefined) {
                      throw new Error("Expected to find root ID.");
                    }
                    He(Yc);
                  }
                }
              },
              performUpdateIfNecessary: function Rn(Yn, rt) {
                var mt = rt[0];
                if (qp(mt) === jA) {
                  return Yn.apply(this, rt);
                }
                var Yt = rn(mt);
                Un.push(Yt);
                var ii = jd(mt);
                try {
                  var fi = Yn.apply(this, rt);
                  var vr = jd(mt);
                  if (!En(ii, vr)) {
                    Gt(mt, Yt, vr);
                  }
                  Un.pop();
                  return fi;
                } catch (Ur) {
                  Un = [];
                  throw Ur;
                } finally {
                  if (Un.length === 0) {
                    var Yc = Se.get(mt);
                    if (Yc === undefined) {
                      throw new Error("Expected to find root ID.");
                    }
                    He(Yc);
                  }
                }
              },
              receiveComponent: function Rn(Yn, rt) {
                var mt = rt[0];
                if (qp(mt) === jA) {
                  return Yn.apply(this, rt);
                }
                var Yt = rn(mt);
                Un.push(Yt);
                var ii = jd(mt);
                try {
                  var fi = Yn.apply(this, rt);
                  var vr = jd(mt);
                  if (!En(ii, vr)) {
                    Gt(mt, Yt, vr);
                  }
                  Un.pop();
                  return fi;
                } catch (Ur) {
                  Un = [];
                  throw Ur;
                } finally {
                  if (Un.length === 0) {
                    var Yc = Se.get(mt);
                    if (Yc === undefined) {
                      throw new Error("Expected to find root ID.");
                    }
                    He(Yc);
                  }
                }
              },
              unmountComponent: function Rn(Yn, rt) {
                var mt = rt[0];
                if (qp(mt) === jA) {
                  return Yn.apply(this, rt);
                }
                var Yt = rn(mt);
                Un.push(Yt);
                try {
                  var ii = Yn.apply(this, rt);
                  Un.pop();
                  ga(mt, Yt);
                  return ii;
                } catch (vr) {
                  Un = [];
                  throw vr;
                } finally {
                  if (Un.length === 0) {
                    var fi = Se.get(mt);
                    if (fi === undefined) {
                      throw new Error("Expected to find root ID.");
                    }
                    He(fi);
                  }
                }
              }
            });
          }
          function Ct() {
            if (Wn !== null) {
              if (x.Component) {
                mo(x.Component.Mixin, Wn);
              } else {
                mo(x.Reconciler, Wn);
              }
            }
            Wn = null;
          }
          function Vn(Rn, Yn, rt) {
            var mt = rt === 0;
            if (b) {
              console.log("%crecordMount()", "color: green; font-weight: bold;", Yn, Mp(Rn).displayName);
            }
            if (mt) {
              var Yt = Rn._currentElement != null && Rn._currentElement._owner != null;
              bn(h);
              bn(Yn);
              bn(Ak);
              bn(0);
              bn(0);
              bn(0);
              bn(Yt ? 1 : 0);
            } else {
              var ii = qp(Rn);
              var fi = Mp(Rn);
              var vr = fi.displayName;
              var Yc = fi.key;
              var Ur = Rn._currentElement != null && Rn._currentElement._owner != null ? rn(Rn._currentElement._owner) : 0;
              var Sp = zn(vr);
              var Gl = zn(Yc);
              bn(h);
              bn(Yn);
              bn(ii);
              bn(rt);
              bn(Ur);
              bn(Sp);
              bn(Gl);
            }
          }
          function Gt(Rn, Yn, rt) {
            bn(w);
            bn(Yn);
            var mt = rt.map(rn);
            bn(mt.length);
            for (var Yt = 0; Yt < mt.length; Yt++) {
              bn(mt[Yt]);
            }
          }
          function ga(Rn, Yn) {
            L.push(Yn);
            X.delete(Yn);
          }
          function m(Rn, Yn, rt) {
            if (b) {
              console.group("crawlAndRecordInitialMounts() id:", Rn);
            }
            var mt = X.get(Rn);
            if (mt != null) {
              Se.set(mt, rt);
              Vn(mt, Rn, Yn);
              jd(mt).forEach(function (Yt) {
                return m(rn(Yt), Rn, rt);
              });
            }
            if (b) {
              console.groupEnd();
            }
          }
          function d() {
            var Rn = x.Mount._instancesByReactRootID || x.Mount._instancesByContainerID;
            for (var Yn in Rn) {
              var rt = Rn[Yn];
              var mt = rn(rt);
              m(mt, 0, mt);
              He(mt);
            }
          }
          var B = [];
          var k = new Map();
          var L = [];
          var S = 0;
          var Ce = null;
          function He(Rn) {
            if (B.length === 0 && L.length === 0 && Ce === null) {
              return;
            }
            var Yn = L.length + (Ce === null ? 0 : 1);
            var rt = new Array(3 + S + (Yn > 0 ? 2 + Yn : 0) + B.length);
            var mt = 0;
            rt[mt++] = D;
            rt[mt++] = Rn;
            rt[mt++] = S;
            k.forEach(function (fi, vr) {
              rt[mt++] = vr.length;
              var Yc = bX(vr);
              for (var Ur = 0; Ur < Yc.length; Ur++) {
                rt[mt + Ur] = Yc[Ur];
              }
              mt += vr.length;
            });
            if (Yn > 0) {
              rt[mt++] = y;
              rt[mt++] = Yn;
              for (var Yt = 0; Yt < L.length; Yt++) {
                rt[mt++] = L[Yt];
              }
              if (Ce !== null) {
                rt[mt] = Ce;
                mt++;
              }
            }
            for (var ii = 0; ii < B.length; ii++) {
              rt[mt + ii] = B[ii];
            }
            mt += B.length;
            if (b) {
              tpe(rt);
            }
            _.emit("operations", rt);
            B.length = 0;
            L = [];
            Ce = null;
            k.clear();
            S = 0;
          }
          function bn(Rn) {
            B.push(Rn);
          }
          function zn(Rn) {
            if (Rn === null) {
              return 0;
            }
            var Yn = k.get(Rn);
            if (Yn !== undefined) {
              return Yn;
            }
            var rt = k.size + 1;
            k.set(Rn, rt);
            S += Rn.length + 1;
            return rt;
          }
          var Zn = null;
          var ht = {};
          function dt(Rn) {
            var Yn = ht;
            Rn.forEach(function (rt) {
              if (!Yn[rt]) {
                Yn[rt] = {};
              }
              Yn = Yn[rt];
            });
          }
          function Ot(Rn) {
            return function Yn(rt) {
              var mt = ht[Rn];
              if (!mt) {
                return false;
              }
              for (var Yt = 0; Yt < rt.length; Yt++) {
                mt = mt[rt[Yt]];
                if (!mt) {
                  return false;
                }
              }
              return true;
            };
          }
          function Oa(Rn) {
            var Yn = null;
            var rt = null;
            var mt = X.get(Rn);
            if (mt != null) {
              Yn = mt._instance || null;
              var Yt = mt._currentElement;
              if (Yt != null && Yt.props != null) {
                rt = Yt.props.style || null;
              }
            }
            return {
              instance: Yn,
              style: rt
            };
          }
          function Ki(Rn) {
            var Yn = X.get(Rn);
            if (Yn == null) {
              console.warn(`Could not find instance with id "${Rn}"`);
              return;
            }
            switch (qp(Yn)) {
              case lo:
                N.$r = Yn._instance;
                break;
              case Lo:
                var rt = Yn._currentElement;
                if (rt == null) {
                  console.warn(`Could not find element with id "${Rn}"`);
                  return;
                }
                N.$r = {
                  props: rt.props,
                  type: rt.type
                };
                break;
              default:
                N.$r = null;
                break;
            }
          }
          function zt(Rn, Yn, rt) {
            var mt = on(Rn);
            if (mt !== null) {
              var Yt = SA(mt, Yn);
              var ii = `\$reactTemp${rt}`;
              window[ii] = Yt;
              console.log(ii);
              console.log(Yt);
            }
          }
          function Te(Rn, Yn) {
            var rt = on(Rn);
            if (rt !== null) {
              var mt = SA(rt, Yn);
              return uG(mt);
            }
          }
          function Oe(Rn, Yn, rt, mt) {
            if (mt || Zn !== Yn) {
              Zn = Yn;
              ht = {};
            }
            var Yt = on(Yn);
            if (Yt === null) {
              return {
                id: Yn,
                responseID: Rn,
                type: "not-found"
              };
            }
            if (rt !== null) {
              dt(rt);
            }
            Ki(Yn);
            Yt.context = ru(Yt.context, Ot("context"));
            Yt.props = ru(Yt.props, Ot("props"));
            Yt.state = ru(Yt.state, Ot("state"));
            return {
              id: Yn,
              responseID: Rn,
              type: "full-data",
              value: Yt
            };
          }
          function on(Rn) {
            var Yn = X.get(Rn);
            if (Yn == null) {
              return null;
            }
            var rt = Mp(Yn);
            var mt = rt.key;
            var Yt = qp(Yn);
            var ii = null;
            var fi = null;
            var vr = null;
            var Yc = null;
            var Ur = Yn._currentElement;
            if (Ur !== null) {
              vr = Ur.props;
              var Sp = Ur._owner;
              if (Sp) {
                fi = [];
                while (Sp != null) {
                  fi.push({
                    displayName: Mp(Sp).displayName || "Unknown",
                    id: rn(Sp),
                    key: Ur.key,
                    type: qp(Sp)
                  });
                  if (Sp._currentElement) {
                    Sp = Sp._currentElement._owner;
                  }
                }
              }
            }
            var Gl = Yn._instance;
            if (Gl != null) {
              ii = Gl.context || null;
              Yc = Gl.state || null;
            }
            var mme = [];
            var KG = [];
            return {
              id: Rn,
              canEditHooks: false,
              canEditFunctionProps: false,
              canEditHooksAndDeletePaths: false,
              canEditHooksAndRenamePaths: false,
              canEditFunctionPropsDeletePaths: false,
              canEditFunctionPropsRenamePaths: false,
              canToggleError: false,
              isErrored: false,
              canToggleSuspense: false,
              canViewSource: Yt === lo || Yt === Lo,
              source: null,
              hasLegacyContext: true,
              type: Yt,
              key: mt ?? null,
              context: ii,
              hooks: null,
              props: vr,
              state: Yc,
              errors: mme,
              warnings: KG,
              owners: fi,
              rootType: null,
              rendererPackageName: null,
              rendererVersion: null,
              plugins: {
                stylex: null
              },
              nativeTag: null
            };
          }
          function Sn(Rn) {
            var Yn = on(Rn);
            if (Yn === null) {
              console.warn(`Could not find element with id "${Rn}"`);
              return;
            }
            var rt = ln(Rn);
            var mt = typeof console.groupCollapsed === "function";
            if (mt) {
              console.groupCollapsed(`[Click to expand] %c<${rt || "Component"} />`, "color: var(--dom-tag-name-color); font-weight: normal;");
            }
            if (Yn.props !== null) {
              console.log("Props:", Yn.props);
            }
            if (Yn.state !== null) {
              console.log("State:", Yn.state);
            }
            if (Yn.context !== null) {
              console.log("Context:", Yn.context);
            }
            var Yt = xe(Rn);
            if (Yt !== null) {
              console.log("Node:", Yt);
            }
            if (window.chrome || /firefox/i.test(navigator.userAgent)) {
              console.log("Right-click any value to save it as a global variable for further inspection.");
            }
            if (mt) {
              console.groupEnd();
            }
          }
          function Ut(Rn, Yn) {
            var rt = on(Rn);
            if (rt !== null) {
              return SA(rt, Yn);
            }
            return;
          }
          function Ga(Rn) {
            var Yn = X.get(Rn);
            if (Yn == null) {
              console.warn(`Could not find instance with id "${Rn}"`);
              return null;
            }
            var rt = Yn._currentElement;
            if (rt == null) {
              console.warn(`Could not find element with id "${Rn}"`);
              return null;
            }
            return rt.type;
          }
          function Ht(Rn, Yn, rt, mt) {
            var Yt = X.get(Yn);
            if (Yt != null) {
              var ii = Yt._instance;
              if (ii != null) {
                switch (Rn) {
                  case "context":
                    Jb(ii.context, mt);
                    JA(ii);
                    break;
                  case "hooks":
                    throw new Error("Hooks not supported by this renderer");
                  case "props":
                    var fi = Yt._currentElement;
                    Yt._currentElement = KA(KA({}, fi), {}, {
                      props: Dp(fi.props, mt)
                    });
                    JA(ii);
                    break;
                  case "state":
                    Jb(ii.state, mt);
                    JA(ii);
                    break;
                }
              }
            }
          }
          function ha(Rn, Yn, rt, mt, Yt) {
            var ii = X.get(Yn);
            if (ii != null) {
              var fi = ii._instance;
              if (fi != null) {
                switch (Rn) {
                  case "context":
                    rw(fi.context, mt, Yt);
                    JA(fi);
                    break;
                  case "hooks":
                    throw new Error("Hooks not supported by this renderer");
                  case "props":
                    var vr = ii._currentElement;
                    ii._currentElement = KA(KA({}, vr), {}, {
                      props: ou(vr.props, mt, Yt)
                    });
                    JA(fi);
                    break;
                  case "state":
                    rw(fi.state, mt, Yt);
                    JA(fi);
                    break;
                }
              }
            }
          }
          function br(Rn, Yn, rt, mt, Yt) {
            var ii = X.get(Yn);
            if (ii != null) {
              var fi = ii._instance;
              if (fi != null) {
                switch (Rn) {
                  case "context":
                    dk(fi.context, mt, Yt);
                    JA(fi);
                    break;
                  case "hooks":
                    throw new Error("Hooks not supported by this renderer");
                  case "props":
                    var vr = ii._currentElement;
                    ii._currentElement = KA(KA({}, vr), {}, {
                      props: Fp(vr.props, mt, Yt)
                    });
                    JA(fi);
                    break;
                  case "state":
                    dk(fi.state, mt, Yt);
                    JA(fi);
                    break;
                }
              }
            }
          }
          var fa = function Rn() {
            throw new Error("getProfilingData not supported by this renderer");
          };
          var Pi = function Rn() {
            throw new Error("handleCommitFiberRoot not supported by this renderer");
          };
          var ji = function Rn() {
            throw new Error("handleCommitFiberUnmount not supported by this renderer");
          };
          var Uo = function Rn() {
            throw new Error("handlePostCommitFiberRoot not supported by this renderer");
          };
          var Nl = function Rn() {
            throw new Error("overrideError not supported by this renderer");
          };
          var Sd = function Rn() {
            throw new Error("overrideSuspense not supported by this renderer");
          };
          var zd = function Rn() {};
          var lf = function Rn() {};
          function vt() {
            return null;
          }
          function Jt(Rn) {
            return null;
          }
          function Za(Rn) {}
          function vi() {
            return [];
          }
          function _r(Rn) {}
          function Ir(Rn) {}
          function Ec(Rn) {
            return null;
          }
          function Ss() {}
          function xr(Rn) {}
          function Qc(Rn) {}
          function Cr(Rn) {
            return X.has(Rn);
          }
          return {
            clearErrorsAndWarnings: Ss,
            clearErrorsForElementID: xr,
            clearWarningsForElementID: Qc,
            cleanup: Ct,
            getSerializedElementValueByPath: Te,
            deletePath: Ht,
            flushInitialOperations: d,
            getBestMatchForTrackedPath: vt,
            getDisplayNameForElementID: ln,
            getNearestMountedDOMNode: Ve,
            getElementIDForHostInstance: ce,
            getInstanceAndStyle: Oa,
            findHostInstancesForElementID: function Rn(Yn) {
              var rt = xe(Yn);
              if (rt == null) {
                return null;
              } else {
                return [rt];
              }
            },
            getOwnersList: Ec,
            getPathForElement: Jt,
            getProfilingData: fa,
            handleCommitFiberRoot: Pi,
            handleCommitFiberUnmount: ji,
            handlePostCommitFiberRoot: Uo,
            hasElementWithId: Cr,
            inspectElement: Oe,
            logElementToConsole: Sn,
            overrideError: Nl,
            overrideSuspense: Sd,
            overrideValueAtPath: br,
            renamePath: ha,
            getElementAttributeByPath: Ut,
            getElementSourceFunctionById: Ga,
            renderer: x,
            setTraceUpdatesEnabled: _r,
            setTrackedPath: Ir,
            startProfiling: zd,
            stopProfiling: lf,
            storeAsGlobal: zt,
            updateComponentFilters: Za,
            getEnvironmentNames: vi
          };
        }
        function ome(_) {
          return !$s(_);
        }
        function UCe(_, D, x, N, X, ke) {
          if (!ome(x.reconcilerVersion || x.version)) {
            return;
          }
          var Se = _.rendererInterfaces.get(D);
          if (Se == null) {
            if (typeof x.getCurrentComponentInfo === "function") {
              Se = CCe(_, D, x, N);
            } else if (typeof x.findFiberByHostInstance === "function" || x.currentDispatcherRef != null) {
              Se = qd(_, D, x, N, X, ke);
            } else if (x.ComponentTree) {
              Se = rme(_, D, x, N);
            }
          }
          return Se;
        }
        function Ew(_) {
          return cme(_) || Qw(_) || Qo(_) || $k();
        }
        function $k() {
          throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function Qw(_) {
          if (typeof Symbol !== "undefined" && Symbol.iterator in Object(_)) {
            return Array.from(_);
          }
        }
        function cme(_) {
          if (Array.isArray(_)) {
            return Nk(_);
          }
        }
        function qs(_, D) {
          return Ame(_) || sme(_, D) || Qo(_, D) || jp();
        }
        function jp() {
          throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function Qo(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return Nk(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return Nk(_, D);
          }
        }
        function Nk(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        function sme(_, D) {
          if (typeof Symbol === "undefined" || !(Symbol.iterator in Object(_))) {
            return;
          }
          var x = [];
          var N = true;
          var X = false;
          var ke = undefined;
          try {
            for (var Se = _[Symbol.iterator](), ce; !(N = (ce = Se.next()).done); N = true) {
              x.push(ce.value);
              if (D && x.length === D) {
                break;
              }
            }
          } catch (xe) {
            X = true;
            ke = xe;
          } finally {
            try {
              if (!N && Se.return != null) {
                Se.return();
              }
            } finally {
              if (X) {
                throw ke;
              }
            }
          }
          return x;
        }
        function Ame(_) {
          if (Array.isArray(_)) {
            return _;
          }
        }
        function jo(_) {
          for (var D = arguments.length, x = new Array(D > 1 ? D - 1 : 0), N = 1; N < D; N++) {
            x[N - 1] = arguments[N];
          }
          if (x.length === 0 || typeof _ !== "string") {
            return [_].concat(x);
          }
          var X = x.slice();
          var ke = "";
          var Se = 0;
          for (var ce = 0; ce < _.length; ++ce) {
            var xe = _[ce];
            if (xe !== "%") {
              ke += xe;
              continue;
            }
            var Ve = _[ce + 1];
            ++ce;
            switch (Ve) {
              case "c":
              case "O":
              case "o":
                {
                  ++Se;
                  ke += `%${Ve}`;
                  break;
                }
              case "d":
              case "i":
                {
                  var ln = X.splice(Se, 1);
                  var rn = qs(ln, 1);
                  var En = rn[0];
                  ke += parseInt(En, 10).toString();
                  break;
                }
              case "f":
                {
                  var Un = X.splice(Se, 1);
                  var Wn = qs(Un, 1);
                  var Ct = Wn[0];
                  ke += parseFloat(Ct).toString();
                  break;
                }
              case "s":
                {
                  var Vn = X.splice(Se, 1);
                  var Gt = qs(Vn, 1);
                  var ga = Gt[0];
                  ke += String(ga);
                  break;
                }
              default:
                ke += `%${Ve}`;
            }
          }
          return [ke].concat(Ew(X));
        }
        function hV(_, D) {
          var x;
          if (typeof Symbol === "undefined" || _[Symbol.iterator] == null) {
            if (Array.isArray(_) || (x = YG(_)) || D && _ && typeof _.length === "number") {
              if (x) {
                _ = x;
              }
              var N = 0;
              var X = function xe() {};
              return {
                s: X,
                n: function xe() {
                  if (N >= _.length) {
                    return {
                      done: true
                    };
                  }
                  return {
                    done: false,
                    value: _[N++]
                  };
                },
                e: function xe(Ve) {
                  throw Ve;
                },
                f: X
              };
            }
            throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
          }
          var ke = true;
          var Se = false;
          var ce;
          return {
            s: function xe() {
              x = _[Symbol.iterator]();
            },
            n: function xe() {
              var Ve = x.next();
              ke = Ve.done;
              return Ve;
            },
            e: function xe(Ve) {
              Se = true;
              ce = Ve;
            },
            f: function xe() {
              try {
                if (!ke && x.return != null) {
                  x.return();
                }
              } finally {
                if (Se) {
                  throw ce;
                }
              }
            }
          };
        }
        function Up(_) {
          return Ac(_) || lme(_) || YG(_) || uo();
        }
        function uo() {
          throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
        }
        function YG(_, D) {
          if (!_) {
            return;
          }
          if (typeof _ === "string") {
            return Hr(_, D);
          }
          var x = Object.prototype.toString.call(_).slice(8, -1);
          if (x === "Object" && _.constructor) {
            x = _.constructor.name;
          }
          if (x === "Map" || x === "Set") {
            return Array.from(_);
          }
          if (x === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x)) {
            return Hr(_, D);
          }
        }
        function lme(_) {
          if (typeof Symbol !== "undefined" && Symbol.iterator in Object(_)) {
            return Array.from(_);
          }
        }
        function Ac(_) {
          if (Array.isArray(_)) {
            return Hr(_);
          }
        }
        function Hr(_, D) {
          if (D == null || D > _.length) {
            D = _.length;
          }
          for (var x = 0, N = new Array(D); x < D; x++) {
            N[x] = _[x];
          }
          return N;
        }
        var js = /\s{4}(in|at)\s{1}/;
        var $l = /:\d+:\d+(\n|$)/;
        function Iw(_) {
          return js.test(_) || $l.test(_);
        }
        var pme = / \(\<anonymous\>\)$|\@unknown\:0\:0$|\(|\)|\[|\]/gm;
        function OG(_, D) {
          return _.replace(pme, "") === D.replace(pme, "");
        }
        var hu = console;
        var ZG = {
          recordChangeDescriptions: false,
          recordTimeline: false
        };
        function JG(_, D, x = false, N = ZG) {
          if (_.hasOwnProperty("__REACT_DEVTOOLS_GLOBAL_HOOK__")) {
            return null;
          }
          function X(Te) {
            try {
              if (typeof Te.version === "string") {
                if (Te.bundleType > 0) {
                  return "development";
                }
                return "production";
              }
              var Oe = Function.prototype.toString;
              if (Te.Mount && Te.Mount._renderNewRootComponent) {
                var on = Oe.call(Te.Mount._renderNewRootComponent);
                if (on.indexOf("function") !== 0) {
                  return "production";
                }
                if (on.indexOf("storedMeasure") !== -1) {
                  return "development";
                }
                if (on.indexOf("should be a pure function") !== -1) {
                  if (on.indexOf("NODE_ENV") !== -1) {
                    return "development";
                  }
                  if (on.indexOf("development") !== -1) {
                    return "development";
                  }
                  if (on.indexOf("true") !== -1) {
                    return "development";
                  }
                  if (on.indexOf("nextElement") !== -1 || on.indexOf("nextComponent") !== -1) {
                    return "unminified";
                  } else {
                    return "development";
                  }
                }
                if (on.indexOf("nextElement") !== -1 || on.indexOf("nextComponent") !== -1) {
                  return "unminified";
                }
                return "outdated";
              }
            } catch (Sn) {}
            return "production";
          }
          function ke(Te) {
            try {
              var Oe = Function.prototype.toString;
              var on = Oe.call(Te);
              if (on.indexOf("^_^") > -1) {
                Ve = true;
                setTimeout(function () {
                  throw new Error("React is running in production mode, but dead code elimination has not been applied. Read how to correctly configure React for production: https://react.dev/link/perf-use-production-build");
                });
              }
            } catch (Sn) {}
          }
          var Se = x;
          var ce = 0;
          function xe(Te) {
            var Oe = ++ce;
            Oa.set(Oe, Te);
            var on = Ve ? "deadcode" : X(Te);
            zt.emit("renderer", {
              id: Oe,
              renderer: Te,
              reactBuildType: on
            });
            var Sn = UCe(zt, Oe, Te, _, Se, N);
            if (Sn != null) {
              zt.rendererInterfaces.set(Oe, Sn);
              zt.emit("renderer-attached", {
                id: Oe,
                rendererInterface: Sn
              });
            } else {
              zt.hasUnsupportedRendererAttached = true;
              zt.emit("unsupported-renderer-version");
            }
            return Oe;
          }
          var Ve = false;
          function ln(Te, Oe) {
            zt.on(Te, Oe);
            return function () {
              return zt.off(Te, Oe);
            };
          }
          function rn(Te, Oe) {
            if (!Ot[Te]) {
              Ot[Te] = [];
            }
            Ot[Te].push(Oe);
          }
          function En(Te, Oe) {
            if (!Ot[Te]) {
              return;
            }
            var on = Ot[Te].indexOf(Oe);
            if (on !== -1) {
              Ot[Te].splice(on, 1);
            }
            if (!Ot[Te].length) {
              delete Ot[Te];
            }
          }
          function Un(Te, Oe) {
            if (Ot[Te]) {
              Ot[Te].map(function (on) {
                return on(Oe);
              });
            }
          }
          function Wn(Te) {
            var Oe = ht;
            if (!Oe[Te]) {
              Oe[Te] = new Set();
            }
            return Oe[Te];
          }
          function Ct(Te, Oe) {
            var on = dt.get(Te);
            if (on != null) {
              on.handleCommitFiberUnmount(Oe);
            }
          }
          function Vn(Te, Oe, on) {
            var Sn = zt.getFiberRoots(Te);
            var Ut = Oe.current;
            var Ga = Sn.has(Oe);
            var Ht = Ut.memoizedState == null || Ut.memoizedState.element == null;
            if (!Ga && !Ht) {
              Sn.add(Oe);
            } else if (Ga && Ht) {
              Sn.delete(Oe);
            }
            var ha = dt.get(Te);
            if (ha != null) {
              ha.handleCommitFiberRoot(Oe, on);
            }
          }
          function Gt(Te, Oe) {
            var on = dt.get(Te);
            if (on != null) {
              on.handlePostCommitFiberRoot(Oe);
            }
          }
          var ga = false;
          function m(Te, Oe) {
            ga = Oe;
            if (Oe) {
              B();
            } else {
              k();
            }
          }
          var d = [];
          function B() {
            if (!zt.settings) {
              return;
            }
            if (d.length > 0) {
              return;
            }
            var Te = ["group", "groupCollapsed", "info", "log"];
            var Oe = function Ut() {
              var Ga = Sn[on];
              var Ht = hu[Ga];
              var ha = function br() {
                var fa = zt.settings;
                for (var Pi = arguments.length, ji = new Array(Pi), Uo = 0; Uo < Pi; Uo++) {
                  ji[Uo] = arguments[Uo];
                }
                if (fa == null) {
                  Ht.apply(undefined, ji);
                  return;
                }
                if (fa.hideConsoleLogsInStrictMode) {
                  return;
                }
                Ht.apply(undefined, [me].concat(Up(jo.apply(undefined, ji))));
              };
              hu[Ga] = ha;
              d.push(function () {
                hu[Ga] = Ht;
              });
            };
            for (var on = 0, Sn = Te; on < Sn.length; on++) {
              Oe();
            }
          }
          function k() {
            d.forEach(function (Te) {
              return Te();
            });
            d.length = 0;
          }
          var L = [];
          var S = [];
          function Ce(Te) {
            var Oe = Te.stack.split(`
`);
            var on = Oe.length > 1 ? Oe[1] : null;
            return on;
          }
          function He() {
            return S;
          }
          function bn(Te) {
            var Oe = Ce(Te);
            if (Oe !== null) {
              L.push(Oe);
            }
          }
          function zn(Te) {
            if (L.length > 0) {
              var Oe = L.pop();
              var on = Ce(Te);
              if (on !== null) {
                S.push([Oe, on]);
              }
            }
          }
          function Zn() {
            if (!zt.settings) {
              return;
            }
            var Te = ["error", "trace", "warn"];
            var Oe = function Ut() {
              var Ga = Sn[on];
              var Ht = hu[Ga];
              var ha = function br() {
                var fa = zt.settings;
                for (var Pi = arguments.length, ji = new Array(Pi), Uo = 0; Uo < Pi; Uo++) {
                  ji[Uo] = arguments[Uo];
                }
                if (fa == null) {
                  Ht.apply(undefined, ji);
                  return;
                }
                if (ga && fa.hideConsoleLogsInStrictMode) {
                  return;
                }
                var Nl = false;
                var Sd = false;
                if (fa.appendComponentStack) {
                  var zd = ji.length > 0 ? ji[ji.length - 1] : null;
                  Sd = typeof zd === "string" && Iw(zd);
                }
                var lf = fa.showInlineWarningsAndErrors && (Ga === "error" || Ga === "warn");
                var vt = hV(zt.rendererInterfaces.values());
                var Jt;
                try {
                  for (vt.s(); !(Jt = vt.n()).done;) {
                    var Za = Jt.value;
                    var vi = Za.onErrorOrWarning;
                    var _r = Za.getComponentStack;
                    try {
                      if (lf) {
                        if (vi != null) {
                          vi(Ga, ji.slice());
                        }
                      }
                    } catch (Yn) {
                      setTimeout(function () {
                        throw Yn;
                      }, 0);
                    }
                    try {
                      if (fa.appendComponentStack && _r != null) {
                        var Ir = Error("react-stack-top-frame");
                        var Ec = _r(Ir);
                        if (Ec !== null) {
                          var {
                            enableOwnerStacks: Ss,
                            componentStack: xr
                          } = Ec;
                          if (xr !== "") {
                            var Qc = new Error("");
                            Qc.name = Ss ? "Stack" : "Component Stack";
                            Qc.stack = (Ss ? "Error Stack:" : "Error Component Stack:") + xr;
                            if (Sd) {
                              if (OG(ji[ji.length - 1], xr)) {
                                var Cr = ji[0];
                                if (ji.length > 1 && typeof Cr === "string" && Cr.endsWith("%s")) {
                                  ji[0] = Cr.slice(0, Cr.length - 2);
                                }
                                ji[ji.length - 1] = Qc;
                                Nl = true;
                              }
                            } else {
                              ji.push(Qc);
                              Nl = true;
                            }
                          }
                          break;
                        }
                      }
                    } catch (Yn) {
                      setTimeout(function () {
                        throw Yn;
                      }, 0);
                    }
                  }
                } catch (Yn) {
                  vt.e(Yn);
                } finally {
                  vt.f();
                }
                if (fa.breakOnConsoleErrors) {
                  debugger;
                }
                if (ga) {
                  if (false) {
                    var Rn;
                  } else {
                    Ht.apply(undefined, [Nl ? be : me].concat(Up(jo.apply(undefined, ji))));
                  }
                } else {
                  Ht.apply(undefined, ji);
                }
              };
              hu[Ga] = ha;
            };
            for (var on = 0, Sn = Te; on < Sn.length; on++) {
              Oe();
            }
          }
          var ht = {};
          var dt = new Map();
          var Ot = {};
          var Oa = new Map();
          var Ki = new Map();
          var zt = {
            rendererInterfaces: dt,
            listeners: Ot,
            backends: Ki,
            renderers: Oa,
            hasUnsupportedRendererAttached: false,
            emit: Un,
            getFiberRoots: Wn,
            inject: xe,
            on: rn,
            off: En,
            sub: ln,
            supportsFiber: true,
            supportsFlight: true,
            checkDCE: ke,
            onCommitFiberUnmount: Ct,
            onCommitFiberRoot: Vn,
            onPostCommitFiberRoot: Gt,
            setStrictMode: m,
            getInternalModuleRanges: He,
            registerInternalModuleStart: bn,
            registerInternalModuleStop: zn
          };
          if (D == null) {
            zt.settings = {
              appendComponentStack: true,
              breakOnConsoleErrors: false,
              showInlineWarningsAndErrors: true,
              hideConsoleLogsInStrictMode: false
            };
            Zn();
          } else {
            Promise.resolve(D).then(function (Te) {
              zt.settings = Te;
              zt.emit("settingsInitialized", Te);
              Zn();
            }).catch(function () {
              hu.error("React DevTools failed to get Console Patching settings. Console won't be patched and some console features will not work.");
            });
          }
          Object.defineProperty(_, "__REACT_DEVTOOLS_GLOBAL_HOOK__", {
            configurable: false,
            enumerable: false,
            get: function Te() {
              return zt;
            }
          });
          return zt;
        }
        function Gk(_, D, x, N) {
          if (_ == null) {
            return function () {};
          }
          function X(ce, xe) {
            D.registerRendererInterface(ce, xe);
            xe.flushInitialOperations();
          }
          var ke = [_.sub("renderer-attached", function (ce) {
            var {
              id: xe,
              rendererInterface: Ve
            } = ce;
            X(xe, Ve);
          }), _.sub("unsupported-renderer-version", function () {
            D.onUnsupportedRenderer();
          }), _.sub("fastRefreshScheduled", D.onFastRefreshScheduled), _.sub("operations", D.onHookOperations), _.sub("traceUpdates", D.onTraceUpdates), _.sub("settingsInitialized", D.onHookSettings)];
          D.addListener("getIfHasUnsupportedRendererVersion", function () {
            if (_.hasUnsupportedRendererAttached) {
              D.onUnsupportedRenderer();
            }
          });
          _.rendererInterfaces.forEach(function (ce, xe) {
            X(xe, ce);
          });
          _.emit("react-devtools", D);
          _.reactDevtoolsAgent = D;
          var Se = function ce() {
            ke.forEach(function (xe) {
              return xe();
            });
            _.rendererInterfaces.forEach(function (xe) {
              xe.cleanup();
            });
            _.reactDevtoolsAgent = null;
          };
          D.addListener("shutdown", Se);
          D.addListener("updateHookSettings", function (ce) {
            _.settings = ce;
          });
          D.addListener("getHookSettings", function () {
            if (_.settings != null) {
              D.onHookSettings(_.settings);
            }
          });
          if (N) {
            D.onReloadAndProfileSupportedByHost();
          }
          return function () {
            ke.forEach(function (ce) {
              return ce();
            });
          };
        }
        function xw(_, D) {
          var x = false;
          var N = {
            bottom: 0,
            left: 0,
            right: 0,
            top: 0
          };
          var X = D[_];
          if (X != null) {
            for (var ke = 0, Se = Object.keys(N); ke < Se.length; ke++) {
              var ce = Se[ke];
              N[ce] = X;
            }
            x = true;
          }
          var xe = D[_ + "Horizontal"];
          if (xe != null) {
            N.left = xe;
            N.right = xe;
            x = true;
          } else {
            var Ve = D[_ + "Left"];
            if (Ve != null) {
              N.left = Ve;
              x = true;
            }
            var ln = D[_ + "Right"];
            if (ln != null) {
              N.right = ln;
              x = true;
            }
            var rn = D[_ + "End"];
            if (rn != null) {
              N.right = rn;
              x = true;
            }
            var En = D[_ + "Start"];
            if (En != null) {
              N.left = En;
              x = true;
            }
          }
          var Un = D[_ + "Vertical"];
          if (Un != null) {
            N.bottom = Un;
            N.top = Un;
            x = true;
          } else {
            var Wn = D[_ + "Bottom"];
            if (Wn != null) {
              N.bottom = Wn;
              x = true;
            }
            var Ct = D[_ + "Top"];
            if (Ct != null) {
              N.top = Ct;
              x = true;
            }
          }
          if (x) {
            return N;
          } else {
            return null;
          }
        }
        function vw(_) {
          if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") {
            vw = function D(x) {
              return typeof x;
            };
          } else {
            vw = function D(x) {
              if (x && typeof Symbol === "function" && x.constructor === Symbol && x !== Symbol.prototype) {
                return "symbol";
              } else {
                return typeof x;
              }
            };
          }
          return vw(_);
        }
        function ni(_, D, x) {
          if (D in _) {
            Object.defineProperty(_, D, {
              value: x,
              enumerable: true,
              configurable: true,
              writable: true
            });
          } else {
            _[D] = x;
          }
          return _;
        }
        function nr(_, D, x, N) {
          _.addListener("NativeStyleEditor_measure", function (X) {
            var {
              id: ke,
              rendererID: Se
            } = X;
            qi(D, _, x, ke, Se);
          });
          _.addListener("NativeStyleEditor_renameAttribute", function (X) {
            var {
              id: ke,
              rendererID: Se,
              oldName: ce,
              newName: xe,
              value: Ve
            } = X;
            Ud(D, ke, Se, ce, xe, Ve);
            setTimeout(function () {
              return qi(D, _, x, ke, Se);
            });
          });
          _.addListener("NativeStyleEditor_setValue", function (X) {
            var {
              id: ke,
              rendererID: Se,
              name: ce,
              value: xe
            } = X;
            Dw(D, ke, Se, ce, xe);
            setTimeout(function () {
              return qi(D, _, x, ke, Se);
            });
          });
          _.send("isNativeStyleEditorSupported", {
            isSupported: true,
            validAttributes: N
          });
        }
        var ti = {
          top: 0,
          left: 0,
          right: 0,
          bottom: 0
        };
        var ai = new Map();
        function qi(_, D, x, N, X) {
          var ke = _.getInstanceAndStyle({
            id: N,
            rendererID: X
          });
          if (!ke || !ke.style) {
            D.send("NativeStyleEditor_styleAndLayout", {
              id: N,
              layout: null,
              style: null
            });
            return;
          }
          var {
            instance: Se,
            style: ce
          } = ke;
          var xe = x(ce);
          var Ve = ai.get(N);
          if (Ve != null) {
            xe = Object.assign({}, xe, Ve);
          }
          if (!Se || typeof Se.measure !== "function") {
            D.send("NativeStyleEditor_styleAndLayout", {
              id: N,
              layout: null,
              style: xe || null
            });
            return;
          }
          Se.measure(function (ln, rn, En, Un, Wn, Ct) {
            if (typeof ln !== "number") {
              D.send("NativeStyleEditor_styleAndLayout", {
                id: N,
                layout: null,
                style: xe || null
              });
              return;
            }
            var Vn = xe != null && xw("margin", xe) || ti;
            var Gt = xe != null && xw("padding", xe) || ti;
            D.send("NativeStyleEditor_styleAndLayout", {
              id: N,
              layout: {
                x: ln,
                y: rn,
                width: En,
                height: Un,
                left: Wn,
                top: Ct,
                margin: Vn,
                padding: Gt
              },
              style: xe || null
            });
          });
        }
        function Us(_) {
          var D = {};
          for (var x in _) {
            D[x] = _[x];
          }
          return D;
        }
        function Ud(_, D, x, N, X, ke) {
          var Se;
          var ce = _.getInstanceAndStyle({
            id: D,
            rendererID: x
          });
          if (!ce || !ce.style) {
            return;
          }
          var {
            instance: xe,
            style: Ve
          } = ce;
          var ln = X ? (Se = {}, ni(Se, N, undefined), ni(Se, X, ke), Se) : ni({}, N, undefined);
          var rn;
          if (xe !== null && typeof xe.setNativeProps === "function") {
            var En = ai.get(D);
            if (!En) {
              ai.set(D, ln);
            } else {
              Object.assign(En, ln);
            }
            xe.setNativeProps({
              style: ln
            });
          } else if (sA(Ve)) {
            var Un = Ve.length - 1;
            if (vw(Ve[Un]) === "object" && !sA(Ve[Un])) {
              rn = Us(Ve[Un]);
              delete rn[N];
              if (X) {
                rn[X] = ke;
              } else {
                rn[N] = undefined;
              }
              _.overrideValueAtPath({
                type: "props",
                id: D,
                rendererID: x,
                path: ["style", Un],
                value: rn
              });
            } else {
              _.overrideValueAtPath({
                type: "props",
                id: D,
                rendererID: x,
                path: ["style"],
                value: Ve.concat([ln])
              });
            }
          } else if (vw(Ve) === "object") {
            rn = Us(Ve);
            delete rn[N];
            if (X) {
              rn[X] = ke;
            } else {
              rn[N] = undefined;
            }
            _.overrideValueAtPath({
              type: "props",
              id: D,
              rendererID: x,
              path: ["style"],
              value: rn
            });
          } else {
            _.overrideValueAtPath({
              type: "props",
              id: D,
              rendererID: x,
              path: ["style"],
              value: [Ve, ln]
            });
          }
          _.emit("hideNativeHighlight");
        }
        function Dw(_, D, x, N, X) {
          var ke = _.getInstanceAndStyle({
            id: D,
            rendererID: x
          });
          if (!ke || !ke.style) {
            return;
          }
          var {
            instance: Se,
            style: ce
          } = ke;
          var xe = ni({}, N, X);
          if (Se !== null && typeof Se.setNativeProps === "function") {
            var Ve = ai.get(D);
            if (!Ve) {
              ai.set(D, xe);
            } else {
              Object.assign(Ve, xe);
            }
            Se.setNativeProps({
              style: xe
            });
          } else if (sA(ce)) {
            var ln = ce.length - 1;
            if (vw(ce[ln]) === "object" && !sA(ce[ln])) {
              _.overrideValueAtPath({
                type: "props",
                id: D,
                rendererID: x,
                path: ["style", ln, N],
                value: X
              });
            } else {
              _.overrideValueAtPath({
                type: "props",
                id: D,
                rendererID: x,
                path: ["style"],
                value: ce.concat([xe])
              });
            }
          } else {
            _.overrideValueAtPath({
              type: "props",
              id: D,
              rendererID: x,
              path: ["style"],
              value: [ce, xe]
            });
          }
          _.emit("hideNativeHighlight");
        }
        var Fw = iw();
        function uA(_) {
          if (b) {
            var D;
            for (var x = arguments.length, N = new Array(x > 1 ? x - 1 : 0), X = 1; X < x; X++) {
              N[X - 1] = arguments[X];
            }
            (D = console).log.apply(D, [`%c[core/backend] %c${_}`, "color: teal; font-weight: bold;", "font-weight: bold;"].concat(N));
          }
        }
        function Yr(_, D = false, x) {
          JG(window, _, D, x);
        }
        function yu(_) {
          var D = window.__REACT_DEVTOOLS_GLOBAL_HOOK__;
          if (D == null) {
            return;
          }
          var x = _ || {};
          var N = x.host;
          var X = N === undefined ? "localhost" : N;
          var ke = x.nativeStyleEditorValidAttributes;
          var Se = x.useHttps;
          var ce = Se === undefined ? false : Se;
          var xe = x.port;
          var Ve = xe === undefined ? 8097 : xe;
          var ln = x.websocket;
          var rn = x.resolveRNStyle;
          var En = rn === undefined ? null : rn;
          var Un = x.retryConnectionDelay;
          var Wn = Un === undefined ? 2000 : Un;
          var Ct = x.isAppActive;
          var Vn = Ct === undefined ? function () {
            return true;
          } : Ct;
          var Gt = x.onSettingsUpdated;
          var ga = x.isReloadAndProfileSupported;
          var m = ga === undefined ? wX() : ga;
          var d = x.isProfiling;
          var B = x.onReloadAndProfile;
          var k = x.onReloadAndProfileFlagsReset;
          var L = ce ? "wss" : "ws";
          var S = null;
          function Ce() {
            if (S === null) {
              S = setTimeout(function () {
                return yu(_);
              }, Wn);
            }
          }
          if (!Vn()) {
            Ce();
            return;
          }
          var He = null;
          var bn = [];
          var zn = L + "://" + X + ":" + Ve;
          var Zn = ln ? ln : new window.WebSocket(zn);
          Zn.onclose = ht;
          Zn.onerror = dt;
          Zn.onmessage = Ot;
          Zn.onopen = function () {
            He = new qpe({
              listen: function Oe(on) {
                bn.push(on);
                return function () {
                  var Sn = bn.indexOf(on);
                  if (Sn >= 0) {
                    bn.splice(Sn, 1);
                  }
                };
              },
              send: function Oe(on, Sn, Ut) {
                if (Zn.readyState === Zn.OPEN) {
                  if (b) {
                    uA("wall.send()", on, Sn);
                  }
                  Zn.send(JSON.stringify({
                    event: on,
                    payload: Sn
                  }));
                } else {
                  if (b) {
                    uA("wall.send()", "Shutting down bridge because of closed WebSocket connection");
                  }
                  if (He !== null) {
                    He.shutdown();
                  }
                  Ce();
                }
              }
            });
            He.addListener("updateComponentFilters", function (Oe) {
              Fw = Oe;
            });
            if (window.__REACT_DEVTOOLS_COMPONENT_FILTERS__ == null) {
              He.send("overrideComponentFilters", Fw);
            }
            var Oa = new ef(He, d, B);
            if (typeof k === "function") {
              k();
            }
            if (Gt != null) {
              Oa.addListener("updateHookSettings", Gt);
            }
            Oa.addListener("shutdown", function () {
              if (Gt != null) {
                Oa.removeListener("updateHookSettings", Gt);
              }
              D.emit("shutdown");
            });
            Gk(D, Oa, window, m);
            if (En != null || D.resolveRNStyle != null) {
              nr(He, Oa, En || D.resolveRNStyle, ke || D.nativeStyleEditorValidAttributes || null);
            } else {
              var Ki;
              var zt;
              var Te = function Oe() {
                if (He !== null) {
                  nr(He, Oa, Ki, zt);
                }
              };
              if (!D.hasOwnProperty("resolveRNStyle")) {
                Object.defineProperty(D, "resolveRNStyle", {
                  enumerable: false,
                  get: function Oe() {
                    return Ki;
                  },
                  set: function Oe(on) {
                    Ki = on;
                    Te();
                  }
                });
              }
              if (!D.hasOwnProperty("nativeStyleEditorValidAttributes")) {
                Object.defineProperty(D, "nativeStyleEditorValidAttributes", {
                  enumerable: false,
                  get: function Oe() {
                    return zt;
                  },
                  set: function Oe(on) {
                    zt = on;
                    Te();
                  }
                });
              }
            }
          };
          function ht() {
            if (b) {
              uA("WebSocket.onclose");
            }
            if (He !== null) {
              He.emit("shutdown");
            }
            Ce();
          }
          function dt() {
            if (b) {
              uA("WebSocket.onerror");
            }
            Ce();
          }
          function Ot(Oa) {
            var Ki;
            try {
              if (typeof Oa.data === "string") {
                Ki = JSON.parse(Oa.data);
                if (b) {
                  uA("WebSocket.onmessage", Ki);
                }
              } else {
                throw Error();
              }
            } catch (zt) {
              console.error("[React DevTools] Failed to parse JSON: " + Oa.data);
              return;
            }
            bn.forEach(function (zt) {
              try {
                zt(Ki);
              } catch (Te) {
                console.log("[React DevTools] Error calling listener", Ki);
                console.log("error:", Te);
                throw Te;
              }
            });
          }
        }
        function Af(_) {
          var {
            onSubscribe: D,
            onUnsubscribe: x,
            onMessage: N,
            nativeStyleEditorValidAttributes: X,
            resolveRNStyle: ke,
            onSettingsUpdated: Se,
            isReloadAndProfileSupported: ce
          } = _;
          var xe = ce === undefined ? wX() : ce;
          var Ve = _.isProfiling;
          var ln = _.onReloadAndProfile;
          var rn = _.onReloadAndProfileFlagsReset;
          var En = window.__REACT_DEVTOOLS_GLOBAL_HOOK__;
          if (En == null) {
            return;
          }
          var Un = {
            listen: function m(d) {
              D(d);
              return function () {
                x(d);
              };
            },
            send: function m(d, B) {
              N(d, B);
            }
          };
          var Wn = new qpe(Un);
          Wn.addListener("updateComponentFilters", function (m) {
            Fw = m;
          });
          if (window.__REACT_DEVTOOLS_COMPONENT_FILTERS__ == null) {
            Wn.send("overrideComponentFilters", Fw);
          }
          var Ct = new ef(Wn, Ve, ln);
          if (typeof rn === "function") {
            rn();
          }
          if (Se != null) {
            Ct.addListener("updateHookSettings", Se);
          }
          Ct.addListener("shutdown", function () {
            if (Se != null) {
              Ct.removeListener("updateHookSettings", Se);
            }
            En.emit("shutdown");
          });
          var Vn = Gk(En, Ct, window, xe);
          var Gt = ke || En.resolveRNStyle;
          if (Gt != null) {
            var ga = X || En.nativeStyleEditorValidAttributes || null;
            nr(Wn, Ct, Gt, ga);
          }
          return Vn;
        }
      })();
      return a;
    })();
  });
});
var bnt = {};
var mtn;
var utn = G(() => {
  ltn();
  mtn = nt(ptn(), 1);
  mtn.default.connectToDevTools();
});
import fnt from "node:process";
var btn;
var ftn;
var dtn = (e, n) => {
  if (e === n) {
    return;
  }
  if (!e) {
    return n;
  }
  let t = {};
  let a = false;
  for (let r of Object.keys(e)) {
    if (n ? !Object.hasOwn(n, r) : true) {
      t[r] = undefined;
      a = true;
    }
  }
  if (n) {
    for (let r of Object.keys(n)) {
      if (n[r] !== e[r]) {
        t[r] = n[r];
        a = true;
      }
    }
  }
  if (a) {
    return t;
  } else {
    return undefined;
  }
};
var gtn = e => {
  e?.unsetMeasureFunc();
  e?.freeRecursive();
};
var _fe;
var d1e;
var By;
var g1e = G(async () => {
  btn = nt($en(), 1);
  mDe();
  await Z3();
  ftn = nt(aa(), 1);
  await WDe();
  await inn();
  if (fnt.env.DEV === "true") {
    try {
      await Promise.resolve().then(() => {
        utn();
        return bnt;
      });
    } catch (e) {
      if (e.code === "ERR_MODULE_NOT_FOUND") {
        console.warn(`${`
The environment variable DEV is set to true, so Ink tried to import \`react-devtools-core\`,
but this failed as it was not installed. Debugging with React Devtools requires it.

To install use this command:

$ npm install --save-dev react-devtools-core
				`.trim()}
`);
      } else {
        throw e;
      }
    }
  }
  _fe = zbe;
  By = btn.default({
    getRootHostContext: () => ({
      isInsideText: false
    }),
    prepareForCommit: () => null,
    preparePortalMount: () => null,
    clearContainer: () => false,
    resetAfterCommit(e) {
      if (typeof e.onComputeLayout === "function") {
        e.onComputeLayout();
      }
      if (e.isStaticDirty) {
        e.isStaticDirty = false;
        if (typeof e.onImmediateRender === "function") {
          e.onImmediateRender();
        }
        return;
      }
      if (typeof e.onRender === "function") {
        e.onRender();
      }
    },
    getChildHostContext(e, n) {
      let t = e.isInsideText;
      let a = n === "ink-text" || n === "ink-virtual-text";
      if (t === a) {
        return e;
      }
      return {
        isInsideText: a
      };
    },
    shouldSetTextContent: () => false,
    createInstance(e, n, t, a) {
      if (a.isInsideText && e === "ink-box") {
        throw new Error("<Box> can’t be nested inside <Text> component");
      }
      let r = e === "ink-text" && a.isInsideText ? "ink-virtual-text" : e;
      let o = rfe(r);
      for (let [c, s] of Object.entries(n)) {
        if (c === "children") {
          continue;
        }
        if (c === "style") {
          PDe(o, s);
          if (o.yogaNode) {
            XDe(o.yogaNode, s);
          }
          continue;
        }
        if (c === "internal_transform") {
          o.internal_transform = s;
          continue;
        }
        if (c === "internal_static") {
          d1e = t;
          o.internal_static = true;
          t.isStaticDirty = true;
          t.staticNode = o;
          continue;
        }
        KDe(o, c, s);
      }
      return o;
    },
    createTextInstance(e, n, t) {
      if (!t.isInsideText) {
        throw new Error(`Text string "${e}" must be rendered inside <Text> component`);
      }
      return tnn(e);
    },
    resetTextContent() {},
    hideTextInstance(e) {
      ase(e, "");
    },
    unhideTextInstance(e, n) {
      ase(e, n);
    },
    getPublicInstance: e => e,
    hideInstance(e) {
      e.yogaNode?.setDisplay(Kt.DISPLAY_NONE);
    },
    unhideInstance(e) {
      e.yogaNode?.setDisplay(Kt.DISPLAY_FLEX);
    },
    appendInitialChild: ofe,
    appendChild: ofe,
    insertBefore: JDe,
    finalizeInitialChildren() {
      return false;
    },
    isPrimaryRenderer: true,
    supportsMutation: true,
    supportsPersistence: false,
    supportsHydration: false,
    scheduleTimeout: setTimeout,
    cancelTimeout: clearTimeout,
    noTimeout: -1,
    beforeActiveInstanceBlur() {},
    afterActiveInstanceBlur() {},
    detachDeletedInstance() {},
    getInstanceFromNode: () => null,
    prepareScopeUpdate() {},
    getInstanceFromScope: () => null,
    appendChildToContainer: ofe,
    insertInContainerBefore: JDe,
    removeChildFromContainer(e, n) {
      tse(e, n);
      gtn(n.yogaNode);
    },
    commitUpdate(e, n, t, a) {
      if (d1e && e.internal_static) {
        d1e.isStaticDirty = true;
      }
      let r = dtn(t, a);
      let o = dtn(t.style, a.style);
      if (!r && !o) {
        return;
      }
      if (r) {
        for (let [c, s] of Object.entries(r)) {
          if (c === "style") {
            PDe(e, s);
            continue;
          }
          if (c === "internal_transform") {
            e.internal_transform = s;
            continue;
          }
          if (c === "internal_static") {
            e.internal_static = true;
            continue;
          }
          KDe(e, c, s);
        }
      }
      if (o && e.yogaNode) {
        XDe(e.yogaNode, o);
      }
    },
    commitTextUpdate(e, n, t) {
      ase(e, t);
    },
    removeChild(e, n) {
      tse(e, n);
      gtn(n.yogaNode);
    },
    setCurrentUpdatePriority(e) {
      _fe = e;
    },
    getCurrentUpdatePriority: () => _fe,
    resolveUpdatePriority() {
      if (_fe !== zbe) {
        return _fe;
      }
      return lDe;
    },
    maySuspendCommit() {
      return false;
    },
    NotPendingTransition: undefined,
    HostTransitionContext: ftn.createContext(null),
    resetFormInstance() {},
    requestPostPaintCallback() {},
    shouldAttemptEagerTransition() {
      return false;
    },
    trackSchedulerEvent() {},
    resolveEventType() {
      return null;
    },
    resolveEventTimeStamp() {
      return -1.1;
    },
    preloadInstance() {
      return true;
    },
    startSuspendingCommit() {},
    suspendInstance() {},
    waitForCommitToBeReady() {
      return null;
    }
  });
});
function b1e(e, n = 1, t = {}) {
  let {
    indent: a = " ",
    includeEmptyLines: r = false
  } = t;
  if (typeof e !== "string") {
    throw new TypeError(`Expected \`input\` to be a \`string\`, got \`${typeof e}\``);
  }
  if (typeof n !== "number") {
    throw new TypeError(`Expected \`count\` to be a \`number\`, got \`${typeof n}\``);
  }
  if (n < 0) {
    throw new RangeError(`Expected \`count\` to be at least 0, got \`${n}\``);
  }
  if (typeof a !== "string") {
    throw new TypeError(`Expected \`options.indent\` to be a \`string\`, got \`${typeof a}\``);
  }
  if (n === 0) {
    return e;
  }
  let o = r ? /^/gm : /^(?!\s*$)/gm;
  return e.replace(o, a.repeat(n));
}
var hnt = e => {
  return e.getComputedWidth() - e.getComputedPadding(Kt.EDGE_LEFT) - e.getComputedPadding(Kt.EDGE_RIGHT) - e.getComputedBorder(Kt.EDGE_LEFT) - e.getComputedBorder(Kt.EDGE_RIGHT);
};
var htn;
var ytn = G(async () => {
  await Z3();
  htn = hnt;
});
