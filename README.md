# ops.com.ai

Umbrella website for [ops.com.ai](https://ops.com.ai) — open-source control-plane infrastructure and the home of [Hops](https://hops.ops.com.ai).

Built with SvelteKit, `@sveltejs/adapter-cloudflare`, and Wrangler. The public landing page is static/prerendered and does not require authentication.

## Development

```bash
npm install
npm run dev
npm run check
npm run build
```

The dev server defaults to `http://localhost:5173`.

## Deployment

Cloudflare custom domains are declared in `wrangler.jsonc` for `ops.com.ai` and `www.ops.com.ai`. After the SvelteKit build, the Worker redirects `www` to the apex host before serving prerendered pages or static files.

```bash
npm run deploy
```

GitHub Actions runs typecheck and production builds on pull requests and `main`. Pushes to `main` deploy with Wrangler when `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` secrets are present.

## Indexing

- Canonical URL: `https://ops.com.ai/`
- [`/robots.txt`](https://ops.com.ai/robots.txt)
- [`/sitemap.xml`](https://ops.com.ai/sitemap.xml)
