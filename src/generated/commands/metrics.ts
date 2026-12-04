// AUTO-GENERATED — do not edit manually. Run `pnpm turbo run generate` to regenerate.

import { Command, Option } from 'commander';

import {
  assertNoOtherFlags,
  assertRequiredFields,
  createDataPlaneClient,
  handleSchemaIntrospection,
  parseJson,
  parseNumber,
  readRequestFile,
} from '../../utils.js';

export function metricsCommand(): Command {
  const cmd = new Command('metrics').description('Metrics commands');

  cmd
    .command('list')
    .description('List all metrics')
    .option(
      '--project-id <value>',
      'The unique identifier of the project whose metrics are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--type <value>', 'Filter by metric type')
    .option('--id <value>', 'Filter by specific metric ID')
    .option(
      '--show-file-schema',
      'Print the JSON Schema for the request body (the shape --filename accepts) and exit. Cannot be combined with other command-specific flags.',
    )
    .option(
      '--show-argument-schema <flag-name>',
      'Print the JSON Schema for one argument. Pass the kebab flag name without the leading "--" (e.g. "dataset-id", not "--dataset-id"). Cannot be combined with other command-specific flags.',
    )
    .option(
      '-f, --filename <path>',
      'Read all arguments from a JSON-C or YAML file (.json/.jsonc/.yaml/.yml). Cannot be combined with other command-specific flags.',
    )
    .action(async (opts: Record<string, unknown>, command: Command) => {
      const FIELD_FLAG_PAIRS = [
        ['--project-id', 'projectId'],
        ['--type', 'type'],
        ['--id', 'id'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project whose metrics are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "type": {
      "type": "string",
      "description": "Filter by metric type"
    },
    "id": {
      "type": "string",
      "description": "Filter by specific metric ID"
    }
  },
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        type: 'type',
        id: 'id',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createDataPlaneClient(command);
      let request: Parameters<typeof client.metrics.list>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.metrics.list>[0];
      } else {
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          ...(opts.type !== undefined && { type: opts.type }),
          ...(opts.id !== undefined && { id: opts.id }),
        } as Parameters<typeof client.metrics.list>[0];
      }
      const result = await client.metrics.list(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('create')
    .description('Create a new metric')
    .option('--name <value>', 'name (required)')
    .addOption(
      new Option('--type <value>', 'type (required)').choices([
        'PYTHON',
        'LLM',
        'HUMAN',
        'COMPOSITE',
      ]),
    )
    .option('--criteria <value>', 'criteria (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--description <value>', 'description')
    .addOption(
      new Option('--return-type <value>', 'return_type').choices([
        'float',
        'boolean',
        'string',
        'categorical',
      ]),
    )
    .option('--enabled-in-prod', 'enabled_in_prod')
    .option('--no-enabled-in-prod', 'enabled_in_prod')
    .option('--sampling-percentage <value>', 'sampling_percentage')
    .option('--model-provider <value>', 'model_provider')
    .option('--model-name <value>', 'model_name')
    .option('--scale <value>', 'scale')
    .option('--threshold <json>', 'threshold')
    .option('--categories <json>', 'categories')
    .option(
      '--needs-ground-truth',
      '(deprecated) Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.',
    )
    .option(
      '--no-needs-ground-truth',
      '(deprecated) Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.',
    )
    .option(
      '--child-metrics <json>',
      '(deprecated) Deprecated and ignored. Composite metrics are no longer supported.',
    )
    .option('--filters <json>', 'filters')
    .option(
      '--show-file-schema',
      'Print the JSON Schema for the request body (the shape --filename accepts) and exit. Cannot be combined with other command-specific flags.',
    )
    .option(
      '--show-argument-schema <flag-name>',
      'Print the JSON Schema for one argument. Pass the kebab flag name without the leading "--" (e.g. "dataset-id", not "--dataset-id"). Cannot be combined with other command-specific flags.',
    )
    .option(
      '-f, --filename <path>',
      'Read all arguments from a JSON-C or YAML file (.json/.jsonc/.yaml/.yml). Cannot be combined with other command-specific flags.',
    )
    .action(async (opts: Record<string, unknown>, command: Command) => {
      const FIELD_FLAG_PAIRS = [
        ['--project-id', 'projectId'],
        ['--name', 'name'],
        ['--type', 'type'],
        ['--criteria', 'criteria'],
        ['--description', 'description'],
        ['--return-type', 'returnType'],
        ['--enabled-in-prod', 'enabledInProd'],
        ['--no-enabled-in-prod', 'enabledInProd'],
        ['--sampling-percentage', 'samplingPercentage'],
        ['--model-provider', 'modelProvider'],
        ['--model-name', 'modelName'],
        ['--scale', 'scale'],
        ['--threshold', 'threshold'],
        ['--categories', 'categories'],
        ['--needs-ground-truth', 'needsGroundTruth'],
        ['--no-needs-ground-truth', 'needsGroundTruth'],
        ['--child-metrics', 'childMetrics'],
        ['--filters', 'filters'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "name": {
      "type": "string"
    },
    "type": {
      "type": "string",
      "enum": [
        "PYTHON",
        "LLM",
        "HUMAN",
        "COMPOSITE"
      ]
    },
    "criteria": {
      "type": "string"
    },
    "description": {
      "type": "string",
      "default": true
    },
    "return_type": {
      "type": "string",
      "enum": [
        "float",
        "boolean",
        "string",
        "categorical"
      ],
      "default": "float"
    },
    "enabled_in_prod": {
      "type": "boolean",
      "default": false
    },
    "sampling_percentage": {
      "type": "number",
      "default": 10
    },
    "model_provider": {
      "type": [
        "string",
        "null"
      ]
    },
    "model_name": {
      "type": [
        "string",
        "null"
      ]
    },
    "scale": {
      "type": [
        "number",
        "null"
      ]
    },
    "threshold": {
      "anyOf": [
        {
          "type": "object",
          "properties": {
            "min": {
              "type": "number"
            },
            "max": {
              "type": "number"
            },
            "pass_when": {
              "type": [
                "boolean",
                "number"
              ]
            },
            "passing_categories": {
              "type": "array",
              "items": {
                "type": "string"
              }
            }
          },
          "additionalProperties": false
        },
        {
          "type": "null"
        }
      ]
    },
    "categories": {
      "anyOf": [
        {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "category": {
                "type": "string"
              },
              "score": {
                "type": [
                  "number",
                  "null"
                ]
              }
            },
            "required": [
              "category",
              "score"
            ],
            "additionalProperties": false
          }
        },
        {
          "type": "null"
        }
      ]
    },
    "needs_ground_truth": {
      "type": "boolean",
      "deprecated": true,
      "description": "Deprecated and ignored. Ground-truth use is inferred from the evaluator definition."
    },
    "child_metrics": {
      "anyOf": [
        {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string"
              },
              "name": {
                "type": "string"
              },
              "weight": {
                "type": "number"
              },
              "scale": {
                "type": [
                  "number",
                  "null"
                ]
              }
            },
            "required": [
              "name",
              "weight"
            ],
            "additionalProperties": false
          }
        },
        {
          "type": "null"
        }
      ],
      "deprecated": true,
      "description": "Deprecated and ignored. Composite metrics are no longer supported."
    },
    "filters": {
      "type": "object",
      "properties": {
        "filterArray": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "field": {
                "type": "string"
              },
              "operator": {
                "type": "string",
                "enum": [
                  "exists",
                  "not exists",
                  "is",
                  "is not",
                  "contains",
                  "not contains",
                  "greater than",
                  "less than",
                  "after",
                  "before"
                ]
              },
              "value": {
                "type": [
                  "string",
                  "number",
                  "boolean",
                  "null"
                ]
              },
              "type": {
                "type": "string",
                "enum": [
                  "string",
                  "number",
                  "boolean",
                  "datetime"
                ]
              }
            },
            "required": [
              "field",
              "operator",
              "value",
              "type"
            ],
            "additionalProperties": false
          }
        }
      },
      "required": [
        "filterArray"
      ],
      "additionalProperties": false,
      "default": {
        "filterArray": []
      }
    }
  },
  "required": [
    "name",
    "type",
    "criteria"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        name: 'name',
        type: 'type',
        criteria: 'criteria',
        description: 'description',
        'return-type': 'return_type',
        'enabled-in-prod': 'enabled_in_prod',
        'sampling-percentage': 'sampling_percentage',
        'model-provider': 'model_provider',
        'model-name': 'model_name',
        scale: 'scale',
        threshold: 'threshold',
        categories: 'categories',
        'needs-ground-truth': 'needs_ground_truth',
        'child-metrics': 'child_metrics',
        filters: 'filters',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      if (opts.filename === undefined) {
        if (opts.needsGroundTruth !== undefined) {
          console.warn(
            'Warning: option "--needs-ground-truth" is deprecated and will be removed in the next major version.',
          );
        }
        if (opts.childMetrics !== undefined) {
          console.warn(
            'Warning: option "--child-metrics" is deprecated and will be removed in the next major version.',
          );
        }
      }
      const client = createDataPlaneClient(command);
      let request: Parameters<typeof client.metrics.create>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.metrics.create>[0];
      } else {
        assertRequiredFields(opts, [
          ['--name', 'name'],
          ['--type', 'type'],
          ['--criteria', 'criteria'],
        ]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          name: opts.name,
          type: opts.type,
          criteria: opts.criteria,
          ...(opts.description !== undefined && { description: opts.description }),
          ...(opts.returnType !== undefined && { return_type: opts.returnType }),
          ...(opts.enabledInProd !== undefined && { enabled_in_prod: opts.enabledInProd }),
          ...(opts.samplingPercentage !== undefined && {
            sampling_percentage: parseNumber(opts.samplingPercentage),
          }),
          ...(opts.modelProvider !== undefined && { model_provider: opts.modelProvider }),
          ...(opts.modelName !== undefined && { model_name: opts.modelName }),
          ...(opts.scale !== undefined && { scale: parseNumber(opts.scale) }),
          ...(opts.threshold !== undefined && { threshold: parseJson(opts.threshold) }),
          ...(opts.categories !== undefined && { categories: parseJson(opts.categories) }),
          ...(opts.needsGroundTruth !== undefined && { needs_ground_truth: opts.needsGroundTruth }),
          ...(opts.childMetrics !== undefined && { child_metrics: parseJson(opts.childMetrics) }),
          ...(opts.filters !== undefined && { filters: parseJson(opts.filters) }),
        } as Parameters<typeof client.metrics.create>[0];
      }
      const result = await client.metrics.create(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('update')
    .description('Update an existing metric')
    .option('--metric-id <value>', 'The unique identifier of the metric to update (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--name <value>', 'name')
    .addOption(
      new Option('--type <value>', 'type').choices(['PYTHON', 'LLM', 'HUMAN', 'COMPOSITE']),
    )
    .option('--criteria <value>', 'criteria')
    .option('--description <value>', 'description')
    .addOption(
      new Option('--return-type <value>', 'return_type').choices([
        'float',
        'boolean',
        'string',
        'categorical',
      ]),
    )
    .option('--enabled-in-prod', 'enabled_in_prod')
    .option('--no-enabled-in-prod', 'enabled_in_prod')
    .option('--sampling-percentage <value>', 'sampling_percentage')
    .option('--model-provider <value>', 'model_provider')
    .option('--model-name <value>', 'model_name')
    .option('--scale <value>', 'scale')
    .option('--threshold <json>', 'threshold')
    .option('--categories <json>', 'categories')
    .option(
      '--needs-ground-truth',
      '(deprecated) Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.',
    )
    .option(
      '--no-needs-ground-truth',
      '(deprecated) Deprecated and ignored. Ground-truth use is inferred from the evaluator definition.',
    )
    .option(
      '--child-metrics <json>',
      '(deprecated) Deprecated and ignored. Composite metrics are no longer supported.',
    )
    .option('--filters <json>', 'filters')
    .option(
      '--show-file-schema',
      'Print the JSON Schema for the request body (the shape --filename accepts) and exit. Cannot be combined with other command-specific flags.',
    )
    .option(
      '--show-argument-schema <flag-name>',
      'Print the JSON Schema for one argument. Pass the kebab flag name without the leading "--" (e.g. "dataset-id", not "--dataset-id"). Cannot be combined with other command-specific flags.',
    )
    .option(
      '-f, --filename <path>',
      'Read all arguments from a JSON-C or YAML file (.json/.jsonc/.yaml/.yml). Cannot be combined with other command-specific flags.',
    )
    .action(async (opts: Record<string, unknown>, command: Command) => {
      const FIELD_FLAG_PAIRS = [
        ['--project-id', 'projectId'],
        ['--metric-id', 'metricId'],
        ['--name', 'name'],
        ['--type', 'type'],
        ['--criteria', 'criteria'],
        ['--description', 'description'],
        ['--return-type', 'returnType'],
        ['--enabled-in-prod', 'enabledInProd'],
        ['--no-enabled-in-prod', 'enabledInProd'],
        ['--sampling-percentage', 'samplingPercentage'],
        ['--model-provider', 'modelProvider'],
        ['--model-name', 'modelName'],
        ['--scale', 'scale'],
        ['--threshold', 'threshold'],
        ['--categories', 'categories'],
        ['--needs-ground-truth', 'needsGroundTruth'],
        ['--no-needs-ground-truth', 'needsGroundTruth'],
        ['--child-metrics', 'childMetrics'],
        ['--filters', 'filters'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "metric_id": {
      "type": "string",
      "description": "The unique identifier of the metric to update"
    },
    "name": {
      "type": "string"
    },
    "type": {
      "type": "string",
      "enum": [
        "PYTHON",
        "LLM",
        "HUMAN",
        "COMPOSITE"
      ]
    },
    "criteria": {
      "type": "string"
    },
    "description": {
      "type": [
        "string",
        "null"
      ]
    },
    "return_type": {
      "type": "string",
      "enum": [
        "float",
        "boolean",
        "string",
        "categorical"
      ]
    },
    "enabled_in_prod": {
      "type": "boolean"
    },
    "sampling_percentage": {
      "type": "number"
    },
    "model_provider": {
      "type": [
        "string",
        "null"
      ]
    },
    "model_name": {
      "type": [
        "string",
        "null"
      ]
    },
    "scale": {
      "type": [
        "number",
        "null"
      ]
    },
    "threshold": {
      "type": "object",
      "properties": {
        "min": {
          "type": "number"
        },
        "max": {
          "type": "number"
        },
        "pass_when": {
          "type": [
            "boolean",
            "number"
          ]
        },
        "passing_categories": {
          "type": "array",
          "items": {
            "type": "string"
          }
        }
      },
      "additionalProperties": false
    },
    "categories": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "category": {
            "type": "string"
          },
          "score": {
            "type": [
              "number",
              "null"
            ]
          }
        },
        "required": [
          "category",
          "score"
        ],
        "additionalProperties": false
      }
    },
    "needs_ground_truth": {
      "type": "boolean",
      "deprecated": true,
      "description": "Deprecated and ignored. Ground-truth use is inferred from the evaluator definition."
    },
    "child_metrics": {
      "anyOf": [
        {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "id": {
                "type": "string"
              },
              "name": {
                "type": "string"
              },
              "weight": {
                "type": "number"
              },
              "scale": {
                "type": [
                  "number",
                  "null"
                ]
              }
            },
            "required": [
              "name",
              "weight"
            ],
            "additionalProperties": false
          }
        },
        {
          "type": "null"
        }
      ],
      "deprecated": true,
      "description": "Deprecated and ignored. Composite metrics are no longer supported."
    },
    "filters": {
      "type": "object",
      "properties": {
        "filterArray": {
          "type": "array",
          "items": {
            "type": "object",
            "properties": {
              "field": {
                "type": "string"
              },
              "operator": {
                "type": "string",
                "enum": [
                  "exists",
                  "not exists",
                  "is",
                  "is not",
                  "contains",
                  "not contains",
                  "greater than",
                  "less than",
                  "after",
                  "before"
                ]
              },
              "value": {
                "type": [
                  "string",
                  "number",
                  "boolean",
                  "null"
                ]
              },
              "type": {
                "type": "string",
                "enum": [
                  "string",
                  "number",
                  "boolean",
                  "datetime"
                ]
              }
            },
            "required": [
              "field",
              "operator",
              "value",
              "type"
            ],
            "additionalProperties": false
          }
        }
      },
      "required": [
        "filterArray"
      ],
      "additionalProperties": false
    }
  },
  "required": [
    "metric_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'metric-id': 'metric_id',
        name: 'name',
        type: 'type',
        criteria: 'criteria',
        description: 'description',
        'return-type': 'return_type',
        'enabled-in-prod': 'enabled_in_prod',
        'sampling-percentage': 'sampling_percentage',
        'model-provider': 'model_provider',
        'model-name': 'model_name',
        scale: 'scale',
        threshold: 'threshold',
        categories: 'categories',
        'needs-ground-truth': 'needs_ground_truth',
        'child-metrics': 'child_metrics',
        filters: 'filters',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      if (opts.filename === undefined) {
        if (opts.needsGroundTruth !== undefined) {
          console.warn(
            'Warning: option "--needs-ground-truth" is deprecated and will be removed in the next major version.',
          );
        }
        if (opts.childMetrics !== undefined) {
          console.warn(
            'Warning: option "--child-metrics" is deprecated and will be removed in the next major version.',
          );
        }
      }
      const client = createDataPlaneClient(command);
      let request: Parameters<typeof client.metrics.update>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.metrics.update>[0];
      } else {
        assertRequiredFields(opts, [['--metric-id', 'metricId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          metric_id: opts.metricId,
          ...(opts.name !== undefined && { name: opts.name }),
          ...(opts.type !== undefined && { type: opts.type }),
          ...(opts.criteria !== undefined && { criteria: opts.criteria }),
          ...(opts.description !== undefined && { description: opts.description }),
          ...(opts.returnType !== undefined && { return_type: opts.returnType }),
          ...(opts.enabledInProd !== undefined && { enabled_in_prod: opts.enabledInProd }),
          ...(opts.samplingPercentage !== undefined && {
            sampling_percentage: parseNumber(opts.samplingPercentage),
          }),
          ...(opts.modelProvider !== undefined && { model_provider: opts.modelProvider }),
          ...(opts.modelName !== undefined && { model_name: opts.modelName }),
          ...(opts.scale !== undefined && { scale: parseNumber(opts.scale) }),
          ...(opts.threshold !== undefined && { threshold: parseJson(opts.threshold) }),
          ...(opts.categories !== undefined && { categories: parseJson(opts.categories) }),
          ...(opts.needsGroundTruth !== undefined && { needs_ground_truth: opts.needsGroundTruth }),
          ...(opts.childMetrics !== undefined && { child_metrics: parseJson(opts.childMetrics) }),
          ...(opts.filters !== undefined && { filters: parseJson(opts.filters) }),
        } as Parameters<typeof client.metrics.update>[0];
      }
      const result = await client.metrics.update(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('delete')
    .description('Delete a metric')
    .option('--metric-id <value>', 'The unique identifier of the metric to delete (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option(
      '--show-file-schema',
      'Print the JSON Schema for the request body (the shape --filename accepts) and exit. Cannot be combined with other command-specific flags.',
    )
    .option(
      '--show-argument-schema <flag-name>',
      'Print the JSON Schema for one argument. Pass the kebab flag name without the leading "--" (e.g. "dataset-id", not "--dataset-id"). Cannot be combined with other command-specific flags.',
    )
    .option(
      '-f, --filename <path>',
      'Read all arguments from a JSON-C or YAML file (.json/.jsonc/.yaml/.yml). Cannot be combined with other command-specific flags.',
    )
    .action(async (opts: Record<string, unknown>, command: Command) => {
      const FIELD_FLAG_PAIRS = [
        ['--project-id', 'projectId'],
        ['--metric-id', 'metricId'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "metric_id": {
      "type": "string",
      "description": "The unique identifier of the metric to delete"
    }
  },
  "required": [
    "metric_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'metric-id': 'metric_id',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createDataPlaneClient(command);
      let request: Parameters<typeof client.metrics.delete>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.metrics.delete>[0];
      } else {
        assertRequiredFields(opts, [['--metric-id', 'metricId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          metric_id: opts.metricId,
        } as Parameters<typeof client.metrics.delete>[0];
      }
      const result = await client.metrics.delete(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('run')
    .description('Run a metric evaluation')
    .option('--metric <json>', 'metric (required)')
    .option('--event <json>', 'event (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project whose workspace runs the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option(
      '--show-file-schema',
      'Print the JSON Schema for the request body (the shape --filename accepts) and exit. Cannot be combined with other command-specific flags.',
    )
    .option(
      '--show-argument-schema <flag-name>',
      'Print the JSON Schema for one argument. Pass the kebab flag name without the leading "--" (e.g. "dataset-id", not "--dataset-id"). Cannot be combined with other command-specific flags.',
    )
    .option(
      '-f, --filename <path>',
      'Read all arguments from a JSON-C or YAML file (.json/.jsonc/.yaml/.yml). Cannot be combined with other command-specific flags.',
    )
    .action(async (opts: Record<string, unknown>, command: Command) => {
      const FIELD_FLAG_PAIRS = [
        ['--project-id', 'projectId'],
        ['--metric', 'metric'],
        ['--event', 'event'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project whose workspace runs the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "metric": {
      "type": "object",
      "properties": {
        "name": {
          "type": "string"
        },
        "type": {
          "type": "string",
          "enum": [
            "LLM",
            "PYTHON"
          ]
        },
        "criteria": {
          "type": "string"
        },
        "description": {
          "type": "string",
          "default": true
        },
        "return_type": {
          "type": "string",
          "enum": [
            "float",
            "boolean",
            "string",
            "categorical"
          ],
          "default": "float"
        },
        "enabled_in_prod": {
          "type": "boolean",
          "default": false
        },
        "sampling_percentage": {
          "type": "number",
          "default": 10
        },
        "model_provider": {
          "type": [
            "string",
            "null"
          ]
        },
        "model_name": {
          "type": [
            "string",
            "null"
          ]
        },
        "scale": {
          "type": [
            "number",
            "null"
          ]
        },
        "threshold": {
          "anyOf": [
            {
              "type": "object",
              "properties": {
                "min": {
                  "type": "number"
                },
                "max": {
                  "type": "number"
                },
                "pass_when": {
                  "type": [
                    "boolean",
                    "number"
                  ]
                },
                "passing_categories": {
                  "type": "array",
                  "items": {
                    "type": "string"
                  }
                }
              },
              "additionalProperties": false
            },
            {
              "type": "null"
            }
          ]
        },
        "categories": {
          "anyOf": [
            {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "category": {
                    "type": "string"
                  },
                  "score": {
                    "type": [
                      "number",
                      "null"
                    ]
                  }
                },
                "required": [
                  "category",
                  "score"
                ],
                "additionalProperties": false
              }
            },
            {
              "type": "null"
            }
          ]
        },
        "needs_ground_truth": {
          "type": "boolean",
          "deprecated": true,
          "description": "Deprecated and ignored. Ground-truth use is inferred from the evaluator definition."
        },
        "child_metrics": {
          "anyOf": [
            {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "id": {
                    "type": "string"
                  },
                  "name": {
                    "type": "string"
                  },
                  "weight": {
                    "type": "number"
                  },
                  "scale": {
                    "type": [
                      "number",
                      "null"
                    ]
                  }
                },
                "required": [
                  "name",
                  "weight"
                ],
                "additionalProperties": false
              }
            },
            {
              "type": "null"
            }
          ],
          "deprecated": true,
          "description": "Deprecated and ignored. Composite metrics are no longer supported."
        },
        "filters": {
          "type": "object",
          "properties": {
            "filterArray": {
              "type": "array",
              "items": {
                "type": "object",
                "properties": {
                  "field": {
                    "type": "string"
                  },
                  "operator": {
                    "type": "string",
                    "enum": [
                      "exists",
                      "not exists",
                      "is",
                      "is not",
                      "contains",
                      "not contains",
                      "greater than",
                      "less than",
                      "after",
                      "before"
                    ]
                  },
                  "value": {
                    "type": [
                      "string",
                      "number",
                      "boolean",
                      "null"
                    ]
                  },
                  "type": {
                    "type": "string",
                    "enum": [
                      "string",
                      "number",
                      "boolean",
                      "datetime"
                    ]
                  }
                },
                "required": [
                  "field",
                  "operator",
                  "value",
                  "type"
                ],
                "additionalProperties": false
              }
            }
          },
          "required": [
            "filterArray"
          ],
          "additionalProperties": false,
          "default": {
            "filterArray": []
          }
        }
      },
      "required": [
        "name",
        "type",
        "criteria"
      ],
      "additionalProperties": false
    },
    "event": {
      "type": "object",
      "properties": {
        "event_type": {
          "type": "string"
        },
        "event_name": {
          "type": "string"
        },
        "inputs": {
          "type": "object",
          "additionalProperties": {}
        },
        "outputs": {
          "type": "object",
          "additionalProperties": {}
        },
        "workspace_id": {
          "type": "string",
          "deprecated": true,
          "description": "Deprecated: ignored. The metric runs with the provider credentials of the workspace that contains the request’s project."
        },
        "feedback": {
          "type": "object",
          "properties": {
            "ground_truth": {}
          }
        }
      }
    }
  },
  "required": [
    "metric",
    "event"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        metric: 'metric',
        event: 'event',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createDataPlaneClient(command);
      let request: Parameters<typeof client.metrics.run>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.metrics.run>[0];
      } else {
        assertRequiredFields(opts, [
          ['--metric', 'metric'],
          ['--event', 'event'],
        ]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          metric: parseJson(opts.metric),
          event: parseJson(opts.event),
        } as Parameters<typeof client.metrics.run>[0];
      }
      const result = await client.metrics.run(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd.action(() => {
    if (!process.argv.includes('--help') && !process.argv.includes('-h')) {
      console.error('Error: subcommand is required\n');
    }
    cmd.help();
  });

  return cmd;
}
