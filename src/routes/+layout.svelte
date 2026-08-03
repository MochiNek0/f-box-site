<script lang="ts">
	import './layout.css';
	import { site } from '$lib/config';
	import { theme } from '$lib/theme.svelte';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import FeedbackButton from '$lib/components/FeedbackButton.svelte';
	import SponsorModal from '$lib/components/SponsorModal.svelte';

	let { children } = $props();

	$effect(() => theme.init());
</script>

<svelte:head>
	<meta name="description" content={site.description} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:type" content="website" />
</svelte:head>

<a
	href="#main"
	class="bg-brand text-brand-fg sr-only rounded-lg px-4 py-2 focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50"
>
	跳到主要内容
</a>

<div class="flex min-h-screen flex-col">
	<Navbar />
	<main id="main" class="flex-1">
		{@render children()}
	</main>
	<Footer />
</div>

<FeedbackButton />
<SponsorModal />
