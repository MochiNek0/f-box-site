import type { IconName } from "./icons";

/**
 * 全站唯一的内容来源。FAQ、导航等文案改这里；
 * 版本号不用动 —— 构建时 vite.config.ts 会自动从 R2 的 update.json
 * 解析最新版本并以下面的常量注入，发版后官网会自己跟上。
 */

export const FEEDBACK_EMAIL = "tech.mochineko@gmail.com";

/**
 * 反馈表单的投递端点，用的是 FormSubmit（免费，附件不额外收费，不用注册）。
 *
 * ⚠️ 上线前要做一次激活：表单第一次提交后，FormSubmit 会往 FEEDBACK_EMAIL 发一封
 * 确认邮件，点了里面的链接之后表单才会真正投递，在那之前提交是收不到的。
 *
 * 确认邮件里会给一个随机字符串端点，建议换成 `https://formsubmit.co/<随机字符串>`
 * —— 效果一样，但邮箱地址不会明文出现在页面 HTML 里，能少被爬虫扫到。
 */
export const FEEDBACK_ENDPOINT = `https://formsubmit.co/${FEEDBACK_EMAIL}`;

/**
 * 截图上传限制。FormSubmit 规定单次提交的附件合计不超过 10MB，
 * 这里卡在 9MB 留点余量给正文字段。
 */
export const FEEDBACK_UPLOAD = {
  maxFiles: 3,
  maxTotalBytes: 9 * 1024 * 1024,
  accept: "image/png,image/jpeg,image/webp,image/gif",
} as const;

/** 构建时由 vite.config.ts 注入（见 src/app.d.ts 的类型声明），源是 R2 update.json。 */
const VERSION: string = __FBOX_VERSION__;
const REPO = "https://github.com/MochiNek0/f-box";
/** 发布流水线同时把产物推到 R2，路径前缀带 v，git tag 不带。 */
const CDN = "https://fbox-cdn.bearbug.dpdns.org";

/**
 * 站点正式访问地址（不带尾部斜杠）。用于 canonical、sitemap、og:url 等
 * 所有需要绝对 URL 的地方。换域名时只改这一处。
 */
const SITE_URL = "https://fbox.dpdns.org";

export const site = {
  name: "F-Box",
  tagline: "极简 Flash 游戏浏览器",
  description:
    "现代浏览器停止支持 Flash 之后，F-Box 让那些游戏重新跑起来——自动识别插件、多标签、变速与自动化，开箱即用。",
  url: SITE_URL,
  /** 社交分享图（1200×630），构建产物在 static/og.png，Seo 组件会拼成绝对 URL。 */
  ogImage: "/og.png",
  version: VERSION,
  repo: REPO,
  license: "MIT",
  licenseUrl: `${REPO}/blob/main/LICENSE`,
  releasesUrl: `${REPO}/releases`,
  issuesUrl: `${REPO}/issues`,
} as const;

export const nav = [
  { label: "首页", href: "/" },
  { label: "常见问题", href: "/faq/" },
] as const;

/**
 * 赞助入口，走爱发电。
 *
 * 为什么不直接贴微信/支付宝的个人收款码：央行 259 号文限制个人静态收款码用于
 * 远程非面对面收款，挂在公网上容易被风控限额甚至悄悄失效；而且个人码图片带着
 * 头像和部分真名，会被扒去做诈骗页面。爱发电是持牌商户，同时支持微信和支付宝，
 * 这边只暴露一个主页链接。
 *
 * 爱发电没有能嵌进静态页面的 SDK —— 官方开发者 API 是用来查赞助者名单的，
 * 要在服务端存 token，本站是纯静态站用不上，所以这里就是一个跳转链接。
 */
