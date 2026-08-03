<script lang="ts">
    import { faqGroups, site } from "$lib/config";
    import {
        Accordion,
        Button,
        Card,
        Container,
        Icon,
    } from "$lib/components/ui";
</script>

<svelte:head>
    <title>常见问题 · {site.name}</title>
    <meta
        name="description"
        content="{site.name} 的安装、变速齿轮、自动化与 OCR 常见问题解答。"
    />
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
