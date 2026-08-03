<script lang="ts">
    import {
        FEEDBACK_EMAIL,
        FEEDBACK_ENDPOINT,
        FEEDBACK_UPLOAD,
        feedbackTypes,
        site,
    } from "$lib/config";
    import {
        Button,
        Icon,
        Input,
        Modal,
        Select,
        Textarea,
    } from "$lib/components/ui";

    /*
     * 为什么是整页 POST 而不是 fetch：
     * mailto: 不能带附件（attachment= 从来没进过标准，浏览器和邮件客户端都会丢掉），
     * 而 FormSubmit 的 AJAX 端点也没有文档说明支持附件 —— 只有标准的
     * multipart/form-data 表单提交是明确支持的。所以这里走原生表单提交，
     * 提交后浏览器跳到 FormSubmit，再由 _next 跳回本站的 /feedback-thanks/。
     */

    let open = $state(false);

    let type = $state<string>(feedbackTypes[0]);
    let title = $state("");
    let detail = $state("");
    let contact = $state("");

    /** 预览用的对象 URL 和 File 一一对应，移除时要记得 revoke。 */
    let shots = $state<{ file: File; url: string }[]>([]);
    let fileError = $state("");
    let dragging = $state(false);
    let fileInput = $state<HTMLInputElement>();

    // window 在预渲染时不存在，放进 $effect 里只在浏览器执行。
    let nextUrl = $state("");
    let userAgent = $state("");
    $effect(() => {
        nextUrl = `${window.location.origin}/feedback-thanks/`;
        userAgent = navigator.userAgent;
    });

    const totalBytes = $derived(shots.reduce((sum, s) => sum + s.file.size, 0));
    const canSubmit = $derived(
        title.trim().length > 0 && detail.trim().length > 0 && !fileError,
    );
    const subject = $derived(`[${site.name} 反馈] ${type} · ${title.trim()}`);

    function formatSize(bytes: number) {
        return bytes >= 1024 * 1024
            ? `${(bytes / 1024 / 1024).toFixed(1)} MB`
            : `${Math.max(1, Math.round(bytes / 1024))} KB`;
    }

    function reset() {
        for (const s of shots) URL.revokeObjectURL(s.url);
        shots = [];
        type = feedbackTypes[0];
        title = "";
        detail = "";
        contact = "";
        fileError = "";
        dragging = false;
    }

    /**
     * 真正被提交的是 <input type="file"> 里的 FileList，JS 里的 shots 只是镜像，
     * 所以每次增删都要用 DataTransfer 把结果写回去。
     */
    function syncInput() {
        if (!fileInput) return;
        const dt = new DataTransfer();
        for (const s of shots) dt.items.add(s.file);
        fileInput.files = dt.files;
    }

    function addFiles(incoming: Iterable<File> | null | undefined) {
        if (!incoming) return;
        const images = Array.from(incoming).filter((f) =>
            f.type.startsWith("image/"),
        );
        if (images.length === 0) return;

        fileError = "";
        const room = FEEDBACK_UPLOAD.maxFiles - shots.length;
        if (room <= 0) {
            fileError = `最多只能传 ${FEEDBACK_UPLOAD.maxFiles} 张图。`;
            return;
        }

        const accepted = images.slice(0, room);
        const next = [...shots.map((s) => s.file), ...accepted];
        const size = next.reduce((sum, f) => sum + f.size, 0);
        if (size > FEEDBACK_UPLOAD.maxTotalBytes) {
            fileError = `图片合计不能超过 ${formatSize(FEEDBACK_UPLOAD.maxTotalBytes)}（当前会到 ${formatSize(size)}）。裁掉多余部分或换张小图再试。`;
            return;
        }

        shots = [
            ...shots,
            ...accepted.map((file) => ({
                file,
                url: URL.createObjectURL(file),
            })),
        ];
        if (images.length > accepted.length) {
            fileError = `最多 ${FEEDBACK_UPLOAD.maxFiles} 张，多出来的没有加进来。`;
        }
        syncInput();
    }

    function removeAt(index: number) {
        URL.revokeObjectURL(shots[index].url);
        shots = shots.filter((_, i) => i !== index);
        fileError = "";
        syncInput();
    }

    function onDrop(e: DragEvent) {
        e.preventDefault();
        dragging = false;
        addFiles(e.dataTransfer?.files);
    }

    // 报 bug 最顺手的姿势是 Win+Shift+S 截图后直接 Ctrl+V，所以支持粘贴。
    function onPaste(e: ClipboardEvent) {
        if (!open) return;
        const images = Array.from(e.clipboardData?.files ?? []).filter((f) =>
            f.type.startsWith("image/"),
        );
        if (images.length === 0) return;
        e.preventDefault();
        addFiles(images);
    }
</script>

<svelte:window onpaste={onPaste} />

<button
    type="button"
    onclick={() => {
        reset();
        open = true;
    }}
    aria-label="意见反馈"
    class="bg-brand text-brand-fg hover:bg-brand-strong fixed right-5 bottom-5 z-30 inline-flex h-12 items-center gap-2 rounded-full px-4 text-sm font-medium shadow-lg shadow-black/15 transition-colors sm:right-8 sm:bottom-8"
>
    <Icon name="message" size={18} />
    <span class="hidden sm:inline">意见反馈</span>
</button>

