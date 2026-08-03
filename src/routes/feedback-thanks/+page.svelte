<script lang="ts">
    import { FEEDBACK_EMAIL, site } from "$lib/config";
    import { Button, Card, Container, Icon } from "$lib/components/ui";
</script>

<svelte:head>
    <title>反馈已提交 · {site.name}</title>
    <meta name="robots" content="noindex" />
</svelte:head>

<Container width="sm">
    <div class="py-24 sm:py-32">
        <Card padding="lg" class="text-center">
            <div
                class="bg-brand/10 text-brand mx-auto flex h-14 w-14 items-center justify-center rounded-full"
            >
                <Icon name="check" size={28} />
            </div>

            <h1 class="mt-5 text-2xl font-semibold tracking-tight">
                反馈已提交
            </h1>
            <p
                class="text-muted mx-auto mt-3 max-w-md text-sm leading-relaxed text-pretty"
            >
                谢谢！内容和截图都已经发到我们邮箱。填了联系方式的话，需要补充信息时我们会找你。
            </p>
            <p
                class="text-muted mx-auto mt-2 max-w-md text-xs leading-relaxed text-pretty"
            >
                没收到回复也别急，这是个人维护的开源项目。急事可以直接发邮件到
                <a
                    href="mailto:{FEEDBACK_EMAIL}"
                    class="text-brand underline underline-offset-2"
                >
                    {FEEDBACK_EMAIL}
                </a>。
            </p>

            <div class="mt-7 flex flex-wrap justify-center gap-3">
                <Button href="/">
                    <Icon name="arrowRight" size={16} />
                    回到首页
                </Button>
                <Button href="/faq/" variant="secondary">查看常见问题</Button>
            </div>
        </Card>
    </div>
</Container>
