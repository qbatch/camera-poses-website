import { defineConfig } from 'astro/config';

// Used for canonical and absolute Open Graph URLs. SITE_URL overrides it.
export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || 'https://posenote.lixul.com',
});
