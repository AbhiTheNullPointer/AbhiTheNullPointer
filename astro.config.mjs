import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://abhithenullpointer.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
