import cloudflare from '@astrojs/cloudflare';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import unocss from 'unocss/astro';
import { voidPlugin } from 'void';

export default defineConfig({
	adapter: cloudflare({
		configPath: './.void-wrangler.jsonc',
		imageService: 'passthrough',
	}),
	fonts: [
		{
			cssVariable: '--font-space-grotesk',
			name: 'Space Grotesk',
			options: {
				variants: [
					{
						src: ['@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff2'],
						style: 'normal',
						weight: 700,
					},
				],
			},
			provider: fontProviders.local(),
		},
	],
	integrations: [
		unocss(),
		sitemap(),
	],
	output: 'static',
	session: false,
	site: 'https://genausoned.fyi/',
	trailingSlash: 'always',
	vite: {
		plugins: [
			voidPlugin(),
		],
	},
});
