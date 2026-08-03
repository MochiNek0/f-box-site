<script lang="ts">
	import type { HTMLInputAttributes } from 'svelte/elements';
	import { controlClasses } from './control';
	import { cn } from '$lib/utils';

	type Props = Omit<HTMLInputAttributes, 'value'> & {
		label: string;
		hint?: string;
		value?: string;
	};

	let {
		label,
		hint,
		required,
		value = $bindable(''),
		class: className,
		...rest
	}: Props = $props();

	const id = $props.id();
</script>

<div class="space-y-1.5">
	<label for={id} class="block text-sm font-medium">
		{label}
		{#if required}<span class="text-brand" aria-hidden="true">*</span>{/if}
	</label>
	<input {id} {required} bind:value class={cn(controlClasses, className)} {...rest} />
	{#if hint}<p class="text-muted text-xs">{hint}</p>{/if}
</div>
