var Kme = he((hje, Jme) => {
  (function (e) {
    if (typeof Jme === "object" && typeof Jme.exports === "object") {
      var n = e(wn, hje);
      if (n !== undefined) {
        Jme.exports = n;
      }
    } else if (typeof define === "function" && define.amd) {
      define(["require", "exports"], e);
    }
  })(function (e, n) {
    Object.defineProperty(n, "__esModule", {
      value: true
    });
    n.TextDocument = n.EOL = n.WorkspaceFolder = n.InlineCompletionContext = n.SelectedCompletionInfo = n.InlineCompletionTriggerKind = n.InlineCompletionList = n.InlineCompletionItem = n.StringValue = n.InlayHint = n.InlayHintLabelPart = n.InlayHintKind = n.InlineValueContext = n.InlineValueEvaluatableExpression = n.InlineValueVariableLookup = n.InlineValueText = n.SemanticTokens = n.SemanticTokenModifiers = n.SemanticTokenTypes = n.SelectionRange = n.DocumentLink = n.FormattingOptions = n.CodeLens = n.CodeAction = n.CodeActionContext = n.CodeActionTriggerKind = n.CodeActionKind = n.DocumentSymbol = n.WorkspaceSymbol = n.SymbolInformation = n.SymbolTag = n.SymbolKind = n.DocumentHighlight = n.DocumentHighlightKind = n.SignatureInformation = n.ParameterInformation = n.Hover = n.MarkedString = n.CompletionList = n.CompletionItem = n.CompletionItemLabelDetails = n.InsertTextMode = n.InsertReplaceEdit = n.CompletionItemTag = n.InsertTextFormat = n.CompletionItemKind = n.MarkupContent = n.MarkupKind = n.TextDocumentItem = n.OptionalVersionedTextDocumentIdentifier = n.VersionedTextDocumentIdentifier = n.TextDocumentIdentifier = n.WorkspaceChange = n.WorkspaceEdit = n.DeleteFile = n.RenameFile = n.CreateFile = n.TextDocumentEdit = n.AnnotatedTextEdit = n.ChangeAnnotationIdentifier = n.ChangeAnnotation = n.TextEdit = n.Command = n.Diagnostic = n.CodeDescription = n.DiagnosticTag = n.DiagnosticSeverity = n.DiagnosticRelatedInformation = n.FoldingRange = n.FoldingRangeKind = n.ColorPresentation = n.ColorInformation = n.Color = n.LocationLink = n.Location = n.Range = n.Position = n.uinteger = n.integer = n.URI = n.DocumentUri = undefined;
    var t;
    (function (pe) {
      function We(Xe) {
        return typeof Xe === "string";
      }
      pe.is = We;
    })(t || (n.DocumentUri = t = {}));
    var a;
    (function (pe) {
      function We(Xe) {
        return typeof Xe === "string";
      }
      pe.is = We;
    })(a || (n.URI = a = {}));
    var r;
    (function (pe) {
      pe.MIN_VALUE = -2147483648;
      pe.MAX_VALUE = 2147483647;
      function We(Xe) {
        return typeof Xe === "number" && pe.MIN_VALUE <= Xe && Xe <= pe.MAX_VALUE;
      }
      pe.is = We;
    })(r || (n.integer = r = {}));
    var o;
    (function (pe) {
      pe.MIN_VALUE = 0;
      pe.MAX_VALUE = 2147483647;
      function We(Xe) {
        return typeof Xe === "number" && pe.MIN_VALUE <= Xe && Xe <= pe.MAX_VALUE;
      }
      pe.is = We;
    })(o || (n.uinteger = o = {}));
    var c;
    (function (pe) {
      function We(J, q) {
        if (J === Number.MAX_VALUE) {
          J = o.MAX_VALUE;
        }
        if (q === Number.MAX_VALUE) {
          q = o.MAX_VALUE;
        }
        return {
          line: J,
          character: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && un.uinteger(q.line) && un.uinteger(q.character);
      }
      pe.is = Xe;
    })(c || (n.Position = c = {}));
    var s;
    (function (pe) {
      function We(J, q, fe, Fe) {
        if (un.uinteger(J) && un.uinteger(q) && un.uinteger(fe) && un.uinteger(Fe)) {
          return {
            start: c.create(J, q),
            end: c.create(fe, Fe)
          };
        } else if (c.is(J) && c.is(q)) {
          return {
            start: J,
            end: q
          };
        } else {
          throw new Error(`Range#create called with invalid arguments[${J}, ${q}, ${fe}, ${Fe}]`);
        }
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && c.is(q.start) && c.is(q.end);
      }
      pe.is = Xe;
    })(s || (n.Range = s = {}));
    var A;
    (function (pe) {
      function We(J, q) {
        return {
          uri: J,
          range: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && s.is(q.range) && (un.string(q.uri) || un.undefined(q.uri));
      }
      pe.is = Xe;
    })(A || (n.Location = A = {}));
    var l;
    (function (pe) {
      function We(J, q, fe, Fe) {
        return {
          targetUri: J,
          targetRange: q,
          targetSelectionRange: fe,
          originSelectionRange: Fe
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && s.is(q.targetRange) && un.string(q.targetUri) && s.is(q.targetSelectionRange) && (s.is(q.originSelectionRange) || un.undefined(q.originSelectionRange));
      }
      pe.is = Xe;
    })(l || (n.LocationLink = l = {}));
    var p;
    (function (pe) {
      function We(J, q, fe, Fe) {
        return {
          red: J,
          green: q,
          blue: fe,
          alpha: Fe
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && un.numberRange(q.red, 0, 1) && un.numberRange(q.green, 0, 1) && un.numberRange(q.blue, 0, 1) && un.numberRange(q.alpha, 0, 1);
      }
      pe.is = Xe;
    })(p || (n.Color = p = {}));
    var g;
    (function (pe) {
      function We(J, q) {
        return {
          range: J,
          color: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && s.is(q.range) && p.is(q.color);
      }
      pe.is = Xe;
    })(g || (n.ColorInformation = g = {}));
    var b;
    (function (pe) {
      function We(J, q, fe) {
        return {
          label: J,
          textEdit: q,
          additionalTextEdits: fe
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && un.string(q.label) && (un.undefined(q.textEdit) || v.is(q)) && (un.undefined(q.additionalTextEdits) || un.typedArray(q.additionalTextEdits, v.is));
      }
      pe.is = Xe;
    })(b || (n.ColorPresentation = b = {}));
    var f;
    (function (pe) {
      pe.Comment = "comment";
      pe.Imports = "imports";
      pe.Region = "region";
    })(f || (n.FoldingRangeKind = f = {}));
    var h;
    (function (pe) {
      function We(J, q, fe, Fe, cn, Hn) {
        var Xn = {
          startLine: J,
          endLine: q
        };
        if (un.defined(fe)) {
          Xn.startCharacter = fe;
        }
        if (un.defined(Fe)) {
          Xn.endCharacter = Fe;
        }
        if (un.defined(cn)) {
          Xn.kind = cn;
        }
        if (un.defined(Hn)) {
          Xn.collapsedText = Hn;
        }
        return Xn;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && un.uinteger(q.startLine) && un.uinteger(q.startLine) && (un.undefined(q.startCharacter) || un.uinteger(q.startCharacter)) && (un.undefined(q.endCharacter) || un.uinteger(q.endCharacter)) && (un.undefined(q.kind) || un.string(q.kind));
      }
      pe.is = Xe;
    })(h || (n.FoldingRange = h = {}));
    var y;
    (function (pe) {
      function We(J, q) {
        return {
          location: J,
          message: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && A.is(q.location) && un.string(q.message);
      }
      pe.is = Xe;
    })(y || (n.DiagnosticRelatedInformation = y = {}));
    var w;
    (function (pe) {
      pe.Error = 1;
      pe.Warning = 2;
      pe.Information = 3;
      pe.Hint = 4;
    })(w || (n.DiagnosticSeverity = w = {}));
    var C;
    (function (pe) {
      pe.Unnecessary = 1;
      pe.Deprecated = 2;
    })(C || (n.DiagnosticTag = C = {}));
    var Q;
    (function (pe) {
      function We(Xe) {
        var J = Xe;
        return un.objectLiteral(J) && un.string(J.href);
      }
      pe.is = We;
    })(Q || (n.CodeDescription = Q = {}));
    var I;
    (function (pe) {
      function We(J, q, fe, Fe, cn, Hn) {
        var Xn = {
          range: J,
          message: q
        };
        if (un.defined(fe)) {
          Xn.severity = fe;
        }
        if (un.defined(Fe)) {
          Xn.code = Fe;
        }
        if (un.defined(cn)) {
          Xn.source = cn;
        }
        if (un.defined(Hn)) {
          Xn.relatedInformation = Hn;
        }
        return Xn;
      }
      pe.create = We;
      function Xe(J) {
        var fe = J;
        return un.defined(fe) && s.is(fe.range) && un.string(fe.message) && (un.number(fe.severity) || un.undefined(fe.severity)) && (un.integer(fe.code) || un.string(fe.code) || un.undefined(fe.code)) && (un.undefined(fe.codeDescription) || un.string(fe.codeDescription?.href)) && (un.string(fe.source) || un.undefined(fe.source)) && (un.undefined(fe.relatedInformation) || un.typedArray(fe.relatedInformation, y.is));
      }
      pe.is = Xe;
    })(I || (n.Diagnostic = I = {}));
    var M;
    (function (pe) {
      function We(J, q) {
        var fe = [];
        for (var Fe = 2; Fe < arguments.length; Fe++) {
          fe[Fe - 2] = arguments[Fe];
        }
        var cn = {
          title: J,
          command: q
        };
        if (un.defined(fe) && fe.length > 0) {
          cn.arguments = fe;
        }
        return cn;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && un.string(q.title) && un.string(q.command);
      }
      pe.is = Xe;
    })(M || (n.Command = M = {}));
    var v;
    (function (pe) {
      function We(fe, Fe) {
        return {
          range: fe,
          newText: Fe
        };
      }
      pe.replace = We;
      function Xe(fe, Fe) {
        return {
          range: {
            start: fe,
            end: fe
          },
          newText: Fe
        };
      }
      pe.insert = Xe;
      function J(fe) {
        return {
          range: fe,
          newText: ""
        };
      }
      pe.del = J;
      function q(fe) {
        var Fe = fe;
        return un.objectLiteral(Fe) && un.string(Fe.newText) && s.is(Fe.range);
      }
      pe.is = q;
    })(v || (n.TextEdit = v = {}));
    var F;
    (function (pe) {
      function We(J, q, fe) {
        var Fe = {
          label: J
        };
        if (q !== undefined) {
          Fe.needsConfirmation = q;
        }
        if (fe !== undefined) {
          Fe.description = fe;
        }
        return Fe;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && un.string(q.label) && (un.boolean(q.needsConfirmation) || q.needsConfirmation === undefined) && (un.string(q.description) || q.description === undefined);
      }
      pe.is = Xe;
    })(F || (n.ChangeAnnotation = F = {}));
    var E;
    (function (pe) {
      function We(Xe) {
        var J = Xe;
        return un.string(J);
      }
      pe.is = We;
    })(E || (n.ChangeAnnotationIdentifier = E = {}));
    var z;
    (function (pe) {
      function We(fe, Fe, cn) {
        return {
          range: fe,
          newText: Fe,
          annotationId: cn
        };
      }
      pe.replace = We;
      function Xe(fe, Fe, cn) {
        return {
          range: {
            start: fe,
            end: fe
          },
          newText: Fe,
          annotationId: cn
        };
      }
      pe.insert = Xe;
      function J(fe, Fe) {
        return {
          range: fe,
          newText: "",
          annotationId: Fe
        };
      }
      pe.del = J;
      function q(fe) {
        var Fe = fe;
        return v.is(Fe) && (F.is(Fe.annotationId) || E.is(Fe.annotationId));
      }
      pe.is = q;
    })(z || (n.AnnotatedTextEdit = z = {}));
    var U;
    (function (pe) {
      function We(J, q) {
        return {
          textDocument: J,
          edits: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && de.is(q.textDocument) && Array.isArray(q.edits);
      }
      pe.is = Xe;
    })(U || (n.TextDocumentEdit = U = {}));
    var Z;
    (function (pe) {
      function We(J, q, fe) {
        var Fe = {
          kind: "create",
          uri: J
        };
        if (q !== undefined && (q.overwrite !== undefined || q.ignoreIfExists !== undefined)) {
          Fe.options = q;
        }
        if (fe !== undefined) {
          Fe.annotationId = fe;
        }
        return Fe;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q && q.kind === "create" && un.string(q.uri) && (q.options === undefined || (q.options.overwrite === undefined || un.boolean(q.options.overwrite)) && (q.options.ignoreIfExists === undefined || un.boolean(q.options.ignoreIfExists))) && (q.annotationId === undefined || E.is(q.annotationId));
      }
      pe.is = Xe;
    })(Z || (n.CreateFile = Z = {}));
    var Y;
    (function (pe) {
      function We(J, q, fe, Fe) {
        var cn = {
          kind: "rename",
          oldUri: J,
          newUri: q
        };
        if (fe !== undefined && (fe.overwrite !== undefined || fe.ignoreIfExists !== undefined)) {
          cn.options = fe;
        }
        if (Fe !== undefined) {
          cn.annotationId = Fe;
        }
        return cn;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q && q.kind === "rename" && un.string(q.oldUri) && un.string(q.newUri) && (q.options === undefined || (q.options.overwrite === undefined || un.boolean(q.options.overwrite)) && (q.options.ignoreIfExists === undefined || un.boolean(q.options.ignoreIfExists))) && (q.annotationId === undefined || E.is(q.annotationId));
      }
      pe.is = Xe;
    })(Y || (n.RenameFile = Y = {}));
    var O;
    (function (pe) {
      function We(J, q, fe) {
        var Fe = {
          kind: "delete",
          uri: J
        };
        if (q !== undefined && (q.recursive !== undefined || q.ignoreIfNotExists !== undefined)) {
          Fe.options = q;
        }
        if (fe !== undefined) {
          Fe.annotationId = fe;
        }
        return Fe;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q && q.kind === "delete" && un.string(q.uri) && (q.options === undefined || (q.options.recursive === undefined || un.boolean(q.options.recursive)) && (q.options.ignoreIfNotExists === undefined || un.boolean(q.options.ignoreIfNotExists))) && (q.annotationId === undefined || E.is(q.annotationId));
      }
      pe.is = Xe;
    })(O || (n.DeleteFile = O = {}));
    var H;
    (function (pe) {
      function We(Xe) {
        var J = Xe;
        return J && (J.changes !== undefined || J.documentChanges !== undefined) && (J.documentChanges === undefined || J.documentChanges.every(function (q) {
          if (un.string(q.kind)) {
            return Z.is(q) || Y.is(q) || O.is(q);
          } else {
            return U.is(q);
          }
        }));
      }
      pe.is = We;
    })(H || (n.WorkspaceEdit = H = {}));
    var j = function () {
      function pe(We, Xe) {
        this.edits = We;
        this.changeAnnotations = Xe;
      }
      pe.prototype.insert = function (We, Xe, J) {
        var q;
        var fe;
        if (J === undefined) {
          q = v.insert(We, Xe);
        } else if (E.is(J)) {
          fe = J;
          q = z.insert(We, Xe, J);
        } else {
          this.assertChangeAnnotations(this.changeAnnotations);
          fe = this.changeAnnotations.manage(J);
          q = z.insert(We, Xe, fe);
        }
        this.edits.push(q);
        if (fe !== undefined) {
          return fe;
        }
      };
      pe.prototype.replace = function (We, Xe, J) {
        var q;
        var fe;
        if (J === undefined) {
          q = v.replace(We, Xe);
        } else if (E.is(J)) {
          fe = J;
          q = z.replace(We, Xe, J);
        } else {
          this.assertChangeAnnotations(this.changeAnnotations);
          fe = this.changeAnnotations.manage(J);
          q = z.replace(We, Xe, fe);
        }
        this.edits.push(q);
        if (fe !== undefined) {
          return fe;
        }
      };
      pe.prototype.delete = function (We, Xe) {
        var J;
        var q;
        if (Xe === undefined) {
          J = v.del(We);
        } else if (E.is(Xe)) {
          q = Xe;
          J = z.del(We, Xe);
        } else {
          this.assertChangeAnnotations(this.changeAnnotations);
          q = this.changeAnnotations.manage(Xe);
          J = z.del(We, q);
        }
        this.edits.push(J);
        if (q !== undefined) {
          return q;
        }
      };
      pe.prototype.add = function (We) {
        this.edits.push(We);
      };
      pe.prototype.all = function () {
        return this.edits;
      };
      pe.prototype.clear = function () {
        this.edits.splice(0, this.edits.length);
      };
      pe.prototype.assertChangeAnnotations = function (We) {
        if (We === undefined) {
          throw new Error("Text edit change is not configured to manage change annotations.");
        }
      };
      return pe;
    }();
    var R = function () {
      function pe(We) {
        this._annotations = We === undefined ? Object.create(null) : We;
        this._counter = 0;
        this._size = 0;
      }
      pe.prototype.all = function () {
        return this._annotations;
      };
      Object.defineProperty(pe.prototype, "size", {
        get: function () {
          return this._size;
        },
        enumerable: false,
        configurable: true
      });
      pe.prototype.manage = function (We, Xe) {
        var J;
        if (E.is(We)) {
          J = We;
        } else {
          J = this.nextId();
          Xe = We;
        }
        if (this._annotations[J] !== undefined) {
          throw new Error(`Id ${J} is already in use.`);
        }
        if (Xe === undefined) {
          throw new Error(`No annotation provided for id ${J}`);
        }
        this._annotations[J] = Xe;
        this._size++;
        return J;
      };
      pe.prototype.nextId = function () {
        this._counter++;
        return this._counter.toString();
      };
      return pe;
    }();
    var V = function () {
      function pe(We) {
        var Xe = this;
        this._textEditChanges = Object.create(null);
        if (We !== undefined) {
          this._workspaceEdit = We;
          if (We.documentChanges) {
            this._changeAnnotations = new R(We.changeAnnotations);
            We.changeAnnotations = this._changeAnnotations.all();
            We.documentChanges.forEach(function (J) {
              if (U.is(J)) {
                var q = new j(J.edits, Xe._changeAnnotations);
                Xe._textEditChanges[J.textDocument.uri] = q;
              }
            });
          } else if (We.changes) {
            Object.keys(We.changes).forEach(function (J) {
              var q = new j(We.changes[J]);
              Xe._textEditChanges[J] = q;
            });
          }
        } else {
          this._workspaceEdit = {};
        }
      }
      Object.defineProperty(pe.prototype, "edit", {
        get: function () {
          this.initDocumentChanges();
          if (this._changeAnnotations !== undefined) {
            if (this._changeAnnotations.size === 0) {
              this._workspaceEdit.changeAnnotations = undefined;
            } else {
              this._workspaceEdit.changeAnnotations = this._changeAnnotations.all();
            }
          }
          return this._workspaceEdit;
        },
        enumerable: false,
        configurable: true
      });
      pe.prototype.getTextEditChange = function (We) {
        if (de.is(We)) {
          this.initDocumentChanges();
          if (this._workspaceEdit.documentChanges === undefined) {
            throw new Error("Workspace edit is not configured for document changes.");
          }
          var Xe = {
            uri: We.uri,
            version: We.version
          };
          var J = this._textEditChanges[Xe.uri];
          if (!J) {
            var q = [];
            var fe = {
              textDocument: Xe,
              edits: q
            };
            this._workspaceEdit.documentChanges.push(fe);
            J = new j(q, this._changeAnnotations);
            this._textEditChanges[Xe.uri] = J;
          }
          return J;
        } else {
          this.initChanges();
          if (this._workspaceEdit.changes === undefined) {
            throw new Error("Workspace edit is not configured for normal text edit changes.");
          }
          var J = this._textEditChanges[We];
          if (!J) {
            var q = [];
            this._workspaceEdit.changes[We] = q;
            J = new j(q);
            this._textEditChanges[We] = J;
          }
          return J;
        }
      };
      pe.prototype.initDocumentChanges = function () {
        if (this._workspaceEdit.documentChanges === undefined && this._workspaceEdit.changes === undefined) {
          this._changeAnnotations = new R();
          this._workspaceEdit.documentChanges = [];
          this._workspaceEdit.changeAnnotations = this._changeAnnotations.all();
        }
      };
      pe.prototype.initChanges = function () {
        if (this._workspaceEdit.documentChanges === undefined && this._workspaceEdit.changes === undefined) {
          this._workspaceEdit.changes = Object.create(null);
        }
      };
      pe.prototype.createFile = function (We, Xe, J) {
        this.initDocumentChanges();
        if (this._workspaceEdit.documentChanges === undefined) {
          throw new Error("Workspace edit is not configured for document changes.");
        }
        var q;
        if (F.is(Xe) || E.is(Xe)) {
          q = Xe;
        } else {
          J = Xe;
        }
        var fe;
        var Fe;
        if (q === undefined) {
          fe = Z.create(We, J);
        } else {
          Fe = E.is(q) ? q : this._changeAnnotations.manage(q);
          fe = Z.create(We, J, Fe);
        }
        this._workspaceEdit.documentChanges.push(fe);
        if (Fe !== undefined) {
          return Fe;
        }
      };
      pe.prototype.renameFile = function (We, Xe, J, q) {
        this.initDocumentChanges();
        if (this._workspaceEdit.documentChanges === undefined) {
          throw new Error("Workspace edit is not configured for document changes.");
        }
        var fe;
        if (F.is(J) || E.is(J)) {
          fe = J;
        } else {
          q = J;
        }
        var Fe;
        var cn;
        if (fe === undefined) {
          Fe = Y.create(We, Xe, q);
        } else {
          cn = E.is(fe) ? fe : this._changeAnnotations.manage(fe);
          Fe = Y.create(We, Xe, q, cn);
        }
        this._workspaceEdit.documentChanges.push(Fe);
        if (cn !== undefined) {
          return cn;
        }
      };
      pe.prototype.deleteFile = function (We, Xe, J) {
        this.initDocumentChanges();
        if (this._workspaceEdit.documentChanges === undefined) {
          throw new Error("Workspace edit is not configured for document changes.");
        }
        var q;
        if (F.is(Xe) || E.is(Xe)) {
          q = Xe;
        } else {
          J = Xe;
        }
        var fe;
        var Fe;
        if (q === undefined) {
          fe = O.create(We, J);
        } else {
          Fe = E.is(q) ? q : this._changeAnnotations.manage(q);
          fe = O.create(We, J, Fe);
        }
        this._workspaceEdit.documentChanges.push(fe);
        if (Fe !== undefined) {
          return Fe;
        }
      };
      return pe;
    }();
    n.WorkspaceChange = V;
    var oe;
    (function (pe) {
      function We(J) {
        return {
          uri: J
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && un.string(q.uri);
      }
      pe.is = Xe;
    })(oe || (n.TextDocumentIdentifier = oe = {}));
    var te;
    (function (pe) {
      function We(J, q) {
        return {
          uri: J,
          version: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && un.string(q.uri) && un.integer(q.version);
      }
      pe.is = Xe;
    })(te || (n.VersionedTextDocumentIdentifier = te = {}));
    var de;
    (function (pe) {
      function We(J, q) {
        return {
          uri: J,
          version: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && un.string(q.uri) && (q.version === null || un.integer(q.version));
      }
      pe.is = Xe;
    })(de || (n.OptionalVersionedTextDocumentIdentifier = de = {}));
    var Ne;
    (function (pe) {
      function We(J, q, fe, Fe) {
        return {
          uri: J,
          languageId: q,
          version: fe,
          text: Fe
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && un.string(q.uri) && un.string(q.languageId) && un.integer(q.version) && un.string(q.text);
      }
      pe.is = Xe;
    })(Ne || (n.TextDocumentItem = Ne = {}));
    var me;
    (function (pe) {
      pe.PlainText = "plaintext";
      pe.Markdown = "markdown";
      function We(Xe) {
        var J = Xe;
        return J === pe.PlainText || J === pe.Markdown;
      }
      pe.is = We;
    })(me || (n.MarkupKind = me = {}));
    var be;
    (function (pe) {
      function We(Xe) {
        var J = Xe;
        return un.objectLiteral(Xe) && me.is(J.kind) && un.string(J.value);
      }
      pe.is = We;
    })(be || (n.MarkupContent = be = {}));
    var ne;
    (function (pe) {
      pe.Text = 1;
      pe.Method = 2;
      pe.Function = 3;
      pe.Constructor = 4;
      pe.Field = 5;
      pe.Variable = 6;
      pe.Class = 7;
      pe.Interface = 8;
      pe.Module = 9;
      pe.Property = 10;
      pe.Unit = 11;
      pe.Value = 12;
      pe.Enum = 13;
      pe.Keyword = 14;
      pe.Snippet = 15;
      pe.Color = 16;
      pe.File = 17;
      pe.Reference = 18;
      pe.Folder = 19;
      pe.EnumMember = 20;
      pe.Constant = 21;
      pe.Struct = 22;
      pe.Event = 23;
      pe.Operator = 24;
      pe.TypeParameter = 25;
    })(ne || (n.CompletionItemKind = ne = {}));
    var T;
    (function (pe) {
      pe.PlainText = 1;
      pe.Snippet = 2;
    })(T || (n.InsertTextFormat = T = {}));
    var ee;
    (function (pe) {
      pe.Deprecated = 1;
    })(ee || (n.CompletionItemTag = ee = {}));
    var Ge;
    (function (pe) {
      function We(J, q, fe) {
        return {
          newText: J,
          insert: q,
          replace: fe
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q && un.string(q.newText) && s.is(q.insert) && s.is(q.replace);
      }
      pe.is = Xe;
    })(Ge || (n.InsertReplaceEdit = Ge = {}));
    var Le;
    (function (pe) {
      pe.asIs = 1;
      pe.adjustIndentation = 2;
    })(Le || (n.InsertTextMode = Le = {}));
    var qe;
    (function (pe) {
      function We(Xe) {
        var J = Xe;
        return J && (un.string(J.detail) || J.detail === undefined) && (un.string(J.description) || J.description === undefined);
      }
      pe.is = We;
    })(qe || (n.CompletionItemLabelDetails = qe = {}));
    var _e;
    (function (pe) {
      function We(Xe) {
        return {
          label: Xe
        };
      }
      pe.create = We;
    })(_e || (n.CompletionItem = _e = {}));
    var we;
    (function (pe) {
      function We(Xe, J) {
        return {
          items: Xe ? Xe : [],
          isIncomplete: !!J
        };
      }
      pe.create = We;
    })(we || (n.CompletionList = we = {}));
    var ge;
    (function (pe) {
      function We(J) {
        return J.replace(/[\\`*_{}[\]()#+\-.!]/g, "\\$&");
      }
      pe.fromPlainText = We;
      function Xe(J) {
        var q = J;
        return un.string(q) || un.objectLiteral(q) && un.string(q.language) && un.string(q.value);
      }
      pe.is = Xe;
    })(ge || (n.MarkedString = ge = {}));
    var le;
    (function (pe) {
      function We(Xe) {
        var J = Xe;
        return !!J && un.objectLiteral(J) && (be.is(J.contents) || ge.is(J.contents) || un.typedArray(J.contents, ge.is)) && (Xe.range === undefined || s.is(Xe.range));
      }
      pe.is = We;
    })(le || (n.Hover = le = {}));
    var ve;
    (function (pe) {
      function We(Xe, J) {
        if (J) {
          return {
            label: Xe,
            documentation: J
          };
        } else {
          return {
            label: Xe
          };
        }
      }
      pe.create = We;
    })(ve || (n.ParameterInformation = ve = {}));
    var Be;
    (function (pe) {
      function We(Xe, J) {
        var q = [];
        for (var fe = 2; fe < arguments.length; fe++) {
          q[fe - 2] = arguments[fe];
        }
        var Fe = {
          label: Xe
        };
        if (un.defined(J)) {
          Fe.documentation = J;
        }
        if (un.defined(q)) {
          Fe.parameters = q;
        } else {
          Fe.parameters = [];
        }
        return Fe;
      }
      pe.create = We;
    })(Be || (n.SignatureInformation = Be = {}));
    var K;
    (function (pe) {
      pe.Text = 1;
      pe.Read = 2;
      pe.Write = 3;
    })(K || (n.DocumentHighlightKind = K = {}));
    var Ee;
    (function (pe) {
      function We(Xe, J) {
        var q = {
          range: Xe
        };
        if (un.number(J)) {
          q.kind = J;
        }
        return q;
      }
      pe.create = We;
    })(Ee || (n.DocumentHighlight = Ee = {}));
    var Ke;
    (function (pe) {
      pe.File = 1;
      pe.Module = 2;
      pe.Namespace = 3;
      pe.Package = 4;
      pe.Class = 5;
      pe.Method = 6;
      pe.Property = 7;
      pe.Field = 8;
      pe.Constructor = 9;
      pe.Enum = 10;
      pe.Interface = 11;
      pe.Function = 12;
      pe.Variable = 13;
      pe.Constant = 14;
      pe.String = 15;
      pe.Number = 16;
      pe.Boolean = 17;
      pe.Array = 18;
      pe.Object = 19;
      pe.Key = 20;
      pe.Null = 21;
      pe.EnumMember = 22;
      pe.Struct = 23;
      pe.Event = 24;
      pe.Operator = 25;
      pe.TypeParameter = 26;
    })(Ke || (n.SymbolKind = Ke = {}));
    var De;
    (function (pe) {
      pe.Deprecated = 1;
    })(De || (n.SymbolTag = De = {}));
    var ze;
    (function (pe) {
      function We(Xe, J, q, fe, Fe) {
        var cn = {
          name: Xe,
          kind: J,
          location: {
            uri: fe,
            range: q
          }
        };
        if (Fe) {
          cn.containerName = Fe;
        }
        return cn;
      }
      pe.create = We;
    })(ze || (n.SymbolInformation = ze = {}));
    var je;
    (function (pe) {
      function We(Xe, J, q, fe) {
        if (fe !== undefined) {
          return {
            name: Xe,
            kind: J,
            location: {
              uri: q,
              range: fe
            }
          };
        } else {
          return {
            name: Xe,
            kind: J,
            location: {
              uri: q
            }
          };
        }
      }
      pe.create = We;
    })(je || (n.WorkspaceSymbol = je = {}));
    var Je;
    (function (pe) {
      function We(J, q, fe, Fe, cn, Hn) {
        var Xn = {
          name: J,
          detail: q,
          kind: fe,
          range: Fe,
          selectionRange: cn
        };
        if (Hn !== undefined) {
          Xn.children = Hn;
        }
        return Xn;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q && un.string(q.name) && un.number(q.kind) && s.is(q.range) && s.is(q.selectionRange) && (q.detail === undefined || un.string(q.detail)) && (q.deprecated === undefined || un.boolean(q.deprecated)) && (q.children === undefined || Array.isArray(q.children)) && (q.tags === undefined || Array.isArray(q.tags));
      }
      pe.is = Xe;
    })(Je || (n.DocumentSymbol = Je = {}));
    var pn;
    (function (pe) {
      pe.Empty = "";
      pe.QuickFix = "quickfix";
      pe.Refactor = "refactor";
      pe.RefactorExtract = "refactor.extract";
      pe.RefactorInline = "refactor.inline";
      pe.RefactorRewrite = "refactor.rewrite";
      pe.Source = "source";
      pe.SourceOrganizeImports = "source.organizeImports";
      pe.SourceFixAll = "source.fixAll";
    })(pn || (n.CodeActionKind = pn = {}));
    var sn;
    (function (pe) {
      pe.Invoked = 1;
      pe.Automatic = 2;
    })(sn || (n.CodeActionTriggerKind = sn = {}));
    var Qn;
    (function (pe) {
      function We(J, q, fe) {
        var Fe = {
          diagnostics: J
        };
        if (q !== undefined && q !== null) {
          Fe.only = q;
        }
        if (fe !== undefined && fe !== null) {
          Fe.triggerKind = fe;
        }
        return Fe;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && un.typedArray(q.diagnostics, I.is) && (q.only === undefined || un.typedArray(q.only, un.string)) && (q.triggerKind === undefined || q.triggerKind === sn.Invoked || q.triggerKind === sn.Automatic);
      }
      pe.is = Xe;
    })(Qn || (n.CodeActionContext = Qn = {}));
    var Gn;
    (function (pe) {
      function We(J, q, fe) {
        var Fe = {
          title: J
        };
        var cn = true;
        if (typeof q === "string") {
          cn = false;
          Fe.kind = q;
        } else if (M.is(q)) {
          Fe.command = q;
        } else {
          Fe.edit = q;
        }
        if (cn && fe !== undefined) {
          Fe.kind = fe;
        }
        return Fe;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q && un.string(q.title) && (q.diagnostics === undefined || un.typedArray(q.diagnostics, I.is)) && (q.kind === undefined || un.string(q.kind)) && (q.edit !== undefined || q.command !== undefined) && (q.command === undefined || M.is(q.command)) && (q.isPreferred === undefined || un.boolean(q.isPreferred)) && (q.edit === undefined || H.is(q.edit));
      }
      pe.is = Xe;
    })(Gn || (n.CodeAction = Gn = {}));
    var On;
    (function (pe) {
      function We(J, q) {
        var fe = {
          range: J
        };
        if (un.defined(q)) {
          fe.data = q;
        }
        return fe;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && s.is(q.range) && (un.undefined(q.command) || M.is(q.command));
      }
      pe.is = Xe;
    })(On || (n.CodeLens = On = {}));
    var Pn;
    (function (pe) {
      function We(J, q) {
        return {
          tabSize: J,
          insertSpaces: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && un.uinteger(q.tabSize) && un.boolean(q.insertSpaces);
      }
      pe.is = Xe;
    })(Pn || (n.FormattingOptions = Pn = {}));
    var Bn;
    (function (pe) {
      function We(J, q, fe) {
        return {
          range: J,
          target: q,
          data: fe
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && s.is(q.range) && (un.undefined(q.target) || un.string(q.target));
      }
      pe.is = Xe;
    })(Bn || (n.DocumentLink = Bn = {}));
    var se;
    (function (pe) {
      function We(J, q) {
        return {
          range: J,
          parent: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && s.is(q.range) && (q.parent === undefined || pe.is(q.parent));
      }
      pe.is = Xe;
    })(se || (n.SelectionRange = se = {}));
    var Me;
    (function (pe) {
      pe.namespace = "namespace";
      pe.type = "type";
      pe.class = "class";
      pe.enum = "enum";
      pe.interface = "interface";
      pe.struct = "struct";
      pe.typeParameter = "typeParameter";
      pe.parameter = "parameter";
      pe.variable = "variable";
      pe.property = "property";
      pe.enumMember = "enumMember";
      pe.event = "event";
      pe.function = "function";
      pe.method = "method";
      pe.macro = "macro";
      pe.keyword = "keyword";
      pe.modifier = "modifier";
      pe.comment = "comment";
      pe.string = "string";
      pe.number = "number";
      pe.regexp = "regexp";
      pe.operator = "operator";
      pe.decorator = "decorator";
    })(Me || (n.SemanticTokenTypes = Me = {}));
    var Ye;
    (function (pe) {
      pe.declaration = "declaration";
      pe.definition = "definition";
      pe.readonly = "readonly";
      pe.static = "static";
      pe.deprecated = "deprecated";
      pe.abstract = "abstract";
      pe.async = "async";
      pe.modification = "modification";
      pe.documentation = "documentation";
      pe.defaultLibrary = "defaultLibrary";
    })(Ye || (n.SemanticTokenModifiers = Ye = {}));
    var Ze;
    (function (pe) {
      function We(Xe) {
        var J = Xe;
        return un.objectLiteral(J) && (J.resultId === undefined || typeof J.resultId === "string") && Array.isArray(J.data) && (J.data.length === 0 || typeof J.data[0] === "number");
      }
      pe.is = We;
    })(Ze || (n.SemanticTokens = Ze = {}));
    var yn;
    (function (pe) {
      function We(J, q) {
        return {
          range: J,
          text: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q !== undefined && q !== null && s.is(q.range) && un.string(q.text);
      }
      pe.is = Xe;
    })(yn || (n.InlineValueText = yn = {}));
    var In;
    (function (pe) {
      function We(J, q, fe) {
        return {
          range: J,
          variableName: q,
          caseSensitiveLookup: fe
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q !== undefined && q !== null && s.is(q.range) && un.boolean(q.caseSensitiveLookup) && (un.string(q.variableName) || q.variableName === undefined);
      }
      pe.is = Xe;
    })(In || (n.InlineValueVariableLookup = In = {}));
    var nn;
    (function (pe) {
      function We(J, q) {
        return {
          range: J,
          expression: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return q !== undefined && q !== null && s.is(q.range) && (un.string(q.expression) || q.expression === undefined);
      }
      pe.is = Xe;
    })(nn || (n.InlineValueEvaluatableExpression = nn = {}));
    var tn;
    (function (pe) {
      function We(J, q) {
        return {
          frameId: J,
          stoppedLocation: q
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.defined(q) && s.is(J.stoppedLocation);
      }
      pe.is = Xe;
    })(tn || (n.InlineValueContext = tn = {}));
    var Mn;
    (function (pe) {
      pe.Type = 1;
      pe.Parameter = 2;
      function We(Xe) {
        return Xe === 1 || Xe === 2;
      }
      pe.is = We;
    })(Mn || (n.InlayHintKind = Mn = {}));
    var $n;
    (function (pe) {
      function We(J) {
        return {
          value: J
        };
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && (q.tooltip === undefined || un.string(q.tooltip) || be.is(q.tooltip)) && (q.location === undefined || A.is(q.location)) && (q.command === undefined || M.is(q.command));
      }
      pe.is = Xe;
    })($n || (n.InlayHintLabelPart = $n = {}));
    var Ln;
    (function (pe) {
      function We(J, q, fe) {
        var Fe = {
          position: J,
          label: q
        };
        if (fe !== undefined) {
          Fe.kind = fe;
        }
        return Fe;
      }
      pe.create = We;
      function Xe(J) {
        var q = J;
        return un.objectLiteral(q) && c.is(q.position) && (un.string(q.label) || un.typedArray(q.label, $n.is)) && (q.kind === undefined || Mn.is(q.kind)) && q.textEdits === undefined || un.typedArray(q.textEdits, v.is) && (q.tooltip === undefined || un.string(q.tooltip) || be.is(q.tooltip)) && (q.paddingLeft === undefined || un.boolean(q.paddingLeft)) && (q.paddingRight === undefined || un.boolean(q.paddingRight));
      }
      pe.is = Xe;
    })(Ln || (n.InlayHint = Ln = {}));
    var fn;
    (function (pe) {
      function We(Xe) {
        return {
          kind: "snippet",
          value: Xe
        };
      }
      pe.createSnippet = We;
    })(fn || (n.StringValue = fn = {}));
    var gn;
    (function (pe) {
      function We(Xe, J, q, fe) {
        return {
          insertText: Xe,
          filterText: J,
          range: q,
          command: fe
        };
      }
      pe.create = We;
    })(gn || (n.InlineCompletionItem = gn = {}));
    var Cn;
    (function (pe) {
      function We(Xe) {
        return {
          items: Xe
        };
      }
      pe.create = We;
    })(Cn || (n.InlineCompletionList = Cn = {}));
    var jn;
    (function (pe) {
      pe.Invoked = 0;
      pe.Automatic = 1;
    })(jn || (n.InlineCompletionTriggerKind = jn = {}));
    var It;
    (function (pe) {
      function We(Xe, J) {
        return {
          range: Xe,
          text: J
        };
      }
      pe.create = We;
    })(It || (n.SelectedCompletionInfo = It = {}));
    var sa;
    (function (pe) {
      function We(Xe, J) {
        return {
          triggerKind: Xe,
          selectedCompletionInfo: J
        };
      }
      pe.create = We;
    })(sa || (n.InlineCompletionContext = sa = {}));
    var Mt;
    (function (pe) {
      function We(Xe) {
        var J = Xe;
        return un.objectLiteral(J) && a.is(J.uri) && un.string(J.name);
      }
      pe.is = We;
    })(Mt || (n.WorkspaceFolder = Mt = {}));
    n.EOL = [`
`, `\r
`, "\r"];
    var Aa;
    (function (pe) {
      function We(fe, Fe, cn, Hn) {
        return new di(fe, Fe, cn, Hn);
      }
      pe.create = We;
      function Xe(fe) {
        var Fe = fe;
        if (un.defined(Fe) && un.string(Fe.uri) && (un.undefined(Fe.languageId) || un.string(Fe.languageId)) && un.uinteger(Fe.lineCount) && un.func(Fe.getText) && un.func(Fe.positionAt) && un.func(Fe.offsetAt)) {
          return true;
        } else {
          return false;
        }
      }
      pe.is = Xe;
      function J(fe, Fe) {
        var cn = fe.getText();
        var Hn = q(Fe, function (da, Ua) {
          var na = da.range.start.line - Ua.range.start.line;
          if (na === 0) {
            return da.range.start.character - Ua.range.start.character;
          }
          return na;
        });
        var Xn = cn.length;
        for (var jt = Hn.length - 1; jt >= 0; jt--) {
          var ra = Hn[jt];
          var _a = fe.offsetAt(ra.range.start);
          var Bt = fe.offsetAt(ra.range.end);
          if (Bt <= Xn) {
            cn = cn.substring(0, _a) + ra.newText + cn.substring(Bt, cn.length);
          } else {
            throw new Error("Overlapping edit");
          }
          Xn = _a;
        }
        return cn;
      }
      pe.applyEdits = J;
      function q(fe, Fe) {
        if (fe.length <= 1) {
          return fe;
        }
        var cn = fe.length / 2 | 0;
        var Hn = fe.slice(0, cn);
        var Xn = fe.slice(cn);
        q(Hn, Fe);
        q(Xn, Fe);
        var jt = 0;
        var ra = 0;
        var _a = 0;
        while (jt < Hn.length && ra < Xn.length) {
          var Bt = Fe(Hn[jt], Xn[ra]);
          if (Bt <= 0) {
            fe[_a++] = Hn[jt++];
          } else {
            fe[_a++] = Xn[ra++];
          }
        }
        while (jt < Hn.length) {
          fe[_a++] = Hn[jt++];
        }
        while (ra < Xn.length) {
          fe[_a++] = Xn[ra++];
        }
        return fe;
      }
    })(Aa || (n.TextDocument = Aa = {}));
    var di = function () {
      function pe(We, Xe, J, q) {
        this._uri = We;
        this._languageId = Xe;
        this._version = J;
        this._content = q;
        this._lineOffsets = undefined;
      }
      Object.defineProperty(pe.prototype, "uri", {
        get: function () {
          return this._uri;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(pe.prototype, "languageId", {
        get: function () {
          return this._languageId;
        },
        enumerable: false,
        configurable: true
      });
      Object.defineProperty(pe.prototype, "version", {
        get: function () {
          return this._version;
        },
        enumerable: false,
        configurable: true
      });
      pe.prototype.getText = function (We) {
        if (We) {
          var Xe = this.offsetAt(We.start);
          var J = this.offsetAt(We.end);
          return this._content.substring(Xe, J);
        }
        return this._content;
      };
      pe.prototype.update = function (We, Xe) {
        this._content = We.text;
        this._version = Xe;
        this._lineOffsets = undefined;
      };
      pe.prototype.getLineOffsets = function () {
        if (this._lineOffsets === undefined) {
          var We = [];
          var Xe = this._content;
          var J = true;
          for (var q = 0; q < Xe.length; q++) {
            if (J) {
              We.push(q);
              J = false;
            }
            var fe = Xe.charAt(q);
            J = fe === "\r" || fe === `
`;
            if (fe === "\r" && q + 1 < Xe.length && Xe.charAt(q + 1) === `
`) {
              q++;
            }
          }
          if (J && Xe.length > 0) {
            We.push(Xe.length);
          }
          this._lineOffsets = We;
        }
        return this._lineOffsets;
      };
      pe.prototype.positionAt = function (We) {
        We = Math.max(Math.min(We, this._content.length), 0);
        var Xe = this.getLineOffsets();
        var J = 0;
        var q = Xe.length;
        if (q === 0) {
          return c.create(0, We);
        }
        while (J < q) {
          var fe = Math.floor((J + q) / 2);
          if (Xe[fe] > We) {
            q = fe;
          } else {
            J = fe + 1;
          }
        }
        var Fe = J - 1;
        return c.create(Fe, We - Xe[Fe]);
      };
      pe.prototype.offsetAt = function (We) {
        var Xe = this.getLineOffsets();
        if (We.line >= Xe.length) {
          return this._content.length;
        } else if (We.line < 0) {
          return 0;
        }
        var J = Xe[We.line];
        var q = We.line + 1 < Xe.length ? Xe[We.line + 1] : this._content.length;
        return Math.max(Math.min(J + We.character, q), J);
      };
      Object.defineProperty(pe.prototype, "lineCount", {
        get: function () {
          return this.getLineOffsets().length;
        },
        enumerable: false,
        configurable: true
      });
      return pe;
    }();
    var un;
    (function (pe) {
      var We = Object.prototype.toString;
      function Xe(Bt) {
        return typeof Bt !== "undefined";
      }
      pe.defined = Xe;
      function J(Bt) {
        return typeof Bt === "undefined";
      }
      pe.undefined = J;
      function q(Bt) {
        return Bt === true || Bt === false;
      }
      pe.boolean = q;
      function fe(Bt) {
        return We.call(Bt) === "[object String]";
      }
      pe.string = fe;
      function Fe(Bt) {
        return We.call(Bt) === "[object Number]";
      }
      pe.number = Fe;
      function cn(Bt, da, Ua) {
        return We.call(Bt) === "[object Number]" && da <= Bt && Bt <= Ua;
      }
      pe.numberRange = cn;
      function Hn(Bt) {
        return We.call(Bt) === "[object Number]" && Bt >= -2147483648 && Bt <= 2147483647;
      }
      pe.integer = Hn;
      function Xn(Bt) {
        return We.call(Bt) === "[object Number]" && Bt >= 0 && Bt <= 2147483647;
      }
      pe.uinteger = Xn;
      function jt(Bt) {
        return We.call(Bt) === "[object Function]";
      }
      pe.func = jt;
      function ra(Bt) {
        return Bt !== null && typeof Bt === "object";
      }
      pe.objectLiteral = ra;
      function _a(Bt, da) {
        return Array.isArray(Bt) && Bt.every(da);
      }
      pe.typedArray = _a;
    })(un ||= {});
  });
});
