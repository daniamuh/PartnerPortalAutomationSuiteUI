// @ts-check
import { defineConfig, devices } from '@playwright/test';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',

  // ✅ MOVED: Top-level timeout for each test.
  timeout: 60000, // 60 seconds

  // ✅ MOVED: A top-level object for assertion timeouts.
  expect: {
    timeout: 30000, // 10 seconds
  },

  /* ✅ MERGED: Shared settings for all projects are in ONE 'use' object. */
  use: {
    // Properties from your second 'use' block are now here.
    actionTimeout: 30000, // 10 seconds
    //baseURL: 'http://localhost:3000',

    // Property from your first 'use' block.
    trace: 'on-first-retry',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        headless: false,
        viewport: { width: 1920, height: 1080 },
        launchOptions: {
          args: [
            '--window-size=1920,1080',
            '--force-device-scale-factor=1',
          ],
        },
        screen: { width: 1920, height: 1080 },
      },
    },

    /*
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    */
    
    /*
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    */
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});