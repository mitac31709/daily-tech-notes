import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://mitac31709.github.io',
  base: '/daily-tech-notes',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
