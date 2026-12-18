import { defineConfig } from '@playwright/test';
if (process.platform !== 'linux' && !process.argv.includes('--list')) {
  throw new Error(
    'Canonical screenshots run in Linux: use make visual or make visual-update',
  );
}
export default defineConfig({
  testDir: './packages/emails/src/emails',
  testMatch: '**/*.visual.test.tsx',
  snapshotPathTemplate:
    '{testDir}/../../../../tests/visual/baselines/{arg}{ext}',
  fullyParallel: true,
  workers: 2,
  retries: 0,
  forbidOnly: !!process.env.CI,
  updateSnapshots: 'none',
  reporter: [['list']],
  use: {
    browserName: 'chromium',
    viewport: { width: 800, height: 600 },
    locale: 'en-US',
    timezoneId: 'UTC',
    colorScheme: 'light',
    deviceScaleFactor: 1,
  },
});
