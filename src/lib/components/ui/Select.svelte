<script lang="ts">
	import type { HTMLSelectAttributes } from 'svelte/elements';
	import { controlClasses } from './control';
	import { cn } from '$lib/utils';
	import Icon from './Icon.svelte';

	type Props = Omit<HTMLSelectAttributes, 'value'> & {
		label: string;
		options: readonly string[];
		hint?: string;
		value?: string;
	};

	let {
		label,
		options,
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
	<div class="relative">
		<select
			{id}
			{required}
			bind:value
			class={cn(controlClasses, 'cursor-pointer appearance-none pr-10', className)}
			{...rest}
		>
			{#each options as option (option)}
				<option value={option}>{option}</option>
			{/each}
		</select>
		<Icon
			name="chevronDown"
			size={16}
			class="text-muted pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2"
		/>
	</div>
	{#if hint}<p class="text-muted text-xs">{hint}</p>{/if}
</div>
