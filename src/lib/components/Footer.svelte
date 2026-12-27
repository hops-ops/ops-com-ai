<script lang="ts">
	import { GITHUB_URL, HOPS_URL, UNBOUNDED_URL } from '$lib/site';
</script>

<footer class="footer">
	<div class="container grid">
		<div>
			<p class="brand">ops.com.ai</p>
			<p class="tag">Open-source control-plane infrastructure. Home of Hops.</p>
		</div>
		<nav aria-label="Footer">
			<a href={HOPS_URL} rel="noopener noreferrer">hops.ops.com.ai</a>
			<a href={GITHUB_URL} rel="noopener noreferrer">github.com/hops-ops</a>
			<a href={UNBOUNDED_URL} rel="noopener noreferrer">unbounded.tech</a>
		</nav>
	</div>
	<div class="container legal">
		<p>© {new Date().getFullYear()} ops.com.ai · Patrick Lee Scott / Unbounded</p>
	</div>
</footer>

<style>
	.footer {
		border-top: 1px solid var(--navy-line);
		padding: 3rem 0 2rem;
		background: #090e18;
	}

	.grid {
		display: grid;
		gap: 1.5rem;
	}

	.brand {
		color: var(--cream);
		font-weight: 700;
		margin-bottom: 0.4rem;
	}

	.tag,
	.legal p {
		color: var(--muted);
		font-size: 0.92rem;
	}

	nav {
		display: flex;
		flex-wrap: wrap;
		gap: 1rem 1.4rem;
	}

	nav a {
		color: var(--text);
		text-decoration: none;
		font-size: 0.92rem;
	}

	nav a:hover {
		color: var(--orange-light);
	}

	.legal {
		margin-top: 2rem;
		padding-top: 1.25rem;
		border-top: 1px solid var(--navy-line);
	}

	@media (--tablet-up) {
		.grid {
			grid-template-columns: 1.4fr 1fr;
			align-items: start;
		}

		nav {
			justify-content: flex-end;
		}
	}
</style>
