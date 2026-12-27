<script lang="ts">
	import { GITHUB_URL, HOPS_URL } from '$lib/site';

	let open = $state(false);

	const close = () => {
		open = false;
	};
</script>

<header class="header">
	<div class="container bar">
		<a class="brand" href="/" aria-label="ops.com.ai home">
			<img src="/favicon.svg" alt="" width="32" height="32" />
			<span>ops.com.ai</span>
		</a>

		<button
			class="burger"
			type="button"
			aria-expanded={open}
			aria-controls="site-nav"
			aria-label={open ? 'Close menu' : 'Open menu'}
			onclick={() => (open = !open)}
		>
			<span></span>
			<span></span>
		</button>

		<nav id="site-nav" class="nav" class:open aria-label="Primary">
			<a href="/#platform" onclick={close}>Platform</a>
			<a href="/#hops" onclick={close}>Hops</a>
			<a href="/#ecosystem" onclick={close}>Ecosystem</a>
			<a href={GITHUB_URL} rel="noopener noreferrer" onclick={close}>GitHub</a>
			<a class="nav-cta" href={HOPS_URL} rel="noopener noreferrer" onclick={close}>Explore Hops</a>
		</nav>
	</div>
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 40;
		backdrop-filter: blur(16px);
		background: rgba(11, 18, 32, 0.86);
		border-bottom: 1px solid var(--navy-line);
	}

	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 4.5rem;
		gap: 1rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		text-decoration: none;
		color: var(--cream);
		font-weight: 700;
		letter-spacing: -0.03em;
	}

	.nav {
		display: none;
		align-items: center;
		gap: 1.25rem;
	}

	.nav a {
		text-decoration: none;
		color: var(--muted);
		font-size: 0.92rem;
		font-weight: 500;
	}

	.nav a:hover {
		color: var(--cream);
	}

	.nav-cta {
		color: var(--navy-deep) !important;
		background: var(--orange);
		padding: 0.55rem 0.85rem;
		border-radius: 8px;
		font-weight: 600 !important;
	}

	.burger {
		width: 44px;
		height: 44px;
		border: 1px solid var(--navy-line-strong);
		border-radius: 10px;
		background: transparent;
		display: grid;
		place-content: center;
		gap: 6px;
		cursor: pointer;
	}

	.burger span {
		display: block;
		width: 18px;
		height: 2px;
		background: var(--cream);
	}

	.nav.open {
		display: flex;
		position: absolute;
		top: 4.5rem;
		left: 0;
		right: 0;
		flex-direction: column;
		align-items: stretch;
		padding: 1rem 1.25rem 1.25rem;
		background: var(--navy-mid);
		border-bottom: 1px solid var(--navy-line);
	}

	@media (--desktop-up) {
		.burger {
			display: none;
		}

		.nav,
		.nav.open {
			display: flex;
			position: static;
			flex-direction: row;
			padding: 0;
			background: transparent;
			border: 0;
		}
	}
</style>
