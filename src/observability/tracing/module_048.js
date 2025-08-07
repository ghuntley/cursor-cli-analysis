/**
 * OpenTelemetry Core Module
 * This module exports the main OpenTelemetry API components including
 * tracing, metrics, context, diagnostics, and propagation utilities.
 */
var openTelemetryModule = (function(moduleExports) {
  // Define module as ES module
  Object.defineProperty(moduleExports, "__esModule", {
    value: true
  });

  // Initialize all exported properties as undefined initially
  moduleExports.trace = moduleExports.propagation = moduleExports.metrics = 
  moduleExports.diag = moduleExports.context = moduleExports.INVALID_SPAN_CONTEXT = 
  moduleExports.INVALID_TRACEID = moduleExports.INVALID_SPANID = moduleExports.isValidSpanId = 
  moduleExports.isValidTraceId = moduleExports.isSpanContextValid = moduleExports.createTraceState = 
  moduleExports.TraceFlags = moduleExports.SpanStatusCode = moduleExports.SpanKind = 
  moduleExports.SamplingDecision = moduleExports.ProxyTracerProvider = moduleExports.ProxyTracer = 
  moduleExports.defaultTextMapSetter = moduleExports.defaultTextMapGetter = moduleExports.ValueType = 
  moduleExports.createNoopMeter = moduleExports.DiagLogLevel = moduleExports.DiagConsoleLogger = 
  moduleExports.ROOT_CONTEXT = moduleExports.createContextKey = 
  moduleExports.baggageEntryMetadataFromString = undefined;

  // Import baggage utilities
  var baggageModule = bke();
  Object.defineProperty(moduleExports, "baggageEntryMetadataFromString", {
    enumerable: true,
    get: function() {
      return baggageModule.baggageEntryMetadataFromString;
    }
  });

  // Import context utilities
  var contextModule = NV();
  Object.defineProperty(moduleExports, "createContextKey", {
    enumerable: true,
    get: function() {
      return contextModule.createContextKey;
    }
  });

  Object.defineProperty(moduleExports, "ROOT_CONTEXT", {
    enumerable: true,
    get: function() {
      return contextModule.ROOT_CONTEXT;
    }
  });

  // Import diagnostic console logger
  var diagConsoleModule = cGe();
  Object.defineProperty(moduleExports, "DiagConsoleLogger", {
    enumerable: true,
    get: function() {
      return diagConsoleModule.DiagConsoleLogger;
    }
  });

  // Import diagnostic log levels
  var diagLogLevelModule = kme();
  Object.defineProperty(moduleExports, "DiagLogLevel", {
    enumerable: true,
    get: function() {
      return diagLogLevelModule.DiagLogLevel;
    }
  });

  // Import no-op meter factory
  var noopMeterModule = Qke();
  Object.defineProperty(moduleExports, "createNoopMeter", {
    enumerable: true,
    get: function() {
      return noopMeterModule.createNoopMeter;
    }
  });

  // Import value types for metrics
  var valueTypeModule = yGe();
  Object.defineProperty(moduleExports, "ValueType", {
    enumerable: true,
    get: function() {
      return valueTypeModule.ValueType;
    }
  });

  // Import text map propagation utilities
  var textMapModule = xke();
  Object.defineProperty(moduleExports, "defaultTextMapGetter", {
    enumerable: true,
    get: function() {
      return textMapModule.defaultTextMapGetter;
    }
  });

  Object.defineProperty(moduleExports, "defaultTextMapSetter", {
    enumerable: true,
    get: function() {
      return textMapModule.defaultTextMapSetter;
    }
  });

  // Import proxy tracer
  var proxyTracerModule = Ske();
  Object.defineProperty(moduleExports, "ProxyTracer", {
    enumerable: true,
    get: function() {
      return proxyTracerModule.ProxyTracer;
    }
  });

  // Import proxy tracer provider
  var proxyTracerProviderModule = zke();
  Object.defineProperty(moduleExports, "ProxyTracerProvider", {
    enumerable: true,
    get: function() {
      return proxyTracerProviderModule.ProxyTracerProvider;
    }
  });

  // Import sampling decision types
  var samplingModule = oLe();
  Object.defineProperty(moduleExports, "SamplingDecision", {
    enumerable: true,
    get: function() {
      return samplingModule.SamplingDecision;
    }
  });

  // Import span kind enumeration
  var spanKindModule = sLe();
  Object.defineProperty(moduleExports, "SpanKind", {
    enumerable: true,
    get: function() {
      return spanKindModule.SpanKind;
    }
  });

  // Import span status codes
  var spanStatusModule = lLe();
  Object.defineProperty(moduleExports, "SpanStatusCode", {
    enumerable: true,
    get: function() {
      return spanStatusModule.SpanStatusCode;
    }
  });

  // Import trace flags
  var traceFlagsModule = Nke();
  Object.defineProperty(moduleExports, "TraceFlags", {
    enumerable: true,
    get: function() {
      return traceFlagsModule.TraceFlags;
    }
  });

  // Import trace state factory
  var traceStateModule = CLe();
  Object.defineProperty(moduleExports, "createTraceState", {
    enumerable: true,
    get: function() {
      return traceStateModule.createTraceState;
    }
  });

  // Import span context validation utilities
  var spanContextValidationModule = vme();
  Object.defineProperty(moduleExports, "isSpanContextValid", {
    enumerable: true,
    get: function() {
      return spanContextValidationModule.isSpanContextValid;
    }
  });

  Object.defineProperty(moduleExports, "isValidTraceId", {
    enumerable: true,
    get: function() {
      return spanContextValidationModule.isValidTraceId;
    }
  });

  Object.defineProperty(moduleExports, "isValidSpanId", {
    enumerable: true,
    get: function() {
      return spanContextValidationModule.isValidSpanId;
    }
  });

  // Import invalid span/trace constants
  var invalidConstantsModule = Ime();
  Object.defineProperty(moduleExports, "INVALID_SPANID", {
    enumerable: true,
    get: function() {
      return invalidConstantsModule.INVALID_SPANID;
    }
  });

  Object.defineProperty(moduleExports, "INVALID_TRACEID", {
    enumerable: true,
    get: function() {
      return invalidConstantsModule.INVALID_TRACEID;
    }
  });

  Object.defineProperty(moduleExports, "INVALID_SPAN_CONTEXT", {
    enumerable: true,
    get: function() {
      return invalidConstantsModule.INVALID_SPAN_CONTEXT;
    }
  });

  // Import context API
  var contextApiModule = QLe();
  Object.defineProperty(moduleExports, "context", {
    enumerable: true,
    get: function() {
      return contextApiModule.context;
    }
  });

  // Import diagnostics API
  var diagApiModule = vLe();
  Object.defineProperty(moduleExports, "diag", {
    enumerable: true,
    get: function() {
      return diagApiModule.diag;
    }
  });

  // Import metrics API
  var metricsApiModule = ULe();
  Object.defineProperty(moduleExports, "metrics", {
    enumerable: true,
    get: function() {
      return metricsApiModule.metrics;
    }
  });

  // Import propagation API
  var propagationApiModule = nMe();
  Object.defineProperty(moduleExports, "propagation", {
    enumerable: true,
    get: function() {
      return propagationApiModule.propagation;
    }
  });

  // Import trace API
  var traceApiModule = lMe();
  Object.defineProperty(moduleExports, "trace", {
    enumerable: true,
    get: function() {
      return traceApiModule.trace;
    }
  });

  // Export default object with main API components
  moduleExports.default = {
    context: contextApiModule.context,
    diag: diagApiModule.diag,
    metrics: metricsApiModule.metrics,
    propagation: propagationApiModule.propagation,
    trace: traceApiModule.trace
  };

  return moduleExports;
});
