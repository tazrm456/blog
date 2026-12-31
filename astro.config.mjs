import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tazrm.web.id',
  vite: {
    plugins: [tailwindcss()],
  },
});
