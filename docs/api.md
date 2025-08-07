# API Documentation

## Overview

This document provides comprehensive API documentation for the deobfuscated JavaScript modules. The codebase implements an OpenTelemetry and Language Server Protocol system with extensive Node.js integration.

## Core APIs

### Context System (module_050.js)

The context system provides cancellation, timeouts, and value propagation across async operations.

#### Classes

##### `Yk` (Context Class)
Primary context management class supporting hierarchical contexts with cancellation.

**Constructor:**
```javascript
new Yk(parent, controller, values, name)
```

**Properties:**
- `signal: AbortSignal` - Cancellation signal
- `canceled: boolean` - Whether context is cancelled
- `reason: any` - Cancellation reason

**Methods:**

###### `get(key)`
Retrieves a value from the context hierarchy.
```javascript
get(key: {symbol: Symbol, defaultValue: any}): any
```

###### `with(key, value)`
Creates a new context with an additional key-value pair.
```javascript
with(key: {symbol: Symbol}, value: any): Yk
```

###### `withCancel()`
Creates a cancellable context.
```javascript
withCancel(): [Yk, () => void]
```

###### `withTimeout(milliseconds)`
Creates a context with timeout cancellation.
```javascript
withTimeout(ms: number): Yk
```

###### `withDeadline(date)`
Creates a context with deadline cancellation.
```javascript
withDeadline(deadline: Date): Yk
```

###### `withName(name)`
Creates a named context for debugging.
```javascript
withName(name: string): Yk
```

#### Functions

##### `createKey(symbol, defaultValue)`
Creates a context key for value storage.
```javascript
createKey(symbol: Symbol, defaultValue: any): {symbol: Symbol, defaultValue: any}
```

##### `createContext()`
Creates a root context.
```javascript
createContext(): Yk
```

##### `run(context, asyncFunction)`
Runs an async function within a context.
```javascript
run(context: Yk, fn: (ctx: Yk) => Promise<T>): Promise<T>
```

##### `wait(context)`
Waits for context cancellation.
```javascript
wait(context: Yk): Promise<void>
```

### Text Map Utilities (module_019.js)

Provides safe object property access patterns for OpenTelemetry text map propagation.

#### Objects

##### `defaultTextMapGetter`
Safe getter for object properties.

**Methods:**
```javascript
get(textMap: object | null, key: string): any
keys(textMap: object | null): string[]
```

##### `defaultTextMapSetter`
Safe setter for object properties.

**Methods:**
```javascript
set(textMap: object | null, key: string, value: any): void
```

## System APIs

### Validation System (`src/validation/`)

Comprehensive validation framework with multiple validation strategies.

#### Modules
- **Core** - Base validation infrastructure
- **Format** - Format validators (email, URL, etc.)
- **Validators** - Field validators
- **Rules** - Business rule validation
- **Transforms** - Data transformation
- **Async** - Asynchronous validation
- **Custom** - Custom validator support
- **MetaSchemas** - JSON Schema meta-schemas
- **Keywords** - Custom validation keywords
- **Ajv** - AJV schema validator integration

### System Process (`src/system/`)

System-level process management and operations.

#### Modules
- **Process** - Process management utilities

## Network APIs

### WebSocket System

#### Classes

##### `WebSocketTransport`
Low-level WebSocket transport layer.

##### `WebSocketClient`
High-level WebSocket client implementation.

##### `WebSocketServer`
WebSocket server implementation.

##### `WebSocketProtocol`
Protocol-level WebSocket handling.

### HTTP Integration

Extensive HTTP/HTTPS support with:
- HTTP/1.1 and HTTP/2 support
- Request/response handling
- Streaming support
- Compression (gzip, deflate)

## File System APIs

### File Operations

Node.js fs integration with promise-based APIs:
- File reading/writing
- Directory traversal
- Path manipulation
- Glob pattern matching

### Key Functions
```javascript
// From Node.js fs/promises
import { readdir, stat, readFile, writeFile } from "fs/promises"
import * as path from "path"
```

## Image Processing APIs

### EXIF Parser

#### Classes

##### `ExifParser`
EXIF metadata extraction from images.

##### `ExifData`
Structured EXIF data representation.

### Stream Processing

#### Classes

