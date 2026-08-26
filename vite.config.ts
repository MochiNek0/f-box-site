import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

/**
 * 版本号不再手改：构建时自动从 R2 的 update.json（f-box 发版流水线维护，
 * 客户端自动更新用的同一份清单）解析最新版本，并确认对应安装包已存在才采用；
 * 任何一步失败都回落到 FALLBACK_VERSION，保证离线或上游故障时构建照常通过。
 *
 * 手动指定版本：设置环境变量 FBOX_VERSION（可带 v 前缀），跳过网络请求直接用。
 */

// 项目刻意没装 @types/node（纯前端项目用不到 Node API），
// 所以这里以类型安全的方式拿 process，避免 svelte-check 报错。
const nodeProcess = (globalThis as typeof globalThis & {
	process?: { env?: Record<string, string | undefined> };
}).process;

/** 上游不可达时的兜底版本，正常情况下永远用不到；仅在 fetch 全挂时出现在页面上。 */
const FALLBACK_VERSION = '0.0.9';

const CDN = 'https://fbox-cdn.bearbug.dpdns.org';

/** 清单里的版本带 v 前缀（如 v0.1.2），站内约定不带，统一在这里剥掉并校验格式。 */
function normalizeVersion(raw: unknown): string | null {
	if (typeof raw !== 'string') return null;
	const value = raw.trim().replace(/^v/i, '');
	return /^\d+\.\d+\.\d+$/.test(value) ? value : null;
}

async function resolveVersion(): Promise<{ version: string; source: string }> {
	const override = normalizeVersion(nodeProcess?.env?.FBOX_VERSION);
	if (override) return { version: override, source: 'FBOX_VERSION 环境变量' };

	try {
		// cache-control: no-cache 尽量绕过 CDN 对清单本身的边缘缓存，
		// 避免刚发版时读到上一版的 update.json。
		const res = await fetch(`${CDN}/update.json`, {
			headers: { 'cache-control': 'no-cache' },
			signal: AbortSignal.timeout(15_000)
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const manifest = (await res.json()) as { version?: unknown };
		const version = normalizeVersion(manifest?.version);
		if (!version) throw new Error(`清单内容不符合预期：${JSON.stringify(manifest)}`);

		// 发版流水线「先更新清单、后上传安装包」的窗口期里，官网不能指到死链：
		// HEAD 确认这个版本的 zip 真的存在才采用，否则视为还没发完。
		const artifact = await fetch(`${CDN}/releases/v${version}/F-Box.zip`, {
			method: 'HEAD',
			signal: AbortSignal.timeout(15_000)
		});
		if (!artifact.ok) throw new Error(`安装包尚未就绪（HTTP ${artifact.status}）`);

		return { version, source: 'R2 update.json' };
	} catch (err) {
		console.warn(
			`[f-box-site] 获取最新版本失败：${err instanceof Error ? err.message : String(err)}，回退到 v${FALLBACK_VERSION}`
		);
		return { version: FALLBACK_VERSION, source: '兜底常量' };
	}
}

export default defineConfig(async () => {
	const { version, source } = await resolveVersion();
	console.log(`[f-box-site] 本次构建版本：v${version}（来源：${source}）`);

	return {
		plugins: [
			tailwindcss(),
			sveltekit({
				compilerOptions: {
					// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
					runes: ({ filename }) => (filename.split(/[/\\]/).includes('node_modules') ? undefined : true)
				},

				// 纯静态站点，产物可直接托管到任意静态服务（Cloudflare Pages / GitHub Pages / R2）。
				adapter: adapter({ fallback: '404.html' })
			})
		],
		// 版本号作为编译期常量注入，src/lib/config.ts 里通过 __FBOX_VERSION__ 引用，
		// 类型声明在 src/app.d.ts。
		define: {
			__FBOX_VERSION__: JSON.stringify(version)
		}
	};
});
