<script lang="ts">
    import { downloads, highlights, site } from "$lib/config";
    import { sponsorDialog } from "$lib/sponsor.svelte";
    import {
        Badge,
        Button,
        Card,
        Container,
        Icon,
        Section,
    } from "$lib/components/ui";
    import Seo from "$lib/components/Seo.svelte";

    const windows = downloads[0];

    // 结构化数据：告诉搜索引擎这是一款软件应用，有机会拿到应用类富结果。
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: site.name,
        description: site.description,
        applicationCategory: "GameApplication",
        operatingSystem: "Windows",
        url: site.url,
        downloadUrl: windows.primary?.href,
        softwareVersion: site.version,
        license: site.licenseUrl,
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "CNY",
        },
        author: {
            "@type": "Organization",
            name: site.name,
            url: site.repo,
        },
    };

    // Svelte 不会对 <script> 标签内的 {…} 表达式求值，所以用 {@html} 注入整段；
    // 结束标签拆成两段拼接，避免它提前终结本组件的脚本块。
    const ldJson = `<script type="application/ld+json">${JSON.stringify(jsonLd)}<` + `/script>`;
</script>

<Seo title={`${site.name} · ${site.tagline}`} />

<svelte:head>
    {@html ldJson}
</svelte:head>

<!-- Hero -->
<div class="relative overflow-hidden">
    <div
        class="from-brand/12 pointer-events-none absolute inset-x-0 -top-40 h-80 bg-linear-to-b to-transparent blur-3xl"
        aria-hidden="true"
    ></div>

    <Container width="lg">
        <div
            class="relative flex flex-col items-center py-24 text-center sm:py-32"
        >
            <Badge variant="brand">
                v{site.version} · {site.license} 开源
            </Badge>

            <h1
                class="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl"
            >
                让 Flash 游戏<br class="sm:hidden" />重新跑起来
            </h1>

            <p
                class="text-muted mt-5 max-w-xl leading-relaxed text-pretty sm:text-lg"
            >
                {site.description}
            </p>

            <div class="mt-9 flex flex-col items-center gap-3 sm:flex-row">
                {#if windows.primary}
                    <Button href={windows.primary.href} size="lg">
                        <Icon name="download" size={18} />
                        {windows.primary.label}
                    </Button>
                {/if}
                <Button href="#download" variant="secondary" size="lg"
                    >查看全部下载</Button
                >
            </div>

            <p class="text-muted mt-5 text-xs">
                {windows.requirement}{windows.size
                    ? ` · 下载包 ${windows.size}`
                    : ""}
            </p>
        </div>
    </Container>
</div>

<!-- 下载 -->
<Section
    id="download"
    eyebrow="Download"
    title="下载 {site.name}"
    description="发布产物同时托管在自建 CDN 与 GitHub Releases，哪个快用哪个。"
    centered
    spacing="md"
>
    <div class="grid gap-5 sm:grid-cols-2">
        {#each downloads as item (item.platform)}
            <Card padding="lg" interactive class="flex flex-col">
                <div class="flex items-center gap-3">
                    <Icon name={item.icon} size={26} />
                    <div>
                        <h3 class="font-semibold">{item.platform}</h3>
                        <p class="text-muted text-xs">
                            {item.requirement}{item.size
                                ? ` · ${item.size}`
                                : ""}
                        </p>
                    </div>
                </div>

                <p
                    class="text-muted mt-5 flex-1 text-sm leading-relaxed text-pretty"
                >
                    {item.note}
                </p>

                <div class="mt-6 space-y-2.5">
                    {#if item.primary}
                        <Button href={item.primary.href} block>
                            <Icon name="download" size={16} />
                            {item.primary.label}
                        </Button>
                    {/if}
                    <Button
                        href={item.secondary.href}
                        variant="secondary"
                        block
                        target="_blank"
                        rel="noreferrer"
                    >
                        {item.secondary.label}
                        <Icon name="external" size={14} class="opacity-60" />
                    </Button>
                </div>
            </Card>
        {/each}
    </div>

    <div class="text-muted mt-6 space-y-1.5 text-center text-xs">
        <p>
            变速齿轮与自动化依赖 DLL
            注入和底层输入模拟，可能被杀毒软件拦截，请将解压目录加入白名单。
        </p>
        <p>
            运行时会在临时目录展开约 200 MB，退出后自动清理；首次使用 OCR
            另需下载约 90 MB 模型。占用明细见<a
                href="/faq/"
                class="hover:text-brand underline underline-offset-2 transition-colors"
                >常见问题</a
            >。
        </p>
    </div>
</Section>

<!-- 能力速览 -->
<Section eyebrow="Features" title="它能做什么" centered spacing="md">
    <div class="grid gap-5 sm:grid-cols-2">
        {#each highlights as item (item.title)}
            <Card padding="md" class="flex gap-4">
                <span
                    class="bg-brand/10 text-brand flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
                >
                    <Icon name={item.icon} size={19} />
                </span>
                <div>
                    <h3 class="font-medium">{item.title}</h3>
                    <p
                        class="text-muted mt-1.5 text-sm leading-relaxed text-pretty"
                    >
                        {item.desc}
                    </p>
                </div>
            </Card>
        {/each}
    </div>
</Section>

<!-- 引导到 FAQ -->
<Section spacing="sm">
    <Card padding="lg" class="text-center">
        <h2 class="text-xl font-semibold tracking-tight">还有疑问？</h2>
        <p
            class="text-muted mx-auto mt-2 max-w-md text-sm leading-relaxed text-pretty"
        >
            安装、变速、自动化、OCR
            的常见问题都整理好了。没找到答案就点右下角发反馈给我们。
        </p>
        <div class="mt-6 flex justify-center">
            <Button href="/faq/" variant="secondary">
                查看常见问题
                <Icon name="arrowRight" size={16} />
            </Button>
        </div>
    </Card>
</Section>

<!-- 赞助 -->
<Section spacing="sm">
    <Card
        padding="lg"
        class="border-brand/25 bg-brand/5 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left"
    >
        <span
            class="bg-brand/10 text-brand flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
        >
            <Icon name="cup" size={22} />
        </span>
        <div class="flex-1">
            <h2 class="font-semibold tracking-tight">
                {site.name} 是免费开源的
            </h2>
            <p class="text-muted mt-1.5 text-sm leading-relaxed text-pretty">
                没有广告、没有内购、不收集数据。如果它帮你找回了当年的那些游戏，可以在爱发电上请我喝杯奶茶。
            </p>
        </div>
        <Button variant="secondary" onclick={sponsorDialog.show} class="shrink-0"
            >请我喝杯奶茶</Button
        >
    </Card>
</Section>
