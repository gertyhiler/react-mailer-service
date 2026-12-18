import {
  mkdtempSync,
  readFileSync,
  writeFileSync,
  rmSync,
  readdirSync,
} from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
const temporary = mkdtempSync(join(tmpdir(), 'email-consumer-'));
const run = (command, args, cwd) =>
  execFileSync(command, args, { cwd, stdio: 'inherit' });
try {
  run('pnpm', ['--filter', '@email-kit/emails', 'build'], process.cwd());
  run(
    'pnpm',
    ['pack', '--pack-destination', temporary],
    resolve('packages/emails'),
  );
  const tarball = readdirSync(temporary).find((name) => name.endsWith('.tgz'));
  if (!tarball) throw new Error('Package tarball not found');
  const contents = execFileSync('tar', ['-tzf', join(temporary, tarball)], {
    encoding: 'utf8',
  });
  if (/visual\.test|node_modules|apps\/|tests\//.test(contents))
    throw new Error('Development files leaked into package');
  writeFileSync(
    join(temporary, 'package.json'),
    JSON.stringify({ private: true, type: 'module' }),
  );
  run(
    'npm',
    [
      'install',
      '--ignore-scripts',
      '--no-audit',
      '--no-fund',
      `./${tarball}`,
      'react@19.3.0',
      'react-dom@19.3.0',
      'typescript@5.9.3',
      '@types/react@19.2.7',
    ],
    temporary,
  );
  const example = readFileSync('examples/node-consumer/render.mjs', 'utf8');
  writeFileSync(join(temporary, 'render.mjs'), example);
  writeFileSync(
    join(temporary, 'consumer.mts'),
    `import { verificationCode } from '@email-kit/emails/templates/verification-code';\nverificationCode.schema.parse(verificationCode.example);\nimport { catalog, renderTemplate } from '@email-kit/emails';\nawait renderTemplate(catalog, 'account/auth/verification-code', verificationCode.example);\n`,
  );
  run('node', ['render.mjs'], temporary);
  run(
    'node',
    [
      'node_modules/typescript/bin/tsc',
      '--noEmit',
      '--module',
      'NodeNext',
      '--moduleResolution',
      'NodeNext',
      '--target',
      'ES2022',
      '--skipLibCheck',
      'consumer.mts',
    ],
    temporary,
  );
  console.log(
    'Packed ESM, subpath imports and TypeScript declarations passed outside the workspace.',
  );
} finally {
  rmSync(temporary, { recursive: true, force: true });
}
