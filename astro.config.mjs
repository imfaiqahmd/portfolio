import { defineConfig } from 'astro/config';
export default defineConfig({
  site: 'https://imfaiqahmd.github.io',
  base: '/portfolio',
  build: { inlineStylesheets: 'always' },
  i18n: { defaultLocale: 'en', locales: ['en', 'de'], routing: { prefixDefaultLocale: false } },
});
