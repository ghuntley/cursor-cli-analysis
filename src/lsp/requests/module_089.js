var YSe = he(RSe => {
  Object.defineProperty(RSe, "__esModule", {
    value: true
  });
  RSe.DidCloseNotebookDocumentNotification = RSe.DidSaveNotebookDocumentNotification = RSe.DidChangeNotebookDocumentNotification = RSe.NotebookCellArrayChange = RSe.DidOpenNotebookDocumentNotification = RSe.NotebookDocumentSyncRegistrationType = RSe.NotebookDocument = RSe.NotebookCell = RSe.ExecutionSummary = RSe.NotebookCellKind = undefined;
  var YV = Kme();
  var _u = Pme();
  var Yd = Jr();
  var zEe;
  (function (e) {
    e.Markup = 1;
    e.Code = 2;
    function n(t) {
      return t === 1 || t === 2;
    }
    e.is = n;
  })(zEe || (RSe.NotebookCellKind = zEe = {}));
  var REe;
  (function (e) {
    function n(r, o) {
      let c = {
        executionOrder: r
      };
      if (o === true || o === false) {
        c.success = o;
      }
      return c;
    }
    e.create = n;
    function t(r) {
      let o = r;
      return _u.objectLiteral(o) && YV.uinteger.is(o.executionOrder) && (o.success === undefined || _u.boolean(o.success));
    }
    e.is = t;
    function a(r, o) {
      if (r === o) {
        return true;
      }
      if (r === null || r === undefined || o === null || o === undefined) {
        return false;
      }
      return r.executionOrder === o.executionOrder && r.success === o.success;
    }
    e.equals = a;
  })(REe || (RSe.ExecutionSummary = REe = {}));
  var nue;
  (function (e) {
    function n(o, c) {
      return {
        kind: o,
        document: c
      };
    }
    e.create = n;
    function t(o) {
      let c = o;
      return _u.objectLiteral(c) && zEe.is(c.kind) && YV.DocumentUri.is(c.document) && (c.metadata === undefined || _u.objectLiteral(c.metadata));
    }
    e.is = t;
    function a(o, c) {
      let s = new Set();
      if (o.document !== c.document) {
        s.add("document");
      }
      if (o.kind !== c.kind) {
        s.add("kind");
      }
      if (o.executionSummary !== c.executionSummary) {
        s.add("executionSummary");
      }
      if ((o.metadata !== undefined || c.metadata !== undefined) && !r(o.metadata, c.metadata)) {
        s.add("metadata");
      }
      if ((o.executionSummary !== undefined || c.executionSummary !== undefined) && !REe.equals(o.executionSummary, c.executionSummary)) {
        s.add("executionSummary");
      }
      return s;
    }
    e.diff = a;
    function r(o, c) {
      if (o === c) {
        return true;
      }
      if (o === null || o === undefined || c === null || c === undefined) {
        return false;
      }
      if (typeof o !== typeof c) {
        return false;
      }
      if (typeof o !== "object") {
        return false;
      }
      let s = Array.isArray(o);
      let A = Array.isArray(c);
      if (s !== A) {
        return false;
      }
      if (s && A) {
        if (o.length !== c.length) {
          return false;
        }
        for (let l = 0; l < o.length; l++) {
          if (!r(o[l], c[l])) {
            return false;
          }
        }
      }
      if (_u.objectLiteral(o) && _u.objectLiteral(c)) {
        let l = Object.keys(o);
        let p = Object.keys(c);
        if (l.length !== p.length) {
          return false;
        }
        l.sort();
        p.sort();
        if (!r(l, p)) {
          return false;
        }
        for (let g = 0; g < l.length; g++) {
          let b = l[g];
          if (!r(o[b], c[b])) {
            return false;
          }
        }
      }
      return true;
    }
  })(nue || (RSe.NotebookCell = nue = {}));
  var MSe;
  (function (e) {
    function n(a, r, o, c) {
      return {
        uri: a,
        notebookType: r,
        version: o,
        cells: c
      };
    }
    e.create = n;
    function t(a) {
      let r = a;
      return _u.objectLiteral(r) && _u.string(r.uri) && YV.integer.is(r.version) && _u.typedArray(r.cells, nue.is);
    }
    e.is = t;
  })(MSe || (RSe.NotebookDocument = MSe = {}));
  var EL;
  (function (e) {
    e.method = "notebookDocument/sync";
    e.messageDirection = Yd.MessageDirection.clientToServer;
    e.type = new Yd.RegistrationType(e.method);
  })(EL || (RSe.NotebookDocumentSyncRegistrationType = EL = {}));
  var qSe;
  (function (e) {
    e.method = "notebookDocument/didOpen";
    e.messageDirection = Yd.MessageDirection.clientToServer;
    e.type = new Yd.ProtocolNotificationType(e.method);
    e.registrationMethod = EL.method;
  })(qSe || (RSe.DidOpenNotebookDocumentNotification = qSe = {}));
  var jSe;
  (function (e) {
    function n(a) {
      let r = a;
      return _u.objectLiteral(r) && YV.uinteger.is(r.start) && YV.uinteger.is(r.deleteCount) && (r.cells === undefined || _u.typedArray(r.cells, nue.is));
    }
    e.is = n;
    function t(a, r, o) {
      let c = {
        start: a,
        deleteCount: r
      };
      if (o !== undefined) {
        c.cells = o;
      }
      return c;
    }
    e.create = t;
  })(jSe || (RSe.NotebookCellArrayChange = jSe = {}));
  var USe;
  (function (e) {
    e.method = "notebookDocument/didChange";
    e.messageDirection = Yd.MessageDirection.clientToServer;
    e.type = new Yd.ProtocolNotificationType(e.method);
    e.registrationMethod = EL.method;
  })(USe || (RSe.DidChangeNotebookDocumentNotification = USe = {}));
  var SSe;
  (function (e) {
    e.method = "notebookDocument/didSave";
    e.messageDirection = Yd.MessageDirection.clientToServer;
    e.type = new Yd.ProtocolNotificationType(e.method);
    e.registrationMethod = EL.method;
  })(SSe || (RSe.DidSaveNotebookDocumentNotification = SSe = {}));
  var zSe;
  (function (e) {
    e.method = "notebookDocument/didClose";
    e.messageDirection = Yd.MessageDirection.clientToServer;
    e.type = new Yd.ProtocolNotificationType(e.method);
    e.registrationMethod = EL.method;
  })(zSe || (RSe.DidCloseNotebookDocumentNotification = zSe = {}));
});
