/**
 * Core TypeScript type definitions
 */

// Runtime types
export interface RuntimeOptions {
  [key: string]: any;
}

export interface RuntimeEnvironment {
  require: NodeRequire;
  moduleUrl: string;
  [key: string]: any;
}

export interface ModuleLoader {
  (moduleUrl: string): NodeRequire;
}

// Resource disposal types (using keyword pattern)
export interface Disposable {
  [Symbol.dispose](): void;
}

export interface AsyncDisposable {
  [Symbol.asyncDispose](): Promise<void>;
}

// Module system types
export interface ModuleWrapper {
  (require: NodeRequire, module: NodeModule, exports: any): void;
}

export interface ModuleExports {
  [key: string]: any;
}

// Core functions
export function wn(id: string): any;
export function createRequireForModule(moduleUrl: string): NodeRequire;
export function getDefaultRequire(): NodeRequire;
export function initializeRuntime(options?: RuntimeOptions): RuntimeEnvironment;
