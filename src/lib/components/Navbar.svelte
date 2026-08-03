<script lang="ts">
    import { page } from "$app/state";
    import { nav, site } from "$lib/config";
    import { Button, Container, Icon } from "$lib/components/ui";
    import Logo from "./Logo.svelte";
    import ThemeToggle from "./ThemeToggle.svelte";
    import { cn } from "$lib/utils";

    let mobileOpen = $state(false);

    const isActive = (href: string) => page.url.pathname === href;

    // 路由变化后收起移动端菜单。
    $effect(() => {
        page.url.pathname;
        mobileOpen = false;
    });
</script>

<header
    class="border-line bg-canvas/80 sticky top-0 z-40 border-b backdrop-blur-lg"
>
    <Container width="lg">
        <div class="flex h-16 items-center justify-between gap-4">
            <div class="flex items-center gap-4">
                <a
                    href="/"
                    class="rounded-lg flex items-center"
                    aria-label="{site.name} 首页"
                >
                    <Logo />
                </a>

                <nav
                    class="hidden items-center gap-1 md:flex"
                    aria-label="主导航"
                >
                    {#each nav as item (item.href)}
                        <a
                            href={item.href}
                            aria-current={isActive(item.href)
                                ? "page"
                                : undefined}
                            class={cn(
                                "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                                isActive(item.href)
                                    ? "text-ink"
                                    : "text-muted hover:text-ink",
                            )}
                        >
                            {item.label}
                        </a>
                    {/each}
                </nav>
            </div>

            <div class="flex items-center gap-1">
                <ThemeToggle />
                <a
                    href={site.repo}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="在 GitHub 上查看源码"
                    class="text-muted hover:text-ink inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors"
                >
                    <Icon name="github" size={18} />
                </a>
                <div class="ml-1 hidden md:block">
                    <Button href="/#download" size="sm">
                        <Icon name="download" size={15} />
                        下载
                    </Button>
                </div>
                <button
                    type="button"
                    onclick={() => (mobileOpen = !mobileOpen)}
                    aria-label={mobileOpen ? "关闭菜单" : "打开菜单"}
                    aria-expanded={mobileOpen}
                    class="text-muted hover:text-ink hover:bg-surface inline-flex h-9 w-9 items-center justify-center rounded-lg transition-colors md:hidden"
                >
                    <Icon name={mobileOpen ? "close" : "menu"} size={18} />
                </button>
            </div>
        </div>
    </Container>

    {#if mobileOpen}
        <div class="border-line bg-canvas border-t md:hidden">
            <Container width="lg">
                <nav class="flex flex-col gap-1 py-3" aria-label="移动端导航">
                    {#each nav as item (item.href)}
                        <a
                            href={item.href}
                            aria-current={isActive(item.href)
                                ? "page"
                                : undefined}
                            class={cn(
                                "rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                                isActive(item.href)
                                    ? "text-ink bg-surface"
                                    : "text-muted hover:text-ink",
                            )}
                        >
                            {item.label}
                        </a>
                    {/each}
                    <div class="pt-2">
                        <Button href="/#download" size="md" block>
                            <Icon name="download" size={16} />
                            下载 {site.name}
                        </Button>
                    </div>
                </nav>
            </Container>
        </div>
    {/if}
</header>
