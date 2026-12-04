// @ts-check
import { defineConfig } from 'astro/config';

// Local overrides (gitignored): SITE_URL for canonical/og URLs on a preview
// host, ALLOWED_HOSTS (comma-separated) for tunnels hitting the dev/preview server.
try {
  process.loadEnvFile('.env.local');
} catch {}

export default defineConfig({
  site: process.env.SITE_URL ?? 'https://derailed.ai',
  trailingSlash: 'ignore',
  markdown: { shikiConfig: { theme: 'github-dark-high-contrast' } },
  server: {
    allowedHosts: (process.env.ALLOWED_HOSTS ?? '').split(',').filter(Boolean),
  },
});
