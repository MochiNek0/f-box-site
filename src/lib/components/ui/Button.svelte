<script lang="ts">
    import type { Snippet } from "svelte";
    import type {
        HTMLAnchorAttributes,
        HTMLButtonAttributes,
    } from "svelte/elements";
    import { cn } from "$lib/utils";

    export type ButtonVariant = "primary" | "secondary" | "ghost";
    export type ButtonSize = "sm" | "md" | "lg";

    // 传了 href 渲染 <a>，否则渲染 <button>，两种形态共用同一套样式。
    type Props = Omit<HTMLAnchorAttributes, "type"> &
        Omit<HTMLButtonAttributes, "type"> & {
            type?: HTMLButtonAttributes["type"];
            variant?: ButtonVariant;
            size?: ButtonSize;
            /** 撑满父容器宽度。 */
            block?: boolean;
            children: Snippet;
        };

    let {
        variant = "primary",
        size = "md",
        block = false,
        href,
        type = "button",
        class: className,
        children,
        ...rest
    }: Props = $props();

    const VARIANTS: Record<ButtonVariant, string> = {
        primary: "bg-brand text-brand-fg hover:bg-brand-strong shadow-sm",
        secondary:
            "bg-canvas text-ink border border-line hover:border-ink/30 hover:bg-surface",
        ghost: "text-muted hover:text-ink hover:bg-surface",
    };

    const SIZES: Record<ButtonSize, string> = {
        sm: "h-8 px-3 text-sm gap-1.5 rounded-lg",
        md: "h-10 px-4 text-sm gap-2 rounded-xl",
        lg: "h-12 px-6 text-base gap-2.5 rounded-xl",
    };

    const classes = $derived(
        cn(
            "inline-flex items-center justify-center font-medium whitespace-nowrap cursor-pointer",
            "transition-colors duration-150 select-none",
            "disabled:pointer-events-none disabled:opacity-50",
            VARIANTS[variant],
            SIZES[size],
            block && "w-full",
            className,
        ),
    );
</script>

{#if href}
    <a {href} class={classes} {...rest}>{@render children()}</a>
{:else}
    <button {type} class={classes} {...rest}>{@render children()}</button>
{/if}
