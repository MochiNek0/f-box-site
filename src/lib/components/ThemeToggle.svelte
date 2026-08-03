<script lang="ts">
    import { theme } from "$lib/theme.svelte";
    import { Icon } from "$lib/components/ui";
</script>

<button
    type="button"
    onclick={() => theme.toggle()}
    aria-label={theme.current === "dark" ? "切换到浅色模式" : "切换到深色模式"}
    class="text-muted hover:text-ink inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors outline-none cursor-pointer"
>
    <Icon name={theme.current === "dark" ? "sun" : "moon"} size={18} />
</button>
