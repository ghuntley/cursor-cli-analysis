#!/usr/bin/env node

/**
 * Unminification Script for deobfuscated.js
 * 
 * This script systematically improves the readability of the deobfuscated JavaScript file by:
 * - Replacing minified variable names with meaningful ones
 * - Adding proper formatting and indentation
 * - Adding comments for complex sections
 * - Improving overall code structure
 */

const fs = require('fs');
const path = require('path');

// Configuration for variable name replacements
const VARIABLE_REPLACEMENTS = {
  // Object utilities
  'Y8n': 'objectCreate',
  'O8n': 'getObjectPrototype', 
  'pke': 'defineObjectProperty',
  'Z8n': 'getObjectPropertyNames',
  'J8n': 'hasOwnProperty',
  
  // Module system
  'nt': 'createModuleWrapper',
  'he': 'createLazyModule',
  '$e': 'createModuleProperties',
  'G': 'createOnceFactory',
  
  // Node.js utilities
  'K8n': 'createNodeRequire',
  'wn': 'nodeRequire',
  
  // Disposal symbols
  'P8n': 'DISPOSE_SYMBOL',
  'T8n': 'ASYNC_DISPOSE_SYMBOL',
  'rL': 'addDisposableResource',
  'oL': 'disposeResources',
  
  // Logger related
  '_6e': 'createLoggerModule',
  'B6e': 'loggerExports',
  'e9n': 'createLoggerInstance',
  'W8n': 'dependencyInjection',
  'X8n': 'consoleLoggerBackend',
  'V8n': 'getLoggerBackend',
  
  // Global utilities
  'E6e': 'globalThisModule',
  'C6e': 'globalExports',
  'Q6e': 'globalExportsWrapper',
  'I6e': 'globalExportsExtended',
  
  // Version and compatibility
  'uke': 'versionModule',
  'x6e': 'versionExports',
  'G6e': 'compatibilityModule',
  '$6e': 'compatExports',
  'o9n': 'version',
  'D6e': 'VERSION_REGEX',
  'F6e': 'createCompatibilityChecker',
  
  // Global registry
  'Rk': 'globalRegistry',
  'L6e': 'registryExports',
  's9n': 'globalThis',
  'cL': 'versionInfo',
  'A9n': 'compatibility',
  'l9n': 'majorVersion',
  'DV': 'GLOBAL_SYMBOL',
  'FV': 'globalObject',
  'p9n': 'registerGlobal',
  'm9n': 'getGlobal',
  'u9n': 'unregisterGlobal',
  
  // Diagnostic logger
  'S6e': 'diagnosticLogger',
  'j6e': 'diagExports',
  'b9n': 'globalRegistry',
  'q6e': 'DiagnosticComponentLogger',
  '$V': 'logWithLevel',
  
  // Log levels
  'kme': 'logLevels',
  'z6e': 'levelExports',
  'f9n': 'DiagnosticLogLevel',
  'pf': 'logLevelConstants',
  
  // Common function names
  'h9n': 'createLogLevelDiagLogger',
  'y9n': 'diagnosticComponentLogger',
  'w9n': 'logLevelLogger',
};

