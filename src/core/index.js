/**
 * Core Infrastructure Module Index
 * 
 * This module re-exports all core infrastructure components for easy importing.
 */

// Module system functions
export { nt, he, $e, G } from './module-system.js';

// Disposal symbols
export { P8n, T8n, DISPOSE_SYMBOL, ASYNC_DISPOSE_SYMBOL } from './symbols.js';

// Resource disposal utilities
export { 
  rL, 
  oL, 
  createDisposable, 
  createDisposalStack 
} from './resource-disposal.js';

// Runtime setup
export { 
  wn, 
  createRequireForModule, 
  getDefaultRequire, 
  initializeRuntime 
} from './runtime.js';