<Modal
    bind:open
    title="意见反馈"
    description="可以附上截图，提交后会直接发到我们的邮箱。"
>
    <form
        id="feedback-form"
        method="POST"
        action={FEEDBACK_ENDPOINT}
        enctype="multipart/form-data"
        class="space-y-4"
    >
        <input type="hidden" name="_subject" value={subject} />
        <input type="hidden" name="_template" value="table" />
        <!-- FormSubmit 默认挂 Google reCAPTCHA，而 google.com 在中国大陆访问不了，
		     开着会让提交卡在验证页出不来，所以关掉，靠下面的蜜罐字段挡机器人。 -->
        <input type="hidden" name="_captcha" value="false" />
        <input type="hidden" name="_next" value={nextUrl} />
        <input type="hidden" name="site_version" value="v{site.version}" />
        <input type="hidden" name="user_agent" value={userAgent} />
        <!-- 蜜罐：真人看不见也 tab 不到，机器人会老实填上，填了就会被丢弃。 -->
        <input
            type="text"
            name="_honey"
            tabindex="-1"
            autocomplete="off"
            class="hidden"
        />

        <Select
            label="反馈类型"
            name="type"
            options={feedbackTypes}
            bind:value={type}
        />
        <Input
            label="一句话说明"
            name="title"
            required
            bind:value={title}
            placeholder="例如：某个游戏开启变速后闪退"
        />
        <Textarea
            label="详细描述"
            name="detail"
            required
            bind:value={detail}
            maxlength={2000}
            placeholder="复现步骤、系统版本、F-Box 版本、涉及的游戏地址等，越具体越好"
        />

        <div class="space-y-1.5">
            <span class="block text-sm font-medium">截图</span>

            <!-- 这个 input 才是真正被提交的东西，上面的缩略图只是它的可视化。 -->
            <input
                bind:this={fileInput}
                type="file"
                name="screenshots"
                multiple
                accept={FEEDBACK_UPLOAD.accept}
                onchange={(e) => {
                    // 先清空再走 addFiles，避免校验不通过时输入框里还留着被拒绝的文件。
                    const picked = Array.from(e.currentTarget.files ?? []);
                    syncInput();
                    addFiles(picked);
                }}
                class="sr-only"
                id="feedback-shots"
            />

            {#if shots.length > 0}
                <ul class="grid grid-cols-3 gap-2.5">
                    {#each shots as shot, i (shot.url)}
                        <li class="group relative">
                            <img
                                src={shot.url}
                                alt="截图 {i + 1}：{shot.file.name}"
                                class="border-line bg-surface aspect-video w-full rounded-lg border object-cover"
                            />
                            <button
                                type="button"
                                onclick={() => removeAt(i)}
                                aria-label="移除截图 {i + 1}"
                                class="bg-ink text-canvas absolute -top-1.5 -right-1.5 rounded-full p-1 shadow-sm transition-transform hover:scale-110"
                            >
                                <Icon name="close" size={12} />
                            </button>
                            <p class="text-muted mt-1 truncate text-[11px]">
                                {formatSize(shot.file.size)}
                            </p>
                        </li>
                    {/each}
                </ul>
            {/if}

            {#if shots.length < FEEDBACK_UPLOAD.maxFiles}
                <label
                    for="feedback-shots"
                    ondragover={(e) => {
                        e.preventDefault();
                        dragging = true;
                    }}
                    ondragleave={() => (dragging = false)}
                    ondrop={onDrop}
                    class="flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-xl border border-dashed px-4 py-5 text-center transition-colors {dragging
                        ? 'border-brand bg-brand/5'
                        : 'border-line hover:border-ink/30 hover:bg-surface'}"
                >
                    <Icon name="image" size={20} class="text-muted" />
                    <span class="text-sm"
                        >点击选择，或把图片拖进来 / 直接 Ctrl+V 粘贴</span
                    >
                    <span class="text-muted text-xs">
                        最多 {FEEDBACK_UPLOAD.maxFiles} 张，合计 {formatSize(
                            FEEDBACK_UPLOAD.maxTotalBytes,
                        )} 以内
                        {#if shots.length > 0}· 已用 {formatSize(
                                totalBytes,
                            )}{/if}
                    </span>
                </label>
            {/if}

            {#if fileError}
                <p class="text-danger text-xs leading-relaxed">{fileError}</p>
            {/if}
        </div>

        <Input
            label="联系方式"
            name="contact"
            bind:value={contact}
            hint="选填。方便我们在需要更多信息时找到你。"
            placeholder="邮箱 / QQ / GitHub ID"
        />

        <p class="text-muted text-xs leading-relaxed">
            提交后会跳转一下再回到本站。如果页面打不开，也可以直接发邮件到
            <a
                href="mailto:{FEEDBACK_EMAIL}"
                class="text-brand underline underline-offset-2"
            >
                {FEEDBACK_EMAIL}
            </a>
            ，或者到
            <a
                href={site.issuesUrl}
                target="_blank"
                rel="noreferrer"
                class="text-brand underline underline-offset-2">GitHub Issues</a
            >
            提交。
        </p>
    </form>

    {#snippet footer()}
        <Button variant="ghost" onclick={() => (open = false)}>取消</Button>
        <Button type="submit" form="feedback-form" disabled={!canSubmit}>
            <Icon name="send" size={15} />
            发送反馈
        </Button>
    {/snippet}
</Modal>
