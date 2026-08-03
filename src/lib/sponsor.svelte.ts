/**
 * 赞助弹窗的开关。弹窗本体挂在 layout 上，页脚和首页两个入口都要能打开它，
 * 所以状态放在模块里共享，和 theme 一样。
 */
function createSponsorDialog() {
	let open = $state(false);

	return {
		// Modal 用 bind:open 双向绑定，所以要 getter + setter 两个都给。
		get open() {
			return open;
		},
		set open(next: boolean) {
			open = next;
		},
		show() {
			open = true;
		}
	};
}

export const sponsorDialog = createSponsorDialog();
