<script lang="ts">
    import type { Snippet } from "svelte";
    import Icon from "./Icon.svelte";

    type Props = {
        open?: boolean;
        title: string;
        description?: string;
        children: Snippet;
        /** 底部操作区，一般放按钮。 */
        footer?: Snippet;
    };

    let {
        open = $bindable(false),
        title,
        description,
        children,
        footer,
    }: Props = $props();

    let el = $state<HTMLDialogElement>();

    // 用原生 <dialog>：焦点陷阱、Esc 关闭、惰性化背景内容都由浏览器处理。
    $effect(() => {
        if (!el) return;
        if (open && !el.open) el.showModal();
        if (!open && el.open) el.close();
        document.documentElement.style.overflow = open ? "hidden" : "";
        return () => {
            document.documentElement.style.overflow = "";
        };
    });
</script>

<dialog
    bind:this={el}
    onclose={() => (open = false)}
    onclick={(e) => {
        // 点击 ::backdrop 时事件目标就是 dialog 本身。
        if (e.target === el) open = false;
    }}
    class="border-line bg-canvas text-ink m-auto w-[min(34rem,calc(100vw-2rem))] rounded-2xl border p-0 shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
>
    <div
        class="border-line flex items-start justify-between gap-4 border-b px-6 py-5"
    >
        <div>
            <h2 class="text-lg font-semibold tracking-tight">{title}</h2>
            {#if description}
                <p class="text-muted mt-1 text-sm leading-relaxed">
                    {description}
                </p>
            {/if}
        </div>
        <button
            type="button"
            onclick={() => (open = false)}
            aria-label="关闭"
            class="text-muted hover:text-ink hover:bg-surface -mr-2 rounded-lg p-2 transition-colors cursor-pointer"
        >
            <Icon name="close" size={18} />
        </button>
    </div>

    <div class="px-6 py-5">
        {@render children()}
    </div>

    {#if footer}
        <div
            class="border-line bg-surface flex justify-end gap-3 rounded-b-2xl border-t px-6 py-4"
        >
            {@render footer()}
        </div>
    {/if}
</dialog>

<style>
    dialog[open] {
        animation: pop 0.16s ease-out;
    }

    dialog[open]::backdrop {
        animation: fade 0.16s ease-out;
    }

    @keyframes pop {
        from {
            opacity: 0;
            transform: translateY(6px) scale(0.98);
        }
    }

    @keyframes fade {
        from {
            opacity: 0;
        }
    }

    @media (prefers-reduced-motion: reduce) {
        dialog[open],
        dialog[open]::backdrop {
            animation: none;
        }
    }
</style>
