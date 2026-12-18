import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
const mode = process.argv[2] ?? 'check';
if (!['check', 'update'].includes(mode)) throw new Error('Use check or update');
const root = process.cwd();
const baselines = resolve('tests/visual/baselines');
const results = resolve('test-results');
mkdirSync(baselines, { recursive: true });
mkdirSync(results, { recursive: true });
const run = (args) => execFileSync('docker', args, { stdio: 'inherit' });
run([
  'build',
  '--platform',
  'linux/amd64',
  '-f',
  'tooling/visual/Dockerfile',
  '-t',
  'email-kit-visual:local',
  root,
]);
run([
  'run',
  '--rm',
  '--platform',
  'linux/amd64',
  '--init',
  '--ipc=host',
  '-v',
  `${baselines}:/workspace/tests/visual/baselines`,
  '-v',
  `${results}:/workspace/test-results`,
  'email-kit-visual:local',
  'sh',
  '-c',
  `node scripts/check-visual-coverage.mjs && pnpm test:visual${mode === 'update' ? ' --update-snapshots=all' : ''}`,
]);
