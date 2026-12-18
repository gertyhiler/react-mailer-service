import { execFileSync } from 'node:child_process';
import { catalog } from '../packages/emails/dist/index.js';
const listing = JSON.parse(
  execFileSync(
    'pnpm',
    ['exec', 'playwright', 'test', '--list', '--reporter=json'],
    { encoding: 'utf8' },
  ),
);
if (listing.errors?.length) throw new Error('Playwright discovery failed');
const actual = [];
function visit(suite) {
  for (const spec of suite.specs ?? [])
    actual.push(`${suite.title}#${spec.title}`);
  for (const child of suite.suites ?? []) visit(child);
}
for (const suite of listing.suites) visit(suite);
const expected = [...catalog]
  .flatMap(([id, template]) =>
    ['example', ...Object.keys(template.scenarios)].map(
      (scenario) => `${id}#${scenario}`,
    ),
  )
  .sort();
if (JSON.stringify(actual.sort()) !== JSON.stringify(expected)) {
  console.error({ expected, actual });
  throw new Error(
    'Visual registrations must cover every catalog scenario exactly once',
  );
}
console.log(
  `Visual discovery covers ${expected.length} scenarios across ${catalog.size} templates.`,
);
