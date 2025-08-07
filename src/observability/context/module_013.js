/**
 * Baggage Entry Metadata Module
 * 
 * This module exports a symbol used for identifying baggage entry metadata
 * in OpenTelemetry or similar tracing systems. Baggage is used to propagate
 * context information across service boundaries.
 */
var baggageEntryMetadataModule = he(baggageExports => {
  // Mark this as an ES module
  Object.defineProperty(baggageExports, "__esModule", {
    value: true
  });
  
  // Initialize the export property
  baggageExports.baggageEntryMetadataSymbol = undefined;
  
  // Create and export a unique symbol for baggage entry metadata identification
  // This symbol is used to attach metadata to baggage entries in a way that
  // doesn't conflict with other properties
  baggageExports.baggageEntryMetadataSymbol = Symbol("BaggageEntryMetadata");
});
