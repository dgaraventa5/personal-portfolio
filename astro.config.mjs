import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import vercel from '@astrojs/vercel/static';

export default defineConfig({
  site: 'https://domgaraventa.com',
  integrations: [mdx()],
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  build: {
    inlineStylesheets: 'auto',
  },
});
