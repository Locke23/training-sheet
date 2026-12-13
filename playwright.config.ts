import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests', timeout: 120_000,
  use: { baseURL: 'http://localhost:4173', launchOptions: { executablePath: process.env.CHROME_PATH || undefined, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] } },
  webServer: { command: 'npx vite preview --port 4173 --strictPort', port: 4173, reuseExistingServer: true }
});
