/**
 * Main TypeScript type definitions index
 * 
 * This file provides centralized access to all type definitions
 * for the modular JavaScript application structure.
 */

// Re-export all types from individual modules
export * from './core.d.ts';
export * from './cli.d.ts';
export * from './lsp.d.ts';
export * from './http.d.ts';

// Global type augmentations
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NODE_ENV?: 'development' | 'production' | 'test';
      DEBUG?: string;
      LOG_LEVEL?: 'error' | 'warn' | 'info' | 'debug' | 'trace';
    }
  }

  // Add Symbol.dispose and Symbol.asyncDispose to global Symbol interface
  interface SymbolConstructor {
    readonly dispose: unique symbol;
    readonly asyncDispose: unique symbol;
  }
}

// Module augmentations for better IDE support
declare module '*/core/runtime.js' {
  export * from './core.d.ts';
}

declare module '*/cli/index.js' {
  export * from './cli.d.ts';
}

declare module '*/lsp/index.js' {
  export * from './lsp.d.ts';
}

declare module '*/http/index.js' {
  export * from './http.d.ts';
}

// Utility types for the application
export type Awaitable<T> = T | Promise<T>;
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type MaybePromise<T> = T | Promise<T>;

// Configuration types
export interface AppConfig {
  mode: 'development' | 'production' | 'test';
  logLevel: 'error' | 'warn' | 'info' | 'debug' | 'trace';
  features: {
    [featureName: string]: boolean;
  };
}

// Event system types
export interface EventEmitter {
  on(event: string, listener: (...args: any[]) => void): this;
  off(event: string, listener: (...args: any[]) => void): this;
  emit(event: string, ...args: any[]): boolean;
  once(event: string, listener: (...args: any[]) => void): this;
  removeAllListeners(event?: string): this;
}

// Plugin system types
export interface Plugin {
  name: string;
  version: string;
  install(app: any, options?: any): void | Promise<void>;
  uninstall?(app: any): void | Promise<void>;
}

export interface PluginManager {
  register(plugin: Plugin): void | Promise<void>;
  unregister(pluginName: string): void | Promise<void>;
  get(pluginName: string): Plugin | undefined;
  list(): Plugin[];
}

// Logger types
export interface Logger {
  error(message: string, ...args: any[]): void;
  warn(message: string, ...args: any[]): void;
  info(message: string, ...args: any[]): void;
  debug(message: string, ...args: any[]): void;
  trace(message: string, ...args: any[]): void;
}

// Service types for dependency injection
export interface ServiceContainer {
  register<T>(name: string, factory: () => T): void;
  get<T>(name: string): T;
  has(name: string): boolean;
  remove(name: string): void;
}

// File system types commonly used across modules
export interface FileStats {
  isFile(): boolean;
  isDirectory(): boolean;
  size: number;
  mtime: Date;
  ctime: Date;
  atime: Date;
}

export interface FileSystemWatcher {
  on(event: 'change' | 'add' | 'unlink', listener: (path: string) => void): this;
  close(): void;
}
