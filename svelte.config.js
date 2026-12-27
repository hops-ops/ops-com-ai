import cloudflare from '@sveltejs/adapter-cloudflare';
import staticAdapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

// DEPLOY_TARGET=static writes prerendered files to build/ for the nginx image that
// runs on the Hops production cluster. The default stays the Cloudflare adapter.
const staticSite = process.env.DEPLOY_TARGET === 'static';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	preprocess: vitePreprocess(),
	kit: {
		adapter: staticSite ? staticAdapter({ fallback: '404.html' }) : cloudflare()
	}
};

export default config;
