<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import { icons, type IconDef, type IconName } from '$lib/icons';
	import { cn } from '$lib/utils';

	type Props = SVGAttributes<SVGSVGElement> & {
		name: IconName;
		/** 像素尺寸，同时作用于宽高。 */
		size?: number;
		strokeWidth?: number;
	};

	let { name, size = 20, strokeWidth = 1.75, class: className, ...rest }: Props = $props();

	const icon = $derived<IconDef>(icons[name]);
</script>

<svg
	xmlns="http://www.w3.org/2000/svg"
	viewBox="0 0 24 24"
	width={size}
	height={size}
	fill={icon.solid ? 'currentColor' : 'none'}
	stroke={icon.solid ? 'none' : 'currentColor'}
	stroke-width={strokeWidth}
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={cn('shrink-0', className)}
	{...rest}
>
	<!-- 图标路径来自本地常量表，不含外部输入 -->
	{@html icon.body}
</svg>
