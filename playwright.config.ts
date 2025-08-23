import { defineConfig, devices } from "@playwright/test";

import dotenv from "dotenv";
import path from "path";
dotenv.config({ path: path.resolve(__dirname, ".env") });
export default defineConfig({
  testDir: "./tests",

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: "html",

  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    trace: "on-first-retry",
  },

  projects: [
    {
      name: "spotify",
      testDir: "./tests",
      dependencies: ["token-setup"],
    },
    {
      name: "token-setup",
      testDir: "./tests",
      testMatch: "**/*.@(setup).?(c|m)[jt]s?(x)",
    },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
