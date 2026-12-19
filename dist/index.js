#!/usr/bin/env node
import { program } from 'commander';
import { registerCommands } from './generated/commands/index.js';
import { CLI_VERSION } from './generated/version.js';
import { describeMalformedApiKey, describeMissingApiKey } from './utils.js';
program
    .name('honeyhive')
    .description('HoneyHive CLI')
    .version(CLI_VERSION)
    .option('--ingestion-api-key <key>', 'Ingestion API key for sending traces and events (overrides HH_INGESTION_API_KEY env var)')
    .option('--data-plane-api-key <key>', 'Fine-grained data plane API key (overrides HH_DATA_PLANE_API_KEY env var)')
    // Commander lists options in registration order, so the deprecated classic
    // key options come after the typed keys that replace them.
    .option('--project-api-key <key>', '(Deprecated) Classic API key (overrides HH_PROJECT_API_KEY env var). Use --data-plane-api-key and --ingestion-api-key instead.')
    .option('--api-key <key>', '(Deprecated) Old name of --project-api-key')
    .option('--data-plane-url <url>', 'Data plane URL (overrides HH_DATA_PLANE_URL env var)')
    .option('--base-url <url>', '(Deprecated, use --data-plane-url) Data plane URL')
    .option('--control-plane-api-key <key>', 'Control plane API key (overrides HH_CONTROL_PLANE_API_KEY env var)')
    .option('--control-plane-url <url>', 'Control plane URL (overrides HH_CONTROL_PLANE_URL env var)')
    .option('--verbose', 'Log the resolved API URL, masked API key, and CLI version on startup');
registerCommands(program);
program.action(() => {
    if (!process.argv.includes('--help') && !process.argv.includes('-h')) {
        console.error('Error: command is required\n');
    }
    program.help();
});
program.parseAsync(process.argv).catch((err) => {
    const message = describeMissingApiKey(err) ??
        describeMalformedApiKey(err) ??
        (err instanceof Error ? err.message : String(err));
    console.error(message);
    process.exit(1);
});
//# sourceMappingURL=index.js.map