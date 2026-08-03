<script lang="ts">
	import type { Snippet } from 'svelte';
	import { cn } from '$lib/utils';

	type Props = {
		/** 内容最大宽度：sm 用于正文类页面，md 为默认，lg 用于宽排布。 */
		width?: 'sm' | 'md' | 'lg';
		class?: string;
		children: Snippet;
	};

	let { width = 'md', class: className, children }: Props = $props();

	const WIDTHS = {
		sm: 'max-w-3xl',
		md: 'max-w-5xl',
		lg: 'max-w-6xl'
	} as const;
</script>

<div class={cn('mx-auto w-full px-6', WIDTHS[width], className)}>
	{@render children()}
</div>
