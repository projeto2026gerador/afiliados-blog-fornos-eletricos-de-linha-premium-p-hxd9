import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
	site: 'https://afiliados-blog-fornos-eletricos-de-linha-premium-p-hxd9.pages.dev',
	integrations: [sitemap()],
});