import { defineConfig } from 'astro/config';

// Alan adı belli olunca "site" satırını güncelle (ör. https://prizrenli.com)
export default defineConfig({
  site: 'https://prizrenli.com',
  trailingSlash: 'always',
});
