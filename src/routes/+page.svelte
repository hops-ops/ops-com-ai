<script lang="ts">
	import {
		CANONICAL_URL,
		DESCRIPTION,
		GITHUB_URL,
		HOPS_URL,
		OG_DESCRIPTION,
		OG_TITLE,
		TITLE,
		UNBOUNDED_URL,
		jsonLd
	} from '$lib/site';

	const platformYaml = `apiVersion: hops.io/v1alpha1
kind: Platform
metadata:
  name: my-platform
spec:
  cluster:
    type: eks-auto-mode
  gitops:
    enabled: true
  environments:
    - staging
    - production`;
</script>

<svelte:head>
	<title>{TITLE}</title>
	<meta name="description" content={DESCRIPTION} />
	<link rel="canonical" href={CANONICAL_URL} />
	<meta name="robots" content="index,follow" />

	<meta property="og:title" content={OG_TITLE} />
	<meta property="og:description" content={OG_DESCRIPTION} />
	<meta property="og:url" content={CANONICAL_URL} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="ops.com.ai" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={OG_TITLE} />
	<meta name="twitter:description" content={OG_DESCRIPTION} />

	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`}
</svelte:head>

<section class="hero">
	<div class="hero-grid-bg" aria-hidden="true"></div>
	<div class="container hero-grid">
		<div class="hero-copy">
			<p class="eyebrow">ops.com.ai</p>
			<h1>Own your cloud. Ship faster.</h1>
			<p class="subhead">
				ops.com.ai builds open-source control-plane infrastructure for engineering teams that want
				developer velocity without renting a black box—or spending 18 months building an internal
				platform from scratch.
			</p>
			<div class="hero-ctas">
				<a class="btn btn-primary" href={HOPS_URL} rel="noopener noreferrer">Explore Hops →</a>
				<a class="btn btn-ghost" href={GITHUB_URL} rel="noopener noreferrer">GitHub</a>
			</div>
		</div>

		<figure class="code-panel">
			<figcaption>
				<span>platform.yaml</span>
				<span>declare → reconcile</span>
			</figcaption>
			<pre><code>{platformYaml}</code></pre>
		</figure>
	</div>
</section>

<section class="section" id="platform">
	<div class="container split">
		<div>
			<p class="eyebrow section-kicker">The third path</p>
			<h2 class="section-title">You’re not in the platform business. You just need one.</h2>
		</div>
		<div class="section-copy">
			<p>
				Most teams get stuck between two bad defaults: rent a convenience PaaS you outgrow and can’t
				inspect, or burn $300k+ and a year of engineering building custom platform glue from scratch.
				ops.com.ai exists for the third path—open, declarative operations foundations you actually
				own.
			</p>
			<p>
				Everything we build follows the control-plane model: declare desired state in Git,
				continuously reconcile to reality, and expose deterministic, self-service APIs that both
				developers and AI agents can operate safely.
			</p>
		</div>
	</div>
</section>

<section class="section hops" id="hops">
	<div class="container">
		<p class="eyebrow section-kicker">Flagship Project</p>
		<h2 class="section-title wide">Hops — Open-Source Control Plane & GitOps Platform</h2>
		<p class="hops-body">
			Hops is our flagship open-source platform for CTOs, founders, and platform engineers. Start
			with Local GitOps on your laptop via hops-cli to feel declare → reconcile in minutes, then
			scale on your terms across Hops Cloud, Bootstrap, self-hosted, or managed support. Built on
			proven open-source foundations (Crossplane, Argo CD, Kubernetes / EKS) so there’s no vendor
			lock-in.
		</p>

		<div class="proof">
			<article>
				<h3>Start small</h3>
				<p>Prove one control-plane milestone locally with <code>hops-cli</code> before making a big platform bet.</p>
			</article>
			<article>
				<h3>Own the stack</h3>
				<p>Open-source foundation with clean handoff/orphan paths—your cloud, your rules.</p>
			</article>
			<article>
				<h3>Built for humans and AI</h3>
				<p>Declarative, inspectable APIs instead of fragile dashboard click-ops.</p>
			</article>
		</div>

		<div class="hero-ctas">
			<a class="btn btn-primary" href={HOPS_URL} rel="noopener noreferrer">Visit hops.ops.com.ai</a>
			<a class="btn btn-ghost" href={GITHUB_URL} rel="noopener noreferrer">View on GitHub</a>
		</div>
	</div>
</section>

<section class="section" id="ecosystem">
	<div class="container">
		<p class="eyebrow section-kicker">Ecosystem</p>
		<h2 class="section-title wide">The ops.com.ai umbrella</h2>
		<p class="hops-body">
			ops.com.ai is the home for AI-native platform engineering and open-source cloud infrastructure
			by Patrick Lee Scott / Unbounded. Hops is the flagship. Additional control-plane projects will
			land here as they ship.
		</p>

		<div class="eco-grid">
			<a class="eco-card live" href={HOPS_URL} rel="noopener noreferrer">
				<span class="status">Live</span>
				<h3>Hops</h3>
				<p>Composable Crossplane platform for AWS and Kubernetes operations teams.</p>
			</a>
			<div class="eco-card">
				<span class="status muted">Upcoming</span>
				<h3>More control-plane tools</h3>
				<p>Open foundations for teams that want inspectable APIs, GitOps, and cloud ownership.</p>
			</div>
			<a class="eco-card" href={UNBOUNDED_URL} rel="noopener noreferrer">
				<span class="status">Consulting</span>
				<h3>Unbounded</h3>
				<p>Retainer and platform engineering support for teams putting Hops into production.</p>
			</a>
		</div>
	</div>
</section>

<section class="section cta-band" id="contact">
	<div class="container cta-inner">
		<div>
			<p class="eyebrow section-kicker">Work with us</p>
			<h2>Need a platform you actually own?</h2>
			<p>
				Start with Hops, inspect the source, or talk through a retainer if you want help landing it
				in production.
			</p>
		</div>
		<div class="hero-ctas">
			<a class="btn btn-primary" href={HOPS_URL} rel="noopener noreferrer">Explore Hops →</a>
			<a class="btn btn-ghost" href={UNBOUNDED_URL} rel="noopener noreferrer">unbounded.tech</a>
		</div>
	</div>
</section>

<style>
	.hero {
		position: relative;
		padding: 4.5rem 0 5rem;
		overflow: hidden;
		border-bottom: 1px solid var(--navy-line);
	}

	.hero-grid-bg {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(rgba(244, 241, 234, 0.035) 1px, transparent 1px),
			linear-gradient(90deg, rgba(244, 241, 234, 0.035) 1px, transparent 1px);
		background-size: 48px 48px;
		mask-image: linear-gradient(180deg, rgba(0, 0, 0, 0.7), transparent 92%);
		pointer-events: none;
	}

	.hero-grid {
		position: relative;
		display: grid;
		gap: 2.5rem;
		align-items: center;
	}

	h1 {
		font-size: clamp(2.4rem, 7vw, 4.6rem);
		max-width: 12ch;
		margin: 1rem 0 1.25rem;
	}

	.subhead {
		max-width: 42rem;
		font-size: 1.08rem;
		color: var(--text);
	}

	.hero-ctas {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.75rem;
	}

	.code-panel {
		margin: 0;
		background: #0e1626;
		border: 1px solid var(--navy-line-strong);
		border-radius: 16px;
		overflow: hidden;
		box-shadow: 0 24px 60px rgba(0, 0, 0, 0.28);
	}

	.code-panel figcaption {
		display: flex;
		justify-content: space-between;
		gap: 1rem;
		padding: 0.85rem 1rem;
		border-bottom: 1px solid var(--navy-line);
		font-family: var(--font-mono);
		font-size: 0.75rem;
		color: var(--muted);
	}

	.code-panel pre {
		margin: 0;
		padding: 1.15rem 1.1rem 1.3rem;
		overflow-x: auto;
	}

	.code-panel code {
		font-family: var(--font-mono);
		font-size: 0.82rem;
		line-height: 1.7;
		color: #f0d7a8;
		white-space: pre;
	}

	.split {
		display: grid;
		gap: 2rem;
	}

	.section-title.wide {
		max-width: 22ch;
	}

	.hops {
		background: var(--navy-mid);
		border-block: 1px solid var(--navy-line);
	}

	.hops-body {
		max-width: 68ch;
		margin-top: 1.25rem;
		font-size: 1.05rem;
	}

	.proof {
		display: grid;
		gap: 1rem;
		margin-top: 2rem;
	}

	.proof article,
	.eco-card {
		background: var(--navy-card);
		border: 1px solid var(--navy-line);
		border-radius: 14px;
		padding: 1.25rem;
	}

	.proof h3,
	.eco-card h3 {
		font-size: 1.1rem;
		margin-bottom: 0.55rem;
	}

	.proof p,
	.eco-card p {
		color: var(--muted);
	}

	.proof code {
		font-family: var(--font-mono);
		font-size: 0.88em;
		color: var(--orange-light);
	}

	.eco-grid {
		display: grid;
		gap: 1rem;
		margin-top: 2rem;
	}

	.eco-card {
		text-decoration: none;
		display: block;
		transition: border-color 0.2s var(--ease);
	}

	a.eco-card:hover {
		border-color: var(--orange);
	}

	.status {
		display: inline-block;
		margin-bottom: 0.8rem;
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--orange-light);
	}

	.status.muted {
		color: var(--muted);
	}

	.cta-band {
		padding-top: 2rem;
	}

	.cta-inner {
		display: grid;
		gap: 1.5rem;
		padding: 2rem;
		border: 1px solid var(--navy-line-strong);
		border-radius: 18px;
		background: #10192b;
	}

	.cta-inner h2 {
		font-size: clamp(1.6rem, 3vw, 2.2rem);
		margin: 0.4rem 0 0.8rem;
	}

	.cta-inner p {
		max-width: 46ch;
		color: var(--text);
	}

	@media (--tablet-up) {
		.proof,
		.eco-grid {
			grid-template-columns: repeat(3, 1fr);
		}
	}

	@media (--desktop-up) {
		.hero {
			padding: 6.5rem 0 6rem;
		}

		.hero-grid,
		.split,
		.cta-inner {
			grid-template-columns: 1.05fr 0.95fr;
			gap: 3.5rem;
		}

		.cta-inner {
			align-items: center;
		}
	}
</style>
