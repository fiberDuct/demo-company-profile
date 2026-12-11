// @ts-check
import { defineConfig } from 'astro/config';
import relativeLinks from 'astro-relative-links';
// https://astro.build/config

export default defineConfig({
  site: 'https://fiberduct.github.io',
  base: '/demo-company-profile',
  integrations: [relativeLinks()],
});
