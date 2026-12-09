import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://elan-sk.github.io',
  fonts: [
    {
      name: 'Fjalla One',
      cssVariable: '--font-display',
      provider: fontProviders.google(),
      weights: [400],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['Impact', 'sans-serif'],
    },
    {
      name: 'Source Sans 3',
      cssVariable: '--font-body',
      provider: fontProviders.google(),
      weights: [400, 600, 700],
      styles: ['normal'],
      subsets: ['latin'],
      fallbacks: ['system-ui', 'sans-serif'],
    },
  ],
});
