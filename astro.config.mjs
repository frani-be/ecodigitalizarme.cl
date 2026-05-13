import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://frani-be.github.io',
  base: '/ecodigitalizarme.cl/',
  output: 'static',
  build: {
    assets: 'assets'
  }
});
