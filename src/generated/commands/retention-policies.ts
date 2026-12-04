// AUTO-GENERATED — do not edit manually. Run `pnpm turbo run generate` to regenerate.

import { Command } from 'commander';

import {
  assertNoOtherFlags,
  assertRequiredFields,
  createControlPlaneClient,
  handleSchemaIntrospection,
  parseNumber,
  readRequestFile,
} from '../../utils.js';

export function retentionPoliciesCommand(): Command {
  const cmd = new Command('retention-policies').description('Retention Policies commands');

  cmd
    .command('get-org')
    .description('Get an org retention policy')
    .option('--org-id <value>', 'The org whose retention policy is requested. (required)')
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
      const FIELD_FLAG_PAIRS = [['--org-id', 'orgId']] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "org_id": {
      "type": "string",
      "description": "The org whose retention policy is requested."
    }
  },
  "required": [
    "org_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'org-id': 'org_id',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.getOrg>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.getOrg
        >[0];
      } else {
        assertRequiredFields(opts, [['--org-id', 'orgId']]);
        request = {
          org_id: opts.orgId,
        } as Parameters<typeof client.retentionPolicies.getOrg>[0];
      }
      const result = await client.retentionPolicies.getOrg(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('replace-org')
    .description('Replace an org retention policy')
    .option('--org-id <value>', 'The org whose retention policy is requested. (required)')
    .option(
      '--max-age-days <value>',
      'Days to keep a session that belongs to no experiment run, counted from the start of the session. A session expires as a whole, with all of its events, also while it still receives events. A session of an experiment run whose record was deleted, and a session that has no session event, are kept whatever this value is. From 1 to 3650. null keeps these sessions indefinitely. (required)',
    )
    .option(
      '--experiment-max-age-days <value>',
      'Days to keep an experiment run, counted from the creation of the run. A run expires as a whole, with its sessions and their events. From 1 to 3650. null keeps experiment runs indefinitely. (required)',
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
        ['--org-id', 'orgId'],
        ['--max-age-days', 'maxAgeDays'],
        ['--experiment-max-age-days', 'experimentMaxAgeDays'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "org_id": {
      "type": "string",
      "description": "The org whose retention policy is requested."
    },
    "max_age_days": {
      "type": [
        "number",
        "null"
      ],
      "description": "Days to keep a session that belongs to no experiment run, counted from the start of the session. A session expires as a whole, with all of its events, also while it still receives events. A session of an experiment run whose record was deleted, and a session that has no session event, are kept whatever this value is. From 1 to 3650. null keeps these sessions indefinitely."
    },
    "experiment_max_age_days": {
      "type": [
        "number",
        "null"
      ],
      "description": "Days to keep an experiment run, counted from the creation of the run. A run expires as a whole, with its sessions and their events. From 1 to 3650. null keeps experiment runs indefinitely."
    }
  },
  "required": [
    "org_id",
    "max_age_days",
    "experiment_max_age_days"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'org-id': 'org_id',
        'max-age-days': 'max_age_days',
        'experiment-max-age-days': 'experiment_max_age_days',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.replaceOrg>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.replaceOrg
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--org-id', 'orgId'],
          ['--max-age-days', 'maxAgeDays'],
          ['--experiment-max-age-days', 'experimentMaxAgeDays'],
        ]);
        request = {
          org_id: opts.orgId,
          max_age_days: parseNumber(opts.maxAgeDays),
          experiment_max_age_days: parseNumber(opts.experimentMaxAgeDays),
        } as Parameters<typeof client.retentionPolicies.replaceOrg>[0];
      }
      const result = await client.retentionPolicies.replaceOrg(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('delete-org')
    .description('Delete an org retention policy')
    .option('--org-id <value>', 'The org whose retention policy is requested. (required)')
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
      const FIELD_FLAG_PAIRS = [['--org-id', 'orgId']] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "org_id": {
      "type": "string",
      "description": "The org whose retention policy is requested."
    }
  },
  "required": [
    "org_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'org-id': 'org_id',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.deleteOrg>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.deleteOrg
        >[0];
      } else {
        assertRequiredFields(opts, [['--org-id', 'orgId']]);
        request = {
          org_id: opts.orgId,
        } as Parameters<typeof client.retentionPolicies.deleteOrg>[0];
      }
      const result = await client.retentionPolicies.deleteOrg(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('get-workspace')
    .description('Get a workspace retention policy')
    .option(
      '--workspace-id <value>',
      'The workspace whose retention policy is requested. (required)',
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
      const FIELD_FLAG_PAIRS = [['--workspace-id', 'workspaceId']] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "workspace_id": {
      "type": "string",
      "description": "The workspace whose retention policy is requested."
    }
  },
  "required": [
    "workspace_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'workspace-id': 'workspace_id',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.getWorkspace>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.getWorkspace
        >[0];
      } else {
        assertRequiredFields(opts, [['--workspace-id', 'workspaceId']]);
        request = {
          workspace_id: opts.workspaceId,
        } as Parameters<typeof client.retentionPolicies.getWorkspace>[0];
      }
      const result = await client.retentionPolicies.getWorkspace(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('replace-workspace')
    .description('Replace a workspace retention policy')
    .option(
      '--workspace-id <value>',
      'The workspace whose retention policy is requested. (required)',
    )
    .option(
      '--max-age-days <value>',
      'Days to keep a session that belongs to no experiment run, counted from the start of the session. A session expires as a whole, with all of its events, also while it still receives events. A session of an experiment run whose record was deleted, and a session that has no session event, are kept whatever this value is. From 1 to 3650. null keeps these sessions indefinitely. (required)',
    )
    .option(
      '--experiment-max-age-days <value>',
      'Days to keep an experiment run, counted from the creation of the run. A run expires as a whole, with its sessions and their events. From 1 to 3650. null keeps experiment runs indefinitely. (required)',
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
        ['--workspace-id', 'workspaceId'],
        ['--max-age-days', 'maxAgeDays'],
        ['--experiment-max-age-days', 'experimentMaxAgeDays'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "workspace_id": {
      "type": "string",
      "description": "The workspace whose retention policy is requested."
    },
    "max_age_days": {
      "type": [
        "number",
        "null"
      ],
      "description": "Days to keep a session that belongs to no experiment run, counted from the start of the session. A session expires as a whole, with all of its events, also while it still receives events. A session of an experiment run whose record was deleted, and a session that has no session event, are kept whatever this value is. From 1 to 3650. null keeps these sessions indefinitely."
    },
    "experiment_max_age_days": {
      "type": [
        "number",
        "null"
      ],
      "description": "Days to keep an experiment run, counted from the creation of the run. A run expires as a whole, with its sessions and their events. From 1 to 3650. null keeps experiment runs indefinitely."
    }
  },
  "required": [
    "workspace_id",
    "max_age_days",
    "experiment_max_age_days"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'workspace-id': 'workspace_id',
        'max-age-days': 'max_age_days',
        'experiment-max-age-days': 'experiment_max_age_days',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.replaceWorkspace>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.replaceWorkspace
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--workspace-id', 'workspaceId'],
          ['--max-age-days', 'maxAgeDays'],
          ['--experiment-max-age-days', 'experimentMaxAgeDays'],
        ]);
        request = {
          workspace_id: opts.workspaceId,
          max_age_days: parseNumber(opts.maxAgeDays),
          experiment_max_age_days: parseNumber(opts.experimentMaxAgeDays),
        } as Parameters<typeof client.retentionPolicies.replaceWorkspace>[0];
      }
      const result = await client.retentionPolicies.replaceWorkspace(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('delete-workspace')
    .description('Delete a workspace retention policy')
    .option(
      '--workspace-id <value>',
      'The workspace whose retention policy is requested. (required)',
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
      const FIELD_FLAG_PAIRS = [['--workspace-id', 'workspaceId']] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "workspace_id": {
      "type": "string",
      "description": "The workspace whose retention policy is requested."
    }
  },
  "required": [
    "workspace_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'workspace-id': 'workspace_id',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.deleteWorkspace>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.deleteWorkspace
        >[0];
      } else {
        assertRequiredFields(opts, [['--workspace-id', 'workspaceId']]);
        request = {
          workspace_id: opts.workspaceId,
        } as Parameters<typeof client.retentionPolicies.deleteWorkspace>[0];
      }
      const result = await client.retentionPolicies.deleteWorkspace(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('get-project')
    .description('Get a project retention policy')
    .option('--project-id <value>', 'The project whose retention policy is requested. (required)')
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
      const FIELD_FLAG_PAIRS = [['--project-id', 'projectId']] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The project whose retention policy is requested."
    }
  },
  "required": [
    "project_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.getProject>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.getProject
        >[0];
      } else {
        assertRequiredFields(opts, [['--project-id', 'projectId']]);
        request = {
          project_id: opts.projectId,
        } as Parameters<typeof client.retentionPolicies.getProject>[0];
      }
      const result = await client.retentionPolicies.getProject(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('replace-project')
    .description('Replace a project retention policy')
    .option('--project-id <value>', 'The project whose retention policy is requested. (required)')
    .option(
      '--max-age-days <value>',
      'Days to keep a session that belongs to no experiment run, counted from the start of the session. A session expires as a whole, with all of its events, also while it still receives events. A session of an experiment run whose record was deleted, and a session that has no session event, are kept whatever this value is. From 1 to 3650. null keeps these sessions indefinitely. (required)',
    )
    .option(
      '--experiment-max-age-days <value>',
      'Days to keep an experiment run, counted from the creation of the run. A run expires as a whole, with its sessions and their events. From 1 to 3650. null keeps experiment runs indefinitely. (required)',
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
        ['--max-age-days', 'maxAgeDays'],
        ['--experiment-max-age-days', 'experimentMaxAgeDays'],
      ] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The project whose retention policy is requested."
    },
    "max_age_days": {
      "type": [
        "number",
        "null"
      ],
      "description": "Days to keep a session that belongs to no experiment run, counted from the start of the session. A session expires as a whole, with all of its events, also while it still receives events. A session of an experiment run whose record was deleted, and a session that has no session event, are kept whatever this value is. From 1 to 3650. null keeps these sessions indefinitely."
    },
    "experiment_max_age_days": {
      "type": [
        "number",
        "null"
      ],
      "description": "Days to keep an experiment run, counted from the creation of the run. A run expires as a whole, with its sessions and their events. From 1 to 3650. null keeps experiment runs indefinitely."
    }
  },
  "required": [
    "project_id",
    "max_age_days",
    "experiment_max_age_days"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
        'max-age-days': 'max_age_days',
        'experiment-max-age-days': 'experiment_max_age_days',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.replaceProject>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.replaceProject
        >[0];
      } else {
        assertRequiredFields(opts, [
          ['--project-id', 'projectId'],
          ['--max-age-days', 'maxAgeDays'],
          ['--experiment-max-age-days', 'experimentMaxAgeDays'],
        ]);
        request = {
          project_id: opts.projectId,
          max_age_days: parseNumber(opts.maxAgeDays),
          experiment_max_age_days: parseNumber(opts.experimentMaxAgeDays),
        } as Parameters<typeof client.retentionPolicies.replaceProject>[0];
      }
      const result = await client.retentionPolicies.replaceProject(request);
      if (result !== undefined) {
        process.stdout.write(JSON.stringify(result, null, 2) + '\n');
      }
    });

  cmd
    .command('delete-project')
    .description('Delete a project retention policy')
    .option('--project-id <value>', 'The project whose retention policy is requested. (required)')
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
      const FIELD_FLAG_PAIRS = [['--project-id', 'projectId']] as const;
      const FILE_SCHEMA_JSON = `{
  "type": "object",
  "properties": {
    "project_id": {
      "type": "string",
      "description": "The project whose retention policy is requested."
    }
  },
  "required": [
    "project_id"
  ],
  "additionalProperties": false
}`;
      const KEBAB_TO_SPEC = {
        'project-id': 'project_id',
      } as const;
      if (
        handleSchemaIntrospection(opts, FILE_SCHEMA_JSON, KEBAB_TO_SPEC, [
          ['--filename', 'filename'],
          ...FIELD_FLAG_PAIRS,
        ])
      ) {
        return;
      }
      const client = createControlPlaneClient(command);
      let request: Parameters<typeof client.retentionPolicies.deleteProject>[0];
      if (opts.filename !== undefined) {
        assertNoOtherFlags(opts, FIELD_FLAG_PAIRS, '--filename');
        request = readRequestFile(opts.filename) as Parameters<
          typeof client.retentionPolicies.deleteProject
        >[0];
      } else {
        assertRequiredFields(opts, [['--project-id', 'projectId']]);
        request = {
          project_id: opts.projectId,
        } as Parameters<typeof client.retentionPolicies.deleteProject>[0];
      }
      const result = await client.retentionPolicies.deleteProject(request);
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
