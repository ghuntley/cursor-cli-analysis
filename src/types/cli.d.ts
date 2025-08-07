/**
 * CLI TypeScript type definitions
 */

// Commander.js error types
export class CommanderError extends Error {
  code: string;
  exitCode: number;
  constructor(exitCode: number, code: string, message: string);
}

export class InvalidArgumentError extends CommanderError {
  constructor(message: string);
}

// Command configuration types
export interface CommandOptions {
  [key: string]: any;
}

export interface ArgumentConfig {
  required?: boolean;
  variadic?: boolean;
  description?: string;
  defaultValue?: any;
}

export interface OptionConfig {
  flags: string;
  description?: string;
  defaultValue?: any;
  choices?: string[];
  mandatory?: boolean;
}

// Command interface
export interface Command {
  name(): string;
  description(desc: string): this;
  argument(name: string, description?: string, defaultValue?: any): this;
  option(flags: string, description?: string, defaultValue?: any): this;
  action(fn: (...args: any[]) => void | Promise<void>): this;
  parse(argv?: string[], options?: ParseOptions): this;
  parseAsync(argv?: string[], options?: ParseOptions): Promise<this>;
}

export interface ParseOptions {
  from?: 'node' | 'electron' | 'user';
}

// CLI argument and option types
export interface CliArguments {
  [key: string]: any;
}

export interface CliOptions {
  [key: string]: any;
}

export interface CliContext {
  args: CliArguments;
  options: CliOptions;
  command: Command;
}

// Commander module exports
export namespace commander {
  export function createCommand(name?: string): Command;
  export const Command: new (name?: string) => Command;
  export { CommanderError, InvalidArgumentError };
}
