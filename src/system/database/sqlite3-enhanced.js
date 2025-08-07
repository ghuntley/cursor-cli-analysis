import path from "path";
import sqlite3Native from "./sqlite3-wrapper.js";
import { EventEmitter } from "events";
import { extendTrace } from "./trace-utils.js";

// Re-export the native module as the base
const sqlite3 = sqlite3Native;

// Helper function to extend prototypes
function extendPrototype(target, source) {
  for (const method in source.prototype) {
    target.prototype[method] = source.prototype[method];
  }
}

// Cached database functionality
sqlite3.cached = {
  Database: function (filename, mode, callback) {
    if (filename === "" || filename === ":memory:") {
      return new Database(filename, mode, callback);
    }
    
    let database;
    filename = path.resolve(filename);
    
    if (!sqlite3.cached.objects[filename]) {
      database = sqlite3.cached.objects[filename] = new Database(filename, mode, callback);
    } else {
      database = sqlite3.cached.objects[filename];
      const cb = typeof mode === "number" ? callback : mode;
      
      if (typeof cb === "function") {
        const callbackWrapper = function () {
          cb.call(database, null);
        };
        
        if (database.open) {
          process.nextTick(callbackWrapper);
        } else {
          database.once("open", callbackWrapper);
        }
      }
    }
    
    return database;
  },
  objects: {}
};

// Extract classes from native module
const { Database, Statement, Backup } = sqlite3;

// Extend with EventEmitter functionality
extendPrototype(Database, EventEmitter);
extendPrototype(Statement, EventEmitter);
extendPrototype(Backup, EventEmitter);

// Helper function for statement methods
function wrapperFunction(originalMethod) {
  return function (statement, args) {
    if (args.length) {
      return originalMethod.bind.apply(originalMethod, [statement].concat(args));
    } else {
      return originalMethod;
    }
  };
}

// Enhanced Database methods with automatic finalization
Database.prototype.prepare = wrapperFunction(function (statement, args) {
  if (args.length) {
    return statement.bind.apply(statement, args);
  } else {
    return statement;
  }
});

Database.prototype.run = wrapperFunction(function (statement, args) {
  statement.run.apply(statement, args).finalize();
  return this;
});

Database.prototype.get = wrapperFunction(function (statement, args) {
  statement.get.apply(statement, args).finalize();
  return this;
});

Database.prototype.all = wrapperFunction(function (statement, args) {
  statement.all.apply(statement, args).finalize();
  return this;
});

Database.prototype.each = wrapperFunction(function (statement, args) {
  statement.each.apply(statement, args).finalize();
  return this;
});

Database.prototype.map = wrapperFunction(function (statement, args) {
  statement.map.apply(statement, args).finalize();
  return this;
});

// Backup functionality
Database.prototype.backup = function () {
  let backup;
  
  if (arguments.length <= 2) {
    backup = new Backup(this, arguments[0], "main", "main", true, arguments[1]);
  } else {
    backup = new Backup(this, arguments[0], arguments[1], arguments[2], arguments[3], arguments[4]);
  }
  
  backup.retryErrors = [sqlite3.BUSY, sqlite3.LOCKED];
  return backup;
};

// Enhanced Statement.map method
Statement.prototype.map = function () {
  const args = Array.prototype.slice.call(arguments);
  const callback = args.pop();
  
  args.push(function (error, rows) {
    if (error) {
      return callback(error);
    }
    
    const result = {};
    
    if (rows.length) {
      const columns = Object.keys(rows[0]);
      const keyColumn = columns[0];
      
      if (columns.length > 2) {
        // Multiple columns: map full objects
        for (let i = 0; i < rows.length; i++) {
          result[rows[i][keyColumn]] = rows[i];
        }
      } else {
        // Two columns: map key-value pairs
        const valueColumn = columns[1];
        for (let i = 0; i < rows.length; i++) {
          result[rows[i][keyColumn]] = rows[i][valueColumn];
        }
      }
    }
    
    callback(error, result);
  });
  
  return this.all.apply(this, args);
};

// Event handling enhancements
let verboseMode = false;
const eventMethods = ["trace", "profile", "change"];

Database.prototype.addListener = Database.prototype.on = function (event) {
  const result = EventEmitter.prototype.addListener.apply(this, arguments);
  
  if (eventMethods.indexOf(event) >= 0) {
    this.configure(event, true);
  }
  
  return result;
};

Database.prototype.removeListener = function (event) {
  const result = EventEmitter.prototype.removeListener.apply(this, arguments);
  
  if (eventMethods.indexOf(event) >= 0 && !this._events[event]) {
    this.configure(event, false);
  }
  
  return result;
};

Database.prototype.removeAllListeners = function (event) {
  const result = EventEmitter.prototype.removeAllListeners.apply(this, arguments);
  
  if (eventMethods.indexOf(event) >= 0) {
    this.configure(event, false);
  }
  
  return result;
};

// Verbose mode with enhanced stack traces
sqlite3.verbose = function () {
  if (!verboseMode) {
    // Extend Database methods with tracing
    ["prepare", "get", "run", "all", "each", "map", "close", "exec"].forEach(function (method) {
      extendTrace(Database.prototype, method);
    });
    
    // Extend Statement methods with tracing
    ["bind", "get", "run", "all", "each", "map", "reset", "finalize"].forEach(function (method) {
      extendTrace(Statement.prototype, method);
    });
    
    verboseMode = true;
  }
  
  return sqlite3;
};

export default sqlite3;
export { Database, Statement, Backup };
