import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ecodigitalizarme.cl',
  output: 'static',
  build: {
    assets: 'assets'
  }
});
