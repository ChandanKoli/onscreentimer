// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

import sitemap from '@astrojs/sitemap';

const NOINDEX_LOCALIZED_TIMER_RE =
  /^https:\/\/onscreentimer\.com\/(de|es|fr|it|ja|ko|pt-br)\/timer\//;

export default defineConfig({
  site: 'https://onscreentimer.com',
  trailingSlash: 'always',
  build: {
    format: 'directory'
  },

  vite: {
    plugins: [tailwindcss()]
  },

  integrations: [
    sitemap({
      filter: (page) =>
        !NOINDEX_LOCALIZED_TIMER_RE.test(page) &&
        page !== 'https://onscreentimer.com/privacy/'
    })
  ]
});
