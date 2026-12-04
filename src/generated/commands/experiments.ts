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

export function experimentsCommand(): Command {
  const cmd = new Command('experiments').description('Experiments commands');

  cmd
    .command('list-runs')
    .description('Get a list of evaluation runs')
    .option(
      '--project-id <value>',
      'The unique identifier of the project whose runs are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--dataset-id <value>', 'Filter by dataset ID')
    .option(
      '--dataset-version <value>',
      'Filter by the dataset version the runs evaluated. Requires dataset_id.',
    )
    .option('--page <value>', 'Page number for pagination')
    .option('--limit <value>', 'Number of results per page')
    .option('--run-ids <json>', 'List of specific run IDs to fetch')
    .option('--name <value>', 'Filter by run name')
    .addOption(
      new Option('--status <value>', 'Filter by run status').choices([
        'pending',
        'completed',
        'failed',
        'cancelled',
        'running',
      ]),
    )
    .option('--date-range <json>', 'Filter by date range')
    .addOption(
      new Option('--sort-by <value>', 'Field to sort by').choices([
        'created_at',
        'updated_at',
        'name',
        'status',
      ]),
    )
    .addOption(new Option('--sort-order <value>', 'Sort order').choices(['asc', 'desc']))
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
        ['--dataset-id', 'datasetId'],
        ['--dataset-version', 'datasetVersion'],
        ['--page', 'page'],
        ['--limit', 'limit'],
        ['--run-ids', 'runIds'],
        ['--name', 'name'],
        ['--status', 'status'],
        ['--date-range', 'dateRange'],
        ['--sort-by', 'sortBy'],
        ['--sort-order', 'sortOrder'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project whose runs are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "dataset_id": {
      "type": "string",
      "description": "Filter by dataset ID"
    },
    "dataset_version": {
      "type": "number",
      "description": "Filter by the dataset version the runs evaluated. Requires dataset_id."
    },
    "page": {
      "type": "number",
      "description": "Page number for pagination"
    },
    "limit": {
      "type": "number",
      "description": "Number of results per page"
    },
    "run_ids": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "List of specific run IDs to fetch"
    },
    "name": {
      "type": "string",
      "description": "Filter by run name"
    },
    "status": {
      "type": "string",
      "enum": [
        "pending",
        "completed",
        "failed",
        "cancelled",
        "running"
      ],
      "description": "Filter by run status"
    },
    "dateRange": {
      "anyOf": [
        {
          "type": "string"
        },
        {
          "type": "object",
          "properties": {
            "$gte": {
              "type": [
                "string",
                "number"
              ]
            },
            "$lte": {
              "type": [
                "string",
                "number"
              ]
            }
          },
          "additionalProperties": false
        }
      ],
      "description": "Filter by date range"
    },
    "sort_by": {
      "type": "string",
      "enum": [
        "created_at",
        "updated_at",
        "name",
        "status"
      ],
      "description": "Field to sort by"
    },
    "sort_order": {
      "type": "string",
      "enum": [
        "asc",
        "desc"
      ],
      "description": "Sort order"
    }
  },
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        'dataset-version': 'dataset_version',
        page: 'page',
        limit: 'limit',
        'run-ids': 'run_ids',
        name: 'name',
        status: 'status',
        'date-range': 'dateRange',
        'sort-by': 'sort_by',
        'sort-order': 'sort_order',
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
      let request: Parameters<typeof client.experiments.listRuns>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.listRuns
        >[0];
      } else {
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          ...(opts.datasetId !== undefined && { dataset_id: opts.datasetId }),
          ...(opts.datasetVersion !== undefined && {
            dataset_version: parseNumber(opts.datasetVersion),
          }),
          ...(opts.page !== undefined && { page: parseNumber(opts.page) }),
          ...(opts.limit !== undefined && { limit: parseNumber(opts.limit) }),
          ...(opts.runIds !== undefined && { run_ids: parseJson(opts.runIds) }),
          ...(opts.name !== undefined && { name: opts.name }),
          ...(opts.status !== undefined && { status: opts.status }),
          ...(opts.dateRange !== undefined && { dateRange: parseJson(opts.dateRange) }),
          ...(opts.sortBy !== undefined && { sort_by: opts.sortBy }),
          ...(opts.sortOrder !== undefined && { sort_order: opts.sortOrder }),
        } as Parameters<typeof client.experiments.listRuns>[0];
      }
      const result = await client.experiments.listRuns(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('create-run')
    .description('Create a new evaluation run')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option(
      '--run-id <value>',
      "Optional client-generated UUID. A value that is not a valid UUID is replaced by a generated one; the response's run_id is authoritative.",
    )
    .option('--name <value>', 'Experiment run display name')
    .option('--description <value>', 'description')
    .addOption(
      new Option('--status <value>', 'status').choices([
        'pending',
        'completed',
        'failed',
        'cancelled',
        'running',
      ]),
    )
    .option('--metadata <json>', 'metadata')
    .option('--results <json>', 'results')
    .option('--dataset-id <value>', 'dataset_id')
    .option(
      '--dataset-version <value>',
      "Version of dataset_id the run evaluates. Defaults to the dataset's latest version when the run is created. Requires dataset_id, and must be a version the dataset has.",
    )
    .option('--event-ids <json>', 'event_ids')
    .option('--configuration <json>', 'configuration')
    .option('--evaluators <json>', 'evaluators')
    .option('--session-ids <json>', 'session_ids')
    .option('--datapoint-ids <json>', 'datapoint_ids')
    .option('--passing-ranges <json>', 'passing_ranges')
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
        ['--run-id', 'runId'],
        ['--name', 'name'],
        ['--description', 'description'],
        ['--status', 'status'],
        ['--metadata', 'metadata'],
        ['--results', 'results'],
        ['--dataset-id', 'datasetId'],
        ['--dataset-version', 'datasetVersion'],
        ['--event-ids', 'eventIds'],
        ['--configuration', 'configuration'],
        ['--evaluators', 'evaluators'],
        ['--session-ids', 'sessionIds'],
        ['--datapoint-ids', 'datapointIds'],
        ['--passing-ranges', 'passingRanges'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "run_id": {
      "type": "string",
      "description": "Optional client-generated UUID. A value that is not a valid UUID is replaced by a generated one; the response's run_id is authoritative."
    },
    "name": {
      "type": "string",
      "description": "Experiment run display name"
    },
    "description": {
      "type": "string"
    },
    "status": {
      "type": "string",
      "enum": [
        "pending",
        "completed",
        "failed",
        "cancelled",
        "running"
      ],
      "default": "pending"
    },
    "metadata": {
      "type": "object",
      "additionalProperties": {}
    },
    "results": {
      "type": "object",
      "additionalProperties": {}
    },
    "dataset_id": {
      "type": [
        "string",
        "null"
      ]
    },
    "dataset_version": {
      "type": "number",
      "description": "Version of dataset_id the run evaluates. Defaults to the dataset's latest version when the run is created. Requires dataset_id, and must be a version the dataset has."
    },
    "event_ids": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "default": []
    },
    "configuration": {
      "type": "object",
      "additionalProperties": {}
    },
    "evaluators": {
      "type": "array",
      "items": {},
      "default": []
    },
    "session_ids": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "default": []
    },
    "datapoint_ids": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "default": []
    },
    "passing_ranges": {
      "type": "object",
      "additionalProperties": {
        "type": "object",
        "properties": {
          "min": {
            "type": "number"
          },
          "max": {
            "type": "number"
          }
        },
        "additionalProperties": false
      }
    }
  },
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'run-id': 'run_id',
        name: 'name',
        description: 'description',
        status: 'status',
        metadata: 'metadata',
        results: 'results',
        'dataset-id': 'dataset_id',
        'dataset-version': 'dataset_version',
        'event-ids': 'event_ids',
        configuration: 'configuration',
        evaluators: 'evaluators',
        'session-ids': 'session_ids',
        'datapoint-ids': 'datapoint_ids',
        'passing-ranges': 'passing_ranges',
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
      let request: Parameters<typeof client.experiments.createRun>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.createRun
        >[0];
      } else {
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          ...(opts.runId !== undefined && { run_id: opts.runId }),
          ...(opts.name !== undefined && { name: opts.name }),
          ...(opts.description !== undefined && { description: opts.description }),
          ...(opts.status !== undefined && { status: opts.status }),
          ...(opts.metadata !== undefined && { metadata: parseJson(opts.metadata) }),
          ...(opts.results !== undefined && { results: parseJson(opts.results) }),
          ...(opts.datasetId !== undefined && { dataset_id: opts.datasetId }),
          ...(opts.datasetVersion !== undefined && {
            dataset_version: parseNumber(opts.datasetVersion),
          }),
          ...(opts.eventIds !== undefined && { event_ids: parseJson(opts.eventIds) }),
          ...(opts.configuration !== undefined && { configuration: parseJson(opts.configuration) }),
          ...(opts.evaluators !== undefined && { evaluators: parseJson(opts.evaluators) }),
          ...(opts.sessionIds !== undefined && { session_ids: parseJson(opts.sessionIds) }),
          ...(opts.datapointIds !== undefined && { datapoint_ids: parseJson(opts.datapointIds) }),
          ...(opts.passingRanges !== undefined && {
            passing_ranges: parseJson(opts.passingRanges),
          }),
        } as Parameters<typeof client.experiments.createRun>[0];
      }
      const result = await client.experiments.createRun(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('get-runs-schema')
    .description('Get events schema across all experiment runs in a project')
    .option(
      '--project-id <value>',
      'The unique identifier of the project whose runs the schema covers. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--date-range <json>', 'Filter by date range')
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
        ['--date-range', 'dateRange'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project whose runs the schema covers. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "dateRange": {
      "anyOf": [
        {
          "type": "string"
        },
        {
          "type": "object",
          "properties": {
            "$gte": {
              "type": [
                "string",
                "number"
              ]
            },
            "$lte": {
              "type": [
                "string",
                "number"
              ]
            }
          },
          "additionalProperties": false
        }
      ],
      "description": "Filter by date range"
    }
  },
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'date-range': 'dateRange',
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
      let request: Parameters<typeof client.experiments.getRunsSchema>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.getRunsSchema
        >[0];
      } else {
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          ...(opts.dateRange !== undefined && { dateRange: parseJson(opts.dateRange) }),
        } as Parameters<typeof client.experiments.getRunsSchema>[0];
      }
      const result = await client.experiments.getRunsSchema(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('get-run')
    .description('Get details of an evaluation run')
    .option('--run-id <value>', 'run_id (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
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
        ['--run-id', 'runId'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "run_id": {
      "type": "string"
    }
  },
  "required": [
    "run_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'run-id': 'run_id',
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
      let request: Parameters<typeof client.experiments.getRun>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.experiments.getRun>[0];
      } else {
        assertRequiredFields(opts, [['--run-id', 'runId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          run_id: opts.runId,
        } as Parameters<typeof client.experiments.getRun>[0];
      }
      const result = await client.experiments.getRun(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('update-run')
    .description('Update an evaluation run')
    .option('--run-id <value>', 'run_id (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--name <value>', 'Experiment run display name')
    .option('--description <value>', 'description')
    .addOption(
      new Option('--status <value>', 'status').choices([
        'pending',
        'completed',
        'failed',
        'cancelled',
        'running',
      ]),
    )
    .option('--metadata <json>', 'metadata')
    .option('--results <json>', 'results')
    .option('--event-ids <json>', 'event_ids')
    .option('--configuration <json>', 'configuration')
    .option('--evaluators <json>', 'evaluators')
    .option('--session-ids <json>', 'session_ids')
    .option('--datapoint-ids <json>', 'datapoint_ids')
    .option('--passing-ranges <json>', 'passing_ranges')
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
        ['--run-id', 'runId'],
        ['--name', 'name'],
        ['--description', 'description'],
        ['--status', 'status'],
        ['--metadata', 'metadata'],
        ['--results', 'results'],
        ['--event-ids', 'eventIds'],
        ['--configuration', 'configuration'],
        ['--evaluators', 'evaluators'],
        ['--session-ids', 'sessionIds'],
        ['--datapoint-ids', 'datapointIds'],
        ['--passing-ranges', 'passingRanges'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "run_id": {
      "type": "string"
    },
    "name": {
      "type": "string",
      "description": "Experiment run display name"
    },
    "description": {
      "type": "string"
    },
    "status": {
      "type": "string",
      "enum": [
        "pending",
        "completed",
        "failed",
        "cancelled",
        "running"
      ]
    },
    "metadata": {
      "type": "object",
      "additionalProperties": {}
    },
    "results": {
      "type": "object",
      "additionalProperties": {}
    },
    "event_ids": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "configuration": {
      "type": "object",
      "additionalProperties": {}
    },
    "evaluators": {
      "type": "array",
      "items": {}
    },
    "session_ids": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "datapoint_ids": {
      "type": "array",
      "items": {
        "type": "string"
      }
    },
    "passing_ranges": {
      "type": "object",
      "additionalProperties": {
        "type": "object",
        "properties": {
          "min": {
            "type": "number"
          },
          "max": {
            "type": "number"
          }
        },
        "additionalProperties": false
      }
    }
  },
  "required": [
    "run_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'run-id': 'run_id',
        name: 'name',
        description: 'description',
        status: 'status',
        metadata: 'metadata',
        results: 'results',
        'event-ids': 'event_ids',
        configuration: 'configuration',
        evaluators: 'evaluators',
        'session-ids': 'session_ids',
        'datapoint-ids': 'datapoint_ids',
        'passing-ranges': 'passing_ranges',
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
      let request: Parameters<typeof client.experiments.updateRun>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.updateRun
        >[0];
      } else {
        assertRequiredFields(opts, [['--run-id', 'runId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          run_id: opts.runId,
          ...(opts.name !== undefined && { name: opts.name }),
          ...(opts.description !== undefined && { description: opts.description }),
          ...(opts.status !== undefined && { status: opts.status }),
          ...(opts.metadata !== undefined && { metadata: parseJson(opts.metadata) }),
          ...(opts.results !== undefined && { results: parseJson(opts.results) }),
          ...(opts.eventIds !== undefined && { event_ids: parseJson(opts.eventIds) }),
          ...(opts.configuration !== undefined && { configuration: parseJson(opts.configuration) }),
          ...(opts.evaluators !== undefined && { evaluators: parseJson(opts.evaluators) }),
          ...(opts.sessionIds !== undefined && { session_ids: parseJson(opts.sessionIds) }),
          ...(opts.datapointIds !== undefined && { datapoint_ids: parseJson(opts.datapointIds) }),
          ...(opts.passingRanges !== undefined && {
            passing_ranges: parseJson(opts.passingRanges),
          }),
        } as Parameters<typeof client.experiments.updateRun>[0];
      }
      const result = await client.experiments.updateRun(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('delete-run')
    .description('Delete an evaluation run')
    .option('--run-id <value>', 'run_id (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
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
        ['--run-id', 'runId'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "run_id": {
      "type": "string"
    }
  },
  "required": [
    "run_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'run-id': 'run_id',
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
      let request: Parameters<typeof client.experiments.deleteRun>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.deleteRun
        >[0];
      } else {
        assertRequiredFields(opts, [['--run-id', 'runId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          run_id: opts.runId,
        } as Parameters<typeof client.experiments.deleteRun>[0];
      }
      const result = await client.experiments.deleteRun(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('get-run-schema')
    .description('Get events schema for a single experiment run')
    .option('--run-id <value>', 'Experiment run ID (UUIDv4) (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that holds the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--date-range <json>', 'Filter by date range')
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
        ['--run-id', 'runId'],
        ['--date-range', 'dateRange'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that holds the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "run_id": {
      "type": "string",
      "description": "Experiment run ID (UUIDv4)"
    },
    "dateRange": {
      "anyOf": [
        {
          "type": "string"
        },
        {
          "type": "object",
          "properties": {
            "$gte": {
              "type": [
                "string",
                "number"
              ]
            },
            "$lte": {
              "type": [
                "string",
                "number"
              ]
            }
          },
          "additionalProperties": false
        }
      ],
      "description": "Filter by date range"
    }
  },
  "required": [
    "run_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'run-id': 'run_id',
        'date-range': 'dateRange',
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
      let request: Parameters<typeof client.experiments.getRunSchema>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.getRunSchema
        >[0];
      } else {
        assertRequiredFields(opts, [['--run-id', 'runId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          run_id: opts.runId,
          ...(opts.dateRange !== undefined && { dateRange: parseJson(opts.dateRange) }),
        } as Parameters<typeof client.experiments.getRunSchema>[0];
      }
      const result = await client.experiments.getRunSchema(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('get-run-metrics')
    .description('Get event metrics for an experiment run')
    .option('--run-id <value>', 'Experiment run ID (UUIDv4) (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that holds the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--date-range <value>', 'Date range filter as JSON string')
    .option(
      '--filters <json>',
      'Optional filters to apply (JSON string or array of filter objects)',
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
        ['--run-id', 'runId'],
        ['--date-range', 'dateRange'],
        ['--filters', 'filters'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that holds the run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "run_id": {
      "type": "string",
      "description": "Experiment run ID (UUIDv4)"
    },
    "dateRange": {
      "type": "string",
      "description": "Date range filter as JSON string"
    },
    "filters": {
      "anyOf": [
        {
          "type": "string"
        },
        {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": {
              "not": {}
            }
          }
        }
      ],
      "description": "Optional filters to apply (JSON string or array of filter objects)"
    }
  },
  "required": [
    "run_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'run-id': 'run_id',
        'date-range': 'dateRange',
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
      const client = createDataPlaneClient(command);
      let request: Parameters<typeof client.experiments.getRunMetrics>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.getRunMetrics
        >[0];
      } else {
        assertRequiredFields(opts, [['--run-id', 'runId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          run_id: opts.runId,
          ...(opts.dateRange !== undefined && { dateRange: opts.dateRange }),
          ...(opts.filters !== undefined && { filters: parseJson(opts.filters) }),
        } as Parameters<typeof client.experiments.getRunMetrics>[0];
      }
      const result = await client.experiments.getRunMetrics(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('get-summary')
    .description('Retrieve experiment summary')
    .option('--run-id <value>', 'Experiment run ID (UUIDv4) (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that holds the experiment run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .addOption(
      new Option(
        '--aggregate-function <value>',
        'Aggregation function to apply to metrics',
      ).choices(['average', 'min', 'max', 'median', 'p95', 'p99', 'p90', 'sum', 'count']),
    )
    .option(
      '--filters <json>',
      'Optional filters to apply (JSON string or array of filter objects)',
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
        ['--run-id', 'runId'],
        ['--aggregate-function', 'aggregateFunction'],
        ['--filters', 'filters'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that holds the experiment run. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "run_id": {
      "type": "string",
      "description": "Experiment run ID (UUIDv4)"
    },
    "aggregate_function": {
      "type": "string",
      "enum": [
        "average",
        "min",
        "max",
        "median",
        "p95",
        "p99",
        "p90",
        "sum",
        "count"
      ],
      "description": "Aggregation function to apply to metrics"
    },
    "filters": {
      "anyOf": [
        {
          "type": "string"
        },
        {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": {
              "not": {}
            }
          }
        }
      ],
      "description": "Optional filters to apply (JSON string or array of filter objects)"
    }
  },
  "required": [
    "run_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'run-id': 'run_id',
        'aggregate-function': 'aggregate_function',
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
      const client = createDataPlaneClient(command);
      let request: Parameters<typeof client.experiments.getSummary>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.getSummary
        >[0];
      } else {
        assertRequiredFields(opts, [['--run-id', 'runId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          run_id: opts.runId,
          ...(opts.aggregateFunction !== undefined && {
            aggregate_function: opts.aggregateFunction,
          }),
          ...(opts.filters !== undefined && { filters: parseJson(opts.filters) }),
        } as Parameters<typeof client.experiments.getSummary>[0];
      }
      const result = await client.experiments.getSummary(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('compare-runs')
    .description('Retrieve experiment comparison')
    .option('--new-run-id <value>', 'New experiment run ID to compare (UUIDv4) (required)')
    .option('--old-run-id <value>', 'Old experiment run ID to compare against (UUIDv4) (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that holds both runs. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .addOption(
      new Option(
        '--aggregate-function <value>',
        'Aggregation function to apply to metrics',
      ).choices(['average', 'min', 'max', 'median', 'p95', 'p99', 'p90', 'sum', 'count']),
    )
    .option(
      '--filters <json>',
      'Optional filters to apply (JSON string or array of filter objects)',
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
        ['--new-run-id', 'newRunId'],
        ['--old-run-id', 'oldRunId'],
        ['--aggregate-function', 'aggregateFunction'],
        ['--filters', 'filters'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that holds both runs. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "new_run_id": {
      "type": "string",
      "description": "New experiment run ID to compare (UUIDv4)"
    },
    "old_run_id": {
      "type": "string",
      "description": "Old experiment run ID to compare against (UUIDv4)"
    },
    "aggregate_function": {
      "type": "string",
      "enum": [
        "average",
        "min",
        "max",
        "median",
        "p95",
        "p99",
        "p90",
        "sum",
        "count"
      ],
      "description": "Aggregation function to apply to metrics"
    },
    "filters": {
      "anyOf": [
        {
          "type": "string"
        },
        {
          "type": "array",
          "items": {
            "type": "object",
            "additionalProperties": {
              "not": {}
            }
          }
        }
      ],
      "description": "Optional filters to apply (JSON string or array of filter objects)"
    }
  },
  "required": [
    "new_run_id",
    "old_run_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'new-run-id': 'new_run_id',
        'old-run-id': 'old_run_id',
        'aggregate-function': 'aggregate_function',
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
      const client = createDataPlaneClient(command);
      let request: Parameters<typeof client.experiments.compareRuns>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.compareRuns
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--new-run-id', 'newRunId'],
          ['--old-run-id', 'oldRunId'],
        ]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          new_run_id: opts.newRunId,
          old_run_id: opts.oldRunId,
          ...(opts.aggregateFunction !== undefined && {
            aggregate_function: opts.aggregateFunction,
          }),
          ...(opts.filters !== undefined && { filters: parseJson(opts.filters) }),
        } as Parameters<typeof client.experiments.compareRuns>[0];
      }
      const result = await client.experiments.compareRuns(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('compare-run-events')
    .description('Compare events between two experiment runs')
    .option('--new-run-id <value>', 'New experiment run ID (UUIDv4) (required)')
    .option('--old-run-id <value>', 'Old experiment run ID to compare against (UUIDv4) (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that holds both runs. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--event-name <value>', 'Filter by event name')
    .option('--event-type <value>', 'Filter by event type')
    .option('--filter <json>', 'Additional filter criteria (JSON string or object)')
    .option('--limit <value>', 'Maximum number of results')
    .option('--page <value>', 'Page number for pagination')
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
        ['--new-run-id', 'newRunId'],
        ['--old-run-id', 'oldRunId'],
        ['--event-name', 'eventName'],
        ['--event-type', 'eventType'],
        ['--filter', 'filter'],
        ['--limit', 'limit'],
        ['--page', 'page'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that holds both runs. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "new_run_id": {
      "type": "string",
      "description": "New experiment run ID (UUIDv4)"
    },
    "old_run_id": {
      "type": "string",
      "description": "Old experiment run ID to compare against (UUIDv4)"
    },
    "event_name": {
      "type": "string",
      "description": "Filter by event name"
    },
    "event_type": {
      "type": "string",
      "description": "Filter by event type"
    },
    "filter": {
      "anyOf": [
        {
          "type": "string"
        },
        {
          "type": "object",
          "additionalProperties": {
            "not": {}
          }
        }
      ],
      "description": "Additional filter criteria (JSON string or object)"
    },
    "limit": {
      "type": "number",
      "description": "Maximum number of results"
    },
    "page": {
      "type": "number",
      "description": "Page number for pagination"
    }
  },
  "required": [
    "new_run_id",
    "old_run_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'new-run-id': 'new_run_id',
        'old-run-id': 'old_run_id',
        'event-name': 'event_name',
        'event-type': 'event_type',
        filter: 'filter',
        limit: 'limit',
        page: 'page',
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
      let request: Parameters<typeof client.experiments.compareRunEvents>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.experiments.compareRunEvents
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--new-run-id', 'newRunId'],
          ['--old-run-id', 'oldRunId'],
        ]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          new_run_id: opts.newRunId,
          old_run_id: opts.oldRunId,
          ...(opts.eventName !== undefined && { event_name: opts.eventName }),
          ...(opts.eventType !== undefined && { event_type: opts.eventType }),
          ...(opts.filter !== undefined && { filter: parseJson(opts.filter) }),
          ...(opts.limit !== undefined && { limit: parseNumber(opts.limit) }),
          ...(opts.page !== undefined && { page: parseNumber(opts.page) }),
        } as Parameters<typeof client.experiments.compareRunEvents>[0];
      }
      const result = await client.experiments.compareRunEvents(request, {});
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
