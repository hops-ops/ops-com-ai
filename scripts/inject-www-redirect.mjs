import { readFileSync, writeFileSync } from 'node:fs';

const workerPath = '.svelte-kit/cloudflare/_worker.js';
const marker = 'www.ops.com.ai';
const needle = 'async fetch(req, env2, ctx) {';
const injection = `${needle}
    {
      const redirectUrl = new URL(req.url);
      if (redirectUrl.hostname === '${marker}') {
        redirectUrl.hostname = 'ops.com.ai';
        return Response.redirect(redirectUrl, 301);
      }
    }`;

// The static build for the Hops cluster has no worker; the gateway redirects www.
if (process.env.DEPLOY_TARGET === 'static') {
	process.exit(0);
}

const source = readFileSync(workerPath, 'utf8');

if (source.includes(`redirectUrl.hostname === '${marker}'`)) {
	process.exit(0);
}

if (!source.includes(needle)) {
	throw new Error(`Could not find worker fetch handler in ${workerPath}`);
}

writeFileSync(workerPath, source.replace(needle, injection));
