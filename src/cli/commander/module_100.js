var K7e = he(aqn => {
  var WMn = wn("node:events").EventEmitter;
  var lQe = wn("node:child_process");
  var ff = wn("node:path");
  var lue = wn("node:fs");
  var Wi = wn("node:process");
  var {
    Argument: XMn,
    humanReadableArgName: VMn
  } = Aue();
  var {
    CommanderError: pQe
  } = iee();
  var {
    Help: eqn,
    stripColor: nqn
  } = sQe();
  var {
    Option: O7e,
    DualOptions: tqn
  } = AQe();
  var {
    suggestSimilar: Z7e
  } = Y7e();
  class uQe extends WMn {
    constructor(e) {
      super();
      this.commands = [];
      this.options = [];
      this.parent = null;
      this._allowUnknownOption = false;
      this._allowExcessArguments = false;
      this.registeredArguments = [];
      this._args = this.registeredArguments;
      this.args = [];
      this.rawArgs = [];
      this.processedArgs = [];
      this._scriptPath = null;
      this._name = e || "";
      this._optionValues = {};
      this._optionValueSources = {};
      this._storeOptionsAsProperties = false;
      this._actionHandler = null;
      this._executableHandler = false;
      this._executableFile = null;
      this._executableDir = null;
      this._defaultCommandName = null;
      this._exitCallback = null;
      this._aliases = [];
      this._combineFlagAndOptionalValue = true;
      this._description = "";
      this._summary = "";
      this._argsDescription = undefined;
      this._enablePositionalOptions = false;
      this._passThroughOptions = false;
      this._lifeCycleHooks = {};
      this._showHelpAfterError = false;
      this._showSuggestionAfterError = true;
      this._savedState = null;
      this._outputConfiguration = {
        writeOut: n => Wi.stdout.write(n),
        writeErr: n => Wi.stderr.write(n),
        outputError: (n, t) => t(n),
        getOutHelpWidth: () => Wi.stdout.isTTY ? Wi.stdout.columns : undefined,
        getErrHelpWidth: () => Wi.stderr.isTTY ? Wi.stderr.columns : undefined,
        getOutHasColors: () => mQe() ?? (Wi.stdout.isTTY && Wi.stdout.hasColors?.()),
        getErrHasColors: () => mQe() ?? (Wi.stderr.isTTY && Wi.stderr.hasColors?.()),
        stripColor: n => nqn(n)
      };
      this._hidden = false;
      this._helpOption = undefined;
      this._addImplicitHelpCommand = undefined;
      this._helpCommand = undefined;
      this._helpConfiguration = {};
      this._helpGroupHeading = undefined;
      this._defaultCommandGroup = undefined;
      this._defaultOptionGroup = undefined;
    }
    copyInheritedSettings(e) {
      this._outputConfiguration = e._outputConfiguration;
      this._helpOption = e._helpOption;
      this._helpCommand = e._helpCommand;
      this._helpConfiguration = e._helpConfiguration;
      this._exitCallback = e._exitCallback;
      this._storeOptionsAsProperties = e._storeOptionsAsProperties;
      this._combineFlagAndOptionalValue = e._combineFlagAndOptionalValue;
      this._allowExcessArguments = e._allowExcessArguments;
      this._enablePositionalOptions = e._enablePositionalOptions;
      this._showHelpAfterError = e._showHelpAfterError;
      this._showSuggestionAfterError = e._showSuggestionAfterError;
      return this;
    }
    _getCommandAndAncestors() {
      let e = [];
      for (let n = this; n; n = n.parent) {
        e.push(n);
      }
      return e;
    }
    command(e, n, t) {
      let a = n;
      let r = t;
      if (typeof a === "object" && a !== null) {
        r = a;
        a = null;
      }
      r = r || {};
      let [, o, c] = e.match(/([^ ]+) *(.*)/);
      let s = this.createCommand(o);
      if (a) {
        s.description(a);
        s._executableHandler = true;
      }
      if (r.isDefault) {
        this._defaultCommandName = s._name;
      }
      s._hidden = !!r.noHelp || !!r.hidden;
      s._executableFile = r.executableFile || null;
      if (c) {
        s.arguments(c);
      }
      this._registerCommand(s);
      s.parent = this;
      s.copyInheritedSettings(this);
      if (a) {
        return this;
      }
      return s;
    }
    createCommand(e) {
      return new uQe(e);
    }
    createHelp() {
      return Object.assign(new eqn(), this.configureHelp());
    }
    configureHelp(e) {
      if (e === undefined) {
        return this._helpConfiguration;
      }
      this._helpConfiguration = e;
      return this;
    }
    configureOutput(e) {
      if (e === undefined) {
        return this._outputConfiguration;
      }
      this._outputConfiguration = Object.assign({}, this._outputConfiguration, e);
      return this;
    }
    showHelpAfterError(e = true) {
      if (typeof e !== "string") {
        e = !!e;
      }
      this._showHelpAfterError = e;
      return this;
    }
    showSuggestionAfterError(e = true) {
      this._showSuggestionAfterError = !!e;
      return this;
    }
    addCommand(e, n) {
      if (!e._name) {
        throw new Error(`Command passed to .addCommand() must have a name
- specify the name in Command constructor or using .name()`);
      }
      n = n || {};
      if (n.isDefault) {
        this._defaultCommandName = e._name;
      }
      if (n.noHelp || n.hidden) {
        e._hidden = true;
      }
      this._registerCommand(e);
      e.parent = this;
      e._checkForBrokenPassThrough();
      return this;
    }
    createArgument(e, n) {
      return new XMn(e, n);
    }
    argument(e, n, t, a) {
      let r = this.createArgument(e, n);
      if (typeof t === "function") {
        r.default(a).argParser(t);
      } else {
        r.default(t);
      }
      this.addArgument(r);
      return this;
    }
    arguments(e) {
      e.trim().split(/ +/).forEach(n => {
        this.argument(n);
      });
      return this;
    }
    addArgument(e) {
      let n = this.registeredArguments.slice(-1)[0];
      if (n && n.variadic) {
        throw new Error(`only the last argument can be variadic '${n.name()}'`);
      }
      if (e.required && e.defaultValue !== undefined && e.parseArg === undefined) {
        throw new Error(`a default value for a required argument is never used: '${e.name()}'`);
      }
      this.registeredArguments.push(e);
      return this;
    }
    helpCommand(e, n) {
      if (typeof e === "boolean") {
        this._addImplicitHelpCommand = e;
        if (e && this._defaultCommandGroup) {
          this._initCommandGroup(this._getHelpCommand());
        }
        return this;
      }
      let t = e ?? "help [command]";
      let [, a, r] = t.match(/([^ ]+) *(.*)/);
      let o = n ?? "display help for command";
      let c = this.createCommand(a);
      c.helpOption(false);
      if (r) {
        c.arguments(r);
      }
      if (o) {
        c.description(o);
      }
      this._addImplicitHelpCommand = true;
      this._helpCommand = c;
      if (e || n) {
        this._initCommandGroup(c);
      }
      return this;
    }
    addHelpCommand(e, n) {
      if (typeof e !== "object") {
        this.helpCommand(e, n);
        return this;
      }
      this._addImplicitHelpCommand = true;
      this._helpCommand = e;
      this._initCommandGroup(e);
      return this;
    }
    _getHelpCommand() {
      if (this._addImplicitHelpCommand ?? (this.commands.length && !this._actionHandler && !this._findCommand("help"))) {
        if (this._helpCommand === undefined) {
          this.helpCommand(undefined, undefined);
        }
        return this._helpCommand;
      }
      return null;
    }
    hook(e, n) {
      let t = ["preSubcommand", "preAction", "postAction"];
      if (!t.includes(e)) {
        throw new Error(`Unexpected value for event passed to hook : '${e}'.
Expecting one of '${t.join("', '")}'`);
      }
      if (this._lifeCycleHooks[e]) {
        this._lifeCycleHooks[e].push(n);
      } else {
        this._lifeCycleHooks[e] = [n];
      }
      return this;
    }
    exitOverride(e) {
      if (e) {
        this._exitCallback = e;
      } else {
        this._exitCallback = n => {
          if (n.code !== "commander.executeSubCommandAsync") {
            throw n;
          }
        };
      }
      return this;
    }
    _exit(e, n, t) {
      if (this._exitCallback) {
        this._exitCallback(new pQe(e, n, t));
      }
      Wi.exit(e);
    }
    action(e) {
      let n = t => {
        let a = this.registeredArguments.length;
        let r = t.slice(0, a);
        if (this._storeOptionsAsProperties) {
          r[a] = this;
        } else {
          r[a] = this.opts();
        }
        r.push(this);
        return e.apply(this, r);
      };
      this._actionHandler = n;
      return this;
    }
    createOption(e, n) {
      return new O7e(e, n);
    }
    _callParseArg(e, n, t, a) {
      try {
        return e.parseArg(n, t);
      } catch (r) {
        if (r.code === "commander.invalidArgument") {
          let o = `${a} ${r.message}`;
          this.error(o, {
            exitCode: r.exitCode,
            code: r.code
          });
        }
        throw r;
      }
    }
    _registerOption(e) {
      let n = e.short && this._findOption(e.short) || e.long && this._findOption(e.long);
      if (n) {
        let t = e.long && this._findOption(e.long) ? e.long : e.short;
        throw new Error(`Cannot add option '${e.flags}'${this._name && ` to command '${this._name}'`} due to conflicting flag '${t}'
-  already used by option '${n.flags}'`);
      }
      this._initOptionGroup(e);
      this.options.push(e);
    }
    _registerCommand(e) {
      let n = a => {
        return [a.name()].concat(a.aliases());
      };
      let t = n(e).find(a => this._findCommand(a));
      if (t) {
        let a = n(this._findCommand(t)).join("|");
        let r = n(e).join("|");
        throw new Error(`cannot add command '${r}' as already have command '${a}'`);
      }
      this._initCommandGroup(e);
      this.commands.push(e);
    }
    addOption(e) {
      this._registerOption(e);
      let n = e.name();
      let t = e.attributeName();
      if (e.negate) {
        let r = e.long.replace(/^--no-/, "--");
        if (!this._findOption(r)) {
          this.setOptionValueWithSource(t, e.defaultValue === undefined ? true : e.defaultValue, "default");
        }
      } else if (e.defaultValue !== undefined) {
        this.setOptionValueWithSource(t, e.defaultValue, "default");
      }
      let a = (r, o, c) => {
        if (r == null && e.presetArg !== undefined) {
          r = e.presetArg;
        }
        let s = this.getOptionValue(t);
        if (r !== null && e.parseArg) {
          r = this._callParseArg(e, r, s, o);
        } else if (r !== null && e.variadic) {
          r = e._concatValue(r, s);
        }
        if (r == null) {
          if (e.negate) {
            r = false;
          } else if (e.isBoolean() || e.optional) {
            r = true;
          } else {
            r = "";
          }
        }
        this.setOptionValueWithSource(t, r, c);
      };
      this.on("option:" + n, r => {
        let o = `error: option '${e.flags}' argument '${r}' is invalid.`;
        a(r, o, "cli");
      });
      if (e.envVar) {
        this.on("optionEnv:" + n, r => {
          let o = `error: option '${e.flags}' value '${r}' from env '${e.envVar}' is invalid.`;
          a(r, o, "env");
        });
      }
      return this;
    }
    _optionEx(e, n, t, a, r) {
      if (typeof n === "object" && n instanceof O7e) {
        throw new Error("To add an Option object use addOption() instead of option() or requiredOption()");
      }
      let o = this.createOption(n, t);
      o.makeOptionMandatory(!!e.mandatory);
      if (typeof a === "function") {
        o.default(r).argParser(a);
      } else if (a instanceof RegExp) {
        let c = a;
        a = (s, A) => {
          let l = c.exec(s);
          if (l) {
            return l[0];
          } else {
            return A;
          }
        };
        o.default(r).argParser(a);
      } else {
        o.default(a);
      }
      return this.addOption(o);
    }
    option(e, n, t, a) {
      return this._optionEx({}, e, n, t, a);
    }
    requiredOption(e, n, t, a) {
      return this._optionEx({
        mandatory: true
      }, e, n, t, a);
    }
    combineFlagAndOptionalValue(e = true) {
      this._combineFlagAndOptionalValue = !!e;
      return this;
    }
    allowUnknownOption(e = true) {
      this._allowUnknownOption = !!e;
      return this;
    }
    allowExcessArguments(e = true) {
      this._allowExcessArguments = !!e;
      return this;
    }
    enablePositionalOptions(e = true) {
      this._enablePositionalOptions = !!e;
      return this;
    }
    passThroughOptions(e = true) {
      this._passThroughOptions = !!e;
      this._checkForBrokenPassThrough();
      return this;
    }
    _checkForBrokenPassThrough() {
      if (this.parent && this._passThroughOptions && !this.parent._enablePositionalOptions) {
        throw new Error(`passThroughOptions cannot be used for '${this._name}' without turning on enablePositionalOptions for parent command(s)`);
      }
    }
    storeOptionsAsProperties(e = true) {
      if (this.options.length) {
        throw new Error("call .storeOptionsAsProperties() before adding options");
      }
      if (Object.keys(this._optionValues).length) {
        throw new Error("call .storeOptionsAsProperties() before setting option values");
      }
      this._storeOptionsAsProperties = !!e;
      return this;
    }
    getOptionValue(e) {
      if (this._storeOptionsAsProperties) {
        return this[e];
      }
      return this._optionValues[e];
    }
    setOptionValue(e, n) {
      return this.setOptionValueWithSource(e, n, undefined);
    }
    setOptionValueWithSource(e, n, t) {
      if (this._storeOptionsAsProperties) {
        this[e] = n;
      } else {
        this._optionValues[e] = n;
      }
      this._optionValueSources[e] = t;
      return this;
    }
    getOptionValueSource(e) {
      return this._optionValueSources[e];
    }
    getOptionValueSourceWithGlobals(e) {
      let n;
      this._getCommandAndAncestors().forEach(t => {
        if (t.getOptionValueSource(e) !== undefined) {
          n = t.getOptionValueSource(e);
        }
      });
      return n;
    }
    _prepareUserArgs(e, n) {
      if (e !== undefined && !Array.isArray(e)) {
        throw new Error("first parameter to parse must be array or undefined");
      }
      n = n || {};
      if (e === undefined && n.from === undefined) {
        if (Wi.versions?.electron) {
          n.from = "electron";
        }
        let a = Wi.execArgv ?? [];
        if (a.includes("-e") || a.includes("--eval") || a.includes("-p") || a.includes("--print")) {
          n.from = "eval";
        }
      }
      if (e === undefined) {
        e = Wi.argv;
      }
      this.rawArgs = e.slice();
      let t;
      switch (n.from) {
        case undefined:
        case "node":
          this._scriptPath = e[1];
          t = e.slice(2);
          break;
        case "electron":
          if (Wi.defaultApp) {
            this._scriptPath = e[1];
            t = e.slice(2);
          } else {
            t = e.slice(1);
          }
          break;
        case "user":
          t = e.slice(0);
          break;
        case "eval":
          t = e.slice(1);
          break;
        default:
          throw new Error(`unexpected parse option { from: '${n.from}' }`);
      }
      if (!this._name && this._scriptPath) {
        this.nameFromFilename(this._scriptPath);
      }
      this._name = this._name || "program";
      return t;
    }
    parse(e, n) {
      this._prepareForParse();
      let t = this._prepareUserArgs(e, n);
      this._parseCommand([], t);
      return this;
    }
    async parseAsync(e, n) {
      this._prepareForParse();
      let t = this._prepareUserArgs(e, n);
      await this._parseCommand([], t);
      return this;
    }
    _prepareForParse() {
      if (this._savedState === null) {
        this.saveStateBeforeParse();
      } else {
        this.restoreStateBeforeParse();
      }
    }
    saveStateBeforeParse() {
      this._savedState = {
        _name: this._name,
        _optionValues: {
          ...this._optionValues
        },
        _optionValueSources: {
          ...this._optionValueSources
        }
      };
    }
    restoreStateBeforeParse() {
      if (this._storeOptionsAsProperties) {
        throw new Error(`Can not call parse again when storeOptionsAsProperties is true.
- either make a new Command for each call to parse, or stop storing options as properties`);
      }
      this._name = this._savedState._name;
      this._scriptPath = null;
      this.rawArgs = [];
      this._optionValues = {
        ...this._savedState._optionValues
      };
      this._optionValueSources = {
        ...this._savedState._optionValueSources
      };
      this.args = [];
      this.processedArgs = [];
    }
    _checkForMissingExecutable(e, n, t) {
      if (lue.existsSync(e)) {
        return;
      }
      let a = n ? `searched for local subcommand relative to directory '${n}'` : "no directory for search for local subcommand, use .executableDir() to supply a custom directory";
      let r = `'${e}' does not exist
 - if '${t}' is not meant to be an executable command, remove description parameter from '.command()' and use '.description()' instead
 - if the default executable name is not suitable, use the executableFile option to supply a custom name or path
 - ${a}`;
      throw new Error(r);
    }
    _executeSubCommand(e, n) {
      n = n.slice();
      let t = false;
      let a = [".js", ".ts", ".tsx", ".mjs", ".cjs"];
      function r(l, p) {
        let g = ff.resolve(l, p);
        if (lue.existsSync(g)) {
          return g;
        }
        if (a.includes(ff.extname(p))) {
          return;
        }
        let b = a.find(f => lue.existsSync(`${g}${f}`));
        if (b) {
          return `${g}${b}`;
        }
        return;
      }
      this._checkForMissingMandatoryOptions();
      this._checkForConflictingOptions();
      let o = e._executableFile || `${this._name}-${e._name}`;
      let c = this._executableDir || "";
      if (this._scriptPath) {
        let l;
        try {
          l = lue.realpathSync(this._scriptPath);
        } catch {
          l = this._scriptPath;
        }
        c = ff.resolve(ff.dirname(l), c);
      }
      if (c) {
        let l = r(c, o);
        if (!l && !e._executableFile && this._scriptPath) {
          let p = ff.basename(this._scriptPath, ff.extname(this._scriptPath));
          if (p !== this._name) {
            l = r(c, `${p}-${e._name}`);
          }
        }
        o = l || o;
      }
      t = a.includes(ff.extname(o));
      let s;
      if (Wi.platform !== "win32") {
        if (t) {
          n.unshift(o);
          n = J7e(Wi.execArgv).concat(n);
          s = lQe.spawn(Wi.argv[0], n, {
            stdio: "inherit"
          });
        } else {
          s = lQe.spawn(o, n, {
            stdio: "inherit"
          });
        }
      } else {
        this._checkForMissingExecutable(o, c, e._name);
        n.unshift(o);
        n = J7e(Wi.execArgv).concat(n);
        s = lQe.spawn(Wi.execPath, n, {
          stdio: "inherit"
        });
      }
      if (!s.killed) {
        ["SIGUSR1", "SIGUSR2", "SIGTERM", "SIGINT", "SIGHUP"].forEach(p => {
          Wi.on(p, () => {
            if (s.killed === false && s.exitCode === null) {
              s.kill(p);
            }
          });
        });
      }
      let A = this._exitCallback;
      s.on("close", l => {
        l = l ?? 1;
        if (!A) {
          Wi.exit(l);
        } else {
          A(new pQe(l, "commander.executeSubCommandAsync", "(close)"));
        }
      });
      s.on("error", l => {
        if (l.code === "ENOENT") {
          this._checkForMissingExecutable(o, c, e._name);
        } else if (l.code === "EACCES") {
          throw new Error(`'${o}' not executable`);
        }
        if (!A) {
          Wi.exit(1);
        } else {
          let p = new pQe(1, "commander.executeSubCommandAsync", "(error)");
          p.nestedError = l;
          A(p);
        }
      });
      this.runningCommand = s;
    }
    _dispatchSubcommand(e, n, t) {
      let a = this._findCommand(e);
      if (!a) {
        this.help({
          error: true
        });
      }
      a._prepareForParse();
      let r;
      r = this._chainOrCallSubCommandHook(r, a, "preSubcommand");
      r = this._chainOrCall(r, () => {
        if (a._executableHandler) {
          this._executeSubCommand(a, n.concat(t));
        } else {
          return a._parseCommand(n, t);
        }
      });
      return r;
    }
    _dispatchHelpCommand(e) {
      if (!e) {
        this.help();
      }
      let n = this._findCommand(e);
      if (n && !n._executableHandler) {
        n.help();
      }
      return this._dispatchSubcommand(e, [], [this._getHelpOption()?.long ?? this._getHelpOption()?.short ?? "--help"]);
    }
    _checkNumberOfArguments() {
      this.registeredArguments.forEach((e, n) => {
        if (e.required && this.args[n] == null) {
          this.missingArgument(e.name());
        }
      });
      if (this.registeredArguments.length > 0 && this.registeredArguments[this.registeredArguments.length - 1].variadic) {
        return;
      }
      if (this.args.length > this.registeredArguments.length) {
        this._excessArguments(this.args);
      }
    }
    _processArguments() {
      let e = (t, a, r) => {
        let o = a;
        if (a !== null && t.parseArg) {
          let c = `error: command-argument value '${a}' is invalid for argument '${t.name()}'.`;
          o = this._callParseArg(t, a, r, c);
        }
        return o;
      };
      this._checkNumberOfArguments();
      let n = [];
      this.registeredArguments.forEach((t, a) => {
        let r = t.defaultValue;
        if (t.variadic) {
          if (a < this.args.length) {
            r = this.args.slice(a);
            if (t.parseArg) {
              r = r.reduce((o, c) => {
                return e(t, c, o);
              }, t.defaultValue);
            }
          } else if (r === undefined) {
            r = [];
          }
        } else if (a < this.args.length) {
          r = this.args[a];
          if (t.parseArg) {
            r = e(t, r, t.defaultValue);
          }
        }
        n[a] = r;
      });
      this.processedArgs = n;
    }
    _chainOrCall(e, n) {
      if (e && e.then && typeof e.then === "function") {
        return e.then(() => n());
      }
      return n();
    }
    _chainOrCallHooks(e, n) {
      let t = e;
      let a = [];
      this._getCommandAndAncestors().reverse().filter(r => r._lifeCycleHooks[n] !== undefined).forEach(r => {
        r._lifeCycleHooks[n].forEach(o => {
          a.push({
            hookedCommand: r,
            callback: o
          });
        });
      });
      if (n === "postAction") {
        a.reverse();
      }
      a.forEach(r => {
        t = this._chainOrCall(t, () => {
          return r.callback(r.hookedCommand, this);
        });
      });
      return t;
    }
    _chainOrCallSubCommandHook(e, n, t) {
      let a = e;
      if (this._lifeCycleHooks[t] !== undefined) {
        this._lifeCycleHooks[t].forEach(r => {
          a = this._chainOrCall(a, () => {
            return r(this, n);
          });
        });
      }
      return a;
    }
    _parseCommand(e, n) {
      let t = this.parseOptions(n);
      this._parseOptionsEnv();
      this._parseOptionsImplied();
      e = e.concat(t.operands);
      n = t.unknown;
      this.args = e.concat(n);
      if (e && this._findCommand(e[0])) {
        return this._dispatchSubcommand(e[0], e.slice(1), n);
      }
      if (this._getHelpCommand() && e[0] === this._getHelpCommand().name()) {
        return this._dispatchHelpCommand(e[1]);
      }
      if (this._defaultCommandName) {
        this._outputHelpIfRequested(n);
        return this._dispatchSubcommand(this._defaultCommandName, e, n);
      }
      if (this.commands.length && this.args.length === 0 && !this._actionHandler && !this._defaultCommandName) {
        this.help({
          error: true
        });
      }
      this._outputHelpIfRequested(t.unknown);
      this._checkForMissingMandatoryOptions();
      this._checkForConflictingOptions();
      let a = () => {
        if (t.unknown.length > 0) {
          this.unknownOption(t.unknown[0]);
        }
      };
      let r = `command:${this.name()}`;
      if (this._actionHandler) {
        a();
        this._processArguments();
        let o;
        o = this._chainOrCallHooks(o, "preAction");
        o = this._chainOrCall(o, () => this._actionHandler(this.processedArgs));
        if (this.parent) {
          o = this._chainOrCall(o, () => {
            this.parent.emit(r, e, n);
          });
        }
        o = this._chainOrCallHooks(o, "postAction");
        return o;
      }
      if (this.parent && this.parent.listenerCount(r)) {
        a();
        this._processArguments();
        this.parent.emit(r, e, n);
      } else if (e.length) {
        if (this._findCommand("*")) {
          return this._dispatchSubcommand("*", e, n);
        }
        if (this.listenerCount("command:*")) {
          this.emit("command:*", e, n);
        } else if (this.commands.length) {
          this.unknownCommand();
        } else {
          a();
          this._processArguments();
        }
      } else if (this.commands.length) {
        a();
        this.help({
          error: true
        });
      } else {
        a();
        this._processArguments();
      }
    }
    _findCommand(e) {
      if (!e) {
        return;
      }
      return this.commands.find(n => n._name === e || n._aliases.includes(e));
    }
    _findOption(e) {
      return this.options.find(n => n.is(e));
    }
    _checkForMissingMandatoryOptions() {
      this._getCommandAndAncestors().forEach(e => {
        e.options.forEach(n => {
          if (n.mandatory && e.getOptionValue(n.attributeName()) === undefined) {
            e.missingMandatoryOptionValue(n);
          }
        });
      });
    }
    _checkForConflictingLocalOptions() {
      let e = this.options.filter(t => {
        let a = t.attributeName();
        if (this.getOptionValue(a) === undefined) {
          return false;
        }
        return this.getOptionValueSource(a) !== "default";
      });
      e.filter(t => t.conflictsWith.length > 0).forEach(t => {
        let a = e.find(r => t.conflictsWith.includes(r.attributeName()));
        if (a) {
          this._conflictingOption(t, a);
        }
      });
    }
    _checkForConflictingOptions() {
      this._getCommandAndAncestors().forEach(e => {
        e._checkForConflictingLocalOptions();
      });
    }
    parseOptions(e) {
      let n = [];
      let t = [];
      let a = n;
      let r = e.slice();
      function o(A) {
        return A.length > 1 && A[0] === "-";
      }
      let c = A => {
        if (!/^-\d*\.?\d+(e[+-]?\d+)?$/.test(A)) {
          return false;
        }
        return !this._getCommandAndAncestors().some(l => l.options.map(p => p.short).some(p => /^-\d$/.test(p)));
      };
      let s = null;
      while (r.length) {
        let A = r.shift();
        if (A === "--") {
          if (a === t) {
            a.push(A);
          }
          a.push(...r);
          break;
        }
        if (s && (!o(A) || c(A))) {
          this.emit(`option:${s.name()}`, A);
          continue;
        }
        s = null;
        if (o(A)) {
          let l = this._findOption(A);
          if (l) {
            if (l.required) {
              let p = r.shift();
              if (p === undefined) {
                this.optionMissingArgument(l);
              }
              this.emit(`option:${l.name()}`, p);
            } else if (l.optional) {
              let p = null;
              if (r.length > 0 && (!o(r[0]) || c(r[0]))) {
                p = r.shift();
              }
              this.emit(`option:${l.name()}`, p);
            } else {
              this.emit(`option:${l.name()}`);
            }
            s = l.variadic ? l : null;
            continue;
          }
        }
        if (A.length > 2 && A[0] === "-" && A[1] !== "-") {
          let l = this._findOption(`-${A[1]}`);
          if (l) {
            if (l.required || l.optional && this._combineFlagAndOptionalValue) {
              this.emit(`option:${l.name()}`, A.slice(2));
            } else {
              this.emit(`option:${l.name()}`);
              r.unshift(`-${A.slice(2)}`);
            }
            continue;
          }
        }
        if (/^--[^=]+=/.test(A)) {
          let l = A.indexOf("=");
          let p = this._findOption(A.slice(0, l));
          if (p && (p.required || p.optional)) {
            this.emit(`option:${p.name()}`, A.slice(l + 1));
            continue;
          }
        }
        if (a === n && o(A) && (this.commands.length !== 0 || !c(A))) {
          a = t;
        }
        if ((this._enablePositionalOptions || this._passThroughOptions) && n.length === 0 && t.length === 0) {
          if (this._findCommand(A)) {
            n.push(A);
            if (r.length > 0) {
              t.push(...r);
            }
            break;
          } else if (this._getHelpCommand() && A === this._getHelpCommand().name()) {
            n.push(A);
            if (r.length > 0) {
              n.push(...r);
            }
            break;
          } else if (this._defaultCommandName) {
            t.push(A);
            if (r.length > 0) {
              t.push(...r);
            }
            break;
          }
        }
        if (this._passThroughOptions) {
          a.push(A);
          if (r.length > 0) {
            a.push(...r);
          }
          break;
        }
        a.push(A);
      }
      return {
        operands: n,
        unknown: t
      };
    }
    opts() {
      if (this._storeOptionsAsProperties) {
        let e = {};
        let n = this.options.length;
        for (let t = 0; t < n; t++) {
          let a = this.options[t].attributeName();
          e[a] = a === this._versionOptionName ? this._version : this[a];
        }
        return e;
      }
      return this._optionValues;
    }
    optsWithGlobals() {
      return this._getCommandAndAncestors().reduce((e, n) => Object.assign(e, n.opts()), {});
    }
    error(e, n) {
      this._outputConfiguration.outputError(`${e}
`, this._outputConfiguration.writeErr);
      if (typeof this._showHelpAfterError === "string") {
        this._outputConfiguration.writeErr(`${this._showHelpAfterError}
`);
      } else if (this._showHelpAfterError) {
        this._outputConfiguration.writeErr(`
`);
        this.outputHelp({
          error: true
        });
      }
      let t = n || {};
      let a = t.exitCode || 1;
      let r = t.code || "commander.error";
      this._exit(a, r, e);
    }
    _parseOptionsEnv() {
      this.options.forEach(e => {
        if (e.envVar && e.envVar in Wi.env) {
          let n = e.attributeName();
          if (this.getOptionValue(n) === undefined || ["default", "config", "env"].includes(this.getOptionValueSource(n))) {
            if (e.required || e.optional) {
              this.emit(`optionEnv:${e.name()}`, Wi.env[e.envVar]);
            } else {
              this.emit(`optionEnv:${e.name()}`);
            }
          }
        }
      });
    }
    _parseOptionsImplied() {
      let e = new tqn(this.options);
      let n = t => {
        return this.getOptionValue(t) !== undefined && !["default", "implied"].includes(this.getOptionValueSource(t));
      };
      this.options.filter(t => t.implied !== undefined && n(t.attributeName()) && e.valueFromOption(this.getOptionValue(t.attributeName()), t)).forEach(t => {
        Object.keys(t.implied).filter(a => !n(a)).forEach(a => {
          this.setOptionValueWithSource(a, t.implied[a], "implied");
        });
      });
    }
    missingArgument(e) {
      let n = `error: missing required argument '${e}'`;
      this.error(n, {
        code: "commander.missingArgument"
      });
    }
    optionMissingArgument(e) {
      let n = `error: option '${e.flags}' argument missing`;
      this.error(n, {
        code: "commander.optionMissingArgument"
      });
    }
    missingMandatoryOptionValue(e) {
      let n = `error: required option '${e.flags}' not specified`;
      this.error(n, {
        code: "commander.missingMandatoryOptionValue"
      });
    }
    _conflictingOption(e, n) {
      let t = o => {
        let c = o.attributeName();
        let s = this.getOptionValue(c);
        let A = this.options.find(p => p.negate && c === p.attributeName());
        let l = this.options.find(p => !p.negate && c === p.attributeName());
        if (A && (A.presetArg === undefined && s === false || A.presetArg !== undefined && s === A.presetArg)) {
          return A;
        }
        return l || o;
      };
      let a = o => {
        let c = t(o);
        let s = c.attributeName();
        if (this.getOptionValueSource(s) === "env") {
          return `environment variable '${c.envVar}'`;
        }
        return `option '${c.flags}'`;
      };
      let r = `error: ${a(e)} cannot be used with ${a(n)}`;
      this.error(r, {
        code: "commander.conflictingOption"
      });
    }
    unknownOption(e) {
      if (this._allowUnknownOption) {
        return;
      }
      let n = "";
      if (e.startsWith("--") && this._showSuggestionAfterError) {
        let a = [];
        let r = this;
        do {
          let o = r.createHelp().visibleOptions(r).filter(c => c.long).map(c => c.long);
          a = a.concat(o);
          r = r.parent;
        } while (r && !r._enablePositionalOptions);
        n = Z7e(e, a);
      }
      let t = `error: unknown option '${e}'${n}`;
      this.error(t, {
        code: "commander.unknownOption"
      });
    }
    _excessArguments(e) {
      if (this._allowExcessArguments) {
        return;
      }
      let n = this.registeredArguments.length;
      let t = n === 1 ? "" : "s";
      let r = `error: too many arguments${this.parent ? ` for '${this.name()}'` : ""}. Expected ${n} argument${t} but got ${e.length}.`;
      this.error(r, {
        code: "commander.excessArguments"
      });
    }
    unknownCommand() {
      let e = this.args[0];
      let n = "";
      if (this._showSuggestionAfterError) {
        let a = [];
        this.createHelp().visibleCommands(this).forEach(r => {
          a.push(r.name());
          if (r.alias()) {
            a.push(r.alias());
          }
        });
        n = Z7e(e, a);
      }
      let t = `error: unknown command '${e}'${n}`;
      this.error(t, {
        code: "commander.unknownCommand"
      });
    }
    version(e, n, t) {
      if (e === undefined) {
        return this._version;
      }
      this._version = e;
      n = n || "-V, --version";
      t = t || "output the version number";
      let a = this.createOption(n, t);
      this._versionOptionName = a.attributeName();
      this._registerOption(a);
      this.on("option:" + a.name(), () => {
        this._outputConfiguration.writeOut(`${e}
`);
        this._exit(0, "commander.version", e);
      });
      return this;
    }
    description(e, n) {
      if (e === undefined && n === undefined) {
        return this._description;
      }
      this._description = e;
      if (n) {
        this._argsDescription = n;
      }
      return this;
    }
    summary(e) {
      if (e === undefined) {
        return this._summary;
      }
      this._summary = e;
      return this;
    }
    alias(e) {
      if (e === undefined) {
        return this._aliases[0];
      }
      let n = this;
      if (this.commands.length !== 0 && this.commands[this.commands.length - 1]._executableHandler) {
        n = this.commands[this.commands.length - 1];
      }
      if (e === n._name) {
        throw new Error("Command alias can't be the same as its name");
      }
      let t = this.parent?._findCommand(e);
      if (t) {
        let a = [t.name()].concat(t.aliases()).join("|");
        throw new Error(`cannot add alias '${e}' to command '${this.name()}' as already have command '${a}'`);
      }
      n._aliases.push(e);
      return this;
    }
    aliases(e) {
      if (e === undefined) {
        return this._aliases;
      }
      e.forEach(n => this.alias(n));
      return this;
    }
    usage(e) {
      if (e === undefined) {
        if (this._usage) {
          return this._usage;
        }
        let n = this.registeredArguments.map(t => {
          return VMn(t);
        });
        return [].concat(this.options.length || this._helpOption !== null ? "[options]" : [], this.commands.length ? "[command]" : [], this.registeredArguments.length ? n : []).join(" ");
      }
      this._usage = e;
      return this;
    }
    name(e) {
      if (e === undefined) {
        return this._name;
      }
      this._name = e;
      return this;
    }
    helpGroup(e) {
      if (e === undefined) {
        return this._helpGroupHeading ?? "";
      }
      this._helpGroupHeading = e;
      return this;
    }
    commandsGroup(e) {
      if (e === undefined) {
        return this._defaultCommandGroup ?? "";
      }
      this._defaultCommandGroup = e;
      return this;
    }
    optionsGroup(e) {
      if (e === undefined) {
        return this._defaultOptionGroup ?? "";
      }
      this._defaultOptionGroup = e;
      return this;
    }
    _initOptionGroup(e) {
      if (this._defaultOptionGroup && !e.helpGroupHeading) {
        e.helpGroup(this._defaultOptionGroup);
      }
    }
    _initCommandGroup(e) {
      if (this._defaultCommandGroup && !e.helpGroup()) {
        e.helpGroup(this._defaultCommandGroup);
      }
    }
    nameFromFilename(e) {
      this._name = ff.basename(e, ff.extname(e));
      return this;
    }
    executableDir(e) {
      if (e === undefined) {
        return this._executableDir;
      }
      this._executableDir = e;
      return this;
    }
    helpInformation(e) {
      let n = this.createHelp();
      let t = this._getOutputContext(e);
      n.prepareContext({
        error: t.error,
        helpWidth: t.helpWidth,
        outputHasColors: t.hasColors
      });
      let a = n.formatHelp(this, n);
      if (t.hasColors) {
        return a;
      }
      return this._outputConfiguration.stripColor(a);
    }
    _getOutputContext(e) {
      e = e || {};
      let n = !!e.error;
      let t;
      let a;
      let r;
      if (n) {
        t = c => this._outputConfiguration.writeErr(c);
        a = this._outputConfiguration.getErrHasColors();
        r = this._outputConfiguration.getErrHelpWidth();
      } else {
        t = c => this._outputConfiguration.writeOut(c);
        a = this._outputConfiguration.getOutHasColors();
        r = this._outputConfiguration.getOutHelpWidth();
      }
      return {
        error: n,
        write: c => {
          if (!a) {
            c = this._outputConfiguration.stripColor(c);
          }
          return t(c);
        },
        hasColors: a,
        helpWidth: r
      };
    }
    outputHelp(e) {
      let n;
      if (typeof e === "function") {
        n = e;
        e = undefined;
      }
      let t = this._getOutputContext(e);
      let a = {
        error: t.error,
        write: t.write,
        command: this
      };
      this._getCommandAndAncestors().reverse().forEach(o => o.emit("beforeAllHelp", a));
      this.emit("beforeHelp", a);
      let r = this.helpInformation({
        error: t.error
      });
      if (n) {
        r = n(r);
        if (typeof r !== "string" && !Buffer.isBuffer(r)) {
          throw new Error("outputHelp callback must return a string or a Buffer");
        }
      }
      t.write(r);
      if (this._getHelpOption()?.long) {
        this.emit(this._getHelpOption().long);
      }
      this.emit("afterHelp", a);
      this._getCommandAndAncestors().forEach(o => o.emit("afterAllHelp", a));
    }
    helpOption(e, n) {
      if (typeof e === "boolean") {
        if (e) {
          if (this._helpOption === null) {
            this._helpOption = undefined;
          }
          if (this._defaultOptionGroup) {
            this._initOptionGroup(this._getHelpOption());
          }
        } else {
          this._helpOption = null;
        }
        return this;
      }
      this._helpOption = this.createOption(e ?? "-h, --help", n ?? "display help for command");
      if (e || n) {
        this._initOptionGroup(this._helpOption);
      }
      return this;
    }
    _getHelpOption() {
      if (this._helpOption === undefined) {
        this.helpOption(undefined, undefined);
      }
      return this._helpOption;
    }
    addHelpOption(e) {
      this._helpOption = e;
      this._initOptionGroup(e);
      return this;
    }
    help(e) {
      this.outputHelp(e);
      let n = Number(Wi.exitCode ?? 0);
      if (n === 0 && e && typeof e !== "function" && e.error) {
        n = 1;
      }
      this._exit(n, "commander.help", "(outputHelp)");
    }
    addHelpText(e, n) {
      let t = ["beforeAll", "before", "after", "afterAll"];
      if (!t.includes(e)) {
        throw new Error(`Unexpected value for position to addHelpText.
Expecting one of '${t.join("', '")}'`);
      }
      let a = `${e}Help`;
      this.on(a, r => {
        let o;
        if (typeof n === "function") {
          o = n({
            error: r.error,
            command: r.command
          });
        } else {
          o = n;
        }
        if (o) {
          r.write(`${o}
`);
        }
      });
      return this;
    }
    _outputHelpIfRequested(e) {
      let n = this._getHelpOption();
      if (n && e.find(a => n.is(a))) {
        this.outputHelp();
        this._exit(0, "commander.helpDisplayed", "(outputHelp)");
      }
    }
  }
  function J7e(e) {
    return e.map(n => {
      if (!n.startsWith("--inspect")) {
        return n;
      }
      let t;
      let a = "127.0.0.1";
      let r = "9229";
      let o;
      if ((o = n.match(/^(--inspect(-brk)?)$/)) !== null) {
        t = o[1];
      } else if ((o = n.match(/^(--inspect(-brk|-port)?)=([^:]+)$/)) !== null) {
        t = o[1];
        if (/^\d+$/.test(o[3])) {
          r = o[3];
        } else {
          a = o[3];
        }
      } else if ((o = n.match(/^(--inspect(-brk|-port)?)=([^:]+):(\d+)$/)) !== null) {
        t = o[1];
        a = o[3];
        r = o[4];
      }
      if (t && r !== "0") {
        return `${t}=${a}:${parseInt(r) + 1}`;
      }
      return n;
    });
  }
  function mQe() {
    if (Wi.env.NO_COLOR || Wi.env.FORCE_COLOR === "0" || Wi.env.FORCE_COLOR === "false") {
      return false;
    }
    if (Wi.env.FORCE_COLOR || Wi.env.CLICOLOR_FORCE !== undefined) {
      return true;
    }
    return;
  }
  aqn.Command = uQe;
  aqn.useColor = mQe;
});
