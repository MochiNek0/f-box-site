<script lang="ts">
    import { nav, site } from "$lib/config";
    import { sponsorDialog } from "$lib/sponsor.svelte";
    import { Container, Icon } from "$lib/components/ui";
    import Logo from "./Logo.svelte";

    const columns = [
        {
            title: "产品",
            links: nav.map((n) => ({
                label: n.label,
                href: n.href,
                external: false,
            })),
        },
        {
            title: "项目",
            links: [
                { label: "GitHub 仓库", href: site.repo, external: true },
                { label: "版本发布", href: site.releasesUrl, external: true },
                { label: "提交 Issue", href: site.issuesUrl, external: true },
            ],
        },
    ];

    const year = new Date().getFullYear();
</script>

<footer class="border-line bg-surface mt-auto border-t">
    <Container width="lg">
        <div class="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
            <div class="lg:col-span-2">
                <Logo />
                <p
                    class="text-muted mt-4 max-w-sm text-sm leading-relaxed text-pretty"
                >
                    {site.description}
                </p>
            </div>

            {#each columns as column (column.title)}
                <div>
                    <h3 class="text-sm font-semibold">{column.title}</h3>
                    <ul class="mt-4 space-y-2.5">
                        {#each column.links as link (link.href)}
                            <li>
                                <a
                                    href={link.href}
                                    target={link.external
                                        ? "_blank"
                                        : undefined}
                                    rel={link.external
                                        ? "noreferrer"
                                        : undefined}
                                    class="text-muted hover:text-ink inline-flex items-center gap-1 text-sm transition-colors"
                                >
                                    {link.label}
                                    {#if link.external}
                                        <Icon
                                            name="external"
                                            size={12}
                                            class="opacity-60"
                                        />
                                    {/if}
                                </a>
                            </li>
                        {/each}
                    </ul>
                </div>
            {/each}

            <!-- 单独写而不是塞进 columns：它是打开弹窗的 button，不是跳转的 a。 -->
            <div>
                <h3 class="text-sm font-semibold">支持项目</h3>
                <ul class="mt-4 space-y-2.5">
                    <li>
                        <button
                            type="button"
                            onclick={sponsorDialog.show}
                            class="text-muted hover:text-ink inline-flex items-center gap-1.5 text-sm transition-colors cursor-pointer"
                        >
                            <Icon name="cup" size={14} class="opacity-70" />
                            请我喝杯奶茶
                        </button>
                    </li>
                </ul>
            </div>
        </div>

        <div
            class="border-line text-muted flex flex-col gap-2 border-t py-6 text-xs sm:flex-row sm:items-center sm:justify-between"
        >
            <p>© {year} {site.name}. 基于 Electron 构建。</p>
            <p>
                以
                <a
                    href={site.licenseUrl}
                    target="_blank"
                    rel="noreferrer"
                    class="hover:text-ink underline underline-offset-2"
                >
                    {site.license} 协议
                </a>
                开源 · 当前版本 v{site.version}
            </p>
        </div>
    </Container>
</footer>
