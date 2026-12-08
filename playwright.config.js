import { defineConfig, devices } from '@playwright/test';
import { baseURL } from './configs/environment.js';

export default defineConfig({
  testDir: './tests',
  workers: 1,
  timeout: 90000,
  expect: { timeout: 10000 },
  retries: 1,
  forbidOnly: Boolean(process.env.CI),
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
});
