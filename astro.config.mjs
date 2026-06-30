// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.vetresa.com', // TODO: confirm production URL
  integrations: [tailwind(), mdx(), sitemap()],
  devToolbar: {
    enabled: false
  },
  output: 'static',
  experimental: {
    fonts: [
      {
        provider: fontProviders.google(),
        name: 'Outfit',
        cssVariable: '--font-outfit',
        weights: [300, 400, 500, 600, 700],
        styles: ['normal'],
        subsets: ['latin'],
        fallbacks: ['ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      {
        provider: fontProviders.google(),
        name: 'Playfair Display',
        cssVariable: '--font-playfair',
        weights: [400, 500, 600, 700],
        styles: ['normal', 'italic'],
        subsets: ['latin'],
        fallbacks: ['Georgia', 'serif'],
      },
    ],
  },
});
