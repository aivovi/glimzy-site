// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// `site` is a placeholder until the domain is settled (PRD open question #1).
// It is the single source for canonical URLs, sitemap and robots.txt.
export default defineConfig({
  site: 'https://glimzy.com',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/og'),
    }),
  ],
});
