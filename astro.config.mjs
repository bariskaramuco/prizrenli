import { defineConfig } from 'astro/config';

// Alan adı belli olunca "site" satırını güncelle (ör. https://dagatasa.com)
export default defineConfig({
  site: 'https://dagatasa.com',
  trailingSlash: 'always',
});
