// Static site: Astro pre-renders every page at build time and ships no client JS
// unless a component asks for it. Cloudflare serves ./dist as Workers static assets.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://box.ommishra.in',
  build: { inlineStylesheets: 'always' },
  // The brand tokens live one level up, in ../brand. Let Vite read them.
  vite: { server: { fs: { allow: ['..'] } } },
});
