import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  // BASE_URL=http://localhost:3101 npx playwright test → test a static build (`npm run build`, then serve out/) instead of the dev server
  webServer: process.env.BASE_URL ? undefined : { command: 'npm run dev', url: 'http://localhost:3100', reuseExistingServer: true, timeout: 120_000 },
  use: { baseURL: process.env.BASE_URL || 'http://localhost:3100' },
  projects: [
    { name: 'mobile-sm', use: { viewport: { width: 320, height: 640 } } },
    { name: 'mobile', use: { viewport: { width: 375, height: 800 } } },
    { name: 'mobile-414', use: { viewport: { width: 414, height: 896 } } },
    { name: 'mobile-landscape', use: { viewport: { width: 568, height: 320 } } },
    { name: 'tablet', use: { viewport: { width: 768, height: 1024 } } },
    { name: 'tablet-820', use: { viewport: { width: 820, height: 1180 } } },
    { name: 'laptop-sm', use: { viewport: { width: 1024, height: 768 } } },
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'desktop-lg', use: { viewport: { width: 1920, height: 1080 } } },
  ],
});
