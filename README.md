# F-Box 官网

[F-Box](https://github.com/MochiNek0/f-box)（极简 Flash 游戏浏览器）的官方站点。SvelteKit 2 + Svelte 5 + Tailwind CSS 4，纯静态输出。

```sh
npm run dev      # 本地开发
npm run check    # 类型检查
npm run build    # 产物输出到 build/，可直接扔到任意静态托管
npm run preview  # 预览生产构建
```

## 反馈表单

走 [FormSubmit](https://formsubmit.co)（免费、附件不额外收费、不用注册），配置在 `src/lib/config.ts` 的 `FEEDBACK_ENDPOINT`。

**部署后要手动激活一次**：第一次提交后 FormSubmit 会往 `FEEDBACK_EMAIL` 发确认邮件，点了链接表单才会真正投递，在那之前用户提交的内容是收不到的。确认邮件里会给一个随机字符串端点，换成 `https://formsubmit.co/<随机字符串>` 可以让邮箱不明文出现在页面 HTML 里。

两个不太直觉的设计，改之前先看一眼：

- **提交是整页跳转，不是 fetch。** `mailto:` 不能带附件（`attachment=` 从未进入标准，浏览器和邮件客户端都会丢掉），而 FormSubmit 的 AJAX 端点没有文档说明支持附件，只有标准 `multipart/form-data` 表单提交是明确支持的。所以提交会跳到 FormSubmit，再由 `_next` 跳回 `/feedback-thanks/`。
- **`_captcha=false` 是故意的。** FormSubmit 默认挂 Google reCAPTCHA，而 `google.com` 在中国大陆访问不了，开着会让目标用户卡在验证页提交不了。挡机器人靠 `_honey` 蜜罐字段；真收到垃圾提交再加 FormSubmit 的 `_blacklist` 关键词过滤。

## 结构

```
src/
├── app.html                     # 首屏主题引导脚本（防深浅色闪烁）+ theme-color / 触摸图标
├── lib/
│   ├── config.ts                # 站点全部文案与数据：版本、下载链接、FAQ、导航、域名
│   ├── icons.ts                 # SVG 图标注册表
│   ├── theme.svelte.ts          # 深浅色主题状态（切换时同步 theme-color）
│   ├── utils.ts                 # cn() class 拼接
│   └── components/
│       ├── ui/                  # 通用基础组件（见下）
│       ├── Seo.svelte           # 页面 SEO 出口：canonical / OG / Twitter / robots
│       ├── Navbar.svelte
│       ├── Footer.svelte
│       ├── FeedbackButton.svelte
│       ├── ThemeToggle.svelte
│       └── Logo.svelte
└── routes/
    ├── layout.css               # 设计令牌（唯一的颜色来源）
    ├── +layout.svelte           # Navbar + main + Footer + 浮动反馈按钮
    ├── +page.svelte             # 首页（下载）+ SoftwareApplication 结构化数据
    ├── faq/+page.svelte         # 常见问题 + FAQPage 结构化数据
    ├── feedback-thanks/+page.svelte  # 反馈完成页（noindex）
    └── sitemap.xml/+server.ts   # 预渲染站点地图
```

## 约定

**颜色只走语义令牌。** `src/routes/layout.css` 的 `@theme` 里定义了 `canvas / surface / ink / muted / line / brand / brand-strong / brand-fg / accent`，深色模式在 `:root.dark` 里换一次变量值。组件写 `bg-surface`、`text-muted` 即可，**不要**写 `zinc-800`、`violet-500`，也**不需要**到处加 `dark:` 前缀。

**基础组件统一从 `$lib/components/ui` 引入**，不要直接 import 单个 `.svelte` 文件：

```svelte
import { Button, Card, Icon, Section } from '$lib/components/ui';
```

| 组件                            | 说明                                                                                                                        |
| ------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `Icon`                          | 唯一的图标出口。`name` 取自 `src/lib/icons.ts`，尺寸/描边/颜色由它统一控制。新增图标只加注册表条目。                        |
| `Button`                        | 传 `href` 渲染 `<a>`，否则渲染 `<button>`。`variant`: primary / secondary / ghost，`size`: sm / md / lg，`block` 撑满宽度。 |
| `Container`                     | 内容宽度。`width`: sm / md / lg。                                                                                           |
| `Section`                       | 页面区块，统一上下留白与标题排版（`eyebrow` / `title` / `description` / `centered`）。                                      |
| `Card`                          | 卡片容器。`padding`: none / sm / md / lg，`interactive` 给可点击卡片加悬停态。                                              |
| `Badge`                         | 小胶囊标签。`variant`: neutral / brand。                                                                                    |
| `Modal`                         | 基于原生 `<dialog>`，焦点陷阱与 Esc 关闭由浏览器保证。`bind:open`，可选 `footer` snippet。                                  |
| `Accordion`                     | 基于原生 `<details>`，无 JS 也能展开。传 `items: {q, a}[]`。                                                                |
| `Input` / `Textarea` / `Select` | 自带 label 与 `id` 关联，外观集中在 `ui/control.ts` 的 `controlClasses`。                                                   |

**文案与数据都在 `src/lib/config.ts`。** 首页下载链接、FAQ 增删改都在这个文件，页面不用动。版本号是唯一例外：它由构建时自动解析（见下），config.ts 里不再存具体值。

## SEO

每个路由用 `<Seo>`（`src/lib/components/Seo.svelte`）声明 `title` / `description`，canonical、Open Graph、Twitter Card、robots 由它统一生成；`site.url`（正式域名，在 config.ts）是所有绝对 URL 的来源，换域名只改那一处。

- **结构化数据**：首页注入 `SoftwareApplication`，FAQ 页从 `faqGroups` 生成 `FAQPage`（有机会拿到 FAQ 富结果）。因为 Svelte 不求值 `<script>` 标签内的 `{…}`，这两处用 `{@html}` 注入序列化后的 JSON。
- **站点地图**：`src/routes/sitemap.xml/+server.ts` 预渲染为静态 `sitemap.xml`，只列需要收录的路由；`static/robots.txt` 引用它。设了 `noindex` 的 `feedback-thanks` 不进 sitemap。
- **社交分享图**：`static/og.png`（1200×630）和 `static/apple-touch-icon.png`（180×180）是构建时用脚本生成的，匹配品牌色 `#7c4dfa`；想换成设计稿直接覆盖这两个文件即可。
- `theme-color` 由 `app.html` 引导脚本按当前主题写入、`theme.svelte.ts` 在切换时更新，浏览器顶栏配色随深浅色走。

## 部署

`npm run build` 产出 `build/`，`404.html` 作为 SPA fallback。Cloudflare Pages / GitHub Pages / Netlify 直接指向该目录即可；若换成 SSR 平台，替换 `vite.config.ts` 里的 adapter。

## 版本号自动化

官网版本号不需要手动更新。构建时 `vite.config.ts` 会请求 R2 上的 [update.json](https://fbox-cdn.bearbug.dpdns.org/update.json)（f-box 发版流水线维护的同一份清单），解析最新版本并 HEAD 校验安装包已存在后才采用；网络失败则回落到文件内的 `FALLBACK_VERSION`，构建永远不会因此挂掉。想手动指定版本时设置环境变量 `FBOX_VERSION` 即可。

自动重建由 `.github/workflows/refresh-version.yml` 负责：每天定时 POST Cloudflare 的 Deploy Hook 触发重新构建。**首次启用要配一次 secret**（步骤写在 workflow 文件头部注释里）：Cloudflare 面板创建 Deploy Hook → 存为本仓库 Actions secret `CF_DEPLOY_HOOK_URL`。之后 f-box 发版什么都不用做，官网最多 24 小时自动跟上；急着上线就去 Actions 手动 Run workflow。

额度方面不用担心：Workers Builds 免费层限的是每月 3,000 构建**分钟**，本站单次构建约 1~2 分钟，每天一次一个月只占 1%~2%。
