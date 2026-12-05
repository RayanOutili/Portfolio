// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://rayan-outili.fr',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
});
