// AUTO-GENERATED — do not edit manually. Run `pnpm turbo run generate` to regenerate.

import { Command } from 'commander';

import {
  assertNoOtherFlags,
  assertRequiredFields,
  createDataPlaneClient,
  handleSchemaIntrospection,
  parseJson,
  parseNumber,
  readRequestFile,
} from '../../utils.js';

export function datasetsCommand(): Command {
  const cmd = new Command('datasets').description('Datasets commands');

  cmd
    .command('list')
    .description('Get datasets')
    .option(
      '--project-id <value>',
      'The unique identifier of the project whose datasets are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--dataset-id <value>', 'Unique dataset ID for filtering specific dataset')
    .option('--name <value>', 'Dataset name to filter by')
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
        ['--name', 'name'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project whose datasets are listed. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "dataset_id": {
      "type": "string",
      "description": "Unique dataset ID for filtering specific dataset"
    },
    "name": {
      "type": "string",
      "description": "Dataset name to filter by"
    }
  },
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        name: 'name',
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
      let request: Parameters<typeof client.datasets.list>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.datasets.list>[0];
      } else {
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          ...(opts.datasetId !== undefined && { dataset_id: opts.datasetId }),
          ...(opts.name !== undefined && { name: opts.name }),
        } as Parameters<typeof client.datasets.list>[0];
      }
      const result = await client.datasets.list(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('create')
    .description('Create a dataset')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--name <value>', 'Name of the dataset')
    .option('--description <value>', 'Description of the dataset')
    .option('--datapoints <json>', 'Initial datapoint IDs to include')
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
        ['--description', 'description'],
        ['--datapoints', 'datapoints'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "name": {
      "type": "string",
      "description": "Name of the dataset",
      "default": "Untitled Dataset"
    },
    "description": {
      "type": "string",
      "description": "Description of the dataset"
    },
    "datapoints": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Initial datapoint IDs to include",
      "default": []
    }
  },
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        name: 'name',
        description: 'description',
        datapoints: 'datapoints',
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
      let request: Parameters<typeof client.datasets.create>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.datasets.create>[0];
      } else {
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          ...(opts.name !== undefined && { name: opts.name }),
          ...(opts.description !== undefined && { description: opts.description }),
          ...(opts.datapoints !== undefined && { datapoints: parseJson(opts.datapoints) }),
        } as Parameters<typeof client.datasets.create>[0];
      }
      const result = await client.datasets.create(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('update')
    .description('Update a dataset')
    .option(
      '--dataset-id <value>',
      'The unique identifier of the dataset to update like `663876ec4611c47f4970f0c3` (required)',
    )
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
    )
    .option('--name <value>', 'New dataset name')
    .option('--description <value>', 'New dataset description')
    .option('--datapoints <json>', 'Updated list of datapoint IDs')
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
        ['--name', 'name'],
        ['--description', 'description'],
        ['--datapoints', 'datapoints'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset to update like \`663876ec4611c47f4970f0c3\`"
    },
    "name": {
      "type": "string",
      "description": "New dataset name"
    },
    "description": {
      "type": "string",
      "description": "New dataset description"
    },
    "datapoints": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Updated list of datapoint IDs"
    }
  },
  "required": [
    "dataset_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        name: 'name',
        description: 'description',
        datapoints: 'datapoints',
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
      let request: Parameters<typeof client.datasets.update>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.datasets.update>[0];
      } else {
        assertRequiredFields(opts, [['--dataset-id', 'datasetId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          dataset_id: opts.datasetId,
          ...(opts.name !== undefined && { name: opts.name }),
          ...(opts.description !== undefined && { description: opts.description }),
          ...(opts.datapoints !== undefined && { datapoints: parseJson(opts.datapoints) }),
        } as Parameters<typeof client.datasets.update>[0];
      }
      const result = await client.datasets.update(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('delete')
    .description('Delete a dataset')
    .option(
      '--dataset-id <value>',
      'The unique identifier of the dataset to be deleted like `663876ec4611c47f4970f0c3` (required)',
    )
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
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
        ['--dataset-id', 'datasetId'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset to be deleted like \`663876ec4611c47f4970f0c3\`"
    }
  },
  "required": [
    "dataset_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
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
      let request: Parameters<typeof client.datasets.delete>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<typeof client.datasets.delete>[0];
      } else {
        assertRequiredFields(opts, [['--dataset-id', 'datasetId']]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          dataset_id: opts.datasetId,
        } as Parameters<typeof client.datasets.delete>[0];
      }
      const result = await client.datasets.delete(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('add-datapoints')
    .description('Add datapoints to a dataset')
    .option(
      '--dataset-id <value>',
      'The unique identifier of the dataset to add datapoints to like  `663876ec4611c47f4970f0c3` (required)',
    )
    .option('--data <json>', 'Array of datapoint data objects to add (required)')
    .option('--mapping <json>', 'mapping (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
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
        ['--dataset-id', 'datasetId'],
        ['--data', 'data'],
        ['--mapping', 'mapping'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset to add datapoints to like  \`663876ec4611c47f4970f0c3\`"
    },
    "data": {
      "type": "array",
      "items": {
        "type": "object",
        "additionalProperties": {}
      },
      "description": "Array of datapoint data objects to add"
    },
    "mapping": {
      "type": "object",
      "properties": {
        "inputs": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "default": []
        },
        "history": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "default": []
        },
        "ground_truth": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "default": []
        }
      },
      "additionalProperties": false
    }
  },
  "required": [
    "dataset_id",
    "data",
    "mapping"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        data: 'data',
        mapping: 'mapping',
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
      let request: Parameters<typeof client.datasets.addDatapoints>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.datasets.addDatapoints
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--dataset-id', 'datasetId'],
          ['--data', 'data'],
          ['--mapping', 'mapping'],
        ]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          dataset_id: opts.datasetId,
          data: parseJson(opts.data),
          mapping: parseJson(opts.mapping),
        } as Parameters<typeof client.datasets.addDatapoints>[0];
      }
      const result = await client.datasets.addDatapoints(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('remove-datapoint')
    .description('Remove a datapoint from a dataset')
    .option('--dataset-id <value>', 'The unique identifier of the dataset (required)')
    .option('--datapoint-id <value>', 'The unique identifier of the datapoint to remove (required)')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key.',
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
        ['--dataset-id', 'datasetId'],
        ['--datapoint-id', 'datapointId'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset. Omitting it is deprecated, and it becomes required in the next major version. Pass it with a data plane API key."
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset"
    },
    "datapoint_id": {
      "type": "string",
      "description": "The unique identifier of the datapoint to remove"
    }
  },
  "required": [
    "dataset_id",
    "datapoint_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        'datapoint-id': 'datapoint_id',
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
      let request: Parameters<typeof client.datasets.removeDatapoint>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.datasets.removeDatapoint
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--dataset-id', 'datasetId'],
          ['--datapoint-id', 'datapointId'],
        ]);
        request = {
          ...(opts.projectId !== undefined && { project_id: opts.projectId }),
          dataset_id: opts.datasetId,
          datapoint_id: opts.datapointId,
        } as Parameters<typeof client.datasets.removeDatapoint>[0];
      }
      const result = await client.datasets.removeDatapoint(request, {});
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('remove-datapoints')
    .description('Remove datapoints from a dataset')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset (required)',
    )
    .option('--dataset-id <value>', 'The unique identifier of the dataset (required)')
    .option(
      '--datapoint-ids <json>',
      'Datapoints to remove from the dataset, at most 1000. An id the dataset does not hold is skipped. (required)',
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
        ['--dataset-id', 'datasetId'],
        ['--datapoint-ids', 'datapointIds'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset"
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset"
    },
    "datapoint_ids": {
      "type": "array",
      "items": {
        "type": "string"
      },
      "description": "Datapoints to remove from the dataset, at most 1000. An id the dataset does not hold is skipped."
    }
  },
  "required": [
    "project_id",
    "dataset_id",
    "datapoint_ids"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        'datapoint-ids': 'datapoint_ids',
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
      let request: Parameters<typeof client.datasets.removeDatapoints>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.datasets.removeDatapoints
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--project-id', 'projectId'],
          ['--dataset-id', 'datasetId'],
          ['--datapoint-ids', 'datapointIds'],
        ]);
        request = {
          project_id: opts.projectId,
          dataset_id: opts.datasetId,
          datapoint_ids: parseJson(opts.datapointIds),
        } as Parameters<typeof client.datasets.removeDatapoints>[0];
      }
      const result = await client.datasets.removeDatapoints(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('list-versions')
    .description('List dataset versions')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset (required)',
    )
    .option('--dataset-id <value>', 'The unique identifier of the dataset (required)')
    .option('--page <value>', 'Page number for pagination')
    .option('--limit <value>', 'Number of results per page')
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
        ['--page', 'page'],
        ['--limit', 'limit'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset"
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset"
    },
    "page": {
      "type": "number",
      "description": "Page number for pagination"
    },
    "limit": {
      "type": "number",
      "description": "Number of results per page"
    }
  },
  "required": [
    "project_id",
    "dataset_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        page: 'page',
        limit: 'limit',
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
      let request: Parameters<typeof client.datasets.listVersions>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.datasets.listVersions
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--project-id', 'projectId'],
          ['--dataset-id', 'datasetId'],
        ]);
        request = {
          project_id: opts.projectId,
          dataset_id: opts.datasetId,
          ...(opts.page !== undefined && { page: parseNumber(opts.page) }),
          ...(opts.limit !== undefined && { limit: parseNumber(opts.limit) }),
        } as Parameters<typeof client.datasets.listVersions>[0];
      }
      const result = await client.datasets.listVersions(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('get-version')
    .description('Get a dataset version')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset (required)',
    )
    .option('--dataset-id <value>', 'The unique identifier of the dataset (required)')
    .option('--dataset-version <value>', 'The version number (required)')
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
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset"
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset"
    },
    "dataset_version": {
      "type": "number",
      "description": "The version number"
    }
  },
  "required": [
    "project_id",
    "dataset_id",
    "dataset_version"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        'dataset-version': 'dataset_version',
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
      let request: Parameters<typeof client.datasets.getVersion>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.datasets.getVersion
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--project-id', 'projectId'],
          ['--dataset-id', 'datasetId'],
          ['--dataset-version', 'datasetVersion'],
        ]);
        request = {
          project_id: opts.projectId,
          dataset_id: opts.datasetId,
          dataset_version: opts.datasetVersion,
        } as Parameters<typeof client.datasets.getVersion>[0];
      }
      const result = await client.datasets.getVersion(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('update-version')
    .description('Update a dataset version')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset (required)',
    )
    .option('--dataset-id <value>', 'The unique identifier of the dataset (required)')
    .option('--dataset-version <value>', 'The version number (required)')
    .option(
      '--label <value>',
      'The version label: one line of 1-200 characters after trimming, with no line breaks or other control characters. Null clears it. (required)',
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
        ['--dataset-id', 'datasetId'],
        ['--dataset-version', 'datasetVersion'],
        ['--label', 'label'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset"
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset"
    },
    "dataset_version": {
      "type": "number",
      "description": "The version number"
    },
    "label": {
      "type": [
        "string",
        "null"
      ],
      "description": "The version label: one line of 1-200 characters after trimming, with no line breaks or other control characters. Null clears it."
    }
  },
  "required": [
    "project_id",
    "dataset_id",
    "dataset_version",
    "label"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        'dataset-version': 'dataset_version',
        label: 'label',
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
      let request: Parameters<typeof client.datasets.updateVersion>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.datasets.updateVersion
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--project-id', 'projectId'],
          ['--dataset-id', 'datasetId'],
          ['--dataset-version', 'datasetVersion'],
          ['--label', 'label'],
        ]);
        request = {
          project_id: opts.projectId,
          dataset_id: opts.datasetId,
          dataset_version: opts.datasetVersion,
          label: opts.label,
        } as Parameters<typeof client.datasets.updateVersion>[0];
      }
      const result = await client.datasets.updateVersion(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('list-version-datapoints')
    .description('List the datapoints of a dataset version')
    .option(
      '--project-id <value>',
      'The unique identifier of the project that owns the dataset (required)',
    )
    .option('--dataset-id <value>', 'The unique identifier of the dataset (required)')
    .option('--dataset-version <value>', 'The version number (required)')
    .option('--page <value>', 'Page number for pagination')
    .option('--limit <value>', 'Number of results per page')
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
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The unique identifier of the project that owns the dataset"
    },
    "dataset_id": {
      "type": "string",
      "description": "The unique identifier of the dataset"
    },
    "dataset_version": {
      "type": "number",
      "description": "The version number"
    },
    "page": {
      "type": "number",
      "description": "Page number for pagination"
    },
    "limit": {
      "type": "number",
      "description": "Number of results per page"
    }
  },
  "required": [
    "project_id",
    "dataset_id",
    "dataset_version"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'dataset-id': 'dataset_id',
        'dataset-version': 'dataset_version',
        page: 'page',
        limit: 'limit',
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
      let request: Parameters<typeof client.datasets.listVersionDatapoints>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.datasets.listVersionDatapoints
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--project-id', 'projectId'],
          ['--dataset-id', 'datasetId'],
          ['--dataset-version', 'datasetVersion'],
        ]);
        request = {
          project_id: opts.projectId,
          dataset_id: opts.datasetId,
          dataset_version: opts.datasetVersion,
          ...(opts.page !== undefined && { page: parseNumber(opts.page) }),
          ...(opts.limit !== undefined && { limit: parseNumber(opts.limit) }),
        } as Parameters<typeof client.datasets.listVersionDatapoints>[0];
      }
      const result = await client.datasets.listVersionDatapoints(request);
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
