import tseslint from 'typescript-eslint';
export default tseslint.config(
  {
    ignores: [
      '**/dist/**',
      '**/.react-email/**',
      '.agents/work/**',
      '.artifacts/**',
      'playwright-report/**',
      'test-results/**',
    ],
  },
  ...tseslint.configs.recommended,
  {
    files: ['packages/emails/src/**/*.{ts,tsx}'],
    ignores: ['**/*.visual.test.tsx'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          paths: [
            'fastify',
            '@email-kit/testing',
            '@email-kit/api',
            '@playwright/test',
            'vitest',
          ],
          patterns: ['**/apps/**', '**/packages/testing/**'],
        },
      ],
    },
  },
  {
    files: ['**/*.{ts,tsx}'],
    rules: { '@typescript-eslint/no-explicit-any': 'error' },
  },
);
