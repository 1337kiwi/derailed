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
  // Retired technique pages point to where their content now lives.
  redirects: { '/techniques/recursive-decoy-tree': '/techniques/infinite-link-maze/' },
  markdown: { shikiConfig: { theme: 'github-dark-high-contrast' } },
  server: {
    allowedHosts: (process.env.ALLOWED_HOSTS ?? '').split(',').filter(Boolean),
  },
});
