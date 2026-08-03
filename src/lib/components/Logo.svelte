<script lang="ts">
    import { site } from "$lib/config";

    type Props = {
        /** 只显示标记、不显示文字。 */
        markOnly?: boolean;
        size?: number;
    };

    let { markOnly = false, size = 30 }: Props = $props();
</script>

<span class="inline-flex items-center gap-2.5">
    <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        class="shrink-0"
    >
        <rect
            x="1.25"
            y="1.25"
            width="29.5"
            height="29.5"
            rx="8.5"
            fill="var(--color-brand)"
        />
        <path
            d="M11.5 23V9.5h9.2v3.1h-5.7v2.6h5.2v3.1h-5.2V23h-3.5Z"
            fill="var(--color-brand-fg)"
        />
    </svg>
    {#if !markOnly}
        <span class="text-[17px] font-semibold tracking-tight">{site.name}</span
        >
    {/if}
</span>
