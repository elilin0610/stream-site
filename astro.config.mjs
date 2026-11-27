// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://stream.elilin.dev',
  i18n: {
    locales: ['en', 'zh', 'ja'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
});
