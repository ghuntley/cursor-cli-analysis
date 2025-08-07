import { join, dirname } from "path";
import { existsSync } from "fs";
import { execSync } from "child_process";
import { exitWithError } from "./process.js";

/**
 * Find ripgrep binary location
 * @returns {Promise<string>} Path to ripgrep binary
 */
export async function findRipgrepBinary() {
  // First, try to find ripgrep in the same directory as the current executable
  const executablePath = process.argv[1];
  const executableDir = dirname(executablePath);
  const localRgPath = join(executableDir, "rg");
  
  if (existsSync(localRgPath)) {
    return localRgPath;
  }
  
  // Fall back to finding ripgrep in PATH using 'which rg'
  try {
    const rgPath = execSync("which rg", {
      encoding: "utf8"
    }).trim();
    
    if (rgPath && existsSync(rgPath)) {
      return rgPath;
    }
  } catch (error) {
    // 'which' command failed
  }
  
  // If we get here, ripgrep was not found
  const errorMessage = "Could not find ripgrep (rg) binary. Please install ripgrep.";
  
  // Log error for telemetry
  logRipgrepMissing(errorMessage);
  
  // Exit with error
  exitWithError(1, errorMessage);
}

/**
 * Validate ripgrep binary exists and is executable
 * @param {string} rgPath - Path to ripgrep binary
 * @returns {boolean} True if valid
 */
export function validateRipgrepBinary(rgPath) {
  if (!rgPath || typeof rgPath !== "string") {
    return false;
  }
  
  try {
    // Check if file exists
    if (!existsSync(rgPath)) {
      return false;
    }
    
    // Try to execute ripgrep with --version to verify it works
    execSync(`"${rgPath}" --version`, {
      encoding: "utf8",
      stdio: "pipe"
    });
    
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Get ripgrep version information
 * @param {string} rgPath - Path to ripgrep binary
 * @returns {string|null} Version string or null if failed
 */
export function getRipgrepVersion(rgPath) {
  try {
    const output = execSync(`"${rgPath}" --version`, {
      encoding: "utf8",
      stdio: "pipe"
    });
    
    // Extract version from first line (usually "ripgrep x.y.z")
    const firstLine = output.split('\n')[0];
    const versionMatch = firstLine.match(/ripgrep (\d+\.\d+\.\d+)/);
    
    return versionMatch ? versionMatch[1] : firstLine.trim();
  } catch (error) {
    return null;
  }
}

/**
 * Build ripgrep command arguments
 * @param {object} options - Search options
 * @returns {string[]} Command arguments array
 */
export function buildRipgrepArgs(options = {}) {
  const args = [];
  
  // Basic options
  if (options.pattern) {
    args.push(options.pattern);
  }
  
  if (options.path) {
    args.push(options.path);
  }
  
  // Add common ripgrep flags
  if (options.ignoreCase) {
    args.push("--ignore-case");
  }
  
  if (options.wholeWord) {
    args.push("--word-regexp");
  }
  
  if (options.regex) {
    args.push("--regexp");
  }
  
  if (options.fixed) {
    args.push("--fixed-strings");
  }
  
  if (options.lineNumber) {
    args.push("--line-number");
  }
  
  if (options.noHeading) {
    args.push("--no-heading");
  }
  
  if (options.color) {
    args.push("--color", options.color);
  }
  
  if (options.maxCount && typeof options.maxCount === "number") {
    args.push("--max-count", options.maxCount.toString());
  }
  
  if (options.contextBefore && typeof options.contextBefore === "number") {
    args.push("--before-context", options.contextBefore.toString());
  }
  
  if (options.contextAfter && typeof options.contextAfter === "number") {
    args.push("--after-context", options.contextAfter.toString());
  }
  
  if (options.context && typeof options.context === "number") {
    args.push("--context", options.context.toString());
  }
  
  // File type filters
  if (options.type) {
    args.push("--type", options.type);
  }
  
  if (options.typeNot) {
    args.push("--type-not", options.typeNot);
  }
  
  // Include/exclude patterns
  if (options.glob) {
    args.push("--glob", options.glob);
  }
  
  if (options.iglob) {
    args.push("--iglob", options.iglob);
  }
  
  return args;
}

/**
 * Log ripgrep missing error for telemetry
 * @param {string} message - Error message
 */
function logRipgrepMissing(message) {
  // This would integrate with the actual logging system
  console.error(`[RIPGREP_MISSING] ${message}`);
}

/**
 * Check if ripgrep supports a specific feature
 * @param {string} rgPath - Path to ripgrep binary
 * @param {string} feature - Feature to check (e.g., "json", "multiline")
 * @returns {boolean} True if feature is supported
 */
export function supportsFeature(rgPath, feature) {
  try {
    const helpOutput = execSync(`"${rgPath}" --help`, {
      encoding: "utf8",
      stdio: "pipe"
    });
    
    switch (feature) {
      case "json":
        return helpOutput.includes("--json");
      case "multiline":
        return helpOutput.includes("--multiline");
      case "pcre2":
        return helpOutput.includes("--pcre2");
      default:
        return false;
    }
  } catch (error) {
    return false;
  }
}
