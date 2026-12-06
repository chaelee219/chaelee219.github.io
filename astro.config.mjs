// @ts-check
import { defineConfig } from 'astro/config';

// The site lives at https://chaelee219.github.io (a GitHub "user site"),
// so every page sits at the root, e.g. /p/10/.
export default defineConfig({
  site: 'https://chaelee219.github.io',
  trailingSlash: 'ignore',
});
