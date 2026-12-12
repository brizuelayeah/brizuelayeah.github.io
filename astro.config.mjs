// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://brizuelayeah.github.io',
  trailingSlash: 'ignore',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: false },
  },
});
