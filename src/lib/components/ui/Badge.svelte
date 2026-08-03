<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	type Props = {
		variant?: 'neutral' | 'brand';
		class?: string;
		children: Snippet;
	};

	let { variant = 'neutral', class: className, children }: Props = $props();

	const VARIANTS = {
		neutral: 'border-line text-muted bg-canvas',
		brand: 'border-brand/25 text-brand bg-brand/10'
	} as const;
</script>

<span
	class={cn(
		'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium',
		VARIANTS[variant],
		className
	)}
>
	{@render children()}
</span>
