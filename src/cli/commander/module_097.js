var sQe = he(UMn => {
  var {
    humanReadableArgName: jMn
  } = Aue();
  class U7e {
    constructor() {
      this.helpWidth = undefined;
      this.minWidthToWrap = 40;
      this.sortSubcommands = false;
      this.sortOptions = false;
      this.showGlobalOptions = false;
    }
    prepareContext(e) {
      this.helpWidth = this.helpWidth ?? e.helpWidth ?? 80;
    }
    visibleCommands(e) {
      let n = e.commands.filter(a => !a._hidden);
      let t = e._getHelpCommand();
      if (t && !t._hidden) {
        n.push(t);
      }
      if (this.sortSubcommands) {
        n.sort((a, r) => {
          return a.name().localeCompare(r.name());
        });
      }
      return n;
    }
    compareOptions(e, n) {
      let t = a => {
        if (a.short) {
          return a.short.replace(/^-/, "");
        } else {
          return a.long.replace(/^--/, "");
        }
      };
      return t(e).localeCompare(t(n));
    }
    visibleOptions(e) {
      let n = e.options.filter(a => !a.hidden);
      let t = e._getHelpOption();
      if (t && !t.hidden) {
        let a = t.short && e._findOption(t.short);
        let r = t.long && e._findOption(t.long);
        if (!a && !r) {
          n.push(t);
        } else if (t.long && !r) {
          n.push(e.createOption(t.long, t.description));
        } else if (t.short && !a) {
          n.push(e.createOption(t.short, t.description));
        }
      }
      if (this.sortOptions) {
        n.sort(this.compareOptions);
      }
      return n;
    }
    visibleGlobalOptions(e) {
      if (!this.showGlobalOptions) {
        return [];
      }
      let n = [];
      for (let t = e.parent; t; t = t.parent) {
        let a = t.options.filter(r => !r.hidden);
        n.push(...a);
      }
      if (this.sortOptions) {
        n.sort(this.compareOptions);
      }
      return n;
    }
    visibleArguments(e) {
      if (e._argsDescription) {
        e.registeredArguments.forEach(n => {
          n.description = n.description || e._argsDescription[n.name()] || "";
        });
      }
      if (e.registeredArguments.find(n => n.description)) {
        return e.registeredArguments;
      }
      return [];
    }
    subcommandTerm(e) {
      let n = e.registeredArguments.map(t => jMn(t)).join(" ");
      return e._name + (e._aliases[0] ? "|" + e._aliases[0] : "") + (e.options.length ? " [options]" : "") + (n ? " " + n : "");
    }
    optionTerm(e) {
      return e.flags;
    }
    argumentTerm(e) {
      return e.name();
    }
    longestSubcommandTermLength(e, n) {
      return n.visibleCommands(e).reduce((t, a) => {
        return Math.max(t, this.displayWidth(n.styleSubcommandTerm(n.subcommandTerm(a))));
      }, 0);
    }
    longestOptionTermLength(e, n) {
      return n.visibleOptions(e).reduce((t, a) => {
        return Math.max(t, this.displayWidth(n.styleOptionTerm(n.optionTerm(a))));
      }, 0);
    }
    longestGlobalOptionTermLength(e, n) {
      return n.visibleGlobalOptions(e).reduce((t, a) => {
        return Math.max(t, this.displayWidth(n.styleOptionTerm(n.optionTerm(a))));
      }, 0);
    }
    longestArgumentTermLength(e, n) {
      return n.visibleArguments(e).reduce((t, a) => {
        return Math.max(t, this.displayWidth(n.styleArgumentTerm(n.argumentTerm(a))));
      }, 0);
    }
    commandUsage(e) {
      let n = e._name;
      if (e._aliases[0]) {
        n = n + "|" + e._aliases[0];
      }
      let t = "";
      for (let a = e.parent; a; a = a.parent) {
        t = a.name() + " " + t;
      }
      return t + n + " " + e.usage();
    }
    commandDescription(e) {
      return e.description();
    }
    subcommandDescription(e) {
      return e.summary() || e.description();
    }
    optionDescription(e) {
      let n = [];
      if (e.argChoices) {
        n.push(`choices: ${e.argChoices.map(t => JSON.stringify(t)).join(", ")}`);
      }
      if (e.defaultValue !== undefined) {
        if (e.required || e.optional || e.isBoolean() && typeof e.defaultValue === "boolean") {
          n.push(`default: ${e.defaultValueDescription || JSON.stringify(e.defaultValue)}`);
        }
      }
      if (e.presetArg !== undefined && e.optional) {
        n.push(`preset: ${JSON.stringify(e.presetArg)}`);
      }
      if (e.envVar !== undefined) {
        n.push(`env: ${e.envVar}`);
      }
      if (n.length > 0) {
        let t = `(${n.join(", ")})`;
        if (e.description) {
          return `${e.description} ${t}`;
        }
        return t;
      }
      return e.description;
    }
    argumentDescription(e) {
      let n = [];
      if (e.argChoices) {
        n.push(`choices: ${e.argChoices.map(t => JSON.stringify(t)).join(", ")}`);
      }
      if (e.defaultValue !== undefined) {
        n.push(`default: ${e.defaultValueDescription || JSON.stringify(e.defaultValue)}`);
      }
      if (n.length > 0) {
        let t = `(${n.join(", ")})`;
        if (e.description) {
          return `${e.description} ${t}`;
        }
        return t;
      }
      return e.description;
    }
    formatItemList(e, n, t) {
      if (n.length === 0) {
        return [];
      }
      return [t.styleTitle(e), ...n, ""];
    }
    groupItems(e, n, t) {
      let a = new Map();
      e.forEach(r => {
        let o = t(r);
        if (!a.has(o)) {
          a.set(o, []);
        }
      });
      n.forEach(r => {
        let o = t(r);
        if (!a.has(o)) {
          a.set(o, []);
        }
        a.get(o).push(r);
      });
      return a;
    }
    formatHelp(e, n) {
      let t = n.padWidth(e, n);
      let a = n.helpWidth ?? 80;
      function r(p, g) {
        return n.formatItem(p, t, g, n);
      }
      let o = [`${n.styleTitle("Usage:")} ${n.styleUsage(n.commandUsage(e))}`, ""];
      let c = n.commandDescription(e);
      if (c.length > 0) {
        o = o.concat([n.boxWrap(n.styleCommandDescription(c), a), ""]);
      }
      let s = n.visibleArguments(e).map(p => {
        return r(n.styleArgumentTerm(n.argumentTerm(p)), n.styleArgumentDescription(n.argumentDescription(p)));
      });
      o = o.concat(this.formatItemList("Arguments:", s, n));
      this.groupItems(e.options, n.visibleOptions(e), p => p.helpGroupHeading ?? "Options:").forEach((p, g) => {
        let b = p.map(f => {
          return r(n.styleOptionTerm(n.optionTerm(f)), n.styleOptionDescription(n.optionDescription(f)));
        });
        o = o.concat(this.formatItemList(g, b, n));
      });
      if (n.showGlobalOptions) {
        let p = n.visibleGlobalOptions(e).map(g => {
          return r(n.styleOptionTerm(n.optionTerm(g)), n.styleOptionDescription(n.optionDescription(g)));
        });
        o = o.concat(this.formatItemList("Global Options:", p, n));
      }
      this.groupItems(e.commands, n.visibleCommands(e), p => p.helpGroup() || "Commands:").forEach((p, g) => {
        let b = p.map(f => {
          return r(n.styleSubcommandTerm(n.subcommandTerm(f)), n.styleSubcommandDescription(n.subcommandDescription(f)));
        });
        o = o.concat(this.formatItemList(g, b, n));
      });
      return o.join(`
`);
    }
    displayWidth(e) {
      return S7e(e).length;
    }
    styleTitle(e) {
      return e;
    }
    styleUsage(e) {
      return e.split(" ").map(n => {
        if (n === "[options]") {
          return this.styleOptionText(n);
        }
        if (n === "[command]") {
          return this.styleSubcommandText(n);
        }
        if (n[0] === "[" || n[0] === "<") {
          return this.styleArgumentText(n);
        }
        return this.styleCommandText(n);
      }).join(" ");
    }
    styleCommandDescription(e) {
      return this.styleDescriptionText(e);
    }
    styleOptionDescription(e) {
      return this.styleDescriptionText(e);
    }
    styleSubcommandDescription(e) {
      return this.styleDescriptionText(e);
    }
    styleArgumentDescription(e) {
      return this.styleDescriptionText(e);
    }
    styleDescriptionText(e) {
      return e;
    }
    styleOptionTerm(e) {
      return this.styleOptionText(e);
    }
    styleSubcommandTerm(e) {
      return e.split(" ").map(n => {
        if (n === "[options]") {
          return this.styleOptionText(n);
        }
        if (n[0] === "[" || n[0] === "<") {
          return this.styleArgumentText(n);
        }
        return this.styleSubcommandText(n);
      }).join(" ");
    }
    styleArgumentTerm(e) {
      return this.styleArgumentText(e);
    }
    styleOptionText(e) {
      return e;
    }
    styleArgumentText(e) {
      return e;
    }
    styleSubcommandText(e) {
      return e;
    }
    styleCommandText(e) {
      return e;
    }
    padWidth(e, n) {
      return Math.max(n.longestOptionTermLength(e, n), n.longestGlobalOptionTermLength(e, n), n.longestSubcommandTermLength(e, n), n.longestArgumentTermLength(e, n));
    }
    preformatted(e) {
      return /\n[^\S\r\n]/.test(e);
    }
    formatItem(e, n, t, a) {
      let o = " ".repeat(2);
      if (!t) {
        return o + e;
      }
      let c = e.padEnd(n + e.length - a.displayWidth(e));
      let s = 2;
      let l = (this.helpWidth ?? 80) - n - s - 2;
      let p;
      if (l < this.minWidthToWrap || a.preformatted(t)) {
        p = t;
      } else {
        p = a.boxWrap(t, l).replace(/\n/g, `
${" ".repeat(n + s)}`);
      }
      return o + c + " ".repeat(s) + p.replace(/\n/g, `
${o}`);
    }
    boxWrap(e, n) {
      if (n < this.minWidthToWrap) {
        return e;
      }
      let t = e.split(/\r\n|\n/);
      let a = /[\s]*[^\s]+/g;
      let r = [];
      t.forEach(o => {
        let c = o.match(a);
        if (c === null) {
          r.push("");
          return;
        }
        let s = [c.shift()];
        let A = this.displayWidth(s[0]);
        c.forEach(l => {
          let p = this.displayWidth(l);
          if (A + p <= n) {
            s.push(l);
            A += p;
            return;
          }
          r.push(s.join(""));
          let g = l.trimStart();
          s = [g];
          A = this.displayWidth(g);
        });
        r.push(s.join(""));
      });
      return r.join(`
`);
    }
  }
  function S7e(e) {
    let n = /\x1b\[\d*(;\d*)*m/g;
    return e.replace(n, "");
  }
  UMn.Help = U7e;
  UMn.stripColor = S7e;
});
