// @ts-check
import { defineConfig } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';

// https://astro.build/config
export default defineConfig({
  // Site tamamen statik. Adapter, `cf build` çıktısını üretmek için gerekli.
  // session ve imageService ayarları, kurulumda gereksiz KV ve Images
  // kaynakları oluşmasını engeller.
  session: false,
  adapter: cloudflare({ imageService: 'compile' }),
});
