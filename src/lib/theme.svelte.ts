import { browser } from '$app/environment';

export type Theme = 'light' | 'dark';

const STORAGE_KEY = 'fbox-theme';

function createTheme() {
	// 初值只是 SSR 占位，真正的值由 app.html 里的引导脚本决定，init() 负责对齐。
	let current = $state<Theme>('light');

	function apply(next: Theme, persist: boolean) {
		current = next;
		if (!browser) return;
		document.documentElement.classList.toggle('dark', next === 'dark');
		document.documentElement.style.colorScheme = next;
		// 跟 app.html 的引导脚本保持一致：浏览器顶栏配色随主题切换。
		const tc = document.querySelector('meta[name="theme-color"]');
		if (tc) tc.setAttribute('content', next === 'dark' ? '#09090b' : '#ffffff');
		if (persist) localStorage.setItem(STORAGE_KEY, next);
	}

	return {
		get current() {
			return current;
		},
		/** 在 layout 挂载时调用：同步引导脚本的结果，并在用户没手动选过时跟随系统。 */
		init(): () => void {
			if (!browser) return () => {};
			current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';

			const media = window.matchMedia('(prefers-color-scheme: dark)');
			const onChange = (e: MediaQueryListEvent) => {
				if (!localStorage.getItem(STORAGE_KEY)) apply(e.matches ? 'dark' : 'light', false);
			};
			media.addEventListener('change', onChange);
			return () => media.removeEventListener('change', onChange);
		},
		toggle() {
			apply(current === 'dark' ? 'light' : 'dark', true);
		}
	};
}

export const theme = createTheme();
