<script lang="ts">
	import type { HTMLTextareaAttributes } from 'svelte/elements';
	import { controlClasses } from './control';
	import { cn } from '$lib/utils';

	type Props = Omit<HTMLTextareaAttributes, 'value'> & {
		label: string;
		hint?: string;
		value?: string;
	};

	let {
		label,
		hint,
		required,
		rows = 5,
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
	<textarea
		{id}
		{required}
		{rows}
		bind:value
		class={cn(controlClasses, 'resize-y leading-relaxed', className)}
		{...rest}
	></textarea>
	{#if hint}<p class="text-muted text-xs">{hint}</p>{/if}
</div>
