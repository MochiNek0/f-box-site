<script lang="ts">
	/**
	 * 统一的页面 SEO 出口。每个路由在自己的 <svelte:head> 之外用它声明
	 * title / description，canonical、Open Graph、Twitter Card 都在这里集中生成，
	 * 避免各页面重复写一长串 meta。
	 *
	 * 用法：<Seo title="标题" description="描述" />，noindex 页面传 noindex={true}。
	 */
	import { page } from '$app/state';
	import { site } from '$lib/config';

	let {
		title,
		description = site.description,
		noindex = false
	}: {
		title: string;
		description?: string;
		/** 反馈完成页这类不该被收录的页面设为 true。 */
		noindex?: boolean;
	} = $props();

	// trailingSlash = "always"，pathname 已带尾部斜杠（首页为 "/"，其余如 "/faq/"）。
	let canonical = $derived(`${site.url}${page.url.pathname}`);
	// og:image 要绝对 URL，部分爬虫不解析相对路径。
	let ogImage = $derived(`${site.url}${site.ogImage}`);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta name="robots" content={noindex ? 'noindex, nofollow' : 'index, follow'} />

	<!-- Open Graph：微信 / Facebook / LinkedIn 等的链接预览卡片 -->
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={`${site.name} · ${site.tagline}`} />
	<meta property="og:locale" content="zh_CN" />

	<!-- Twitter / X 卡片（summary_large_image 用大图预览） -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content={`${site.name} · ${site.tagline}`} />
</svelte:head>