export const sponsor = {
  /**
   * ⚠️ 必填：把 YOUR_AFDIAN_ID 换成你自己的爱发电用户名，
   * 也就是后台「我的主页」地址 https://afdian.com/a/xxx 里最后那一段。
   * 老域名 afdian.net 也还能用，但 .com 是现在的正式域名。
   */
  url: "https://afdian.com/a/mochineko-fbox",
  /**
   * 爱发电后台可以下载自己主页的二维码。存成 static/afdian-qr.png 之后把这里
   * 改成 "/afdian-qr.png"，弹窗里就会显示二维码；保持 null 则只显示跳转按钮。
   * 图源用 400px 以上的 PNG（弹窗里按 200px 渲染），别用有损压缩。
   */
  qr: null as string | null,
};

export type DownloadOption = {
  platform: string;
  icon: IconName;
  requirement: string;
  /** 下载包体积；为 null 表示该平台需自行构建，没有固定产物大小。 */
  size: string | null;
  note: string;
  /** 主按钮；为 null 表示该平台暂无预编译包。 */
  primary: { label: string; href: string } | null;
  secondary: { label: string; href: string };
};

export const downloads: DownloadOption[] = [
  {
    platform: "Windows",
    icon: "windows",
    requirement: "Windows 10 / 11 · x64 · 免安装",
    size: "50 MB",
    note: "完整功能：变速齿轮、操作录制回放、OCR、键位映射均为 Windows 专属。zip 里就是一个免安装的 F-Box.exe，解压双击即用。",
    primary: {
      label: `下载 F-Box ${VERSION}`,
      href: `${CDN}/releases/v${VERSION}/F-Box.zip`,
    },
    secondary: {
      label: "GitHub 镜像下载",
      href: `${REPO}/releases/download/${VERSION}/F-Box.zip`,
    },
  },
  {
    platform: "macOS",
    icon: "apple",
    requirement: "Intel / Apple Silicon · 需自行构建",
    size: null,
    note: "暂无预编译包。克隆仓库后执行 npm run dist:mac 即可打出 dmg，变速与自动化在 macOS 上不可用。",
    primary: null,
    secondary: {
      label: "查看构建说明",
      href: `${REPO}#快速开始`,
    },
  },
];

export const highlights: { icon: IconName; title: string; desc: string }[] = [
  {
    icon: "zap",
    title: "原生 Flash 支持",
    desc: "自动扫描系统里的 Pepper Flash 插件，不用手动配路径。",
  },
  {
    icon: "tabs",
    title: "多标签与弹窗接管",
    desc: "同时开多个游戏，赛尔号、洛克王国这类弹窗自动收进标签页。",
  },
  {
    icon: "gauge",
    title: "变速齿轮",
    desc: "0.25x 到 128x 调节游戏时间流速，切换游戏后自动恢复倍速。",
  },
  {
    icon: "bot",
    title: "操作录制与回放",
    desc: "后台注入回放，不占用鼠标键盘，配合 OCR 做断点续跑。",
  },
  {
    icon: "keyboard",
    title: "键位映射",
    desc: "基于 AutoHotkey 重映射键盘、模拟手柄，自定义一套顺手的按键方案。",
  },
  {
    icon: "mousePointer",
    title: "连点器",
    desc: "自定义按键序列与每步延时，设循环次数挂机刷怪，鼠标步骤直接在画面上取点。",
  },
];

/**
 * steps 为可选的分步说明，渲染成有序列表。
 * path 是可复制的路径，cmd 是等价的 PowerShell 命令，两者都以等宽样式单独显示。
 * link 渲染成条目末尾的下载按钮。
 */
export type FaqItem = {
  q: string;
  a: string;
  steps?: { text: string; path?: string; cmd?: string }[];
  link?: { label: string; href: string };
};
export type FaqGroup = { title: string; icon: IconName; items: FaqItem[] };

