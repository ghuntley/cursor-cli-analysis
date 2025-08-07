/**
 * Language Server Protocol TypeScript type definitions
 */

// Basic LSP types
export type DocumentUri = string;
export type URI = string;

export interface Position {
  line: number;
  character: number;
}

export interface Range {
  start: Position;
  end: Position;
}

export interface Location {
  uri: DocumentUri;
  range: Range;
}

export interface LocationLink {
  targetUri: DocumentUri;
  targetRange: Range;
  targetSelectionRange: Range;
  originSelectionRange?: Range;
}

// Text document types
export interface TextDocumentIdentifier {
  uri: DocumentUri;
}

export interface VersionedTextDocumentIdentifier extends TextDocumentIdentifier {
  version: number;
}

export interface TextDocumentItem {
  uri: DocumentUri;
  languageId: string;
  version: number;
  text: string;
}

export interface TextDocument {
  uri: DocumentUri;
  languageId: string;
  version: number;
  lineCount: number;
  getText(range?: Range): string;
  positionAt(offset: number): Position;
  offsetAt(position: Position): number;
}

// Diagnostic types
export enum DiagnosticSeverity {
  Error = 1,
  Warning = 2,
  Information = 3,
  Hint = 4
}

export interface Diagnostic {
  range: Range;
  severity?: DiagnosticSeverity;
  code?: number | string;
  source?: string;
  message: string;
  relatedInformation?: DiagnosticRelatedInformation[];
}

export interface DiagnosticRelatedInformation {
  location: Location;
  message: string;
}

// Edit types
export interface TextEdit {
  range: Range;
  newText: string;
}

export interface WorkspaceEdit {
  changes?: { [uri: string]: TextEdit[] };
  documentChanges?: (TextDocumentEdit | CreateFile | RenameFile | DeleteFile)[];
}

export interface TextDocumentEdit {
  textDocument: VersionedTextDocumentIdentifier;
  edits: TextEdit[];
}

export interface CreateFile {
  kind: 'create';
  uri: DocumentUri;
}

export interface RenameFile {
  kind: 'rename';
  oldUri: DocumentUri;
  newUri: DocumentUri;
}

export interface DeleteFile {
  kind: 'delete';
  uri: DocumentUri;
}

// Completion types
export interface CompletionItem {
  label: string;
  kind?: CompletionItemKind;
  detail?: string;
  documentation?: string;
  insertText?: string;
  textEdit?: TextEdit;
}

export enum CompletionItemKind {
  Text = 1,
  Method = 2,
  Function = 3,
  Constructor = 4,
  Field = 5,
  Variable = 6,
  Class = 7,
  Interface = 8,
  Module = 9,
  Property = 10,
  Unit = 11,
  Value = 12,
  Enum = 13,
  Keyword = 14,
  Snippet = 15,
  Color = 16,
  File = 17,
  Reference = 18
}

export interface CompletionList {
  isIncomplete: boolean;
  items: CompletionItem[];
}

// Symbol types
export enum SymbolKind {
  File = 1,
  Module = 2,
  Namespace = 3,
  Package = 4,
  Class = 5,
  Method = 6,
  Property = 7,
  Field = 8,
  Constructor = 9,
  Enum = 10,
  Interface = 11,
  Function = 12,
  Variable = 13,
  Constant = 14,
  String = 15,
  Number = 16,
  Boolean = 17,
  Array = 18,
  Object = 19,
  Key = 20,
  Null = 21,
  EnumMember = 22,
  Struct = 23,
  Event = 24,
  Operator = 25,
  TypeParameter = 26
}

export interface DocumentSymbol {
  name: string;
  detail?: string;
  kind: SymbolKind;
  range: Range;
  selectionRange: Range;
  children?: DocumentSymbol[];
}

// Message connection types
export interface MessageConnection {
  listen(): void;
  onRequest<R, E>(type: string, handler: (params: any) => R | Promise<R>): void;
  onNotification(type: string, handler: (params: any) => void): void;
  sendRequest<R>(type: string, params?: any): Promise<R>;
  sendNotification(type: string, params?: any): void;
  dispose(): void;
}

export interface ConnectionOptions {
  cancellationStrategy?: CancellationStrategy;
  maxRestartCount?: number;
}

export interface CancellationStrategy {
  sender: {
    sendCancellation(req: any): void;
    cleanup(req: any): void;
  };
  receiver: {
    createCancellationTokenSource(req: any): any;
  };
}

// LSP request/response types
export interface RequestType<P, R> {
  method: string;
}

export interface NotificationType<P> {
  method: string;
}

// LSP method handlers
export interface MessageHandler {
  [method: string]: (params: any) => any;
}

export interface MessageStrategy {
  handleMessage(message: any): void;
}
