import { defineConfig } from 'cf/config';

export default defineConfig({
  worker: {
    name: 'servis-website',
    compatibilityDate: '2026-12-29',
  },
});
