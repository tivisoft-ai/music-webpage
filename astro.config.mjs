// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://leovinz.com',
  // GitHub Pages sirve /ruta/index.html y redirige /ruta -> /ruta/.
  // Por eso todas las URL canónicas terminan en "/".
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({
      // Las páginas noindex (landings de Ads y la redirección /sticker/) no van al sitemap.
      filter: (page) => !page.includes('/lp/') && !page.includes('/sticker/'),
      lastmod: new Date(),
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
