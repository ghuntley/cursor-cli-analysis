# Modular Organization - Modules 360-373

This directory contains the final modular organization of modules 360-373, structured into logical groups with proper exports.

## Directory Structure

```
src/
├── image/                    # Image processing modules
│   ├── exif/                # EXIF data handling (modules 360-362)
│   │   ├── value-converter.js   # GPS coordinate and date conversion
│   │   ├── tag-names.js         # EXIF tag name mappings
│   │   ├── parser.js            # EXIF parser implementation
│   │   └── index.js             # Module exports
│   ├── streams/             # Stream handling (modules 363-364)
│   │   ├── browser-stream.js    # ArrayBuffer-based stream for browsers
│   │   ├── node-stream.js       # Buffer-based stream for Node.js
│   │   └── index.js             # Module exports
│   ├── processing/          # Image processing (modules 365-367)
│   │   ├── image-processing.js  # Core image processing utilities
│   │   └── index.js             # Module exports
│   └── index.js             # Image module exports
├── system/                  # System utilities
│   ├── permissions/         # File permissions (module 368)
│   │   ├── ignore-patterns.js   # Gitignore-style pattern matching
│   │   └── index.js             # Module exports
│   ├── files/              # File utilities (module 369)
│   │   ├── uri-converter.js     # File URI to path conversion
│   │   └── index.js             # Module exports
│   ├── bindings/           # Native bindings (module 370)
│   │   ├── native-bindings.js   # Node.js native module loading
│   │   └── index.js             # Module exports
│   ├── database/           # Database utilities (modules 371-373)
│   │   ├── sqlite3-wrapper.js   # Basic SQLite3 wrapper
│   │   ├── trace-utils.js       # Stack trace enhancement
│   │   ├── sqlite3-enhanced.js  # Enhanced SQLite3 with features
│   │   └── index.js             # Module exports
│   └── index.js             # System module exports
├── index.js                 # Main module exports
└── README.md               # This file
```

## Module Details

### Image Processing Modules (360-362)

#### EXIF Handling
- **value-converter.js**: Converts EXIF values (GPS coordinates, dates)
- **tag-names.js**: Maps EXIF tag numbers to human-readable names
- **parser.js**: Complete EXIF parsing implementation with options

### Stream Modules (363-364)

#### Data Streams
- **browser-stream.js**: ArrayBuffer-based stream for browser environments
- **node-stream.js**: Buffer-based stream for Node.js environments

### Image Processing (365-367)

#### Core Processing
- **image-processing.js**: 
  - Base number system conversion
  - Perceptual hashing implementation
  - Image orientation correction
  - Stream factory for EXIF parsing

### System Modules (368-373)

#### Permissions (368)
- **ignore-patterns.js**: Gitignore-style pattern matching engine

#### Files (369)
- **uri-converter.js**: Converts file:// URIs to file system paths

#### Bindings (370)
- **native-bindings.js**: Native module loading with path resolution

#### Database (371-373)
- **sqlite3-wrapper.js**: Basic SQLite3 native bindings
- **trace-utils.js**: Enhanced error stack tracing
- **sqlite3-enhanced.js**: Full-featured SQLite3 with caching and events

## Usage Examples

### EXIF Processing
```javascript
import { ExifParser, StreamFactory } from './src/image/index.js';

const parser = StreamFactory.create(buffer);
const exifData = parser.parse();
```

### Ignore Patterns
```javascript
import { createIgnore } from './src/system/permissions/index.js';

const ignore = createIgnore();
ignore.add('.git');
console.log(ignore.ignores('.git/config')); // true
```

### Database Operations
```javascript
import { sqlite3 } from './src/system/database/index.js';

const db = new sqlite3.Database(':memory:');
db.run("CREATE TABLE test (id INTEGER, name TEXT)");
```

## Export Structure

Each module directory contains an `index.js` file that provides clean exports:
- Individual module exports for specific functionality
- Convenience re-exports for commonly used classes/functions
- Proper ES6 module syntax throughout

The main `src/index.js` provides a single entry point for all functionality while maintaining the modular structure for selective imports.
