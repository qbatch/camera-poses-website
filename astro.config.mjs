import { defineConfig } from 'astro/config';

// Set SITE_URL at build time (e.g. SITE_URL=https://your-domain) to emit
// canonical and absolute Open Graph URLs. Left unset while no domain exists.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
});
