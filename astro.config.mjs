// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// Replace with the real domain once it is bought (used for canonical URL,
// sitemap and the WhatsApp/social link-preview image).
export default defineConfig({
  site: 'https://example.com',
  integrations: [
    // Legal pages are noindex, so keep them out of the sitemap too.
    sitemap({ filter: (page) => !/\/(impressum|privacy)\/?$/.test(page) }),
  ],
  vite: { plugins: [tailwindcss()] },
  build: { inlineStylesheets: 'always' },
});
