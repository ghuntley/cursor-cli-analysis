import * as fs from "fs";
import { promisify } from "util";
import { dirname, join, parse, relative } from "path";

// Constants
const SYMBOL_KEY = typeof Symbol !== "undefined" ? Symbol.for("node-ignore") : "node-ignore";
const KEY_IGNORE = "ignored";
const KEY_UNIGNORED = "unignored";
const PATH_SEP = "/";
const EMPTY = "";
const SPACE = " ";
const ESCAPE = "\\";

// Regex patterns
const REGEX_TRAILING_WHITESPACE = /^\s+$/;
const REGEX_ESCAPE_PREFIX = /(?:[^\\]|^)\\$/;
const REGEX_NEGATION = /^\\!/;
const REGEX_ESCAPED_HASH = /^\\#/;
const REGEX_NEWLINES = /\r?\n/g;
const REGEX_DOT_RELATIVE = /^\.{0,2}\/|^\.{1,2}$/;
const REGEX_TRAILING_SLASH = /\/$/;

// Pattern compilation rules
const PATTERN_RULES = [
  [/^\uFEFF/, () => EMPTY],
  [/((?:\\\\)*?)(\\?\s+)$/, (match, backslashes, space) => 
    backslashes + (space.indexOf("\\") === 0 ? SPACE : EMPTY)],
  [/(\\+?)\s/g, (match, backslashes) => {
    const { length } = backslashes;
    return backslashes.slice(0, length - length % 2) + SPACE;
  }],
  [/[\\$.|*+(){^]/g, char => `\\${char}`],
  [/(?!\\)\?/g, () => "[^/]"],
  [/^\//, () => "^"],
  [/\//g, () => "\\/"],
  [/^\^*\\\*\\\*\\\//, () => "^(?:.*\\/)?"],
  [/^(?=[^^])/, function() {
    if (!/\/(?!$)/.test(this)) {
      return "(?:^|\\/)";
    } else {
      return "^";
    }
  }],
  [/\\\/\\\*\\\*(?=\\\/|$)/g, (match, offset, string) => 
    offset + 6 < string.length ? "(?:\\/[^\\/]+)*" : "\\/.+"],
  [/(^|[^\\]+)(\\\*)+(?=.+)/g, (match, prefix, stars) => {
    const replacement = stars.replace(/\\\*/g, "[^\\/]*");
    return prefix + replacement;
  }],
  [/\\\\\\(?=[$.|*+(){^])/g, () => ESCAPE],
  [/\\\\/g, () => ESCAPE],
  [/(\\)?\[([^\]/]*?)(\\*)($|\])/g, (match, backslash, content, escapes, end) => {
    if (backslash === ESCAPE) {
      return `\\[${content}${trimEscapes(escapes)}${end}`;
    }
    return end === "]" 
      ? escapes.length % 2 === 0 
        ? `[${expandRanges(content)}${escapes}]` 
        : "[]"
      : "[]";
  }],
  [/(?:[^*])$/, match => /\/$/.test(match) ? `${match}$` : `${match}(?=$|\\/$)`]
];

// Utility functions
function trimEscapes(escapes) {
  const { length } = escapes;
  return escapes.slice(0, length - length % 2);
}

function expandRanges(content) {
  return content.replace(/([0-z])-([0-z])/g, (match, start, end) => 
    start.charCodeAt(0) <= end.charCodeAt(0) ? match : EMPTY);
}

function defineProperty(object, key, value) {
  Object.defineProperty(object, key, { value });
  return value;
}

function isString(value) {
  return typeof value === "string";
}

function isValidPattern(pattern) {
  return pattern && 
         isString(pattern) && 
         !REGEX_TRAILING_WHITESPACE.test(pattern) && 
         !REGEX_ESCAPE_PREFIX.test(pattern) && 
         pattern.indexOf("#") !== 0;
}

function splitLines(content) {
  return content.split(REGEX_NEWLINES).filter(Boolean);
}

// Pattern class
class IgnorePattern {
  constructor(pattern, mark, body, ignoreCase, negative, regexPrefix) {
    this.pattern = pattern;
    this.mark = mark;
    this.negative = negative;
    defineProperty(this, "body", body);
    defineProperty(this, "ignoreCase", ignoreCase);
    defineProperty(this, "regexPrefix", regexPrefix);
  }

  get regex() {
    const key = "_regex";
    if (this[key]) {
      return this[key];
    }
    return this._makeRegex("regex", key);
  }

  get checkRegex() {
    const key = "_checkRegex";
    if (this[key]) {
      return this[key];
    }
    return this._makeRegex("checkRegex", key);
  }

  _makeRegex(type, key) {
    const regexString = this.regexPrefix.replace(/\\\*$/, 
      type === "regex" ? "[^/]*(?=$|\\/$)" : "[^/]*(?=$|\\/$)");
    const regex = this.ignoreCase ? new RegExp(regexString, "i") : new RegExp(regexString);
    return defineProperty(this, key, regex);
  }
}

// Pattern factory
function createPattern({ pattern, mark }, ignoreCase) {
  let negative = false;
  let body = pattern;
  
  if (body.indexOf("!") === 0) {
    negative = true;
    body = body.substr(1);
  }
  
  body = body.replace(REGEX_NEGATION, "!").replace(REGEX_ESCAPED_HASH, "#");
  
  const regexPrefix = PATTERN_RULES.reduce((result, [regex, replacer]) => 
    result.replace(regex, replacer.bind(pattern)), body);
  
  return new IgnorePattern(pattern, mark, body, ignoreCase, negative, regexPrefix);
}

// Rules manager
class IgnoreRules {
  constructor(ignoreCase) {
    this._ignoreCase = ignoreCase;
    this._rules = [];
  }

  _addPattern(pattern) {
    if (pattern && pattern[SYMBOL_KEY]) {
      this._rules = this._rules.concat(pattern._rules._rules);
      this._added = true;
      return;
    }
    
    if (isString(pattern)) {
      pattern = { pattern };
    }
    
    if (isValidPattern(pattern.pattern)) {
      const compiledPattern = createPattern(pattern, this._ignoreCase);
      this._added = true;
      this._rules.push(compiledPattern);
    }
  }

  add(patterns) {
    this._added = false;
    const patternList = isString(patterns) ? splitLines(patterns) : patterns;
    
    if (Array.isArray(patternList)) {
      patternList.forEach(this._addPattern, this);
    } else {
      this._addPattern(patternList);
    }
    
    return this._added;
  }

  test(path, isDirectory, testType) {
    let ignored = false;
    let unignored = false;
    let matchedRule;

    this._rules.forEach(rule => {
      const { negative } = rule;
      
      if (unignored === negative && ignored !== unignored || 
          negative && !ignored && !unignored && !isDirectory) {
        return;
      }
      
      if (!rule[testType].test(path)) {
        return;
      }
      
      ignored = !negative;
      unignored = negative;
      matchedRule = negative ? undefined : rule;
    });

    const result = {
      [KEY_IGNORE]: ignored,
      [KEY_UNIGNORED]: unignored
    };
    
    if (matchedRule) {
      result.rule = matchedRule;
    }
    
    return result;
  }
}

// Main ignore class
class Ignore {
  constructor({
    ignorecase = true,
    ignoreCase = ignorecase,
    allowRelativePaths = false
  } = {}) {
    defineProperty(this, SYMBOL_KEY, true);
    this._rules = new IgnoreRules(ignoreCase);
    this._strictPathCheck = !allowRelativePaths;
    this._initCache();
  }

  _initCache() {
    this._ignoreCache = Object.create(null);
    this._testCache = Object.create(null);
  }

  add(patterns) {
    if (this._rules.add(patterns)) {
      this._initCache();
    }
    return this;
  }

  addPattern(pattern) {
    return this.add(pattern);
  }

  _test(path, cache, isDirectory, segments) {
    const resolvedPath = path && this.convertPath(path);
    this.validatePath(resolvedPath, path);
    return this._testPath(resolvedPath, cache, isDirectory, segments);
  }

  checkIgnore(path) {
    if (!REGEX_TRAILING_SLASH.test(path)) {
      return this.test(path);
    }
    
    const segments = path.split(PATH_SEP).filter(Boolean);
    segments.pop();
    
    if (segments.length) {
      const dirPath = segments.join(PATH_SEP) + PATH_SEP;
      const result = this._testPath(dirPath, this._testCache, true, segments);
      if (result[KEY_IGNORE]) {
        return result;
      }
    }
    
    return this._rules.test(path, false, "checkRegex");
  }

  _testPath(path, cache, isDirectory, segments) {
    if (path in cache) {
      return cache[path];
    }
    
    if (!segments) {
      segments = path.split(PATH_SEP).filter(Boolean);
    }
    
    segments.pop();
    
    if (!segments.length) {
      return cache[path] = this._rules.test(path, isDirectory, "regex");
    }
    
    const parentPath = segments.join(PATH_SEP) + PATH_SEP;
    const parentResult = this._testPath(parentPath, cache, isDirectory, segments);
    
    return cache[path] = parentResult[KEY_IGNORE] ? parentResult : this._rules.test(path, isDirectory, "regex");
  }

  ignores(path) {
    return this._test(path, this._ignoreCache, false)[KEY_IGNORE];
  }

  createFilter() {
    return path => !this.ignores(path);
  }

  filter(paths) {
    return Array.isArray(paths) ? paths.filter(this.createFilter()) : [paths].filter(this.createFilter());
  }

  test(path) {
    return this._test(path, this._testCache, true);
  }

  convertPath(path) {
    return path;
  }

  validatePath(resolvedPath, originalPath) {
    if (!isString(resolvedPath)) {
      throw new TypeError(`path must be a string, but got \`${typeof originalPath}\``);
    }
    
    if (!resolvedPath) {
      throw new TypeError("path must not be empty");
    }
    
    if (this._strictPathCheck && this.isNotRelative(resolvedPath)) {
      throw new RangeError(`path should be a \`path.relative()\`d string, but got "${originalPath}"`);
    }
  }

  isNotRelative(path) {
    return REGEX_DOT_RELATIVE.test(path);
  }
}

// Factory function
function createIgnore(options) {
  return new Ignore(options);
}

// Windows path conversion (if needed)
function setupWindows() {
  const convertPath = path => /^\\\\\?\\/.test(path) || /["<>|\u0000-\u001F]+/u.test(path) 
    ? path : path.replace(/\\/g, "/");
  
  Ignore.prototype.convertPath = convertPath;
  
  const windowsPathRegex = /^[a-z]:\//i;
  Ignore.prototype.isNotRelative = path => windowsPathRegex.test(path) || REGEX_DOT_RELATIVE.test(path);
}

// Auto-setup for Windows
if (typeof process !== "undefined" && process.platform === "win32") {
  setupWindows();
}

// Export main functions
export default createIgnore;
export { createIgnore as ignore };
export const isPathValid = (path) => {
  const resolvedPath = path && createIgnore().convertPath(path);
  return createIgnore().validatePath(resolvedPath, path) || true;
};

// Symbol for setupWindows
defineProperty(createIgnore, Symbol.for("setupWindows"), setupWindows);