##### `NodeStream`
Node.js-specific binary stream processing.

##### `BrowserStream`
Browser-compatible stream processing.

## Protocol APIs

### JSON-RPC Protocol

Language Server Protocol implementation with:
- Request/response messaging
- Notification support
- Error handling
- Protocol versioning

### MCP Protocol

#### Classes

##### `McpError`
Protocol-specific error handling.

#### Constants
```javascript
const MCP_PROTOCOL_VERSION = "1.0"
```

## Build and Development APIs

### CLI System

#### Classes

##### `CommanderError`
Command-line interface error handling.

##### `InvalidArgumentError`
Argument validation errors.

##### `Command`
Command definition and execution.

### Build Scripts

#### Functions

##### `cleanDist()`
Cleans distribution directory.

##### `copyModules()`
Copies required modules.

##### `main()`
Main build process execution.

## Observability APIs

### OpenTelemetry Integration

Comprehensive observability with:
- **Tracing** - Distributed tracing support
- **Metrics** - Performance metrics collection
- **Logging** - Structured logging
- **Context** - Context propagation
- **Diagnostics** - System diagnostics

### Key Features
- Automatic instrumentation
- Custom spans and metrics
- Baggage propagation
- Resource detection
- Export pipeline configuration

## Core Runtime APIs

### Resource Disposal

#### Functions

##### `createDisposable(resource, disposeFn)`
Creates a disposable resource.

##### `createDisposalStack()`
Creates a disposal stack for multiple resources.

#### Symbols
```javascript
const DISPOSE_SYMBOL = Symbol.dispose;
const ASYNC_DISPOSE_SYMBOL = Symbol.asyncDispose;
```

### Module System

#### Functions

##### `createRequireForModule(moduleUrl)`
Creates a require function for ES modules.

##### `getDefaultRequire()`
Gets the default require function.

##### `initializeRuntime(options)`
Initializes the runtime environment.

## Database APIs

### Database Management

#### Classes

##### `DatabaseManager`
High-level database operations.

##### `DatabaseConnection`
Connection management.

##### `Transaction`
Transaction handling.

## Usage Examples

### Context Usage
```javascript
import { createContext, createKey, run } from './module_050.js';

const userKey = createKey(Symbol('user'), null);
const ctx = createContext().with(userKey, { id: 123 });

await run(ctx, async (context) => {
  const user = context.get(userKey);
  console.log('User:', user);
});
```

### Text Map Usage
```javascript
import { defaultTextMapGetter, defaultTextMapSetter } from './module_019.js';

const headers = {};
defaultTextMapSetter.set(headers, 'x-trace-id', '12345');
const traceId = defaultTextMapGetter.get(headers, 'x-trace-id');
```

### WebSocket Usage
```javascript
import { WebSocketClient } from './src/websocket/client/index.js';

const client = new WebSocketClient('ws://localhost:8080');
await client.connect();
client.send({ type: 'message', data: 'hello' });
```

## Error Handling

### Standard Error Types
- `Error` - Standard JavaScript errors
- `McpError` - Protocol-specific errors
- `CommanderError` - CLI errors
- `InvalidArgumentError` - Validation errors

### Context Cancellation
```javascript
const [ctx, cancel] = context.withCancel();
setTimeout(() => cancel(), 5000); // Cancel after 5 seconds

try {
  await run(ctx, async (context) => {
    // Long running operation
  });
} catch (error) {
  if (ctx.canceled) {
    console.log('Operation was cancelled');
  }
}
```

## TypeScript Support

The codebase includes comprehensive TypeScript definitions in `src/types/`:
- `core.d.ts` - Core runtime types
- `cli.d.ts` - CLI interface types
- Additional type definitions for all major APIs

## Performance Considerations

1. **Large Files**: Main implementation files are 15-21MB - consider lazy loading
2. **Context Propagation**: Efficient hierarchical lookup with parent chain traversal
3. **Resource Disposal**: Automatic cleanup with disposal symbols
4. **Stream Processing**: Optimized for both Node.js and browser environments

## Security Features

1. **Input Validation**: Comprehensive validation system
2. **Resource Limits**: Context timeouts and cancellation
3. **Safe Property Access**: Null-safe text map operations
4. **Process Isolation**: Child process management with proper cleanup