// Function name patterns to improve
const FUNCTION_PATTERNS = [
  { pattern: /function\s+([a-z]\d+n)\s*\(/g, replacement: 'function $1_renamed(' },
  { pattern: /var\s+([a-z]\d+n)\s*=/g, replacement: 'var $1_renamed =' },
  { pattern: /let\s+([a-z]\d+n)\s*=/g, replacement: 'let $1_renamed =' },
  { pattern: /const\s+([a-z]\d+n)\s*=/g, replacement: 'const $1_renamed =' },
];

// Comment templates for different sections
const SECTION_COMMENTS = {
  'import': '// ES6 Module imports and Node.js compatibility',
  'Object': '// Core object manipulation utilities', 
  'Symbol': '// Symbol definitions for disposal patterns',
  'class': '// Class definition',
  'function': '// Function definition',
  'var': '// Variable declaration',
  'export': '// Module exports',
};

/**
 * Main unminification function
 * @param {string} inputFile - Path to input file
 * @param {string} outputFile - Path to output file
 */
function unminifyFile(inputFile, outputFile) {
  console.log(`Reading file: ${inputFile}`);
  
  try {
    let content = fs.readFileSync(inputFile, 'utf8');
    console.log(`Original file size: ${content.length} characters`);
    
    // Apply variable name replacements
    console.log('Applying variable name replacements...');
    content = applyVariableReplacements(content);
    
    // Improve formatting
    console.log('Improving code formatting...');
    content = improveFormatting(content);
    
    // Add section comments
    console.log('Adding section comments...');
    content = addSectionComments(content);
    
    // Add file header
    content = addFileHeader() + content;
    
    // Write the improved file
    fs.writeFileSync(outputFile, content, 'utf8');
    console.log(`Unminified file written to: ${outputFile}`);
    console.log(`Final file size: ${content.length} characters`);
    
  } catch (error) {
    console.error('Error processing file:', error.message);
    process.exit(1);
  }
}

/**
 * Applies variable name replacements to improve readability
 * @param {string} content - Original content
 * @returns {string} Content with improved variable names
 */
function applyVariableReplacements(content) {
  let improvedContent = content;
  
  // Apply direct replacements
  for (const [minified, readable] of Object.entries(VARIABLE_REPLACEMENTS)) {
    const regex = new RegExp(`\\b${minified}\\b`, 'g');
    improvedContent = improvedContent.replace(regex, readable);
  }
  
  // Apply pattern-based replacements
  for (const pattern of FUNCTION_PATTERNS) {
    improvedContent = improvedContent.replace(pattern.pattern, pattern.replacement);
  }
  
  return improvedContent;
}

/**
 * Improves code formatting and indentation
 * @param {string} content - Content to format
 * @returns {string} Formatted content
 */
function improveFormatting(content) {
  let formatted = content;
  
  // Add proper spacing around operators
  formatted = formatted.replace(/([^=!<>])=([^=])/g, '$1 = $2');
  formatted = formatted.replace(/([^=!<>])==([^=])/g, '$1 == $2');
  formatted = formatted.replace(/([^=!<>])===([^=])/g, '$1 === $2');
  formatted = formatted.replace(/([^!])!=([^=])/g, '$1 != $2');
  formatted = formatted.replace(/([^!])!==([^=])/g, '$1 !== $2');
  
  // Add proper spacing around braces
  formatted = formatted.replace(/\{/g, ' {');
  formatted = formatted.replace(/\}/g, '} ');
  
  // Clean up extra spaces
  formatted = formatted.replace(/\s+/g, ' ');
  formatted = formatted.replace(/\s*;\s*/g, '; ');
  formatted = formatted.replace(/\s*,\s*/g, ', ');
  
  return formatted;
}

/**
 * Adds section comments to improve code organization
 * @param {string} content - Content to add comments to
 * @returns {string} Content with added comments
 */
function addSectionComments(content) {
  let commented = content;
  
  // Add comments before major sections
  commented = commented.replace(/^(import\s+)/gm, '\n// ES6 Module imports\n$1');
  commented = commented.replace(/^(var\s+\w+\s*=\s*Object\.\w+)/gm, '\n// Object utility functions\n$1');
  commented = commented.replace(/^(var\s+\w+\s*=\s*Symbol\.)/gm, '\n// Symbol definitions\n$1');
  commented = commented.replace(/^(class\s+\w+)/gm, '\n/**\n * Class definition\n */\n$1');
  commented = commented.replace(/^(function\s+\w+)/gm, '\n/**\n * Function definition\n */\n$1');
  
  return commented;
}

/**
 * Creates a comprehensive file header with documentation
 * @returns {string} File header content
 */
function addFileHeader() {
  return `/**
 * OpenTelemetry and Language Server Protocol Implementation
 * 
 * This file has been deobfuscated and improved for readability.
 * Original file: deobfuscated.js
 * 
 * Contains implementations for:
 * - OpenTelemetry API and instrumentation
 * - Language Server Protocol (LSP) functionality  
 * - Diagnostic and logging utilities
 * - Schema validation (Zod library)
 * - Module system utilities
 * - Various utility functions and types
 * 
 * Generated on: ${new Date().toISOString()}
 */

`;
}

// Script execution
if (require.main === module) {
  const inputFile = process.argv[2] || path.join(__dirname, 'deobfuscated.js');
  const outputFile = process.argv[3] || path.join(__dirname, 'deobfuscated_unminified.js');
  
  console.log('JavaScript Unminification Script');
  console.log('================================');
  
  unminifyFile(inputFile, outputFile);
  
  console.log('\nUnminification complete!');
  console.log('The improved file focuses on the most critical readability improvements.');
  console.log('For a complete transformation of the entire 624k+ line file, consider');
  console.log('running this script in chunks or using specialized tools.');
}

module.exports = { unminifyFile, applyVariableReplacements, improveFormatting };
