const { defineConfig, devices } = require('@playwright/test');
const PORT = Number(process.env.BOHEME_PORT || 8765);
const GL = { launchOptions: { args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] } };
module.exports = defineConfig({
  testDir: __dirname,
  testMatch: /boheme\.spec\.js$/,
  timeout: 300000,
  expect: { timeout: 20000 },
  retries: process.env.CI ? 1 : 0,
  workers: 1,
  reporter: process.env.CI ? [['github'], ['list'], ['html', { outputFolder: 'report', open: 'never' }]] : [['list'], ['html', { outputFolder: 'report', open: 'never' }]],
  outputDir: 'test-results',
  use: { baseURL: `http://127.0.0.1:${PORT}/`, trace: 'retain-on-failure', screenshot: 'on' },
  webServer: process.env.BOHEME_NO_SERVER ? undefined : { command: `python3 -m http.server ${PORT} --bind 127.0.0.1`, cwd: require('path').join(__dirname, '..'), url: `http://127.0.0.1:${PORT}/index3D.html`, reuseExistingServer: true, timeout: 60000 },
  projects: [
    { name: 'Laptop Chrome', use: { ...devices['Desktop Chrome'], ...GL, viewport: { width: 1366, height: 768 } } },
    { name: 'Laptop Firefox', use: { ...devices['Desktop Firefox'], viewport: { width: 1366, height: 768 } } },
    { name: 'Mac Safari', use: { ...devices['Desktop Safari'], viewport: { width: 1440, height: 900 } } },
    { name: 'iPad landscape Safari', use: { ...devices['iPad (gen 7) landscape'] } },
    { name: 'iPad portrait Safari', use: { ...devices['iPad (gen 7)'] } },
    { name: 'Small laptop Chrome', use: { ...devices['Desktop Chrome'], ...GL, viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.25 } },
  ],
});
