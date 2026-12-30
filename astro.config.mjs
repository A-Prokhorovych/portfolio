// @ts-check
import { defineConfig } from 'astro/config';
import prokhaCaseFooter from './integrations/prokha-case-footer.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://a-prokhorovych.github.io',
  base: '/portfolio/',
  integrations: [prokhaCaseFooter()],
});
