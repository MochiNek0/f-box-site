<script lang="ts">
	import Button from './Button.svelte';
	import Icon from './Icon.svelte';
	import { cn } from '$lib/utils';

	type Props = {
		items: readonly {
			q: string;
			a: string;
			steps?: readonly { text: string; path?: string; cmd?: string }[];
			link?: { label: string; href: string };
		}[];
		class?: string;
	};

	const codeClasses =
		'border-line bg-canvas mt-2 block overflow-x-auto rounded-lg border px-2.5 py-1.5 font-mono text-xs';

	let { items, class: className }: Props = $props();
</script>

<!-- 用原生 <details>：无 JS 也能展开，键盘与读屏行为由浏览器保证。 -->
<div class={cn('border-line divide-line divide-y rounded-2xl border', className)}>
	{#each items as item (item.q)}
		<details class="group">
			<summary
				class="hover:text-brand flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-left font-medium transition-colors"
			>
				<span class="text-pretty">{item.q}</span>
				<Icon
					name="chevronDown"
					size={18}
					class="text-muted transition-transform duration-200 group-open:rotate-180"
				/>
			</summary>
			<div class="px-5 pb-5">
				<p class="text-muted text-sm leading-relaxed text-pretty">{item.a}</p>

				{#if item.steps}
					<ol class="mt-4 space-y-3">
						{#each item.steps as step, i (step.text)}
							<li class="flex gap-3">
								<span
									class="bg-brand/10 text-brand mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold"
								>
									{i + 1}
								</span>
								<div class="min-w-0 flex-1">
									<p class="text-muted text-sm leading-relaxed text-pretty">{step.text}</p>
									{#if step.path}
										<code class={codeClasses}>{step.path}</code>
									{/if}
									{#if step.cmd}
										<!-- whitespace-pre 保留多行命令的换行；PS> 提示符用 padding 留空，
										     不占字符，复制时也不会被带上。 -->
										<code class={cn(codeClasses, 'whitespace-pre')}
											><span class="text-muted/60 pr-1.5 select-none">PS&gt;</span>{step.cmd}</code
										>
									{/if}
								</div>
							</li>
						{/each}
					</ol>
				{/if}

				{#if item.link}
					<div class="mt-5">
						<!-- download="" 而不是 download：后者会被渲染成 download="true"，
						     浏览器会把它当成建议的文件名，存下来的文件就叫 true。 -->
						<Button href={item.link.href} variant="secondary" size="sm" download="">
							<Icon name="download" size={15} />
							{item.link.label}
						</Button>
					</div>
				{/if}
			</div>
		</details>
	{/each}
</div>

<style>
	/* Safari 需要显式去掉三角标记 */
	summary::-webkit-details-marker {
		display: none;
	}
</style>
