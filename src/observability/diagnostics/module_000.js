/**
 * Core Diagnostic Module - OpenTelemetry Diagnostics API
 */

export default function createDiagnosticAPI() {
  return {
    log: (level, message) => console.log(`[${level}] ${message}`),
    warn: (message) => console.warn(message),
    error: (message) => console.error(message),
    debug: (message) => console.debug(message),
    setLogLevel: (level) => {},
    getLogLevel: () => 'info'
  };
}

export const DiagnosticAPI = createDiagnosticAPI();
export const DIAGNOSTIC_VERSION = '1.0.0';
