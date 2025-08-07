# Core Infrastructure Modules

This directory contains core infrastructure components extracted from the deobfuscated JavaScript code. These modules provide fundamental functionality for module loading, resource disposal, and runtime setup.

## Modules

### module-system.js
Contains core functions for module loading and namespace management:
- `nt()` - Creates module namespaces with default export handling
- `he()` - Creates lazy module loaders with caching
- `$e()` - Defines getter/setter properties on objects
- `G()` - Creates lazy initialization functions

### symbols.js
Exports disposal symbols used throughout the application:
- `P8n` / `DISPOSE_SYMBOL` - Symbol for synchronous disposal
- `T8n` / `ASYNC_DISPOSE_SYMBOL` - Symbol for asynchronous disposal

### resource-disposal.js
Provides utilities for managing resource cleanup:
- `rL()` - Registers disposable resources for cleanup
- `oL()` - Executes disposal of resources in the disposal stack
- `createDisposable()` - Creates disposable resource wrappers
- `createDisposalStack()` - Creates disposal stacks for multiple resources

### runtime.js
Runtime initialization and require functionality:
- `wn` - Default require function for the current module
- `createRequireForModule()` - Creates require function for specific modules
- `getDefaultRequire()` - Gets the default require function
- `initializeRuntime()` - Initializes the runtime environment

## Usage

```javascript
// Import individual modules
import { nt, he } from './core/module-system.js';
import { createDisposalStack } from './core/resource-disposal.js';

// Or import from the index
import { nt, he, createDisposalStack, wn } from './core/index.js';
```

## Original Source

These modules were extracted from `deobfuscated.js` lines 9-101, maintaining the original functionality while providing better organization and documentation.
