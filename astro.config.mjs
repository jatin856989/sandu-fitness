import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live domain. Set SITE_URL in the host's settings once the client's
// domain is bought; Vercel and Netlify supply their own URL until then.
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const site =
  process.env.SITE_URL ||
  (vercel && `https://${vercel}`) ||
  process.env.URL ||
  'https://sandhu-fitness.example';

export default defineConfig({
  site,
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
  build: { inlineStylesheets: 'auto' },
});
