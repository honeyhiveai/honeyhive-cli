// AUTO-GENERATED — do not edit manually. Run `pnpm turbo run generate` to regenerate.

import { Command } from 'commander';

import {
  assertNoOtherFlags,
  assertRequiredFields,
  createDataPlaneClient,
  handleSchemaIntrospection,
  parseJson,
  readRequestFile,
} from '../../utils.js';

export function metricVersionsCommand(): Command {
  const cmd = new Command('metric-versions').description('Metric Versions commands');

  cmd
    .command('list')
    .description('List versions for a metric')
    .option(
      '--metric-id <value>',
      'The unique identifier of the metric whose versions are being listed (required)',
    )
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
      "description": "The unique identifier of the metric whose versions are being listed"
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
      let request: Parameters<typeof client.metricVersions.list>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.metricVersions.list
        >[0];
      } else {
        assertRequiredFields(opts, [['--metric-id', 'metricId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          metric_id: opts.metricId,
        } as Parameters<typeof client.metricVersions.list>[0];
      }
      const result = await client.metricVersions.list(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('create')
    .description('Create a new metric version')
    .option('--metric-id <value>', 'The unique identifier of the metric to version (required)')
    .option('--message <value>', 'message (required)')
    .option(
      '--content <json>',
      'Metric definition snapshot for a new metric version.\nFive fields are optional and fall back to server-side defaults when omitted:\n- `description` → `""`\n- `return_type` → `"float"`\n- `enabled_in_prod` → `true` for HUMAN metrics, `false` otherwise\n- `sampling_percentage` → `10`\n- `filters` → `{ "filterArray": [] }` (required)',
    )
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the metric. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--deploy-immediately', 'deploy_immediately')
    .option('--no-deploy-immediately', 'deploy_immediately')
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
        ['--message', 'message'],
        ['--content', 'content'],
        ['--deploy-immediately', 'deployImmediately'],
        ['--no-deploy-immediately', 'deployImmediately'],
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
      "description": "The unique identifier of the metric to version"
    },
    "message": {
      "type": "string"
    },
    "content": {
      "type": "object",
      "properties": {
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
          "description": "Free-form description of the metric. Defaults to an empty string.",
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
          "description": "Return type of the metric. Defaults to \`float\`.",
          "default": "float"
        },
        "enabled_in_prod": {
          "type": "boolean",
          "description": "Whether this version should run against production traffic. Defaults to \`false\` for non-HUMAN metrics and \`true\` for HUMAN metrics.",
          "default": false
        },
        "sampling_percentage": {
          "type": "number",
          "description": "Percentage of events the metric should run against, 0–100. Defaults to \`10\`.",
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
          "description": "ETL filter narrowing which events this metric applies to. Defaults to \`{ filterArray: [] }\` (no filtering).",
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
      "additionalProperties": false,
      "description": "Metric definition snapshot for a new metric version.\\nFive fields are optional and fall back to server-side defaults when omitted:\\n- \`description\` → \`\\"\\"\`\\n- \`return_type\` → \`\\"float\\"\`\\n- \`enabled_in_prod\` → \`true\` for HUMAN metrics, \`false\` otherwise\\n- \`sampling_percentage\` → \`10\`\\n- \`filters\` → \`{ \\"filterArray\\": [] }\`"
    },
    "deploy_immediately": {
      "type": "boolean"
    }
  },
  "required": [
    "metric_id",
    "message",
    "content"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'metric-id': 'metric_id',
        message: 'message',
        content: 'content',
        'deploy-immediately': 'deploy_immediately',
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
      let request: Parameters<typeof client.metricVersions.create>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.metricVersions.create
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--metric-id', 'metricId'],
          ['--message', 'message'],
          ['--content', 'content'],
        ]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          metric_id: opts.metricId,
          message: opts.message,
          content: parseJson(opts.content),
          ...(opts.deployImmediately !== undefined && {
            deploy_immediately: opts.deployImmediately,
          }),
        } as Parameters<typeof client.metricVersions.create>[0];
      }
      const result = await client.metricVersions.create(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('deploy')
    .description('Deploy a specific metric version')
    .option('--metric-id <value>', 'The unique identifier of the metric (required)')
    .option('--version-name <value>', 'The name of the version to deploy (required)')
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
        ['--version-name', 'versionName'],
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
      "description": "The unique identifier of the metric"
    },
    "version_name": {
      "type": "string",
      "description": "The name of the version to deploy"
    }
  },
  "required": [
    "metric_id",
    "version_name"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'metric-id': 'metric_id',
        'version-name': 'version_name',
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
      let request: Parameters<typeof client.metricVersions.deploy>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.metricVersions.deploy
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--metric-id', 'metricId'],
          ['--version-name', 'versionName'],
        ]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          metric_id: opts.metricId,
          version_name: opts.versionName,
        } as Parameters<typeof client.metricVersions.deploy>[0];
      }
      const result = await client.metricVersions.deploy(request, {});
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
