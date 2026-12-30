import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://tazrm.example.com',
  vite: {
    plugins: [tailwindcss()],
  },
});
