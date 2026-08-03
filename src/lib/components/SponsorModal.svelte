<script lang="ts">
    import { site, sponsor } from "$lib/config";
    import { sponsorDialog } from "$lib/sponsor.svelte";
    import { Button, Icon, Modal } from "$lib/components/ui";
</script>

<Modal
    bind:open={sponsorDialog.open}
    title="请我喝杯奶茶"
    description="{site.name} 一直是免费开源的，赞助完全自愿，不会解锁任何功能。"
>
    <div class="flex flex-col items-center gap-5">
        {#if sponsor.qr}
            <!-- 二维码必须固定白底：跟着暗色主题反色或压低对比度都会导致扫不出来。 -->
            <div class="rounded-2xl bg-white p-3 shadow-sm">
                <img
                    src={sponsor.qr}
                    alt="爱发电主页二维码"
                    width="200"
                    height="200"
                    class="block h-50 w-50"
                />
            </div>
            <p
                class="text-muted text-center text-sm leading-relaxed text-pretty"
            >
                手机扫上面的码，或者点右下角的按钮直接打开。爱发电支持微信和支付宝，
                一次性打赏和按月都行。
            </p>
        {:else}
            <p
                class="text-muted text-center text-sm leading-relaxed text-pretty"
            >
                赞助走爱发电，支持微信和支付宝，一次性打赏和按月都行。
            </p>
        {/if}
    </div>

    {#snippet footer()}
        <Button variant="ghost" onclick={() => (sponsorDialog.open = false)}
            >关闭</Button
        >
        <Button href={sponsor.url} target="_blank" rel="noreferrer">
            <Icon name="cup" size={15} />
            打开爱发电
            <Icon name="external" size={13} class="opacity-60" />
        </Button>
    {/snippet}
</Modal>
