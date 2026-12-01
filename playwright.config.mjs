import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:41630/mbt-blockly/' },
  webServer: {
    command: 'node ./node_modules/vite/bin/vite.js preview --host 127.0.0.1 --port 41630 --strictPort',
    url: 'http://127.0.0.1:41630/mbt-blockly/',
  },
});
