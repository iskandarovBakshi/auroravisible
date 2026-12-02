import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: 'http://localhost:3100',
  },
  webServer: {
    command: 'pnpm exec next start -p 3100',
    url: 'http://localhost:3100',
    env: { SOURCE_FIXTURES: '1', FIXED_NOW: '2026-10-11T18:00:00Z' },
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
