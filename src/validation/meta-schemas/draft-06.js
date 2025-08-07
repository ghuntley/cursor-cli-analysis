var rcn = he((bea, icn) => {
  var acn = HFe();
  icn.exports = {
    $id: "https://github.com/ajv-validator/ajv/blob/master/lib/definition_schema.js",
    definitions: {
      simpleTypes: acn.definitions.simpleTypes
    },
    type: "object",
    dependencies: {
      schema: ["validate"],
      $data: ["validate"],
      statements: ["inline"],
      valid: {
        not: {
          required: ["macro"]
        }
      }
    },
    properties: {
      type: acn.properties.type,
      schema: {
        type: "boolean"
      },
      statements: {
        type: "boolean"
      },
      dependencies: {
        type: "array",
        items: {
          type: "string"
        }
      },
      metaSchema: {
        type: "object"
      },
      modifying: {
        type: "boolean"
      },
      valid: {
        type: "boolean"
      },
      $data: {
        type: "boolean"
      },
      async: {
        type: "boolean"
      },
      errors: {
        anyOf: [{
          type: "boolean"
        }, {
          const: "full"
        }]
      }
    }
  };
});
