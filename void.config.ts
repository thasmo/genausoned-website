import { defineConfig } from 'void/config';

export default defineConfig({
	cloudflare: {
		compatibility_date: '2026-12-12',
		compatibility_flags: ['nodejs_als'],
		name: 'thasmo-genausoned-website',
		preview_urls: true,
		previews: {},
		routes: [
			{ custom_domain: true, pattern: 'genausoned.fyi' },
			{ custom_domain: true, pattern: 'www.genausoned.fyi' },
		],
		workers_dev: false,
	},
	inference: {
		appType: 'static',
		build: 'pnpm build',
		outputDir: 'dist/client',
	},
});
