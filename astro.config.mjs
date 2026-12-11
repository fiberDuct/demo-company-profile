// @ts-check
import { defineConfig } from 'astro/config';
// https://astro.build/config

import relativeLinks from 'astro-relative-links';

export default defineConfig({
  site: 'https://fiberduct.github.io',
  base: '/demo-company-profile',
  integrations: [relativeLinks()],
});
