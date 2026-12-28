# ops.com.ai

Umbrella website for [ops.com.ai](https://ops.com.ai) — open-source control-plane infrastructure and the home of [Hops](https://hops.ops.com.ai).

Built with SvelteKit and prerendered to static files. The public landing page is static/prerendered and does not require authentication.

## Development

```bash
npm install
npm run dev
npm run check
npm run build
```

The dev server defaults to `http://localhost:5173`.

## Deployment

Production serves `ops.com.ai` from the Hops production EKS cluster, the same way as `hops.ops.com.ai` and `patrickleescott.com`:

- `Dockerfile` builds the prerendered site (`DEPLOY_TARGET=static`, `@sveltejs/adapter-static`) into an nginx image.
- A push to `main` builds an ARM64 image, pushes it to ECR as `sha-<commit>`, and pins it in [hops-prod-env](https://github.com/hops-ops/hops-prod-env) (`.github/workflows/deploy-production.yaml`). Argo CD syncs it from there.
- `.gitops/deploy` is the chart that runs: the site, an HTTP-to-HTTPS redirect, and a redirect from `www.ops.com.ai` to `https://ops.com.ai`.
- `.gitops/promote` is the Argo CD Application written to the environment repository.
- DNS for `ops.com.ai` and `www.ops.com.ai` comes from ExternalDNS on the platform gateway (`hops-ops/hops-gitops`), with cert-manager certificates.

The workflow assumes the IAM role `hops-ops-com-ai-ci` and pushes to `hops-prod-env` with the `PROD_ENV_DEPLOY_KEY` secret.

The Cloudflare Worker config (`wrangler.jsonc`) is kept for local preview only.

## Indexing

- Canonical URL: `https://ops.com.ai/`
- [`/robots.txt`](https://ops.com.ai/robots.txt)
- [`/sitemap.xml`](https://ops.com.ai/sitemap.xml)