export const faqGroups: FaqGroup[] = [
  {
    title: "安装与启动",
    icon: "package",
    items: [
      {
        q: "F-Box 是免费的吗？需要联网吗？",
        a: "F-Box 完全免费且以 MIT 协议开源。除了下载更新和首次下载 OCR 模型之外，日常使用不需要联网，Flash 游戏本身的联网需求另算。",
      },
      {
        q: "下载下来是一个 zip，怎么用？",
        a: "Windows 版发布的是便携版：解压到任意目录，双击 F-Box.exe 即可运行，不写注册表、不需要管理员权限。建议解压到非系统盘，避免权限问题。",
      },
      {
        q: "F-Box 占多少磁盘空间？",
        a: "下载包 50 MB，zip 里只有一个 F-Box.exe，解压后大小不变。它是自解压的便携版，每次启动会把自己展开到系统临时目录（约 200 MB），正常退出后自动清理。真正长期占用的是另外两块：%APPDATA%\\f-box 里的浏览器缓存和 Flash 存档，会随游玩时长慢慢涨到几百 MB；用过 OCR 的话，%USERPROFILE%\\.f-box\\plugins\\ocr 里还有约 250 MB 的识别模型（下载包 90 MB）。不用 OCR 就不会产生这 250 MB，缓存也可以照下一条的方法随时清掉。",
      },
      {
        q: "怎么彻底卸载 F-Box？",
        a: "F-Box 是便携版，没有安装程序，也不写注册表、不会出现在系统的「应用」列表里——删掉文件就等于卸载。想连缓存、脚本和 OCR 模型一起清干净，照下面几步走：路径可以直接粘到 Win+R 或资源管理器地址栏手动删，也可以把 PS> 后面的命令复制到 PowerShell 窗口里执行（不需要管理员权限）。嫌一步步来麻烦，见下一条的一键卸载脚本。（macOS 上自行构建的版本同理：删掉 .app，再清理 ~/Library/Application Support/f-box 和 ~/.f-box。）",
        steps: [
          {
            text: "先彻底退出 F-Box。注意老板键（默认 Esc）只是把窗口藏起来，进程还在，请正常关闭后到任务管理器确认没有残留的 F-Box.exe，否则文件被占用会删不掉。实在退不掉再用下面这条强制结束。",
            cmd: "Get-Process F-Box -ErrorAction SilentlyContinue | Stop-Process -Force",
          },
          {
            text: "删掉程序本体，也就是你当初解压 F-Box.exe 的那个文件夹，整个删除即可。这一步没有通用命令——只有你知道它在哪。",
          },
          {
            text: "删掉运行数据：浏览器缓存、Cookie、Flash 游戏存档、显示与实验性设置都在这里，长期使用会有几百 MB。删掉等于清空游戏进度，介意的话先备份。",
            path: "%APPDATA%\\f-box",
            cmd: 'Remove-Item -Recurse -Force "$env:APPDATA\\f-box"',
          },
          {
            text: "删掉配置与 OCR 模型：录制的脚本、热键槽、键位映射、OCR 识别结果，以及 plugins\\ocr 下约 250 MB 的模型都在这里。",
            path: "%USERPROFILE%\\.f-box",
            cmd: 'Remove-Item -Recurse -Force "$env:USERPROFILE\\.f-box"',
          },
          {
            text: "可选，清理残留：便携版解压出的临时目录正常退出会自己删除，但如果曾经被强制结束进程，可能留下随机名字的文件夹。下面第一条只删里面确实有 F-Box.exe 的目录，不会误伤别的临时文件；第二条清掉自动更新下载的安装包。",
            path: "%TEMP%",
            cmd: 'Get-ChildItem $env:TEMP -Directory | Where-Object { Test-Path "$($_.FullName)\\F-Box.exe" } | Remove-Item -Recurse -Force\nRemove-Item "$HOME\\Downloads\\F-Box-Update.zip" -ErrorAction SilentlyContinue',
          },
          {
            text: "可选，卸载 Flash：系统里的 PPAPI Flash Player 是你自己单独装的，F-Box 全程不会改动它。确定不再需要，可以到 Windows 设置的「应用」里单独卸载。",
          },
        ],
      },
      {
        q: "有没有一键卸载脚本？",
        a: "有，就是把上面第 1、3、4、5 步打包起来的 PowerShell 脚本。它会先检测 F-Box 是否还在运行，再逐项列出要删的目录和实际占用大小，等你输入 y 确认后才动手；临时目录只认里面确实有 F-Box.exe 的，不会误删别人的文件。程序本体在哪它不知道，仍然需要你自己删。",
        steps: [
          {
            text: "点下方按钮下载 uninstall-f-box.ps1，保存到「下载」文件夹。想先确认它到底删什么，用记事本打开看一眼即可——全文带中文注释，一百多行。",
          },
          {
            text: "开一个 PowerShell 窗口（不需要管理员），执行下面这条。从网上下载的脚本默认会被执行策略拦下，所以要带 -ExecutionPolicy Bypass；脚本没存在「下载」文件夹的话，把路径换成实际位置。",
            cmd: 'powershell -ExecutionPolicy Bypass -File "$HOME\\Downloads\\uninstall-f-box.ps1"',
          },
          {
            text: "核对列出的路径和大小，输入 y 回车。删完脚本会提醒你手动删掉 F-Box.exe 所在的文件夹。如果有条目提示删除失败，基本都是进程没退干净，确认后重跑一次即可。",
          },
        ],
        link: {
          label: "下载 uninstall-f-box.ps1",
          href: "/uninstall-f-box.ps1",
        },
      },
      {
        q: "提示找不到 Flash 插件怎么办？",
        a: "请确认系统里装了 PPAPI（Pepper）版的 Flash Player——不是 NPAPI 版也不是 ActiveX 版。F-Box 会自动搜索 pepflashplayer*.dll，装好后重启 F-Box 即可识别。",
      },
      {
        q: "杀毒软件报毒 / 启动被拦截？",
        a: "变速齿轮依赖 DLL 注入，自动化依赖底层输入模拟，这两类行为容易被杀软误判。请把 F-Box 所在目录加入白名单。项目代码完全开源，可自行审阅或自行构建。",
      },
      {
        q: "macOS 有安装包吗？",
        a: "目前发布流水线只构建 Windows 版。macOS 用户可以克隆仓库后执行 npm run dist:mac 自行打包，基础浏览功能可用，但变速齿轮、录制回放、OCR、键位映射都是 Windows 专属。",
      },
    ],
  },
  {
    title: "变速齿轮",
    icon: "gauge",
    items: [
      {
        q: "点了启用没反应？",
        a: "变速需要先加载 Flash 游戏页面再启用——它是注入到游戏进程里的。另外确认杀软没有拦截 DLL 注入。",
      },
      {
        q: "最高能开多少倍？会不会崩？",
        a: "支持 0.01 ~ 128x 自定义。超过 16x 会有崩溃提示：高倍速会冲击 Flash 自身的计时逻辑，插件容易挂。请按每个游戏的承受能力选择，追求稳定建议不超过 8x。",
      },
      {
        q: "切换游戏后要重新开变速吗？",
        a: "不用。切换或重载游戏后 F-Box 会自动重新注入并恢复当前倍速；如果插件崩溃也会尝试自动恢复。",
      },
      {
        q: "有快捷键吗？",
        a: "有。F1 启用变速，F2 切回原速。顶栏也可以直接点预设挡位或输入自定义倍速。",
      },
    ],
  },
  {
    title: "自动化与 OCR",
    icon: "bot",
    items: [
      {
        q: "录制回放会占用我的鼠标键盘吗？",
        a: "不会。回放是直接注入游戏画面的输入管线，播放期间你可以正常用电脑做别的事。播放中游戏区顶部会显示「正在播放」悬浮徽标，随时按 F10 停止。",
      },
      {
        q: "录制、回放、连点器为什么必须先打开游戏？",
        a: "脚本坐标绑定的是游戏画面而不是屏幕绝对坐标，所以必须先打开对应的游戏页面，回放时也要保证该页面处于打开状态。",
      },
      {
        q: "以前录的脚本点播放没反应？",
        a: "v0.0.7 及更早版本的脚本用的是屏幕绝对坐标加物理回放，已被后台注入方案取代，需要重新录制。",
      },
      {
        q: "OCR 第一次用要等很久？",
        a: "首次使用会下载约 90 MB 的 Paddle OCR 模型，优先从 Cloudflare R2 拉取，失败时回落到 GitHub Releases。确保网络通畅，下载完成后就是本地识别，不再联网。模型解压在 %USERPROFILE%\\.f-box\\plugins\\ocr，占约 250 MB，不用 OCR 可以直接删掉这个目录。",
      },
      {
        q: "怎么让脚本「跑到某一步再判断」？",
        a: "录制时按 F9 打断点，回放到断点处会用 OCR 识别你框选的区域，根据识别结果决定是否继续。脚本还可以绑定到 F3 / F4 / F5 热键槽一键启动。",
      },
      {
        q: "连点器怎么用？能挂机吗？",
        a: "能。连点器在「设置 → 连点器」里配置，支持自定义按键序列、每步延时和循环次数（0 为无限），适合挂机刷怪这类重复操作。它和录制回放一样要绑定游戏画面，所以必须先打开游戏再启动；鼠标按键步骤要点击「未选择」按钮在游戏画面上取点。运行中按 F10 停止。",
        steps: [
          {
            text: "先打开游戏，进入「设置 → 连点器」，添加按键序列。",
          },
          {
            text: "每一步设一个延时（按下该键前的等待时间），用来控制点击频率。",
          },
          {
            text: "某一步是鼠标点击的话，点「未选择」按钮后在游戏画面上选取点击位置。",
          },
          {
            text: "设置循环次数（0 为无限循环），启动后按 F10 停止。",
          },
        ],
      },
    ],
  },
  {
    title: "其他",
    icon: "help",
    items: [
      {
        q: "怎么把常玩的游戏加到游戏库？",
        a: "F-Box 内置了一批精选页游入口，也可以自己加：在游戏库页面点添加，填游戏名称和网址即可。加进去的入口下次直接点开就玩，不用再输地址。",
      },
      {
        q: "游戏画面糊 / 比例不对？",
        a: "在「设置 → 显示」里切换分辨率模式：「自动」会匹配屏幕做高清渲染，「原始」固定 1280 宽度。不同游戏适配情况不同，两个都试试。",
      },
      {
        q: "怎么全屏玩？「仅游戏区域」裁剪和背景图是什么？",
        a: "按 F11 切换全屏。全屏时标题栏和标签栏收起，画面上浮一个悬停才显示的工具栏，变速等控件都在上面，F1/F2 快捷键照常生效。「设置 → 显示」里还有「仅游戏区域」裁剪：很多页游把 Flash 塞在满是广告和导航的网页里，开了之后 F-Box 会把游戏画面单独钉到窗口、遮掉周围杂讯，周围留白默认纯黑，也可以在「裁剪模式背景图」选一张本地图片（8MB 以内，支持 jpg/png/webp/gif/bmp）铺满留白。裁剪按游戏地址单独记忆，每个游戏开不开互不影响。注意一个坑：裁剪会改变游戏画面的内容范围，所以在「仅游戏区域」和默认模式下录制的脚本坐标不通用——切换裁剪模式后，之前在另一种模式下录的脚本需要重新录制。",
      },
      {
        q: "游戏跑着跑着就崩溃？",
        a: "先降低变速倍数（超过 16x 崩溃概率明显上升）。仍不稳定的话，可以在「设置 → 显示」里打开实验性的「Flash 稳定性增强」开关，它会强制 CPU 合成，需要重启生效。崩溃后 F-Box 会自动尝试重新加载。",
      },
      {
        q: "老板键怎么用？",
        a: "默认按 Esc 一键隐藏或呼出窗口，可以在设置里改。窗口透明度也能全局调节，方便和桌面背景融合。",
      },
      {
        q: "发现 Bug 或者想提需求？",
        a: "点右下角的反馈按钮直接给我们发邮件，或者到 GitHub 仓库提 Issue。附上系统版本、F-Box 版本和复现步骤会更快定位。",
      },
    ],
  },
];

export const feedbackTypes = [
  "问题反馈",
  "功能建议",
  "游戏兼容性",
  "其他",
] as const;
export type FeedbackType = (typeof feedbackTypes)[number];
