/**
 * CLI Framework Entry Point
 * 
 * This module provides a clean interface to the CLI framework extracted
 * from the deobfuscated Cursor Agent code.
 */

export { runCLI } from "./main.js";
export { processError, normalizeError, setupProcessErrorHandlers, exitWithError } from "./process.js";
export { findRipgrepBinary, validateRipgrepBinary, getRipgrepVersion, buildRipgrepArgs, supportsFeature } from "./ripgrep.js";
export { 
  createCLIProgram, 
  addAuthCommands, 
  addDevCommands, 
  addUtilityCommands, 
  addChatCommands,
  validateOptions,
  parseOutputFormat,
  setupCLI 
} from "./args.js";

/**
 * Quick start function that sets up the complete CLI framework
 * @param {function} chatHandler - Main chat handler function
 * @param {object} options - Configuration options
 */
export async function startCLI(chatHandler, options = {}) {
  const { setupCLI } = await import("./args.js");
  const { setupProcessErrorHandlers } = await import("./process.js");
  
  // Setup global error handlers
  setupProcessErrorHandlers();
  
  // Setup and run CLI
  await setupCLI(chatHandler, options.config, options.isDevMode);
}
