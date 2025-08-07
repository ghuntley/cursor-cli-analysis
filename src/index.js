// Main module exports
export * from './image/index.js';
export * from './system/index.js';

// Re-export commonly used modules for convenience
export { ExifParser } from './image/exif/parser.js';
export { BrowserStream, NodeStream } from './image/streams/index.js';
export { StreamFactory, processExifData, HashUtilities } from './image/processing/index.js';
export { createIgnore } from './system/permissions/index.js';
export { fileUriToPath } from './system/files/index.js';
export { loadBindings } from './system/bindings/index.js';
export { sqlite3, Database, Statement, Backup } from './system/database/index.js';
