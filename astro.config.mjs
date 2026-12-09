import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://tulyra.hn3872767.workers.dev',
  output: 'static',
  integrations: [sitemap()],
});

