// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}

	/** 构建时由 vite.config.ts 从 R2 update.json 解析并注入的最新版本号（不带 v 前缀）。 */
	const __FBOX_VERSION__: string;
}

export {};
