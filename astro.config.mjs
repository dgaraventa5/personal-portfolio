import { defineConfig, passthroughImageService } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel/static';

// If sharp's native binary can't load (wrong Node architecture, skipped optional
// install), `astro dev` would answer every /_image request with a 500. Serve the
// original files instead so images still show. Builds keep sharp and fail loudly.
const devImageFallback = {
  name: 'dev-image-fallback',
  hooks: {
    'astro:config:setup': async ({ command, updateConfig, logger }) => {
      if (command !== 'dev') return;
      try {
        await import('sharp');
      } catch (err) {
        logger.warn(`sharp failed to load (${err.message.split('\n')[0]}). Serving unoptimized images in dev; run \`npm rebuild sharp\` to fix.`);
        updateConfig({ image: { service: passthroughImageService() } });
      }
    },
  },
};

export default defineConfig({
  site: 'https://domgaraventa.com',
  // Canonical URLs end in a slash; Vercel 308-redirects the slashless form.
  trailingSlash: 'always',
  // Conventional /sitemap.xml → Astro's sitemap-index.xml.
  redirects: {
    '/sitemap.xml': {
      status: 308,
      destination: '/sitemap-index.xml',
    },
    '/lore': {
      status: 308,
      destination: '/timeline/',
    },
    '/lore/': {
      status: 308,
      destination: '/timeline/',
    },
  },
  integrations: [
    mdx(),
    sitemap({
      // Coming-soon placeholders stay reachable but out of the sitemap (with noindex).
      filter: (page) =>
        !page.endsWith('/404/') &&
        !page.endsWith('/timeline/') &&
        !page.endsWith('/work/') &&
        !page.endsWith('/blog/'),
      lastmod: new Date(),
    }),
    devImageFallback,
  ],
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true }
  }),
  build: {
    inlineStylesheets: 'auto',
  },
});
