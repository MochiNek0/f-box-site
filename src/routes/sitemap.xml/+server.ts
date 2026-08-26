import type { RequestHandler } from './$types';
import { site } from '$lib/config';

/**
 * 预渲染为静态 sitemap.xml。adapter-static 会把本端点输出成 build/sitemap.xml。
 * 只列需要被收录的路由——feedback-thanks 设了 noindex，不放进 sitemap。
 */
export const prerender = true;

const routes = [
	{ path: '/', priority: '1.0', changefreq: 'weekly' },
	{ path: '/faq/', priority: '0.8', changefreq: 'monthly' },
];

export const GET: RequestHandler = () => {
	const urls = routes
		.map(
			(r) =>
				`  <url>\n    <loc>${site.url}${r.path}</loc>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
		)
		.join('\n');

	const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

	return new Response(body, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8'
		}
	});
};
