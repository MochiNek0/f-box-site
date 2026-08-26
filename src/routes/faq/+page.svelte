<script lang="ts">
    import { faqGroups, site } from "$lib/config";
    import {
        Accordion,
        Button,
        Card,
        Container,
        Icon,
    } from "$lib/components/ui";
    import Seo from "$lib/components/Seo.svelte";

    // 结构化数据：FAQPage 让 Google 有机会把问答渲染成富结果（折叠卡片）。
    // text 要和页面可见内容一致，所以把 a 和 steps 里的文字都拼进去。
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqGroups
            .flatMap((g) => g.items)
            .map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: [
                        item.a,
                        ...(item.steps ?? []).map((s) =>
                            [s.text, s.path, s.cmd].filter(Boolean).join(" "),
                        ),
                    ].join("\n\n"),
                },
            })),
    };

    const description = `${site.name} 的安装、变速齿轮、自动化与 OCR 常见问题解答。`;

    // Svelte 不求值 <script> 标签内的 {…}，用 {@html} 注入；结束标签拆开拼接避免提前终结脚本块。
    const ldJson = `<script type="application/ld+json">${JSON.stringify(jsonLd)}<` + `/script>`;
</script>

<Seo title={`常见问题 · ${site.name}`} {description} />

<svelte:head>
    {@html ldJson}
</svelte:head>

<Container width="sm">
    <div class="py-16 sm:py-20">
        <header>
            <p
                class="text-brand mb-3 text-xs font-semibold tracking-[0.18em] uppercase"
            >
                FAQ
            </p>
            <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">
                常见问题
            </h1>
            <p class="text-muted mt-3 leading-relaxed text-pretty">
                安装启动、变速齿轮、自动化与 OCR
                的高频问题都在这里。没有覆盖到的，点右下角反馈按钮告诉我们。
            </p>
        </header>

        <div class="mt-12 space-y-12">
            {#each faqGroups as group (group.title)}
                <section>
                    <h2
                        class="mb-4 flex items-center gap-2.5 text-lg font-semibold tracking-tight"
                    >
                        <span
                            class="bg-brand/10 text-brand flex h-8 w-8 items-center justify-center rounded-lg"
                        >
                            <Icon name={group.icon} size={17} />
                        </span>
                        {group.title}
                    </h2>
                    <Accordion items={group.items} />
                </section>
            {/each}
        </div>

        <Card padding="lg" class="mt-14 text-center">
            <h2 class="text-lg font-semibold tracking-tight">没找到答案？</h2>
            <p
                class="text-muted mx-auto mt-2 max-w-md text-sm leading-relaxed text-pretty"
            >
                到 GitHub 提
                Issue，或者用右下角的反馈按钮直接给我们发邮件。附上系统版本、{site.name}
                版本和复现步骤会更快定位。
            </p>
            <div class="mt-6 flex flex-wrap justify-center gap-3">
                <Button
                    href={site.issuesUrl}
                    target="_blank"
                    rel="noreferrer"
                    variant="secondary"
                >
                    <Icon name="github" size={16} />
                    提交 Issue
                </Button>
                <Button href="/#download">
                    <Icon name="download" size={16} />
                    下载 {site.name}
                </Button>
            </div>
        </Card>
    </div>
</Container>
