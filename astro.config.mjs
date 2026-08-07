// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO: swap for the real domain once it's registered
  site: 'https://mavensolutions.dev',
  vite: {
    plugins: [tailwindcss()],
  },
});
