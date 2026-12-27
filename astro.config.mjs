import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.akamerlander.xyz',
  output: 'static',
  trailingSlash: 'ignore',
  redirects: {
    '/inicio': '/',
    '/pena-home-multipitch': '/pena-home/multipitch',
    '/pena-alicante-deportiva': '/pena-alicante/deportiva',
    '/pena-alicante-multipitch': '/pena-alicante/multipitch',
  },
  build: {
    format: 'directory',
  },
});
