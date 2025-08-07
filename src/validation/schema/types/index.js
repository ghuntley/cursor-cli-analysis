/**
 * Validation Type Definitions
 */

export const ValidationTypes = {
  STRING: 'string',
  NUMBER: 'number',
  BOOLEAN: 'boolean',
  OBJECT: 'object',
  ARRAY: 'array',
  NULL: 'null',
  UNDEFINED: 'undefined'
};

export const SchemaTypes = {
  JSON_SCHEMA: 'json-schema',
  OPENAPI: 'openapi',
  GRAPHQL: 'graphql',
  XML_SCHEMA: 'xml-schema',
  YAML_SCHEMA: 'yaml-schema'
};

export const ValidationModes = {
  STRICT: 'strict',
  LOOSE: 'loose',
  COERCE: 'coerce'
};

export interface ValidationResult {
  valid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
  data?: any;
}

export interface ValidationError {
  path: string;
  message: string;
  code: string;
  value?: any;
}

export interface ValidationWarning {
  path: string;
  message: string;
  code: string;
}

export interface SchemaDefinition {
  type: string;
  properties?: Record<string, any>;
  required?: string[];
  additionalProperties?: boolean;
}

export default {
  ValidationTypes,
  SchemaTypes,
  ValidationModes
};
