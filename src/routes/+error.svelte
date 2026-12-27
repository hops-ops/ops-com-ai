<script lang="ts">
	import { page } from '$app/state';
</script>

<svelte:head>
	<title>Page not found · ops.com.ai</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="section">
	<div class="container">
		<p class="eyebrow">ops.com.ai</p>
		<h1>{page.status}</h1>
		<p>{page.error?.message ?? 'This page is not on the umbrella.'}</p>
		<p class="back"><a href="/">Back to ops.com.ai</a></p>
	</div>
</section>

<style>
	h1 {
		font-size: clamp(3rem, 8vw, 5rem);
		margin: 0.8rem 0 1rem;
	}

	.back {
		margin-top: 1.5rem;
	}

	a {
		color: var(--orange-light);
	}
</style>
