<script lang="ts">
	import type { Snippet } from 'svelte';
	import Container from './Container.svelte';
	import { cn } from '$lib/utils';

	type Props = {
		id?: string;
		eyebrow?: string;
		title?: string;
		description?: string;
		/** 标题区居中，用于首页这类展示型区块。 */
		centered?: boolean;
		width?: 'sm' | 'md' | 'lg';
		/** 上下留白节奏，全站只有这三档。 */
		spacing?: 'sm' | 'md' | 'lg';
		class?: string;
		children: Snippet;
	};

	let {
		id,
		eyebrow,
		title,
		description,
		centered = false,
		width = 'md',
		spacing = 'md',
		class: className,
		children
	}: Props = $props();

	const SPACING = { sm: 'py-12', md: 'py-16 sm:py-20', lg: 'py-20 sm:py-28' } as const;
</script>

<section {id} class={cn(SPACING[spacing], className)}>
	<Container {width}>
		{#if eyebrow || title || description}
			<header class={cn('mb-10 max-w-2xl', centered && 'mx-auto text-center')}>
				{#if eyebrow}
					<p class="text-brand mb-3 text-xs font-semibold tracking-[0.18em] uppercase">
						{eyebrow}
					</p>
				{/if}
				{#if title}
					<h2 class="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h2>
				{/if}
				{#if description}
					<p class="text-muted mt-3 leading-relaxed text-pretty">{description}</p>
				{/if}
			</header>
		{/if}
		{@render children()}
	</Container>
</section>
