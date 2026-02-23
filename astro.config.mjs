import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import icon from 'astro-icon';

export default defineConfig({
  site: 'https://ai-ranking-skool.pages.dev',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    icon(),
    sitemap({
      filter: (page) => !page.includes('/api/'),
      changefreq: 'monthly',
      priority: 0.7,
      serialize(item) {
        if (item.url === 'https://ai-ranking-skool.pages.dev/') {
          item.priority = 1.0;
          item.changefreq = 'weekly';
        }
        if (item.url.includes('/communities/')) {
          item.priority = 0.9;
          item.changefreq = 'monthly';
        }
        if (item.url.includes('/about/') || item.url.includes('/contact/')) {
          item.priority = 0.8;
        }
        if (item.url.includes('/blog/')) {
          item.priority = 0.6;
          item.changefreq = 'monthly';
        }
        return item;
      },
    }),
  ],
  vite: { plugins: [tailwindcss()] },
  adapter: cloudflare(),
});
