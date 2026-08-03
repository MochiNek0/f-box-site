<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	type Props = {
		padding?: 'none' | 'sm' | 'md' | 'lg';
		/** 悬停时边框加深，用于可点击/可交互的卡片。 */
		interactive?: boolean;
		class?: string;
		children: Snippet;
	};

	let { padding = 'md', interactive = false, class: className, children }: Props = $props();

	const PADDING = { none: '', sm: 'p-4', md: 'p-6', lg: 'p-8' } as const;
</script>

<div
	class={cn(
		'border-line bg-surface rounded-2xl border',
		PADDING[padding],
		interactive && 'hover:border-brand/40 transition-colors duration-200',
		className
	)}
>
	{@render children()}
</div>
