# Browser QA Checklist

### 博客列表页：tree 目录树 + 写作档案 + ⌘K 搜索（2026-10-31）

- [x] `/blog/`、`/en/blog/` 的 Latest 是 `tree ~/blog`：每年一个文件夹（12 个月迷你柱条、篇数、字数），最近两年默认展开，点文件夹展开 / 收起，「展开全部 / 收起旧年份」可用；末尾 `N directories, M files`；没有配图的文章是按标签纹样的文字封面，字不截断。Top 仍是原排行列表。
- [x] 侧栏吸顶：头像 / 社交 / 订阅保留；写作档案热力图 2015–今年，点格子列出当月文章（再点或点别处关闭）；`wc -w` 篇数 / 字数 / 平均 / 月刊 34 期；最勤年份、最长一篇；`shuf -n 1` 再抽会换。
- [x] ⌘K / Ctrl+K / `/`、列表右上的入口、侧栏放大镜都打开同一个终端窗口；可搜标题、标签、年份、摘要；`tag:技术` / `tag:tech`、年份、`shuf`；Tab 补全标签；↑↓ 选择、回车跳文章、Esc / 点遮罩关闭；底部提示符路径跟随当前年份。
- [x] 搜索预览的阅读数 / 点赞数只在选中时请求 `/api/posts/:slug/views`、`/likes`，同一会话缓存；不用 ranking 的 likes。
- [x] 首页和博客页的 ⌘K 窗口标题栏 32px、圆点 12px，标题居中不截断（窄屏换短标题），深浅色都对。
- [x] 1280 / 900 / 390，深浅色，无横向滚动。

### 首页章节分组 + 底部终端提示符导航（2026-10-30）

- [x] 卡片按 `~/`、`~/writing`、`~/building`、`~/life`、`~/inbox`、`~/guestbook` 分组，顺序写在 `index.astro` 里（无运行时重排）；GitHub + 仓库、音乐 + 正在听、心情 + 活动、读书 + 观影仍两两并排且等高。
- [x] 每章开头有「活页夹索引签」标题：`0N $ cd ~/xxx  # 名称 · 说明 … drwxr-xr-x N 张卡片`；切 EN 后名称、说明、`cards` 跟着变；≤640px 说明换到下一行。
- [x] 首屏不出现底部提示符；滚过 Intro 后出现 `airing@ursb.me:~/life$ ▍`，随章节切换有退格再敲字的动画（reduced-motion 下直接换字）。
- [x] 点提示符 / ⌘K / Ctrl+K / `/` 打开 `ls -la ~` 窗口：默认选中当前卡；输入中文名、英文名、文件名、别名都能过滤；↑↓ 选择、回车跳转、Esc / 点遮罩关闭。
- [x] 跳转后目标卡顶部停在视口 24px 处（并排卡两张一起高亮为当前位置）；章节目录行跳到章节标题。
- [x] IRC 卡 `#留言` 平滑滚到留言板，不跳页。
- [x] ≤760px 窗口变成底部抽屉、提示符隐藏主机名和 ⌘K；与右上 EN/CN、右下主题按钮、左下小岛宠物（>1300px）互不遮挡；无横向滚动。

### 首页技能卡：CRT 技术雷达（2026-10-30）

- [x] `#skills` 是 CRT 雷达：扫描线、光点闪烁；悬停光点或日志行两边联动并显示 whois；点四角分组只看该象限，再点恢复。
- [x] `ai-agent/` 分组为 Context Engine（expert）、RSI、Agent Infra（proficient），无「推断 / ?」标记；底部「数据来自 CV」不带年份。
- [x] 开源身份在 `$ iff --list friendly` 应答器里；390 手机单列无横向滚动；深浅色、中英文都对。

### 首页频道卡：Telegram 窗口（2026-10-30）

- [x] `#channel` 是 Telegram 桌面窗口：左侧头像、订阅数、四项计数、6 张共享媒体、加入频道；右侧壁纸聊天流，默认 6 条最新消息、滚到底部。
- [x] 图片消息配原图，链接配预览卡（竖图放右侧），豆瓣「看过」配海报、星级和片长 / 集数；服务消息（Channel photo updated）不出现。
- [x] 悬停气泡出现表情条和转发按钮；表情可加可撤；转发复制 t.me 链接并提示。
- [x] 点消息图或侧栏缩略图打开大图（`<dialog>`），Esc / 点击关闭。
- [x] 长消息折叠、展开 / 收起；「加载更早消息」每次 8 条、保持滚动位置、同日日期不重复；聊天流滚到顶部也会加载。
- [x] 静音按钮切换文案并提示；中英文切换后固定文案、日期标签跟随语言。
- [x] 卡片宽 ≤ 560px 时收起侧栏、换成移动端顶栏；390 手机无横向滚动；深浅色都对。
- [x] `scripts/fetch_telegram.py` 本地抓取 30 条、图片存 `public/images/tg/*.webp`；抓取失败保留上一版 JSON 与图片。

### AI 趋势周刊 004 发布

- [x] 中英文正式页可索引，canonical / hreflang / OG / X 大图完整，预览继续 noindex。
- [x] 34 条阅读、22 个正文入口、5 个主题完整；33 条公开阅读流记录可达，第 34 条补记直接保留原文入口。
- [x] 首页、阅读流和归档展示 004；003 的下一期导航可达；双语 RSS 来源归因、日期与链接正确。
- [x] 分享弹窗复制、Esc 关闭与焦点返回正常；订阅入口默认选择周刊及当前语言。
- [x] 手机/桌面、深浅模式截图及真实交互检查；封面延续核准版，书架与分享预览使用压缩图。
- [x] 完整构建、77 项周刊回归和 48 组浏览器场景通过；功能与视觉独立复核通过。
- [ ] 生产部署成功，线上 HTTP / 浏览器验证通过。

### AI 趋势周刊 004 样式校正

- [x] 与线上 001–003 对照：HTML 刊头、红色边框、专题文字、两栏导读、编辑栏沿用现有封面结构；仅更新主题插画。
- [x] 003 与 004 在同一视口的封面尺寸、刊头字号、纸张颜色、专题/分节字号、正文左边线一致。
- [x] 正文恢复专题标题、导读、分节层级；图解与相关段落对齐；人文短读双栏、手机单栏。
- [x] 产品复用 tool-grid/tool-card/tool-head，原图 3:2 缩略图可打开完整原图，保留来源；手机说明与出处 ≥15px，数字引用点击区 ≥44×44px。
- [x] 完整目录可展开；正文来源锚点及直接打开 #source-N 自动展开目录并定位；双语切换保留位置。
- [x] 34 条来源覆盖不变，主刊 32 条及 10.18 补记两条明确区分；双语 noindex 预览。
- [x] 375 / 390 / 768 / 1280 / 1440 / 1920 双语无横向溢出，390 / 1440 / 1920 深浅模式完整截图，中文标点不掉到行首。
- [x] 封面 PNG 从实际 HTML 导出；网页插画采用压缩 WebP，PNG 只在主动查看时请求；漫画有文字稿。
- [x] 构建、共享周刊回归、真实浏览器交互、与已发布参考的独立视觉复核通过。

### 评论区：共用组件、状态与可访问性（2026-10-18）

- [x] 文章、中文笔记、英文笔记的评论都来自 `src/components/comments/`（CommentSection / InlineCommentLayer / CommentsRuntime + strings.ts）；抽组件前后 8 个视图对比无回归（只有文案本地化和笔记显示地区旗帜的差异）。
- [x] 中文页的标题、计数、占位、按钮、侧栏和日期都是中文；英文页日期为 `Jun 13, 2026` 格式，划线卡片时间也随语言。
- [x] 评论区加载中显示「正在读取评论…」、计数为「—」；接口失败时显示「评论暂时无法读取。」和「重试」，不再显示 0 条；划线侧栏（文章、笔记）失败时同样有提示和重试。
- [x] 空字段提交：出错的字段红框并带 `aria-invalid`，焦点移到第一个出错的字段，表单下有一行文字说明；邮箱格式错误单独提示。
- [x] 发送中按钮显示「发送中…」并禁用；失败时保留输入内容并提示；成功后显示「评论已发送。」。划线弹层、卡片回复、手机面板回复同样处理。
- [x] 只有发送成功后才写 `blog-user-identity`，并且合并写入，不会清掉已保存的网址（首页留言板同样）。
- [x] 时间、回复、通知文字、侧栏标签在明暗模式下都用 `--c-text-muted`；划线卡片时间不再用边框色；浅色模式的提交按钮、成功和错误文字对比度达到 4.5:1。
- [x] 手机划线面板是原生 `<dialog>`：右上角 44px 关闭按钮、Esc、点遮罩都能关闭，打开时焦点在关闭按钮，关闭后回到原高亮；深色模式输入框不再是白底。
- [x] 1280px 下输入区右边缘与列表对齐（不再超出 30px）。
- [x] 点「回复」后输入框上方出现「回复 @某人 · 取消回复」，取消会清掉回复对象。
- [x] 计数旁有「写评论 ↓」；顶层评论默认 20 条，「加载更多（还有 N 条）」每次加 20 条并把焦点移到第一条新评论；超过 12 行的评论折叠，可「展开全文 / 收起」。
- [x] Tab 到评论区的按钮、输入框、卡片、高亮时都有 2px 强调色描边；回复和点赞按钮高 32px，提交按钮 40px，手机 FAB 36px 加 44px 点击区。
- [x] 文章页「评论」标题用等宽字体；笔记页保持无衬线。
- [x] 划线高亮是 `<span class="comment-highlight" role="mark">`；`findRangeByText` 正常上色，首页留言板的 `#inline-<id>` 深链能滚到高亮并闪烁（文章和笔记）。
- [x] 作者回复带「作者 / Author」标签；0 赞只显示心形；划线弹层在任意输入框里 Esc 关闭、Ctrl/⌘+Enter 发送；划线卡片可以 Tab 聚焦，Enter 跳到原文，高亮上按 Enter 在桌面聚焦卡片、在手机打开面板。
- [x] 首页留言板：标题旁有「全站最新」；先显示「加载中…」，失败时显示「加载留言失败」和「重试」（不再露出 i18n key）；首屏 5 条、每次加载更多 10 条，没有内部滚动框；375px 下「标签 + 输入框」不拆行；输入行聚焦有描边；↵ 按钮 32×32 且有「发送留言」名称；发送失败、太频繁用行内提示，不再弹 alert。
- [x] 英文 Moments：外观不变；输入框有 aria-label，发送失败显示行内提示并保留草稿；触屏下点赞、评论、Send 的点击区扩到 44px。
- [x] 所有写请求都在页面里用替换 fetch 模拟（成功、失败、挂起），没有请求真实接口；评论接口的请求字段没有改。
- [ ] 真机：iOS / Android 软键盘弹出时，手机划线面板的回复输入框不被遮挡。

### Friends notebook fixes (October 18)

- [x] 375px 下「散步 / 旧信 / 手帐」三张卡为单列（每张 335px），邮戳不再压住 FROM THE OLD MAILBOX；`letters.css` 末尾 `.reading-aside` 三列规则改在 `@media(min-width:641px) and (max-width:1100px)`。768px 三列（各 227px），1280px 仍在右侧栏纵排（264px）。浅色/深色都截图确认。
- [x] 「找一位朋友」名录弹窗（`scene.css .directory-dialog`）和散步弹窗（`letters.css .forest-mail dialog`）补回 `margin:auto`；本页只有这两个 `<dialog>`。实测左右边距相等：375px 为 17/17 与 16/16，768px 为 74/74 与 64/64，1280px 为 330/330 与 320/320，上下也对称。
- [x] 树上 51 位朋友中原有 16 位无简介，按各站 meta description / 副标题 / RSS / 关于页补齐 13 位；亿林、Leo的小站（Cloudflare 拦截）和云起（域名跳到广告页）留空。
- [x] 名录 95 项中 48 项显示 12px 单行省略简介（`white-space:nowrap; text-overflow:ellipsis`），无简介的不出这一行；每项右侧有 44×44 直达外链，`target="_blank" rel="noopener"`，aria-label「在新标签页打开 X 的网站」。点名录项仍关闭弹窗、回到树上并显示该朋友的信笺。
- [x] 英文页改读 `friends.json` + `friends-tree-reviewed.json`：95 位朋友、44 张 Archived、49 正常、2 检查受限，48 条简介原文显示；不再读 `friends_meta.json`（旧 weizicoding.cn 地址消失，5 位新朋友补上）。
- [x] 英文页留言日期用 `en-US`（如 Oct 2, 2026）；`.bc-meta` 可换行、日期不折行。
- [x] 英文页留言加载中显示「Loading…」，失败显示「Unavailable」和「Try again」重试按钮，不再先显示 0（本地预览跨域请求失败，正好看到出错状态）。
- [x] 失联卡片去掉 `opacity:.55`、`.page-checked` 去掉 `opacity:.6`，改用 `--c-text-muted` 并加 Archived 标签；对比度浅色 5.03:1、深色 4.86:1。
- [x] `/friends` 改为 `/friends/`；文件头注释的留言 slug 改为 `guestbook`。
- [x] 中英文页 375/768/1280、浅色/深色共 12 种组合 `scrollWidth - clientWidth = 0`。英文卡片加 `min-width:0`，避免单行简介把网格撑宽。
- [x] `npm run build` 通过；`npm test` 406 项 405 通过，`seo-sitemap` 因本机 Node 22.14 没有 `registerHooks` 失败，未改动的 HEAD 上同样失败。

### 文章详情页 UI 修复 + 标签页年份（October 18）

- [x] 桌面目录：长文（chromium-renderer 24 条）每条约 23px 不再重叠，目录可滚动到最后一条；滚到某个标题时目录高亮的就是它（距视口顶 ≤ 96px），不再提前一屏。
- [x] 侧栏「进度」显示 2px 强调色进度线和百分比，「↑ 顶部」回到开头并把焦点放到标题；≤ 1100px 隐藏（由 MobileToc 负责）。
- [x] ` ```JavaScript ` / ` ```Javascript ` 代码块有语法高亮；代码块上方有语言标签和「复制 / copy」按钮，点击后显示「已复制」；1280px 下代码块离两侧分栏线各 16px，≤ 600px 内边距 16px。
- [x] learning-system 中英文版公式由 KaTeX 渲染，宽矩阵在 375px 下只在公式框内横向滚动；只有这两篇加载 katex.min.css；全站其他 `$`（价格、shell 变量、Dart `$value`）不被当成公式。
- [x] 正文图片：首图之外 `loading="lazy" decoding="async"`，有缓存尺寸的图片带 width/height；alt 只取作者写的图注、标题或冒号引导句；图片可 Tab 聚焦，Enter/空格打开放大层（role=dialog、关闭按钮、Esc 关闭并还原焦点），光标为 zoom-in。
- [x] ≤ 1100px：正文上方只有一行等宽元信息（日期 · 标签 · 时长 · 阅读/点赞/评论数），数字晚到只向右延伸、不推动正文；读者、相关文章、全部文章移到正文之后。
- [x] 中文页侧栏、点赞按钮、页脚为中文；「← 上一篇」箭头在前；中文导语不再是斜体；深色模式正文图片亮度 0.88；浅色模式正文链接 ≥ 5:1。
- [x] 元信息 / 目录 / 表头 / 系列徽章 / 页脚 ≥ 12px，颜色用 `--c-text-muted`；h2 26px、h3 21px/700；≤ 600px 正文 17px/1.85；英文正文行高 1.75、最宽 38em。
- [x] 文章页页头与标题、侧栏左边对齐（1440 外壳，≤ 1100px 两侧 20px）。
- [x] 系列徽章显示标题里的期号（月刊 #36 / Weekly #35），年报显示年份；相关文章按内容相似度排序；阅读时长去掉代码和链接后按 350 字 / 220 词每分钟计算。
- [x] 熊猫在 ≤ 1100px 隐藏，桌面端位于主题按钮上方（bottom 72px），两者不重叠。
- [x] /og/chromium-renderer.png 由文章生成；沉浸版改用 /og/immersive/chromium-renderer.png。
- [x] 中英文标签页按年分组（跨年时），卡片日期带年份，摘要两行截断高度 39px。
- [x] `npx tsx --test tests/post-detail.test.mjs` 通过。

### AI Weekly covers in the new avatar (October 18)

- [x] Issues 001–003 cover illustrations keep their watercolor scenes and the space left for the title; only the brown bear became the beret panda. The small bear figures in issue 002 (stage silhouette, pinned sketch) are pandas too.
- [x] Share covers (`share-cover-0N[-en].png`, 1080×1528) were re-rendered from the live `.issue-cover` at 540px; the `.webp` previews and `shelf-cover[-en].webp` were rebuilt from them. Social cards are built from these PNGs at build time.
- [x] Cover alt text and art credits say panda instead of bear in both languages.
- [x] `tsx --test tests/ai-weekly.test.mjs tests/weekly-analytics.test.mjs` passes 14/14.

### Echo covers + diorama strips in the new avatar (October 18)

- [x] All twelve Echo cover illustrations keep their watercolor scenes, size and composition; only the brown bear became the beret panda. Each cover's crop (`coverPosition`) still shows the panda's face.
- [x] All 24 share cards (`public/echo/share/NN-zh|en.png`, 540×720) were re-rendered from the live `EchoCover` at 540px and checked by eye; titles, teasers and colophon are unchanged.
- [x] Cover alt text says panda instead of bear in both languages.
- [x] The four diorama source strips (`public/diorama/comic-8/15/16/17.webp`) are the redrawn issues.
- [x] `tsx --test tests/echo.test.mjs tests/echo-postage.test.mjs` passes 11/11.

### Comics publishing WebP + replace (October 18)

- [x] `publish.mjs` 上传 PNG 原图和 WebP（质量 85、尺寸不变）到 `strip/<id>/v1/`，`panels.url` 指向 WebP，`panels.original` 存 PNG；Telegram 预览用 PNG。
- [x] 新增 `replace.mjs <期号>=<图>`：上传到下一个版本目录、改 `panels.url`、旧地址记入 `panels.previous`，全部完成后触发一次部署；`--dry-run` 不写任何东西。
- [x] 详情页 og:image 优先用 PNG 原图；封面、存档卡、详情页图片带上 width/height。
- [x] No.17 原图对比：3.3 MB PNG → 约 340 KB WebP，2 倍放大下文字与线条无可见差异。

### Homepage writing card (October 17)

- [x] 「最新文章」「最新笔记」合并为一张卡，「文章 / 笔记」标签切换面板与右上「全部文章 / 全部笔记」链接；方向键/Home/End 可切换，`/#notes` 直接打开笔记。
- [x] 按年份分组，组右上角为像素体年份水印；文章行有 84×46 封面缩略图（来自 frontmatter `cover`），笔记无图；标题后点线引至 `MM/DD` 日期。
- [x] 14 天内的条目在标题后显示绿框「新」/「NEW」，随语言切换；中英文分组只显示当前语言。
- [x] 浅色/深色、中文/英文、390/1280px 下无溢出；390px 缩略图缩为 64×36、点线隐藏，标题省略。

### Avatar 48 transparent crop revision (October 17, unpublished preview)

- [x] Remove external cream background while retaining white fur, blue beret, orange scarf and original character identity.
- [x] Tightly frame subject with less than 1% added optical margin; inspect actual16/32/48px against light and dark tabs.
- [x] Browser PNG/ICO assets retain alpha; Apple touch asset uses an opaque white background.
- [x] Owner approved revised preview and confirmed transparent browser icons in dark mode before publication.
- [ ] After publication, verify cache-busted avatar48-v2 links and deployed pixels.

### Avatar 48 site icons (October 16, unpublished preview)

- [x] Original avatar 48 artwork only: blue beret, white bear and orange scarf; no redraw, crop or interactive-bear changes.
- [x] PNGs are 16/32/48px; ICO includes 16/32/48px; Apple touch PNG is 180px. Actual-size and enlarged visual inspection completed.
- [x] Existing icon declarations use versioned local paths, including bilingual weekly issue 001, immersive pages, Echo, Diorama, GC game and bonsai mirror. Legacy ICO matches root ICO.
- [x] 405 automated tests pass, including three favicon regression tests.
- [x] Full production build and Pagefind indexing passed (268 indexed pages); built HTML icon targets resolve to existing local assets.
- [ ] Browser preview at desktop/mobile sizes: blocked by isolated localhost and shell Chromium socket restrictions in this environment.
- [ ] After publication, verify deployed ICO/PNG content and cache refresh on desktop/mobile browsers.

### AI 趋势周刊 003 正式发布（2026-10-13）

- [x] 中英文正式页保留已审定的五篇专题、十款产品、十一则短读及 28 条收藏，26 个专栏锚点可达。
- [x] 范围保持 10.04–10.10；计划日期 10.12 与实际出版日期 10.13 分开，RSS 使用实际日期。
- [x] 首页、阅读流和书架以 003 为最新一期；001/002 的正文、链接与元信息保持正确。
- [x] 两种语言 375/768/1280：封面、分享面板、订阅入口、目录、展开背景和产品原图可读，无横向溢出。
- [x] 分享复制正式 URL、原版 PNG 下载、压缩 WebP 预览与 X/Threads 链接正常；Escape 关闭和焦点归位正常。
- [x] 订阅默认选择周刊及对应语言；仅检查打开/关闭，不提交订阅或发送邮件。
- [x] canonical/hreflang/OG/X/RSS/站点地图完整；预览保持 noindex；正式版埋点归属 003，展开数学背景归属 column-01。
- [x] 构建、57 项周刊测试和双语真实浏览器检查通过；发布工作树 output/weekly-003/ 保存完整截图与验证记录。
- [ ] 发布后确认部署成功，线上正文与分享图片返回 200。

### Friends random arrival (October 3)

- [x] Remove tree-thumbnail tabs. Independent visits choose random trees; directory selection keeps each friend's fixed tree and bell position.
- [x] Previous/next controls still reach five trees and all51 approved neighbors; searching DIYGod locates the banyan tree.
- [x] Timer-boundary checks verify first visible-page delay at5/11.5/17.999987 seconds and remaining-time preservation on pause; subsequent delays remain55–85 seconds. Chrome observes an automatic gust and manual wind still works.
- [x] Production build and375/1280px Chrome preview pass with no tree-thumbnail tabs; screenshots are in the release worktree's `qa/`. The versioned scene.js URL avoids the old cached timer.

### Echo postage release (October 3)

- [x] Production build has bilingual public album/entrance,16 readers/20 distinct stamps, uniform Chinese fonts and continuous text-link underlines; original bodies/dates/aliases and favicon remain unchanged. Public pages have no preview label/noindex and private study routes are absent.
- [x] Preview production artifacts in Chrome at375/768/1280, both languages/themes. Native archive→album→original navigation, theme/language, sharing and write/postage/letter analytics remain correct.

### Echo continuous text links and album font (October 3, author preview)

- [x] Hero email, footer invitation and postage entry keep text/arrow in one inline context with no inserted space or flex gap; native underlines remain continuous in default/hover, with44px targets and visible keyboard focus at320/375/768/1280, both languages/themes. Mailto and album tracking remain once per click.
- [x] Chinese album title/reader labels use the existing Noto Serif family consistently without per-character system fallback;400/700 subsets preserve all previous glyphs, and both archive/album match surrounding titles after a cold load.

### Echo postage album entrance (October 3, author preview)

- [x] CN/EN Echo archive shows one coherent postal insert between introduction and issue shelf, using three generated reader stamps, live16-reader/20-stamp count and a clear native album link; fits320/375/768/1280 in both themes without image/text collision or overflow.
- [x] `/echo/postage/` and `/en/echo/postage/` load the grouped album; alternate-language, original-letter and archive-return links work, theme persists, favicon unchanged. Existing private preview aliases still work when enabled.
- [x] Mouse/keyboard entrance activation emits exactly one `echo-postage-open` with safe locale/surface/entry fields, destination page-view has surface `postage`, and a stamp's original link retains exactly one `echo-letter-open`. No reader alias, body text or character assignment enters payloads.


### Echo reader characters and postage (October 3, author preview)

- [x] Sixteen pseudonymous readers have16 distinct fixed Friends Notebook characters; continuing exchanges retain their character and original alias, including行舟/檐下/微光. Twenty stamps show separate generated scenes, consistent across languages and issue reuse; Airing retains the original bear at the footer.
- [x] The bilingual private album groups20 letters under16 labelled reader portraits, displays exact matching stamps and native original links, and fits320/375/768/1280 in light/dark. Language navigation, keyboard focus, theme persistence, dates and text remain correct.
- [x] Image2.5 references match the selected actual32-character family; delivery PNG compression preserves decoded RGBA exactly. No SVG replacement illustration, private text or real identities in prompts/analytics.

### Echo individual postage and aliases (October 3, author preview)

- [x] Twenty canonical correspondences each have distinct Image2.5 character artwork; same original retains its stamp across both languages and all issue memberships. No SVG postage remains in envelopes or the post-office footer.
- [x] The private bilingual postage album shows20 distinct loaded images and linked aliases/subjects, fits320/375/768/1280 in light/dark, and supports language/theme switching, keyboard focus and native original/return links. Routes are omitted without the editorial-preview flag.
- [x] Repeated aliases only identify verified continuing readers: 行舟3 rounds, 檐下2 and 微光2. Dates, source text and live metadata remain unchanged; asset generation receives no original bodies or identities.

### Echo generated bear postage (October 3, author preview)

- [x] All Chinese/English original envelopes and compact issue-index envelopes render a fixed correspondence-specific generated watercolor character postage; no inline SVG illustration remains in PostalMark. Stamp artwork retains transparent perforations, intrinsic dimensions and lossless PNG delivery; no opaque rectangle appears in dark mode.
- [x] Full/compact envelopes fit375/768/1280 in both themes/languages without stamp overlap with edition number, address, subject or dates; compact date metadata remains visible. Original paragraph order, aliases, dates and source/return links stay unchanged.

### Echo stationery refinement (October 3, author preview)

- [x] CN/EN originals retain complete ordered paragraphs, aliases, dates, signature, blue greeting and handwriting; short/long, attachment, followup and unknown-date cases fit375/768/1280 in light/dark without overflow.
- [x] Subtle paper fibers, quieter rules and paper-edge shadows are visible without obscuring ink; incoming/reply paper tones remain distinct. The phone envelope is shorter, stamp and subject do not overlap, and compact issue-index envelopes retain their layout.
- [x] Theme control is inside the shared Echo header beside language links, has44px target and pressed state, does not float over text, persists light/dark on reload/navigation and emits one theme-toggle event per click.
- [x] Header navigation, language/hash switching, source return links, sharing and attachment opening remain usable on archive, issues and letters; favicon unchanged. Preview is noindex and not published.

### Small H3 responses (September 24)
- [ ] Chinese/English Pagefind search returns results immediately; settled query or Enter starts one index-box action, actual completed result count selects found/empty. Rapid edits, clear, IME, cached query and BFCache cannot show a stale result reaction.
- [ ] GC theater marks exactly root-reachable objects, retains A/B, and reclaims the unreachable C/D cycle; adding a root link retains C/D. Reset, keyboard and reduced motion preserve correct state; both note summaries and both immersive article embeds fit without nested clipping.
- [ ] Blog CN/EN footer waits briefly then reveals a shell. Click/keyboard plays a complete pick-up/listen/replace/return; repeated clicks do not queue. Existing bookcart/links and homepage garden remain.
- [ ] All three surfaces fit375/768/1280px, Chinese/English and light/dark. Verify start/middle/end motion, no white matte/holes/cropped limbs, no sound, no resource requests while reduced motion is enabled, and coherent fallback if an atlas is unavailable.

> 供 `/qa-self-test` skill 使用。每个条目由 browser MCP 自动验证。
> 新增功能时，同步在对应 section 下新增测试条目。

## 验证方式说明

- **GET**: `browser_navigate` 到 URL，检查页面加载成功
- **DOM**: `browser_snapshot` 检查元素存在
- **CSS**: `browser_evaluate` 检查 `getComputedStyle` 属性值
- **Screenshot**: `browser_take_screenshot` 截图人工确认
- **Evaluate**: `browser_evaluate` 执行 JS 断言

---

## Homepage (`/`)

- [ ] DOM/Screenshot: `#letter` 付费咨询标题旁显示「暂停中」，常驻说明精力有限、暂不接受付费咨询，免费邮件交流照常；中英文均只显示灰色 `$600 USD / 50 min`，不显示 `$200`、划线原价或限时优惠标签。
- [ ] Click/Keyboard: 灰色「预约已暂停 · 查看说明」按钮可用鼠标、Enter、Space 打开暂停说明弹窗，不打开 Cal.com 日历；弹窗提供免费邮件链接和「知道了」，Escape/关闭后焦点回到触发按钮，Tab 焦点留在弹窗中。
- [ ] DOM: 原免费来信按钮与弹窗邮件链接均指向 `mailto:airing@ursb.me?subject=Letter%20Consultation`。
- [ ] Screenshot: 暂停模块与弹窗在 375 / 768 / 1280px、明暗模式、中英文切换后无溢出或裁字，键盘焦点清晰，减少动态效果时可正常操作。

- [ ] Screenshot/CSS: 375 / 768 / 1280px 下右上角 EN/CN 切换器随明暗模式切换，使用细边框、柔和选中底色，无固定深色背景或重阴影；不遮挡小熊，不产生横向溢出。
- [ ] Screenshot/CSS: EN/CN 切换器高度偏矮（按钮约 22–28px 高，触屏约 32px），不过于显眼。
- [ ] Click/Keyboard: EN/CN 双向切换且刷新后保留；Tab 焦点清晰，Enter/Space 可操作；减少动态效果偏好下无过渡。
- [ ] Scroll: 离开首屏（约滚动超过 40% 视口高度）后，`#langToggle` 与 `#themeSwitcher`（暗色模式 icon）渐隐；滚回首屏（约 25% 视口内）再渐显；渐隐期间 `pointer-events: none`。

- [ ] Screenshot/CSS: `/blog/` 和 `/en/blog/` 手机端仅缩写星期（如 TUE），保留完整月份、日、年；375 / 393 / 768px 下日期与文章数、在读人数、语言切换同一行完整显示；320px 空间不足可整组换行；1280px 保留完整星期，无文字拆分或横向溢出。

- [ ] GET `/` 返回页面，title 包含 "Airing"
- [ ] Evaluate: 375px 首次加载期间逐帧采样 `.online-line` 高度始终约一行（≈18px），直接子文本节点里从不出现 `@keyframes` / `vps-` 等 CSS 源码；乱码动画只作用在可见的人数文字上，地区弹窗点击后仍可打开。
- [ ] Evaluate: 375px 首页 CLS < 0.1（`.online-line` 预留了高度，填充人数时卡片不下移）。
- [ ] Click: 卡片里的「留言 / Message」链接跳到本页 `#guestbook` 留言板，不再外跳 blog.ursb.me。
- [ ] DOM: `<link rel="canonical">` 存在，href 为 `https://ursb.me/`
- [ ] DOM: `<meta property="og:url">` 存在
- [ ] DOM: `<meta name="twitter:card">` 存在

## On This Day · 年轮 (2026-11-08) (Homepage `#on-this-day`)

- [ ] 位于「生活」章节开头（ChapterHead life 之后、相册之前），桌面端占满整行。
- [ ] 年轮内旧外新，每圈一年；今年的一圈只长到今天，剩余部分为虚线。
- [ ] 指针指向今天在一年中的位置；往年 ±3 天内的点放大高亮，命中的年份圈底色变亮。
- [ ] 拖动年轮（鼠标 / 触屏）能换日期，右侧列表同步刷新；‹ › 与「今天」按钮正常。
- [ ] 列表按「N 年前」倒序，每年最多 3 条，多余显示「还有 N 条」；照片带缩略图；文章可点击跳转。
- [ ] 往年这几天没有记录时显示空状态和「N 天后」的最近一条。
- [ ] 切换中英文：标题、按钮、提示、页脚说明同步切换；有英文版的文章显示英文标题并链到 `/en/posts/*`。
- [ ] 深色 / 浅色 / 各主题色下对比度正常；手机宽度下年轮在上、列表在下，无横向滚动。
- [ ] 封面：有 cover 的文章显示 COS 缩略图；书/电影显示 R2 封面（`r2.airingdeng.com/douban/*`）；照片带相纸白边。无封面的文章显示折角稿纸（首字 / 月刊期号）。
- [ ] 同一天同类型 ≥4 条（如 2017-09-04 豆瓣补标）合并成一行叠封面「一口气标记了 N 部电影」。
- [ ] 每年最多 2 条，默认显示最近 4 个年份，「再往前翻 N 年」展开；换日期后自动收起。
- [ ] 照片标题为「在{城市}拍下」或「用 {相机} 拍下」，副标题为相机 / 光圈 / 快门。
- [ ] 豆瓣条目链接在新标签打开对应 subject 页。

## SEO / GEO (2026-07-04)

> 全站 SEO 强化：description 兜底、JSON-LD、hreflang、llms.txt、404、Leaflet 按需加载、字体自托管。

- [ ] DOM: 任一博文页 `<meta name="description">` content 非空（frontmatter 或 excerpt 兜底）
- [ ] DOM: 博文页 `og:description` / `twitter:description` 非空，`og:site_name` / `og:locale` / `article:published_time` / `article:tag` 存在
- [ ] DOM: 博文页 JSON-LD `BlogPosting` 含非空 `description`，`dateModified` 来自 git（晚于或等于 `datePublished`）
- [ ] DOM: 首页 JSON-LD `@graph` 含 `Person` + `WebSite`
- [ ] DOM: notes 详情页有 `Article` JSON-LD 且 `<meta name="description">` 为 summary
- [ ] DOM: 有英文版的页面 hreflang 为 `zh-CN` / `en` / `x-default` 三条，href 为绝对 URL
- [ ] GET `/llms.txt` 返回 200，含全部博文列表
- [ ] GET 不存在的路径渲染自定义 404 页（含首页/博客链接，meta robots noindex）
- [ ] Evaluate: 全站（含首页、`/workouts/`、`/photos/world/`）无 `unpkg.com/leaflet` 与 `app.cal.com/embed` 请求；地图均为 Mapbox（`.mapboxgl-map`）且正常渲染
- [ ] Evaluate: 博文页无 `fonts.googleapis.com` 请求，Noto Serif SC 从 `/_astro/*.woff2` 加载
- [ ] GET `/blog/feed.xml` 前 50 条 item 有全文 `content:encoded`，所有 item description 非空

## Post description UI declutter (2026-07-04) (`/blog`, `/en/blog`, `/posts/*`)

> description 从常驻布局移出：列表卡片改 hover 浮层，详情页导语降调移到封面下。meta/og/JSON-LD 不受影响。

- [ ] `/blog`（桌面）：列表卡片、hero 小卡、featured 大卡默认都不显示 description（卡片干净）
- [ ] `/blog`（桌面）：hover 列表行 → 底部淡入 description 浮层（斜体衬线导语，2 行截断），不 hover 的行保持不变、无高度跳动
- [ ] `/blog`（桌面）：hover 列表行时 → 阅读/点赞/评论 stats 与导语**同时出现**：导语占左侧主体、stats 收到行尾右侧，两者不重叠；date·author meta 行淡出让位
- [ ] `/blog`（窄桌面 ~900px，有 hover）：hover 列表行 → 只出导语（占满行宽），stats 隐藏、不与导语挤压
- [ ] `/blog`（桌面）：hover hero 小卡 → 卡片 body 区淡入 description 浮层；图片上的阅读量 stats 仍正常
- [ ] `/blog`（桌面）：hover featured 大卡 → description 从标题下滑出（封面上白字），meta/stats 不移位
- [ ] `/blog` 明暗两种模式浮层文字都清晰可读（浅色模式深字浅底 / 深色模式浅字深底）
- [ ] 移动端（无 hover）：所有卡片始终不显示 description，无残留浮层
- [ ] `/en/blog`：同上，description 显示英文
- [ ] `/posts/{有封面}`（如 `after-ai-takes-everything`）：导语在封面图下方，斜体衬线、次级灰、左侧细竖线，字号克制不抢眼；标题下方无导语
- [ ] `/posts/{无封面}`（如 `homogeneous`）：导语保留在标题下方（headline 区），同样降调样式

## Guestbook feed source links (Homepage `#guestbook`)

> 站点级留言 feed 的「来自 …」链接。评论 `post_slug` 为博文时是裸 slug，为笔记时是 `note/<slug>`。

- [ ] 博文来源：`.gb-from .gb-src` 中博文评论 href 为 `/posts/<slug>` 或 `/en/posts/<slug>`，文本为 «标题»
- [ ] 笔记来源：`note/<slug>` 评论 href 为 `/notes/<slug>` 或 `/en/notes/<slug>`（**不是** `/posts/`），点击不 404
- [ ] 笔记标题：笔记评论文本显示 «笔记标题» 而非裸 `note/<slug>`（`window.__GB_TITLES__` 含 `note/` 键）
- [ ] 留言板自身来源：`post_slug === 'guestbook'` 的评论显示「留言板 / Guestbook」，href 为 `#guestbook`

## Cyber Glitch (Homepage)

> Spec: `docs/superpowers/specs/2026-05-06-cyber-glitch-effects-design.md`
> Effects A (chromatic glitch, dark-mode only) and E (scramble bursts, both modes).

- [ ] Evaluate: `typeof window.__heroScramble === 'function'` 在首页返回 `true`
- [ ] Evaluate: `typeof window.__fireGlitch === 'undefined'` 在首页返回 `true`（debug 接口未泄漏）
- [ ] Hero 一瞥：清空 `localStorage.glitch-hero-week`，刷新，1.5s 后 `localStorage.getItem('glitch-hero-week')` 是非空字符串
- [ ] Hero 周门：再次刷新（不清存储），首 3s 内 body 不出现 `fx-rgb` class
- [ ] Light 模式下 A 静音：`document.documentElement.setAttribute('data-mode','light')` + 清存储 + 刷新，3s 内 body 不出现 `fx-rgb` class
- [ ] E 滚动触发：`window.scrollBy({top:3000})` 后立刻 `scrollBy({top:-3000})`，至少一个 `.post-title` 或 `.role` 短暂获得 `data-glitch-flashing` 属性
- [ ] 其他页面隔离：`/notes/` `/posts/[slug]` `/blog/` `/admin/` `/photos/` 上 `typeof window.__heroScramble === 'undefined'`
- [ ] reduce-motion：模拟 `prefers-reduced-motion: reduce`，刷新，永不出现 `fx-rgb` 或 `data-glitch-flashing`
- [ ] DOM: `<style is:global>` 块包含 `body.fx-rgb` 选择器

## Forest Island Pet (Homepage bottom-left)

> Component: `src/components/IslandWidget.tsx` (R3F scene, ~1600 LOC) +
> `src/components/widget-sakura.tsx` (sakura geometry) +
> `src/components/island-shared.ts` (shared wind/hearth/dwell + palette) +
> `src/components/IslandWidget.astro` (wrapper + chip panel).
> V51+: floating body-level pet (NOT inline card). 220×220 fixed
> bottom-left. Wrapper has role="link" + tabindex=0 + JS click handler
> navigating to `/world/`. Hidden on mobile (<800px).

- [ ] DOM: `#island-3d-canvas-wrap` exists at bottom-left of homepage
      (position: fixed; bottom: 20px; left: 20px; ~220×220)
- [ ] DOM: wrapper has `role="link"` + `tabindex="0"` + `aria-label`
- [ ] CSS: before the scene is up (no `island-loaded`) the wrap is invisible — `opacity: 0`, `visibility: hidden`, no pointer events, not focusable; no placeholder art. It fades in (~0.6s) once `island-loaded` is set.
- [ ] Evaluate (≥1300px): no three.js / IslandWidget chunk is requested before the window `load` event; with no input it loads ~4s after load, and on the first pointer/scroll/key input it loads immediately (`client:interaction`, `src/directives/interaction.js`).
- [ ] DOM: `island-loaded` is only set after the island hydrates (`astro-island[ssr]` gone), so the pet never fades in as an empty canvas.
- [ ] DOM: `.island-pet-panel` exists with `inert` attribute initially
- [ ] Hover: panel reveals (opacity 1, pointer-events auto), inert removed
- [ ] Tab key: panel reveals on focusin, chip buttons (enter + cycle)
      become focusable in tab order
- [ ] Evaluate (WebGL OK): within 12s, `wrap.classList.contains('island-loaded')` is true
- [ ] Evaluate (WebGL OK): `wrap.querySelector('canvas')` returns canvas
      with non-null `.getContext('webgl2')` or `.getContext('webgl')`
- [ ] Evaluate (WebGL failed): after 12s, `wrap.classList.contains('island-webgl-failed')` is true and the pet stays invisible
- [ ] Cycle chip: clicking advances quote — `window.__islandQuoteIdx`
      increments + DOM `data-idx` increments AND both stay in sync
- [ ] Mobile (<800px): widget entirely hidden via CSS
- [ ] Reduced motion: R3F `frameloop="demand"` (single static render),
      hover lift CSS-suppressed
- [ ] Print: pet hidden via `@media print { display:none }`
- [ ] Forced-colors mode: panel uses Canvas/CanvasText with visible border
- [ ] Click anywhere on wrapper: navigates to `/world/`
- [ ] Wait ~10s: signature gust event visibly surges all wind-coupled
      elements (sakura sway, petals drift, smoke, furin, lantern flame)
      together once on each ~78s cycle, plus a guaranteed first-view
      burst at t=8-12s

## /world/ WebGL Fallback

> Component: `src/world/WorldLoader.astro` — graceful fallback for users
> whose browsers can't create a WebGL context (resolves "黑屏" bug).

- [ ] GET `/world/` 返回页面
- [ ] DOM: `#world-loader` exists initially (showing 走进林间…)
- [ ] Evaluate (WebGL OK): canvas mounts within 12s and loader fades out
- [ ] Evaluate (WebGL failed): synchronously when `WebGL2RenderingContext` and `WebGLRenderingContext` both undefined, `#world-webgl-fallback` becomes visible (hidden=false) and loader is removed
- [ ] Evaluate (WebGL failed): after 12s without canvas working, fallback DOM is shown with "无法加载 3D 场景" title
- [ ] DOM (fallback): two CTAs visible — "前往 nook 2D 版本 →" → `/nook/` and "回首页" → `/`

## /world/ V2 scene-polish wave (2026-05-25)

> Per memory `reference-world-scene` V2. Most of these only verify in
> a real browser via WorldUI buttons + observation; headless can't
> WebGL-render. Visual-only items marked (V).

- [ ] V — On first load, camera starts close on cabin door and pans
      out to 3/4 establishing angle over ~4.5s (sine in-out easing)
- [ ] V — First `pointerdown` on canvas during the intro pan skips
      it to the final pose (no waiting)
- [ ] V — After intro completes, OrbitControls is enabled (user can
      drag-to-orbit)
- [ ] V — Clicking 🌙 (theme toggle) triggers a 1.5s "breath" dolly
      ~6% closer to target, then returns to base distance
- [ ] V — Lanterns ignite at dusk (emissive lerps + per-lantern flicker)
- [ ] V — At dusk, dark fog cloud planes appear around pond/waterfall
      area (DuskFog)
- [ ] V — At dusk, a single firefly drifts from hammock area toward
      cabin window over ~28s, then back (CabinFirefly scripted path)
- [ ] V — Cat on cabin doormat periodically (every 18-40s) breaks
      from curl into stretch/lick/look/sleep, returns
- [ ] V — Easel canvas shows a procedurally-painted version of the
      scene (cabin + cedar + sakura + torii silhouettes)
- [ ] V — On hover during day, butterflies sparkle around the fox shrine
- [ ] V — Periodic ~3s wind gust event (~every 27s): trees lean
      harder, clothesline whips, pond ripples chop, lantern halos
      flicker brighter, smoke leans, leaves drift wider
- [ ] V — Wisteria arch crossbar spans perpendicular to the path
      between cabin and fox shrine (walker passes UNDER it)
- [ ] V — Fox shrine has 3 mini torii leading to fox statue + lit
      candle with flickering pointLight
- [ ] V — Onsen has steaming pool + folded yukata + geta pair
      (side-by-side, ~8cm apart) + karesansui zen garden
- [ ] V — Mochi NPC default gentle head bob; every 22-30s does a
      5-second smooth sweep (left → right → up → center)
- [ ] V — At dusk, V-formation flock of dark bird silhouettes drifts
      west→east across the sky (looping ~60s)
- [ ] V — Sakura petals drift on pond surface; brown leaves drift
      on river curve
- [ ] V — Path mushrooms (4) scattered at lateral offsets near
      reading / music / deck / easel branches
- [ ] V — Footprint trail fades from cabin door outward + back toward
      hammock branch (alpha gradient)
- [ ] V — Cabin firewood pile renders correctly via InstancedMesh
      (no per-log draw calls)
- [ ] V — On `prefers-reduced-motion`, DuskFog + CanopyDapple +
      SunsetBirds are skipped (perf gate is QUALITY=low)
- [ ] V — Hot spring pool emissiveIntensity oscillates 0.06-0.12 on
      a 4s cycle (thermal pulse — the only "invisible physics" beat)
- [ ] V — Cabin window glow breathes on ~3.2s sine (back-wall
      emissive 0.5±0.08, reads as fireplace flicker)
- [ ] V — Distant owl: at dusk only, two yellow eye-dots in a far
      tree blink every ~6s; invisible during day
- [ ] V — Wind chime tanzaku swings harder during gust event
      (verifies WindChime → getGust coupling)

### V2 perf sweep (Sub-A P1)

- [ ] Switch to another browser tab for ≥10s; return to /world/ tab.
      Scene resumes instantly without lag spike. (Canvas frameloop
      pauses on visibilitychange — verify via DevTools Performance:
      no JS activity from R3F while tab hidden.)
- [ ] Forest: ~60 unique IcosahedronGeometry uploads, not 180+
      (BIRCH_POOL/OAK_POOL/MAPLE_POOL/CHERRY_POOL × POOL_SIZE=5;
      Three.js stats panel `.geometries` should drop accordingly).
- [ ] FallingLeaves renders as 1 InstancedMesh, not 36 separate
      meshes (Three.js stats `.calls` should drop ~35).

### V2 a11y sweep

- [ ] WorldLoader: Inspect element on `#world-loader` while page loads
      — should have `role="status"` and `aria-live="polite"`. Fallback
      `#world-webgl-fallback` should have `role="alert"`.
- [ ] Toggle macOS System Settings → Accessibility → "Reduce motion" ON.
      Reload `/world/` — loader flower should NOT pulse, bar should NOT
      sweep (stays at 60% fill), bottom help hint stays at full opacity
      (doesn't fade out after 22s).
- [ ] WorldUI: VoiceOver (Cmd+F5) the 4 right-side icon buttons. Each
      should announce its Chinese label (保存截图 / 切到黄昏 etc.),
      not "button". Toggle theme — VoiceOver should announce
      "pressed" on the now-dusk button.
- [ ] AmbientHUD: same — VoiceOver the white-noise + pomo buttons.
      The "在岛上 X 分钟" HUD should be auto-announced when it
      ticks (aria-live="polite"). Pomo "专注中" should auto-announce.
- [ ] ZonePanel: Tab into a zone hitbox, press Enter to open the panel.
      Panel should immediately receive focus (panel itself, then Tab
      navigates inside). Press ESC — focus restores to the hitbox.
      VoiceOver should announce "dialog · Blog · 文章" on open.
- [ ] ChatBox: type a message + send. VoiceOver should announce Airing's
      reply tokens as they stream (role="log" aria-live="polite"),
      not the entire prior conversation each time. If an error fires,
      it should announce immediately (role="alert").
- [ ] AccountIndicator: Tab to the account pill. VoiceOver should
      announce "登录账户" (signed-out) or "账户菜单：name" (signed-in)
      + "expanded" / "collapsed" depending on menu state.
- [ ] LoginModal: Open the modal. VoiceOver should announce
      "dialog · 登录". Tab cycles inside the modal.
- [ ] ErrorBoundary: Manually crash by editing src/world/Cabin.tsx to
      `throw new Error('test')`. Fallback should immediately announce
      "这片林子有点累了——刷新一下试试".
- [ ] SkipNav: load /world/ + immediately press Tab. The top-left
      should reveal a small card titled "区域" with 5 zone buttons.
      Tab through them. Press Enter on "Chat · 木屋 · 跟 Airing 聊天"
      — chat panel should open. ESC closes it; focus restores back
      to the SkipNav button (not document body).

## Bonsai Pet (`/blog` + `/en/blog` author sidebar)

> Architecture: literal byte-for-byte mirror of the webml-community/
> bonsai-image-webgpu HF Space bundle, embedded via `<iframe>`. The
> bonsai bundle (`/bonsai-mirror/assets/index-Bf-HmMxp.js`, 891 KB)
> is unchanged from upstream; only `index.html` carries a small CSS
> override at the top to hide the surrounding image-generation UI +
> a script that blocks OrbitControls wheel-zoom and forwards wheel
> deltas to the parent window so blog scrolling still works.
>
> Component: `src/components/BonsaiWidget.astro` (iframe wrapper +
> SVG loading skeleton). 280×360 inline below the subscribe card.
> Hidden on <1200px and prefers-reduced-motion.

- [ ] GET `/blog` 返回页面
- [ ] DOM: `#bonsai-pet` exists in `.sidebar-sticky` (inline below
      `.subscribe-card`, width=100%, height=360px)
- [ ] DOM: `<iframe class="bonsai-iframe" src="/bonsai-mirror/index.html">`
      mounts within 1s and reports `width > 0` on its inner canvas
- [ ] DOM: `.bonsai-skel` SVG silhouette renders before iframe loads
      and fades out (`opacity: 0`) once `.bonsai-loaded` class lands
- [ ] DOM: GET `/bonsai-mirror/index.html` and `/bonsai-mirror/assets/index-Bf-HmMxp.js`
      both return 200
- [ ] CSS: `.bonsai-pet` has `pointer-events: none` (wrapper doesn't
      block clicks); `.bonsai-iframe` has `pointer-events: auto`
- [ ] Evaluate: iframe console emits `Built 8 instanced meshes from
      8 categories` (the bundle's own boot log) within 5s — confirms
      the upstream code is running unmodified
- [ ] Interaction: wheel-scroll while cursor is over the widget
      scrolls the blog page (not the bonsai camera) — bundle's
      OrbitControls is blocked at capture phase
- [ ] Screenshot: bonsai visibly cycles dark → autumn → winter →
      sakura over ~23 seconds (4 s dwell + 1.8 s fade per variant,
      4 variants, same as upstream)
- [ ] Visual: falling-leaf particles + warm dust motes both present
- [ ] Mobile (`<1200px` viewport): widget is `display:none`
- [ ] Reduced-motion: widget is `display:none`
- [ ] EN page (`/en/blog`): same widget mounted, same behavior

## Archive (`/archive/`)

- [ ] GET `/archive/` 返回页面
- [ ] DOM: 存在 `.nav-tab` 包含 "Search" 链接
- [ ] DOM: 存在 `.year-section` (按年分组)
- [ ] DOM: 文章链接 `.feed-item` 数量 > 0

## Archive — Featured

- [ ] DOM: `.featured-section` exists when featured posts exist
- [ ] DOM: `.featured-item` has left border

## Search (`/search/`)

- [ ] GET `/search/` 返回页面
- [ ] CSS: `.pagefind-ui__search-input` 背景色不是 `rgb(255, 255, 255)` (暗色模式)
- [ ] 输入 "Flutter" 后，DOM 出现搜索结果 `.pagefind-ui__result`
- [ ] 输入 "控制论" 后，结果里包含笔记 `/notes/cybernetics-and-ai-coding/`（笔记页带 `data-pagefind-body`，中英文笔记都进索引）
- [ ] DOM: 搜索结果链接颜色为主题色（非默认蓝色）
- [ ] Screenshot: 搜索页整体截图，确认风格与 Archive 一致

## Post Detail (`/posts/{any-slug}/`)

- [ ] GET 任一文章页返回成功
- [ ] DOM: `<link rel="canonical">` href 包含 `/posts/`
- [ ] DOM: `<meta property="og:type" content="article">`
- [ ] DOM: `<meta name="twitter:card">` 存在
- [ ] Evaluate: `<script type="application/ld+json">` 存在且 JSON 合法，包含 `@type: BlogPosting`
- [ ] DOM: `.post-nav-link` 存在（prev/next 导航）
- [ ] DOM: `.sb-related` 存在（侧边栏推荐阅读）
- [ ] DOM: 评论区 `#bottomComments` 存在
- [ ] DOM: 点赞按钮 `#articleLikeBtn` 存在
- [ ] DOM: Sidebar contains text matching "min" (reading time)

## Post Detail — Blog Pet (SHU-818 circular) (`/posts/{any-slug}/`)

- [ ] DOM: `#blog-pet` 存在且桌面端可见（宽度 > 1100px），位于右下角；没有关闭按钮
- [ ] DOM: `#blogPetCanvas` 存在，素材来自 `/editorial-motion/ip-panda/gaze/`
- [ ] Evaluate: 模拟 `pointermove` 绕圈移动后 canvas 仍可见，无 JS 报错，转头连续无扇区跳变；指针在右边时熊猫看向右边
- [ ] Screenshot: 右下角 IP 熊猫截图，暗色下没有背景框

## Post Detail — Series (`/posts/weekly-20/`)

- [ ] DOM: `.series-badge` 存在且文本包含 "月刊"
- [ ] DOM: `.series-arrow` 存在（系列前后导航）

## Post Detail — Non-Series (`/posts/chromium-renderer/`)

- [ ] DOM: `.series-badge` 不存在

## Newsletter (Post Detail)

- [ ] DOM: `#nlForm` exists (subscribe form in post)
- [ ] DOM: `.nl-input` has transparent background (dark mode)

## SEO (全站)

- [ ] GET `/robots.txt` 返回内容包含 `Sitemap:`
- [ ] GET `/sitemap-index.xml` 返回 XML
- [ ] GET `/feed.xml` 返回 XML，包含 `<rss` 或 `<feed`

## Moments (`/moments/`)

- [ ] 中文 Moments 新时间轴：375/768/1280px 下完整分页可达所有动态，正文与原始数据一致，配图与链接封面正常解码，正文 URL 为安全外链，无横向溢出。
- [ ] 统一年月热力选择器：每月显示完整动态数量，空月份禁用；支持整年、全部时间和图文筛选联动；键盘方向键/Home/End 可导航，Escape 关闭并恢复焦点。
- [ ] 中文 Moments 保留昵称/邮箱/评论、点赞和八种表情；失败有提示，点赞回滚、评论草稿保留且能重试；切换筛选或分页保留草稿，重复提交被阻止。
- [ ] 中文 Moments 读取完整 API 分页后原子更新；接口失败保留完整静态存档并提供重试；无 JavaScript 时首六条动态可读；配图缓存来源在构建及浏览器二次归一化后仍保留。
- [ ] 中文 Moments 与全站主题同步，保存暗色后重新进入页面仍为暗色；H3 放映机可播放和暂停，离屏/后台/减少动态偏好时停止；筛选、翻页、图片、动画和互动使用 moment-* 埋点，不包含评论、邮箱等用户输入。
- [ ] 中英文动态页：豆瓣电影/图书封面使用自有 CDN，在桌面和手机首屏及加载更多后均正常显示；下载失败保留已有托管封面，不恢复豆瓣防盗链外链。回归：`uv run --with pytest pytest -q tests/test_moment_preview_images.py`；历史修复：`python3 scripts/resync_link_previews.py --douban-images`。
- [ ] GET `/moments/` returns page
- [ ] DOM: `.moment-item` exists (timeline items)
- [ ] DOM: Nav tabs include "Moments" link
- [ ] Nested comment replies: indentation **capped** (no cumulative blowup). Reply items carry `--cd` (0–4) and `.comment-reply`. Desktop: margin-left = `--cd × 30px`, capped at depth 4. Mobile (≤640px): only **one** level of indent (`min(--cd,1) × 16px`) however deep the thread goes. Deep threads stay readable on a 375px-wide screen.
- [ ] 中文新时间轴的 `.moment-comment` 为扁平节点，`--depth` 最大 4；手机仅一层缩进，深层回复不会挤窄正文。

## Admin (`/admin/`)

- [ ] GET `/admin/` returns page
- [ ] DOM: Token input or comment list exists

## Post Detail — Bottom Comments (`/posts/weekly-34/`, `/posts/weekly-35/`)

- [ ] Nested replies (`.bc-replies-container`) cap nesting **structurally** (appendThread): desktop ≤4 indent levels, mobile (≤640px) exactly 1. Replies past the cap flatten as siblings at the capped level (they keep their `@name` prefix). Verified: mobile shows 2 distinct text-X positions, desktop up to 5; text stays readable (min width >200px). Empty `.bc-replies-container` collapse (no stray border line). Re-renders on crossing the 640px breakpoint.

## Post Detail — Image Gallery (`/posts/weekly-30/`)

- [ ] DOM: `.img-gallery` exists (consecutive images grouped into gallery)
- [ ] DOM: `.img-gallery-row` exists with multiple `.img-gallery-item` children
- [ ] CSS: `.img-gallery-row` has `display: flex`
- [ ] Evaluate: `.img-gallery-item` has non-default flex value (aspect-ratio based)

## Post Detail — Image Captions (`/posts/weekly-30/`)

- [ ] DOM: `.img-caption` exists for short text following images

## Post Detail — Table of Contents (`/posts/weekly-30/`)

- [ ] DOM: `#tocBlock` exists and is visible (`display` not `none`)
- [ ] DOM: `#tocNav` contains `.toc-link` elements matching h2/h3 headings
- [ ] DOM: `.toc-link.active` exists (scroll spy highlights current section)

## Mobile TOC pill + sheet (`/posts/after-ai-takes-everything/`, `/en/posts/after-ai-takes-everything/`, `/en/notes/tls-handshake/`)

- [ ] Evaluate (390px): `#mtocPill[data-state]` is `off` in the article's first screen and last ~2 screens, and `on` everywhere in between — it does not react to scroll direction or idling. It shows only the progress ring + "n/total" (chapter title is in its aria-label and in the sheet).
- [ ] DOM: pill shows `当前/总数` and its ring advances with scroll; sheet rows show chapter titles with the leading numeral split out (`四、` / `IV.` / `2.`).
- [ ] Click: pill opens `#mtocSheet` (aria-expanded=true, page scroll locked); rows show 已读 / 在读 / N 分钟, the current row is highlighted and focused; summary "还剩约 N 分钟" never exceeds the total.
- [ ] Click: tapping a row closes the sheet and scrolls that heading to the top; 回到开头 / 跳到评论 work; Escape, overlay tap, close button and dragging the handle down all close it and focus returns to the pill.
- [ ] Evaluate: pill never shows at ≥1101px (posts) / ≥961px (notes), and pages with fewer than 3 headings (e.g. `/notes/chromium-renderer/`) get no pill.
- [ ] Screenshot: light/dark mode, 375px; pill does not overlap the theme switcher (it fades away after the first screen) and causes no horizontal overflow.

## Notes (`/notes/`, `/en/notes/`, `/notes/<slug>/`)

> Index: `src/components/notes/NotesIndex.astro` (shared zh/en), a wall of painted plates. Every note needs a `cover` in `public/illustrations/notes/` (any ratio, no text in the picture). Detail: `src/pages/{,en/}notes/[...slug].astro` + `src/styles/field-notes.css` (paper look). Helpers in `src/lib/field-notes.ts`.

- [ ] Screenshot (1440 / 820 / 390, light + dark): title 思考的痕迹 / Traces of Thought, newest note full width, then rows of mixed-ratio plates with equal heights and straight edges; no plate cropped, no plain colour blocks, no horizontal overflow at 320–1440px.
- [ ] DOM: every published note appears once and has a loaded plate (`tests/notes-index.test.mjs`); captions are title + subtitle, at most 2 lines of the latter.
- [ ] Click: a topic narrows the wall, drops the full-width treatment and syncs `?topic=`; `?tag=<tag>` (linked from note pages) shows a removable `#tag ×`; an unknown tag shows the empty line.
- [ ] Phone (≤640px): topics are one swipeable row; wide plates take a full row, upright and square ones pair up.
- [ ] DOM: detail-page titles of immersive notes reproduce the coloured spans of `/immersive/<slug>/` hero `<h1>` exactly (e.g. 一次 **dispatch** 的 **八重翻译**。); notes without an immersive page have plain titles.
- [ ] Detail: images in the body keep their proportions (e.g. `/notes/sea-type/` cover is 2:1 at 1440 and 375px).
- [ ] Detail: no left "all notes" column; article column up to 760px with the TOC (+ inline-comment rail, stats) on the right; header = crumb · kicker · title · standfirst · AUTHOR/TOPIC/FORMAT; tags + up to 3 related-note cards at the end (`data-pagefind-ignore`).

## Light Mode Accent Colors

- [ ] CSS: In light mode, `--accent` is a darker shade (e.g. `#16a34a` for green theme)
- [ ] Evaluate: `getComputedStyle(document.documentElement).getPropertyValue('--accent')` returns darker color in light mode

## Post Detail — Gravatar (`/posts/weekly-30/`)

- [ ] DOM: `#bcComposeAvatar` src contains `d=robohash`
- [ ] Evaluate: `gravatarUrl` function returns URL with `d=robohash`

## Theme Switcher (任意页面)

- [ ] DOM: `#modeToggle` 存在（明暗切换）
- [ ] DOM: `#themeToggle` 存在（主题色切换）
- [ ] 点击 `#modeToggle`，`<html>` 的 `data-mode` 属性变化
- [ ] Scroll: 离开首屏后 `#themeSwitcher` 渐隐，回到首屏渐显（与首页 `#langToggle` 同步）

## Post Detail — Code Blocks (`/posts/js-string-to-number/`, `/posts/case-sensitivity/`)

- [ ] Evaluate: `document.querySelectorAll('pre.astro-code').length` > 0
- [ ] Evaluate: 所有 `<pre>` 均带 `astro-code` class（不存在未渲染的裸代码块）
- [ ] Evaluate: 源 markdown 不含以单反引号起始的多行代码块（`grep '^\`[^\`]'` 仅命中行内代码）
- [ ] DOM: C++/JS 代码块含 Shiki 着色 span（`.line span[style*="color:"]`）

## Photos — Calendar (`/photos/calendar`)

- [ ] GET: 200 OK
- [ ] DOM: `.cal-stream` 存在,内含至少一个 `.cal-year`
- [ ] DOM: `.cal-year-head` 含 `.cal-year-num`(年份)和 `.cal-year-count`(数量)
- [ ] DOM: `.cal-month-head` 含 `.cal-month-label`(月份英文)和 `.cal-month-count`
- [ ] DOM: 每个 `.cal-month` 内有 `.photos-grid` + `.photo-card` 链接到 `/photos/<slug>`
- [ ] DOM: `.view-switcher-active` 文本为 `Calendar`,旁边有 `<a href="/photos">Grid</a>` 和 `<a href="/photos/albums">Albums</a>`
- [ ] CSS: `.cal-year-head` 有 `position: sticky; top: 0`
- [ ] Evaluate: 年份按降序排列(最新年份在前)

## Photos — Grid view-switcher (`/photos`)

- [ ] DOM: `.view-switcher` 内 `.view-switcher-active` 文本为 `Grid`
- [ ] DOM: `.view-switcher` 内有 `<a href="/photos/calendar">Calendar</a>`
- [ ] DOM: `.view-switcher` 内有 `<a href="/photos/albums">Albums</a>`(Calendar 与 Map 之间)

## Photos — Albums index (`/photos/albums`)

- [ ] GET: 200 OK
- [ ] DOM: `.view-switcher-active` 文本为 `Albums`
- [ ] DOM: `.albums-grid` 存在,内含至少一个 `.album-card`
- [ ] DOM: 每张 `.album-card` 含 `.album-name`(album 标题)+ `.album-sub`(`<n> photo(s)` + 时间范围)
- [ ] DOM: 卡片链接 href 形如 `/photos/albums/<album-slug>`
- [ ] Evaluate: 多 album 时按最新照片日期降序

## Photos — Album detail (`/photos/albums/<album>`)

- [ ] GET: `/photos/albums/2024-new-zealand` 200 OK
- [ ] DOM: `.facet-crumbs` 含 "All photos / albums / <name>" 面包屑
- [ ] DOM: `.photos-title` 显示 album 名称(原始大小写,如 `2024 New Zealand`)
- [ ] DOM: `.photos-grid` 内照片数量等于 album 内照片数
- [ ] Evaluate: 照片按 `takenAt` 降序

## Photos — Detail page album link (`/photos/<slug>` for a photo with `albums`)

- [ ] DOM: `.meta-tags` 内出现 `.meta-album` 链接,文本为 album 原名
- [ ] DOM: 该链接 href 形如 `/photos/albums/<album-slug>`

## Photos — Place taxonomy (`/photos/places/<city>`)

- [ ] GET: `/photos/places/shanghai` 200 OK(若无该城市则换一个 photos.json 里的)
- [ ] DOM: `.facet-crumbs` 含 "All photos / places" 面包屑
- [ ] DOM: `.photos-title` 显示 `City, Country` 格式

## Photos — Detail page place line (`/photos/<slug>` for a photo with `place`)

- [ ] DOM: `.meta-line.meta-link` 内含地图 pin SVG icon
- [ ] DOM: 该链接 `href` 形如 `/photos/places/<city-slug>`
- [ ] DOM: 链接文本为 `City, Country` 或仅 `City`

## Photos — Detail page mini map (`/photos/<slug>` with `place.coords`)

- [ ] DOM: `<div id="metaMap">` 存在 + `data-lat` / `data-lng` / `data-city-slug` 属性齐全
- [ ] CSS: `.meta-map` 高度 160px,有 border + border-radius
- [ ] Evaluate: 加载后 `#metaMap` 内有 `.mapboxgl-map`(Mapbox 已初始化)
- [ ] DOM: 地图上有 `.photo-pin` marker
- [ ] 点 marker 跳到 `/photos/places/<city-slug>`
- [ ] 没有 `place.coords` 的照片不渲染 `#metaMap`

## Photos — World map (`/photos/world`)

- [ ] GET: 200 OK
- [ ] DOM: `.world-map` + `data-pins` 属性,JSON 解析后非空数组
- [ ] CSS: `.world-map` 高度 70vh / min-height 420px (移动端 56vh / 340px)
- [ ] Evaluate: `.mapboxgl-map` 渲染,marker 数量 = unique city 数
- [ ] 多张照片同城显示 `.photo-pin-multi` (带计数 badge)
- [ ] 点 marker 弹出 popup,内含缩略图 + city + country + 张数
- [ ] popup 卡片 `.world-pop` 是链接,点击跳 `/photos/places/<city>`
- [ ] DOM: `.view-switcher-active` 文本为 `Map`

## Photos — Histogram (`/photos/<slug>` — every photo synced after histogram support)

- [ ] DOM: `<canvas id="histogramCanvas">` 存在 + `data-histogram` 是合法 JSON
- [ ] Evaluate: JSON.parse(canvas.dataset.histogram) 含 `red`, `green`, `blue`, `luminance` 四个数组,每个长度 128
- [ ] CSS: `.meta-histogram-canvas` 高度 110px(移动端 90px),背景 `rgba(28, 28, 30, 0.95)`
- [ ] Evaluate: 加载后 canvas.width > 0(已初始化绘制)
- [ ] Screenshot: 画面有暗背景 + RGB 叠加柱(Apple 配色)+ Luma 半透白底

## Photos — Umami custom events

- [ ] `/photos/<slug>` 点 share 按钮 → 触发 `photo-share` 事件 (data: { slug })
- [ ] `/photos/<slug>` 点全屏按钮 → 触发 `photo-fullscreen` 事件 (data: { slug })
- [ ] `/photos/<slug>` 点 camera/place/tag/album 链接 → 触发 `facet-link` 事件 (data: { kind: cameras|places|tags|albums, value, from })
- [ ] `/photos/world` 点 marker → 触发 `world-marker-click` 事件 (data: { city, country, count })
- [ ] `/photos`、`/photos/calendar`、`/photos/albums`、`/photos/world` 点 view-switcher 链接 → 触发 `view-switch` 事件 (data: { from, to })

## 沉积的像素 · 图片格式百科 (`/immersive/image-formats/`)

### 批 1 — 基础设施
- [x] Hero 区中英 H1（沉积/像素 双色 rt + web）+ deck + byline + hero-notice + TL;DR 4 step + 7 阵营 phase-pulse banner
- [x] TOC v2 9 个 toc-group 完整（Phase 0 已含 2 chip,其余 7 个 Phase + 工具箱 + 终章 chips 待回填）
- [x] 家族树 SVG viewBox 1200×900,7 行 swimlane 色带可见,时间轴 1985-2025 共 9 个 tick
- [x] 家族树 50+ 节点全部可见,13 个扛把子是方块（PNG/JPEG/WebP/AVIF/JXL/BC7/ASTC/EXR/RAW/DICOM/SVG/FITS/Neural）
- [x] 家族树关键事件标注（LZW patent / LZW expires / WebP public / HEIC iOS / AV1 1.0 / Chrome drops JXL）heat 色显示
- [x] 像素旅程 8 站点 HTML 灯条在家族树 SVG 下方独立显示（按阵营色：HDR 金/Web 蓝/GPU 紫/Ink 黑），与 SVG 不冲突
- [x] 序章 C0.1 排版正确,"50 种归宿" / "50 fates" 主题色 web 蓝
- [x] 7 个 Phase intro 已搭骨架（pi-note 占位待填），灯条按 spec 高亮正确站点：I/II/III/IV/V/VI/VII；Phase IV vec 灯条 dim
- [x] JS 加载无 console error；语言切换中→英→中全文响应,无残留
- [x] 桌面 1440 + 移动 390 两个视口无破版（移动端 family-tree 横向滚动）
- [x] gzip 后总 HTML 19 KB（远低于 250 KB 预算）

### 批 2 — Phase I · Web 显示派 13 章
- [x] Phase I intro pi-note 中英文已填,8 站灯条 active=compress+transmit
- [x] 13 章按 c1-c13 顺序插入,phase 色 cobalt 蓝染色 chap-title 一致
- [x] 5 个扛把子(C3 PNG / C6 JPEG / C10 WebP / C12 AVIF / C13 JXL)各含 4 张小 SVG + 1 张流程图 + case-study 历史专栏 + 同阵营对比表 + src-stack 命令行
- [x] 8 个普通章节(C1 BMP / C2 GIF / C4 APNG / C5 aWebP / C7 JPEG-LS / C8 JP2 / C9 JXR / C11 HEIC)各含 9 模块完整 + 1-2 张手绘 SVG
- [x] format-card 左 4px web-pale 色带 + meta-row 10 字段 + 灵魂引文 28px serif italic + use-cols + support 表 + trivia heat 边框 + lineage 父子链
- [x] TOC v2 Phase I 列回填 13 个 toc-chip(BMP 到 JPEG XL),hover/active 染色正常
- [x] 中英双语 288:288 完美对仗,切换无残留
- [x] 桌面 1440 渲染清晰、无破版;移动 390 各章节正常
- [x] gzip 后总 HTML 116 KB(预算 250 KB,占 47%)
- [x] 无 console error(只有 favicon 等无关资源 404)

### 批 3 — Phase II · GPU 纹理派 14 章
- [x] Phase II intro pi-note 中英文已填,8 站灯条 active=VRAM+sample+screen(GPU 紫色高亮)
- [x] 14 章按 c14-c27 顺序插入,phase 色 GPU 紫染色 chap-title 一致
- [x] 2 个扛把子(C20 BC7 / C24 ASTC)各含 4 张小 SVG + 1 张流程图 + case-study + 对比表 + src-stack
- [x] BC7 扛把子:8 mode 表 + 块选择流程 + BC1 vs BC7 视觉对比 + 编码时间对比 + ENCODE-TIME WAR case-study(Intel ISPC 救命)
- [x] ASTC 扛把子:14 块大小 vs bpp 表 + 16-byte block 布局 + 4×4/6×6/12×12 视觉对比 + ASTC vs BC7 + 历史专栏(ARM/Khronos/Intel HD politics/WebGPU)
- [x] 12 个普通章节(C14-C19 + C21-C23 + C25-C27)各含 9 模块完整 + 1 张手绘 SVG
- [x] BCn 家族 6 章(C16-C20)对比清晰,可看出 BC1→BC2/3→BC4/5→BC6H/BC7 进化链
- [x] TOC v2 Phase II 列回填 14 个 toc-chip(KTX 到 Mipmap),hover/active 染色正常
- [x] 中英双语完美对仗,切换无残留
- [x] 桌面 1440 渲染清晰、无破版
- [x] gzip 后总 HTML 203 KB(预算 250 KB,占 81%)
- [x] 无 console error

### 批 4 — Phase III + IV · HDR + 矢量 13 章
- [x] Phase III HDR intro pi-note 中英文已填,8 站灯条 active=birth+edit(金色高亮)
- [x] Phase IV VEC intro pi-note 中英文已填,8 站灯条全 dim 仅 screen active(反旅程 anti-journey 设计)
- [x] Phase III HDR 8 章 (C28-C35) 按顺序插入,phase 色 hdr 金染色
- [x] Phase IV VEC 5 章 (C36-C40) 按顺序插入,phase 色 vec teal 染色
- [x] 4 个扛把子完整: C28 OpenEXR (ILM 30 年 + ASWF 捐赠) / C32 RAW (Bayer + dcraw + LibRaw) / C35 DICOM (4000 tag + DIMSE/DICOMweb) / C36 SVG (W3C 战胜 Flash/VML)
- [x] 9 个普通章节: C29 Radiance / C30 PFM / C31 TIFF / C33 DNG / C34 CR3-NEF-ARW / C37 PDF / C38 EPS / C39 AI / C40 JBIG2
- [x] TOC v2 Phase III + IV 列回填 13 chip(C28-C40)
- [x] 中英双语完美对仗,切换无残留
- [x] 桌面 1440 渲染清晰
- [⚠️] gzip 后总 HTML 313 KB(超出 spec 250 KB 预算 25%,尚可接受 — 用户选择"无上限")
- [x] 无 console error

### 批 5 — Phase V + VI + VII · 复古 + 科学 + 未来 18 章
- [x] Phase V Retro intro pi-note 中英文已填,sepia copper 染色,8 站灯条 active=birth+screen(时间机器隐喻)
- [x] Phase VI Science intro pi-note 中英文已填,science indigo 染色,active=birth+edit(测量)
- [x] Phase VII Future intro pi-note 中英文已填,neural magenta 染色,active=compress+transmit
- [x] Phase V Retro 9 章(C41-C49)按顺序插入,sepia copper 染色
- [x] Phase VI Science 4 章(C50-C53)按顺序插入,science indigo 染色
- [x] Phase VII Future 5 章(C54-C58)按顺序插入,neural magenta 染色
- [x] 2 个扛把子: C52 FITS(40 年天文标准,Don Wells 1981 → JWST 2021)/ C57 神经压缩(HiFiC + CDC + 6 个 NN codec)
- [x] 16 个普通章节(C41-C46/C50/C51/C53-C56/C58)各 9 模块完整
- [x] TOC v2 Phase V (9) + VI (4 by D3) + VII (5) 列回填,共 18 chip
- [x] 中英双语完美对仗,切换无残留
- [x] 桌面 1440 渲染清晰
- [⚠️] gzip 后总 HTML 428 KB(超 spec 250 KB 预算 71%,用户选择"无上限")
- [x] 无 console error

### 批 6 — Phase VIII + IX · 工具箱 + 终章 7 章
- [x] 工具箱 4 章 (C59-C62) 按顺序插入,data-phase=bg(neutral)
- [x] C59 命令行 codec 一览 — 17+ 行表格 (JPEG/PNG/WebP/AVIF/JXL/HEIC/GIF/BC/ASTC/KTX2/Basis/EXR/TIFF/RAW/DICOM/SVG/FITS/generic) + 4 条 useful facts
- [x] C60 DevTools 看响应头与解码时间 — 4 张手绘 DevTools UI SVG (Network/Performance/picture fallback/decode time)
- [x] C61 libvips vs ImageMagick 性能对比表 — streaming vs full-load 设计哲学
- [x] C62 「我应该用哪个格式」决策树 — 大 SVG 决策树 + 4 张快速场景卡 (Web 设计师 / 游戏纹理师 / 摄影师 / 学术研究)
- [x] 终章 3 章 (C63-C65) 按顺序插入
- [x] C63 像素的归宿 — 收束 8 站旅程,3 段叙事 + 8 站时间轴 SVG + serif pull 引文
- [x] C64 三个反直觉结论 — keynum 3 卡 (最古老不一定最差 / ASTC 6×6 vs BC7 / AVIF 战胜 JXL 是政治)
- [x] C65 参考与扩展阅读 — ~70 条 reference 按 Phase 分组 (RFC/ISO/paper/blog/GitHub)
- [x] closing footer 完成 — "完 / Fin" + 斜体 serif 引文 "每一种格式都是一次妥协的化石" + 邮件 invite + byline (Author/Date/Series 链接 v8-fast-js/chromium-renderer/helio/jank-stutter) + signoff "FIELD NOTE / 05"
- [x] TOC v2 工具箱 (4) + 终章 (3) 列回填,共 67 chip 全部就位
- [x] 全文最终统计: 16096 行 HTML / 134 chap-title (67×2 双语对仗) / 58 format-card / 14 format-flow-svg / 17 case-study / 13 扛把子完整(JPEG/PNG/WebP/AVIF/JXL/BC7/ASTC/EXR/RAW/DICOM/SVG/FITS/Neural)
- [⚠️] gzip 后总 HTML 453 KB(超 spec 250 KB 预算 81%,用户选择"无上限")
- [x] 无 console error

### 批 7 — 首页节日彩蛋（仅 `/` 生效）
- [x] 首页今日命中节日表 → `<html data-theme>` 设为对应预设（6 色：green/blue/purple/amber/rose/cyan）
- [x] 离开首页（/blog 等）时无 data-theme 残留，CSS 回退到 :root 默认绿
- [x] FIXED_DATES 覆盖固定公历节日（45+ 条），FLOATING_DATES 覆盖 2026–2028 农历/伊斯兰/复活节/节气/Mother/Father/Thanksgiving（100+ 条）
- [x] 优先级：生日 > 中国法定 > SG 法定 > 节气 > 中国民俗 > 西方 > 趣味/电商
- [x] 6/30 生日 cyan，1/1 元旦 cyan，4/1 愚人节 purple，10/1–10/7 国庆 rose，11/11 双十一 purple，12/25 圣诞 green
- [x] Peak Day 1.1/2.2/3.3/6.6/7.7/8.8/9.9/10.10/11.11/12.12 全 purple（碰撞由 FLOATING 覆盖）
- [x] 5/4 默认 blue（Star Wars/青年节），但 2026/2027 落在劳动节假被 rose 覆盖
- [x] data-theme="green" 用 emerald `#34d399`（暗）/ `#059669`（亮），与默认 green `#4ade80`/`#16a34a` 区分（同明度、色相偏青）
- [x] 胶囊提示（右下角 mode-toggle 左侧）显示节日名 + 主题色描边 + 脉动小点
- [x] 胶囊文字按 `localStorage.preferred_lang` 双语切换，监听 `langchange` 即时同步
- [x] 胶囊点击 → 清掉 data-theme 回默认色 + 胶囊变灰停脉动 + sessionStorage 记忆；再点恢复
- [x] sessionStorage key = `easter-dismissed:YYYY-MM-DD`，跨日自动重亮
- [x] `?eggDate=YYYY-MM-DD` query 参数预览任意日期（不入侵生产）
- [x] `<480px` 移动端隐藏胶囊
- [x] 单元测试：`tests/easter-egg-themes.test.mjs` 13 项全过（节日命中、双语、优先级、6 色合法性）

## 从 Rust 到 SIMD · WebAssembly 的一生 (`/immersive/webassembly/`)

### 批 1 — 结构与骨架
- [ ] Hero 区中英 H1（Rust copper / SIMD gpu / 寄存器 accent 三色）+ deck + byline 4 项 + hero-notice 链回 chromium-renderer/v8-fast-js + pipeline-bar 13 段脉动
- [ ] TOC v2 六大段 progress bar (4/1/6/6/5/4 比例) + 6 个 toc-group 覆盖全部 26 章
- [ ] 26 个 `<section class="chap">` 全部存在(c1-c26 + cmain),无 id 重复,103 个内部锚点全部命中
- [ ] 左侧 toc-side 桌面端可见(viewport ≥ 1320px),scroll 时 active 章节高亮跟随
- [ ] 中英 lang-toggle 切换无残留;footer 内的 `<span lang="zh">/<span lang="en">` 同步切换
- [ ] 桌面 1440 + 移动 390 两个视口无破版(移动端 stack-viz 单列 / toc-chips 单列 / cross-link 竖排)
- [ ] gzip 后 HTML 体积 ≤ 80 KB(实际 ~ 382 KB 未压,gzip 估 ~ 50-60 KB)
- [ ] 无 console error(允许 favicon/og 资源 404)

### 批 2 — Act I 背景 4 章
- [ ] Ch01 三个公式 · 三个 formula 块染 accent 绿色边、term/term-cu 色对 + Engine tier 拓扑对照表(6 引擎)
- [ ] Ch02 家谱 · ftree pre 块时间线 2009–2026 + 4 阶段提案表 + 三个祖先 ladder(NaCl/Emscripten/asm.js)
- [ ] Ch03 栈机 · stack-viz 双栏对比(wasm vs LLVM IR) + 4 张 mismatch-card + case-study fib(40) 字节对比
- [ ] Ch04 JS 天花板 · 3 件天花板 ladder + v8-fast-js 引用 case-study + 6 行性能基准表 + tier-bar 包含

### 批 3 — Act II 主线 The Hot Loop
- [ ] Ch05 主线 cmain · hot.rs 11 行 Rust 完整;192 字节十六进制 + wat 展开版 + Liftoff/TurboFan 出码对比
- [ ] tier-bar 性能图(JS / Liftoff / TurboFan / SIMD)四档
- [ ] "回引地图"表格列出 22 章重访点

### 批 4 — Act III 二进制解剖 6 章
- [ ] Ch06 外壳 · 4 个 bin-row(magic/version/section type/payload)
- [ ] Ch07 11 section · section-grid 12 卡片(含 DataCount)
- [ ] Ch08 类型 · 9 行 cmp 表(numeric/vector/reference/GC) + tier-bar Hot Loop 类型分布
- [ ] Ch09 指令集 · 6 张 mismatch-card 家族卡 + 3 行 bin-row 单指令拆解
- [ ] Ch10 线性内存 · code-block memory 地图 + grow 代价说明
- [ ] Ch11 验证 · stack-viz 类型栈实际走步 + 3 种类型错误表 + polymorphic stack 说明

### 批 5 — Act IV 编译流水线 6 章
- [ ] Ch12 Decode · dt-mock 流水线时间线(Network/IO/Compile/Main 四 thread)
- [ ] Ch13 Validate · 4 引擎并行策略对照表
- [ ] Ch14 Liftoff · 完整 x86-64 出码(~ 240 字节) + tier-up cmp/jne 触发器
- [ ] Ch15 TurboFan · 6 步流程 ladder + Liftoff/TurboFan 6 维对比表
- [ ] Ch16 Instantiate · 7 步 ladder + JS importObject 代码块
- [ ] Ch17 JS↔Wasm · 4 种 trampoline 表 + JS-to-Wasm wrapper x86 代码 + 4 档历史 tier-bar(80→5 ns)

### 批 6 — Act V 提案族 5 章
- [ ] Ch18 Threads · 3 张 atomic 卡 + JS workers 代码 + Spectre 1.5 年延期史 + 多线程 tier-bar
- [ ] Ch19 SIMD · v128 lane shape 6 行表 + Hot Loop SIMD 版 wat + Relaxed SIMD note
- [ ] Ch20 GC · struct/array/i31/ref/cast wat 代码块 + 共享 GC 不等于共享对象模型
- [ ] Ch21 Component Model · WIT 完整接口示例 + wit-bindgen 命令
- [ ] Ch22 六提案 · section-grid 6 卡(tail/EH/memory64/JSPI/stack-switching/multi-memory) + tail-call wat 对比

### 批 7 — Act VI 综合 4 章 + 底栏
- [ ] Ch23 性能模型 · 性能 formula 公式块 + 3 场景 ladder + 4 张"反直觉"mismatch-card
- [ ] Ch24 DevTools · 3 层调试信息对照表 + Chrome DevTools 启用 3 步 ladder
- [ ] Ch25 战场 · 5 大产品段落 + 9 行案例汇总表(Figma/Photoshop/AutoCAD/Ruffle/ffmpeg/Blazor/1Password/CW)
- [ ] Ch26 术语表 · 50 个 dt/dd 条目按 wasm / asm.js / MVP / 栈机 / LEB128 / ... 顺序 + 终章 pull-quote
- [ ] 交互底栏(likes/views/comments)接入 https://chat.ursb.me + slug = "note/webassembly"
- [ ] online-presence 6 档 tier 双语正确

### 批 8 — v2 升级:12 张 SVG + 3 个新章节 + References 附录
- [ ] CSS 新增 .svg-figure(蓝图风:背景网格 + s-acc/s-cu/s-gpu fill 类 + stk-* stroke 类 + t-mono/t-serif/t-title typography)
- [ ] CSS 新增 .svg-figure.handdrawn 变体(t-hand 字体 + 不规则描边)
- [ ] CSS 新增 .refs-block(W3C/IETF/RFC/CG/WG 5 色标签 + dt/dd grid)
- [ ] CSS 新增 .w3c-pill 状态徽章(rec/cr/wd 三种)
- [ ] CSS 新增 svg-flow / ts-step / sm-pop/push keyframes
- [ ] Hero SVG (FIG · HERO) · 13 段流水线 + 4 phase 标 + 3 dot 沿 path 动画
- [ ] Ch02 SVG (FIG 02) · 家谱时间线 · 4 血脉收敛到 2015 + 主干至 2026 · handdrawn 风
- [ ] Ch06 SVG (FIG 06) · hot.wasm 192 字节按 section 比例图 + 前 16 字节 hex 放大
- [ ] Ch07 SVG (FIG 07) · 11 section 引用拓扑 · 4 列(declare/body/init/host) + arrow markers
- [ ] Ch08 SVG (FIG 08) · GC 后类型 lattice · anyref 顶 + i31/struct/array/funcref/externref + null bottom
- [ ] Ch09 SVG (FIG 09) · 256 opcode 16×16 网格 · 6 家族染色 + 0xFB-0xFE 4 prefix
- [ ] Ch10 SVG (FIG 10) · 4 GiB 地址空间 · ACTIVE + GUARD + PROT_NONE + SIGSEGV → RuntimeError 时序
- [ ] Ch11 SVG (FIG 11) · 类型栈 7 步动画 · CSS keyframes 自动循环 7 秒
- [ ] Ch15 SVG (FIG 15) · sea-of-nodes · LoadElimination 前 21 节点 vs 后 13 节点
- [ ] Ch17 SVG (FIG 17) · trampoline 三栈帧 · JS / wrapper / wasm + r15/r14 装填 + 4 档历史 tier-bar
- [ ] Ch18 SVG (FIG 18) · 共享内存拓扑 · main thread + 4 workers + 中央 SAB + COOP+COEP 提示
- [ ] Ch19 SVG (FIG 19) · v128 寄存器 6 种 lane(i8x16/i16x8/i32x4/i64x2/f32x4/f64x2)
- [ ] Ch21 SVG (FIG 21) · Component Model lift/lower · Rust String → ABI → Go string 三段
- [ ] Ch27 新章节 · 安全模型 · 三层沙箱 ladder + Spectre 1.5 年延期史 + CVE 表 + WasmCert
- [ ] Ch28 新章节 · 服务端 wasm · 6 平台对照表 + 5 档冷启动 tier-bar + WASI 0.2 + 3 限制
- [ ] Ch29 新章节 · wasm 不能做什么 · 7 个硬限制 ladder + 每条配绕过办法
- [ ] References 附录 · A 核心 W3C · B 提案 · C IEEE/RFC · D WASI · E 学术 · F 源码 · G 治理(共 7 个 refs-block ~ 45 条引用)
- [ ] TOC v2 + 左侧 toc-side 同步更新 · 新增 4 个 appendix 链接
- [ ] gzip 后 HTML 体积 ≤ 200 KB(实际 ~ 150 KB)
- [ ] 全文最终统计:30 章 + 13 figure-svg + 15 表 + 22 code block + 7 refs-block + 14 pull-quote(双语 7 对)

## 一次 setState 的一生 · React 渲染流水线 (`/immersive/react-internals/`)

### 批 1 — 结构与骨架
- [ ] Hero 区中英 H1（setState accent / React copper 双色）+ deck + byline 4 项 + hero-notice + pipeline-bar 12 段脉动
- [ ] TOC v2 四大段 progress bar (5/1/13/5 比例) + 4 个 toc-group 覆盖全部 23 章 + 主线 ✦ chip
- [ ] 24 个 `<section class="chap">` 全部存在（c1-c23 + cmain），无 id 重复
- [ ] toc-side 左侧目录滚动时高亮当前章节（IntersectionObserver）

### 批 2 — 内容章节
- [ ] Ch01 三个公式 · formula 卡 + 三段说明（公式①声明式 / ②diff ≠ vDOM / ③调度才是革命）
- [ ] Ch02 家谱 · FIG 02·1 13 年五个分水岭时间线 SVG + 5 行 ladder
- [ ] Ch03 为何重写 · FIG 03·1 Stack 17ms 阻塞 vs Fiber 5ms 切片对比 SVG + mismatch-grid
- [ ] Ch04 三层架构 · rulemap-grid 三层 + HostConfig 代码 + proc-grid 4 个 renderer
- [ ] Ch05 流水线全景 · FIG 05·1 三列 13 步总览 SVG + cmp 表 phase 边界
- [ ] cmain · Counter 9 行代码 + FIG ✦ 时间线（5 段 micro-task 着色）
- [ ] Ch06 JSX→Element · jsx() 编译后代码 + Element 形状代码 + mismatch-grid Element vs Fiber
- [ ] Ch07 Fiber · FIG 07·1 Counter 树（child 蓝 / sibling 铜 / return 灰虚线）+ 60 字段四簇代码
- [ ] Ch08 双缓冲 · FIG 08·1 commit 前后指针交换图 + ladder 三条理由
- [ ] Ch09 beginWork · workLoop 代码 + beginWork switch 代码 + bail-out 说明
- [ ] Ch10 Reconciliation · rulemap-grid 三规则 + FIG 10·1 keyed list 两遍 diff SVG + key 反模式对比
- [ ] Ch11 completeWork · 三件事 ladder + ReactFiberFlags 位掩码代码
- [ ] Ch12 Hooks · renderWithHooks 代码 + FIG 12·1 hook 链表 SVG + dispatchSetState 代码
- [ ] Ch13 BeforeMutation · 三个 commit 子阶段 proc-grid + getSnapshotBeforeUpdate 代码
- [ ] Ch14 Mutation · cmp 表 flag→action→react-dom 调用 + commitRootImpl 代码（含 root.current = 切换）
- [ ] Ch15 Layout/Passive · FIG 15·1 物理位置时间线 SVG + mismatch-grid layout vs passive
- [ ] Ch16 Lanes · ReactFiberLane 代码 + FIG 16·1 优先级阶梯图 + bitwise 操作 cmp 表
- [ ] Ch17 Time Slicing · 不用 rIC 的 3 个理由 ladder + scheduler 代码 + FIG 17·1 sync vs concurrent 时序图
- [ ] Ch18 Suspense · use() 真实代码 + 8 步生命周期 case-study + Transition SearchBox 代码
- [ ] Ch19 一次更新时间线 · FIG 19·1 全栈时间线（5 lane × 13 stage）SVG + 4 个 hotspot 标注
- [ ] Ch20 RSC · mismatch-grid Server vs Client + RSC payload 实际格式
- [ ] Ch21 React 19 · rulemap-grid 四件大事（use / Actions / Compiler / OwnerStacks）+ before/after compiler 对比
- [ ] Ch22 症状反查 · cmp 表 10 条症状 → 章节映射
- [ ] Ch23 术语表 · cmp 表 30 个名词 + Andrew Clark 引言 blockquote

### 批 3 — 交互与样式
- [ ] 中英双语切换（lang-toggle）持久化 localStorage
- [ ] hero pipeline-bar 12 cell 脉动动画（蓝→铜→紫渐变）
- [ ] toc-v2 progress 条点击跳转到对应 act
- [ ] 所有 `<a href="#cN">` 锚点平滑滚动
- [ ] 全文风格匹配 chromium-renderer / http3（cobalt + copper + violet 蓝图调色板）
- [ ] mdx 入口 `/notes/react-internals` 链回沉浸式版

---

## Visitor Pass Card (homepage sidebar, below Subscribe)

> Spec: `docs/superpowers/specs/2026-05-17-visitor-pass-card-design.md`
> Plan: `docs/superpowers/plans/2026-05-17-visitor-pass-card.md`

### Layout & render
- [ ] DOM: `#visitorPass .vp-pass` 存在于右侧栏
- [ ] Screenshot (light mode): card 完整可见，280×280 左右
- [ ] Screenshot (dark mode `data-mode="dark"`): card 背景 `#0d1117`，accent 为 `#4ade80`
- [ ] Evaluate: `getComputedStyle(document.querySelector('.vp-skull')).width === '14px'`（global CSS 命中 JS 注入的 DOM）

### Data
- [ ] Evaluate: `#vpTotal` 文本能 parse 成数字且 > 28000（含历史 offset 28655）
- [ ] Evaluate: `#vpToday` 文本匹配 `/^#\d+$/`
- [ ] Evaluate: `#vpJoined` 文本匹配 `/^\d{4}\.\d{2}\.\d{2}$/`（今日日期）
- [ ] Evaluate: 刷新页面后 sessionStorage 有 `visitor_v2` key，且 total 不变（无二次 increment）

### Skull tribe
- [ ] DOM: `.vp-tribe .vp-skull` 至少 1 个（取决于在线人数）
- [ ] Evaluate: 至少 1 个 skull 有 `.vp-you` class（要么基于真实国家匹配，要么是 fallback 给最后一个）
- [ ] Evaluate: skull 的 `<g>` `fill` 解析为合法颜色（accent / blue / purple 等）
- [ ] Hover skull：原生 tooltip 显示国家名（如 "China · You"）
- [ ] 在线人数 > 国家映射总和时，差额渲染为灰色"未知"skull（fill = `var(--c-text-dim)`）

### 3D 动效
- [ ] Hover 卡片：`#visitorPass .vp-pass` style.transform 包含 `rotateY` / `rotateX`
- [ ] Mouseleave：transform 被清空
- [ ] Evaluate: `prefers-reduced-motion: reduce` 下 transform 仍然 set 但 transition 为 none（动画被禁用）

### i18n
- [ ] EN locale: `.vp-hero-label` 文本为 "YOU ARE VISITOR"，`vp-k` 含 "TODAY"/"JOINED"
- [ ] ZH locale: `.vp-hero-label` 文本为 "你是第"，含 "今日"/"加入"
- [ ] 在线 meta 模板用单层 `<b>`（不能双重 `<b><b>`）

### 容错
- [ ] Supabase RPC 500 → card 仍渲染 `#--,---` 占位，无 console error 崩溃
- [ ] `/api/online/count` 失败 → `.vp-online-row` 保持 `hidden`，主信息仍展示
- [ ] 移动端 375×812 视口 → card 自适应不溢出

---

## Online Popover Scene (homepage, click `.online-line` under mascot)

> Spec: `docs/superpowers/specs/2026-05-17-online-popover-scene-design.md`
> Plan: `docs/superpowers/plans/2026-05-17-online-popover-scene.md`

### Render
- [ ] Click `.online-line` → popover opens with country list visible
- [ ] Scene SVG visible BELOW the country list
- [ ] Scene shows ~28 furniture pieces (bookshelf / jukebox / DJ booth / vending / TVs / plants / etc.)
- [ ] Bear count == `min(count.site, 7)`; `+N` overflow marker visible when total > 7

### Data & "you"
- [ ] Bears colored by region (CN=brown, US=orange, JP=brown, DE=purple, AU=blue, ZA=yellow)
- [ ] Current visitor's bear (if `sessionStorage.vp_country` set & matches an online country) has accent green ring with pulse
- [ ] Bears assigned to fixed slot positions — never random

### Animation
- [ ] Random bear briefly blinks every ~6-10 seconds while popover is OPEN
- [ ] String light bulbs fade in/out (5s loop, staggered)
- [ ] Disco ball inner circle gently pulses (4s loop)
- [ ] Closing popover stops the blink interval (verify `el._vpsBlinkTimer == null`)
- [ ] Reopening popover restarts blinks
- [ ] `prefers-reduced-motion: reduce` → bear blinks skipped, CSS animations disabled

### Theme & layout
- [ ] Scene renders identically in both light + dark mode (self-contained dark scene)
- [ ] 375×812 mobile viewport → scene scales proportionally, no overflow

### Edge cases
- [ ] `total === 0` → no scene rendered (popover keeps country list)
- [ ] `total === 1` → 1 bear in slot 1, scene otherwise empty
- [ ] All countries unknown → bears all grey (`#888888`)
- [ ] `vp_country` null → no bear gets the ring

---

## Lounge Page (`/lounge`, sub-project B-MVP)

> Spec: `docs/superpowers/specs/2026-05-17-lounge-page-design.md`
> Plan: `docs/superpowers/plans/2026-05-17-lounge-page.md`

### Page render
- [ ] GET `/lounge` returns page; canvas fills viewport (1600×900 logical, scaled)
- [ ] Furniture scene visible (couches, tables, DJ booth, bookshelves, posters, neon sign, disco ball)
- [ ] Back button top-left works

### Movement
- [ ] Own bear spawns at door (bottom-center, ~800,760)
- [ ] Click on floor → bear walks there with leg animation
- [ ] Click outside walkable area → clamps to floor edge
- [ ] Bear faces direction of travel (sprite flips horizontally)

### Multiplayer
- [ ] Open in 2 browsers → each sees the other's bear within ~1s
- [ ] Movement syncs within ~150ms (interpolated, smooth)
- [ ] Closing one tab → other sees disappear within ~1s

### Interactions
- [ ] Click own bear → radial menu (👋🪑💃💬) pops up at bear position
- [ ] Wave → right arm raises 1.5s, peers see it
- [ ] Sit → legs disappear, persists until clicked again
- [ ] Dance → 3s bounce loop, peers see it
- [ ] Say → text input at bottom; Enter sends; speech bubble for 3s
- [ ] Click another bear → walks to them + auto-wave on arrival

### Resilience
- [ ] WS disconnect → "reconnecting…" toast, exponential backoff
- [ ] Server restart → all clients re-snapshot when reconnected
- [ ] Cap at 50 connections → 51st gets "at capacity" toast
- [ ] Spam position updates → server rate-limits silently
- [ ] Send `say` text > 60 chars → server clamps to 60
- [ ] Send `say` containing blocklist word → dropped silently

### Entrypoint
- [ ] Homepage popover under mascot has `See more →` link at bottom
- [ ] Clicking → navigates to `/lounge`

### Mobile / a11y
- [ ] Touch = click; tap floor → walk; tap own bear → menu opens
- [ ] 375×812 viewport scales canvas, controls reachable

---

## Lounge V2.0 (`/lounge`, Phaser scaffold)

> Spec: `docs/superpowers/specs/2026-05-17-lounge-v2.0-phaser-scaffold-design.md`
> Plan: `docs/superpowers/plans/2026-05-17-lounge-v2.0-phaser-scaffold.md`
> Root docs: `lounge-v2-master-roadmap.md`, `lounge-v2-architecture-principles.md`, `lounge-v2-asset-pipeline.md`

### Mount & render
- [ ] GET `/lounge` mounts a Phaser canvas (1 canvas under `#lounge-mount`)
- [ ] Tilemap renders (wood floor, brick walls, door, table+chairs, plant)
- [ ] Own bear spawns at the spawn point (door, ~240,296)
- [ ] No console errors

### Movement
- [ ] Click on floor → bear walks there with 4-direction animation
- [ ] Click on furniture → target snapped to edge (collision avoidance)
- [ ] Click outside walls → target clamped to walkable area
- [ ] Walking up shows back-of-head sprite (no eyes/nose visible)
- [ ] Walking down shows full face (eyes + cheeks)
- [ ] Walking left/right shows side-profile (single eye visible)

### Multiplayer
- [ ] Open in two browsers → each sees the other's bear
- [ ] Position updates within ~150ms
- [ ] Closing one tab → other sees disappear within ~1s
- [ ] Server accepts `hi` messages without visitor_id (backwards compat)
- [ ] Server accepts `hi` messages WITH visitor_id (Era 2 ladder hook works)

### Functional regressions vs V1 (intentional — restored in V2.1)
- [ ] No radial interaction menu (clicking own bear walks, doesn't open menu)
- [ ] No speech bubbles
- [ ] No emote verbs (wave/sit/dance/say)

### Performance
- [ ] Bundle size /lounge ≤ 800 KB gzipped
- [ ] Steady 60 FPS with 1-3 peers visible
- [ ] No memory leak across long sessions

### Known V2.0 limitations (to address in later phases)
- [ ] `prefers-reduced-motion` does not yet pause walk animation (V2.1)

---

## Lounge V2.1 (`/lounge`, audio + UI + emotes)

> Spec: `docs/superpowers/specs/2026-05-17-lounge-v2.1-audio-ui-emotes-design.md`
> Plan: `docs/superpowers/plans/2026-05-17-lounge-v2.1-audio-ui-emotes.md`

### Audio
- [ ] Click anywhere on `/lounge` produces a faint click SFX (after first user gesture)
- [ ] Walking → footstep alternates roughly every other step
- [ ] Mute button visible top-right, 36×36, 🔊 default
- [ ] Click mute button → all audio silenced, button shows 🔇
- [ ] Reload page → mute state persists (localStorage `lounge_muted`)
- [ ] Each emote verb has distinct SFX (wave / sit / dance / say / menu_open / menu_close)

### Emote menu + verbs
- [ ] Click own bear → radial menu appears at bear's screen position
- [ ] Menu has 4 buttons: 👋 🪑 💃 💬
- [ ] Esc closes menu
- [ ] Click outside menu (on canvas) closes menu
- [ ] Click 💬 → text input appears at bottom, focused
- [ ] Type + Enter → speech bubble above own bear for 3s
- [ ] Wave: bear's right arm raises 1.5s, peers see it
- [ ] Sit: bear sits, persists until clicked again (toggle)
- [ ] Dance: bear bounces 3s with walk-cycle frames
- [ ] Say: speech bubble shows for 3s, peers see it

### Click peer interaction
- [ ] Click another bear → own bear walks near them + auto-waves on arrival

### Speech bubble lifecycle
- [ ] Bubble positioned over the bear's head
- [ ] Bubble follows bear as they walk (updates each frame)
- [ ] Bubble fades out at 3s (instant under reduced-motion)
- [ ] Only one bubble per bear at a time

### Reduced motion
- [ ] `prefers-reduced-motion: reduce`: walk frame static, no cycle
- [ ] Dance still happens (state + SFX) but no Y bounce
- [ ] Menu opens instantly (no scale animation)
- [ ] Bubble fade is instant

### Server (V2.1 bug fix)
- [ ] WS server `act` rate limit allows immediate first emote (was silently dropping all emotes pre-fix)
- [ ] Subsequent emotes throttled to ~1 per 3s per visitor

### Known V2.1 gaps (deferred)
- [ ] BGM file not yet present (V2.1.1 patch)
- [ ] Ambient sounds not present (V2.4 atmosphere)
- [ ] Per-channel volume sliders not present (V2.4)

---

## Lounge V2.2+V2.3 (`/lounge`, multi-room + interactables)

> Spec: `docs/superpowers/specs/2026-05-17-lounge-v2.2-v2.3-multi-room-interactables-design.md`
> Plan: `docs/superpowers/plans/2026-05-17-lounge-v2.2-v2.3-multi-room-interactables.md`

### Rooms
- [ ] `/lounge` opens in Lobby (default room)
- [ ] Lobby has 2 doors visible (east + west walls)
- [ ] Walking into east door → fades to black → spawns in DJ Floor at `from_lobby` point
- [ ] DJ Floor has 1 door (west wall) back to Lobby
- [ ] Walking into Balcony door (west of Lobby) → spawns in Balcony at `from_lobby`
- [ ] Each room renders its own tilemap (different layout / furniture)

### Multiplayer room scoping
- [ ] Two browsers in different rooms → each sees 0 peers from the other room
- [ ] Two browsers in same room → see each other
- [ ] Player moves through portal → other room's peers see them join; old room's peers see them leave

### Interactables
- [ ] Standing near a couch → `[E] sit` floats above own bear's head
- [ ] Pressing E → bear walks to couch anchor + sits
- [ ] Sitting → bear stays seated (state persists)
- [ ] Pressing E again while sitting → bear stands up (sit toggles off)
- [ ] Moving via WASD/arrow keys while sitting → bear stands up + walks
- [ ] Clicking the couch directly → same as pressing E
- [ ] Walking away from couch (out of proximity) → prompt disappears

### Protocol compatibility
- [ ] v=1 client (no room field) defaults to room_lobby (smoke-tested via Node script)
- [ ] v=2 client sends room field on hi/pos
- [ ] Server clamps pos updates to per-room floor bounds
- [ ] Un-greeted peers don't receive cross-room broadcasts (race fix)

### Reduced motion
- [ ] Portal transitions are instant (no fade) under reduced-motion
- [ ] All emote behaviors from V2.1 still respect reduced-motion


## Lounge V2.4 + V2.5 (atmosphere + pipeline maturity)

### Rooms (all 4 walkable)
- [ ] `/lounge` opens in Lobby with 3 visible doors (east → DJ, west → Balcony, north → Library)
- [ ] Walk into north door → fade → spawn in Library at `from_lobby`
- [ ] Library has bookshelves along north wall + reading chairs
- [ ] South door of Library back to Lobby spawns at `from_library` (just south of north door)
- [ ] All 6 portal directions work: lobby↔dj_floor, lobby↔balcony, lobby↔library

### Day / night atmosphere
- [ ] Tint overlay matches local clock phase (dawn ≈ peach, day ≈ no tint, dusk ≈ purple, night ≈ deep blue)
- [ ] Overlay persists across room transitions (no flicker)
- [ ] Within ±15 min of phase boundaries the color is a blend of the two phases

### Ambient particles
- [ ] Lobby: slow drifting dust motes (warm tint)
- [ ] DJ Floor: pink music-note particles near the booth
- [ ] Balcony: green falling leaves drifting diagonally
- [ ] Library: subtle warm glints, very low alpha
- [ ] Under `prefers-reduced-motion`, no particles spawn

### Volume controls
- [ ] ⚙️ gear button next to mute button opens panel
- [ ] Panel has 4 sliders (Master / SFX / BGM / Ambient), values persist via localStorage
- [ ] Dragging SFX slider changes next playSfx volume immediately
- [ ] Closing via outside-click or Escape works
- [ ] Reload page → sliders restore previous values
- [ ] Bumping `lounge_volume_v1` storage key (manual delete) → resets to defaults

### Audio framework (no files yet)
- [ ] With BGM/ambient files missing, page loads with no console errors related to audio
- [ ] `npm run lounge:validate` reports the missing audio as warnings (not errors), exit 0

### Library interactables
- [ ] Reading chair (left, facing up) → walks to it + sits
- [ ] Center chair pair (facing each other) → both work, sit toggle works

### Asset validator
- [ ] `npm run lounge:validate` exits 0 in clean state
- [ ] Renaming any required file (e.g. `library.tmj`) → validator exits 1 with clear message
- [ ] Restoring the file → exits 0 again
- [ ] Orphan `.tmj` (not in manifest) → flagged as error

## Lounge V3.0 (account + persistent character)

### First-time visitor flow
- [ ] Open `/lounge` fresh (clear localStorage) → name modal appears
- [ ] Modal has "How should we call you?", input (1-16 char), Skip button, Save button
- [ ] Skip → modal closes, bear label shows `Bear from {region}`, no DB row
- [ ] Save with empty input → error "Please enter a name"
- [ ] Save with 17+ chars → input maxlength caps; if bypassed, server rejects
- [ ] Save with blocked word (`<script`, `fuck`) → error "That name is not allowed"
- [ ] Save with valid name → modal closes, label shows name immediately

### Persistence
- [ ] Walk to a specific position → wait ~32s → close tab → reopen → spawn at last position
- [ ] Walk to DJ floor → close → reopen → spawn directly in DJ floor (not lobby)
- [ ] Name persists across reload — no modal shown on return
- [ ] localStorage keys present: `lounge_visitor_id`, `lounge_display_name`, `lounge_name_prompted`

### Info panel (ⓘ)
- [ ] Click ⓘ button → panel shows Name / Region / ID (last 8 chars)
- [ ] Click "Change name" → name modal appears pre-filled
- [ ] Submit new name → label updates immediately above bear
- [ ] Click outside panel or press Escape → panel closes

### Session replacement
- [ ] Tab A connected → open Tab B with same visitor_id → Tab A receives "replaced" overlay
- [ ] Tab A overlay says "This tab was replaced by a newer session"
- [ ] Tab A does NOT auto-reconnect
- [ ] Tab B works normally

### Multi-client
- [ ] Other peers' names visible above their bears
- [ ] If peer renames, label updates in real-time (via name_changed broadcast)
- [ ] Anonymous peers show `Bear from {region}` based on their CC

### Backwards compat
- [ ] v=2 client (older protocol) can still connect; receives no welcome, spawns at lobby default
- [ ] No DB row created for v=2 clients (no persistence)

### Server batching
- [ ] WS smoke: server flushes last_pos to DB within 30s OR on disconnect (whichever first)
- [ ] No DB hammering: pos updates at 10Hz don't write to DB every tick

### Validator
- [ ] `npm run lounge:validate` still exits 0 (V3.0 didn't add assets)

## Lounge V3.1 (NPC framework)

### NPCs present at correct times
- [ ] 06:00-12:00 local: Mio visible in Lobby with gold `✦ Mio` label
- [ ] 12:00-18:00 local: Mio absent from Lobby, present in Balcony
- [ ] 18:00-19:00 local: No NPCs anywhere (gap)
- [ ] 19:00-03:00 local: Kai visible in DJ Floor near booth, dancing
- [ ] 03:00-06:00 local: No NPCs anywhere

### NPC visuals
- [ ] Label is gold (#ffd166) with `✦ ` prefix
- [ ] Sprite is slightly translucent (alpha ~0.95)
- [ ] Sprite renders below player depth (player walks in front)
- [ ] Sit state: NPC stays in sit pose
- [ ] Dance state: NPC bounces (or static if reduced motion)

### NPC interaction
- [ ] Click Mio → dialog bubble appears with one of 5 lines
- [ ] Click again within 5s → different line (memory excludes last)
- [ ] After 3s, bubble fades
- [ ] Click Kai → similar behavior

### Player vs NPC click priority
- [ ] Click own bear → emote menu (not NPC behind)
- [ ] Click NPC → dialog (not floor click behind)
- [ ] Click empty floor near NPC → walk (not NPC interaction)
- [ ] Player walks THROUGH NPCs (no collision)

### Schedule refresh
- [ ] At a time boundary (e.g. 12:00), Mio teleports from Lobby to Balcony within 10s
- [ ] No console errors when NPC spawn/despawn happens

### Persistence on portal
- [ ] Walk through portal — NPCs from old room destroyed; NPCs of new room (if any) spawn

### Validator
- [ ] `npm run lounge:validate` shows "X NPCs" in summary, exit 0
- [ ] Inject overlap in npcs.json → exit 1 with clear message
- [ ] Inject bad room name → exit 1 with clear message

## /comics (四格)

- [ ] `/comics` 页面打开，masthead "四格" 高亮，hero block 渲染 4 张图
- [ ] hero 标题序号 `No. N` 与 Supabase 最新 approved 一致
- [ ] 至少 1 张图带 dialog bubble，位置 (tl/tr/bl/br) 正确
- [ ] 往期 archive 网格 desktop 3 列、mobile 2 列
- [ ] 点 archive card 跳 `/comics/<n>`，详情页 4 panel 大图 + 源文本 + 上下期导航
- [ ] `/en/comics` 显示英文标题、英文 dialog、英文按钮
- [ ] LangSwitch 在 /comics ↔ /en/comics 间正确切换
- [ ] dark mode 下 panel background `#1a1a1a` 与白图边缘对比清晰
- [ ] 移动端 (375px) 标题字号缩放、archive 2 列、详情页 panels 1 列

## Lounge V3.2 (Listening Booth)

### Booth in DJ Floor
- [ ] Walk into DJ Floor → near interactable at south of booth (240, 224) → "🎧 listen" prompt shows
- [ ] Press E or click booth rect → picker opens with 4 tracks
- [ ] Tracks listed: Dawn Drift, Midnight Drift, Static Haze, Warm Bath
- [ ] Click a track → audio plays (loops), pill shows "🎧 Now: <track>" at bottom-center
- [ ] Selected track button highlighted green
- [ ] Click different track → previous stops, new starts
- [ ] Stop button → audio stops + pill hides
- [ ] Close button → picker hides but audio continues
- [ ] Press Escape → picker hides

### Walk-away monitor
- [ ] While track plays, walk >80px from booth → audio fades/stops + pill hides
- [ ] Walking back doesn't auto-resume (must click again)

### Volume integration
- [ ] Track plays at ambient channel volume (master × ambient)
- [ ] Slide ambient slider → track volume changes immediately

### Validator
- [ ] `npm run lounge:validate` shows "4 booth tracks", exit 0
- [ ] Rename one track .ogg + .mp3 → validator exit 1

## Lounge V3.3 (Pebbles inventory)

### Pebbles in rooms
- [ ] Each room has 3-4 tiny golden pebbles at fixed positions
- [ ] Pebbles slow-bob (sine tween) and gently pulse alpha
- [ ] Under reduced-motion, no animation
- [ ] Click a pebble within 12px → fade-out + scale-up animation + bubble shows "✦ <name>"

### Inventory
- [ ] 📦 button (top-right cluster, 3rd from right) opens panel
- [ ] Panel shows "X / 13" count + grid of items
- [ ] Collected items show in gold with ✦ prefix
- [ ] Uncollected items show "???" in dim
- [ ] Close via Escape, outside click, or 📦 toggle
- [ ] Reload page → collected items persist (server-loaded inventory)

### Server
- [ ] WS `collect {item_id}` returns `collected {item_id, newly:true}` first time
- [ ] Same item again → `collected {newly:false}`
- [ ] Invalid item_id format → `error {reason:'invalid_item'}`

### Multi-room
- [ ] Walk to DJ Floor → see 3 different pebbles
- [ ] Collect one → not visible on return
- [ ] Each player has independent inventory

### Validator
- [ ] `npm run lounge:validate` shows "13 pebbles", exit 0
- [ ] Inject duplicate id → exit 1

## Lounge V3.4 (Seasonal content)

### Seasons (real local clock)
- [ ] Mar-May: spring tint (greenish) + pink petal particles drift down
- [ ] Jun-Aug: summer tint (warm gold) + soft yellow sunlight particles
- [ ] Sep-Nov: fall tint (orange) + brown leaf particles drift diagonally
- [ ] Dec-Feb: winter tint (cool blue) + white snowflakes drift down

### Holidays (override or stack on season)
- [ ] CN New Year (Feb 14-22 window 2026): red lantern particles rise from bottom
- [ ] Christmas (Dec 21-26 window each year): light-blue snowflake particles + cooler tint

### Stacking
- [ ] During Christmas (winter + holiday): see both winter snow + holiday snowflakes
- [ ] During CN NY (winter + holiday): see both snow + red lanterns

### Reduced motion
- [ ] `prefers-reduced-motion: reduce` → no seasonal tint, no seasonal particles

### Validator
- [ ] `npm run lounge:validate` shows "4 seasons, 2 holidays", exit 0
- [ ] Bad particle name in seasons.json → exit 1

## Lounge V4.0 (Friendship)

### Scoring
- [ ] Two greeted v=3 peers in same room → server +1/min per pair (cap 30/session per pair)
- [ ] Click on peer bear → bear walks toward them + waves; server scores +5 to that pair
- [ ] Pair where visitor_a === visitor_b: server ignores (self-double-tab not exploitable)
- [ ] Score persists in lounge_friendships (visitor_a < visitor_b canonical)

### Welcome.friendships
- [ ] Returning visitor with prior friendships → welcome includes top 10 (sorted by score desc)
- [ ] New visitor → welcome.friendships is []

### Real-time friend_update
- [ ] When score changes, BOTH peers in the pair receive `friend_update {friend_id, score, level}`
- [ ] Other peers do NOT receive it (private)

### Heart visualization
- [ ] Level 0 (0-10): no heart above peer
- [ ] Level 1 (11-50): ♡ pale pink
- [ ] Level 2 (51-200): ♥ red
- [ ] Level 3 (201+): ✦ gold

### Info panel Friends section
- [ ] Click ⓘ → panel shows "Friends" heading + top 10 list
- [ ] No friendships → "No friendships yet — spend time with peers."
- [ ] Each entry: heart glyph (colored by level), display name (or "(anonymous)"), score
- [ ] Sorted by score desc

### Privacy
- [ ] No public friendship leaderboard
- [ ] friend_update only sent to the two parties
- [ ] welcome.friendships only contains your own list (server scoped by visitor_id)

## Lounge V4.1 (Gifts + DMs)

### Gifts
- [ ] Click peer bear → peer menu shows: Wave / Gift pebble / Send DM
- [ ] Click "Gift pebble" — modal opens listing your collected pebbles
- [ ] Pick a pebble → toast "🎁 Sent ... to <name>"
- [ ] Recipient (if online) gets toast "🎁 <you> gifted you ..."
- [ ] Recipient's inventory shows item with "🎁 (sender)" annotation
- [ ] Already-gifted item shown greyed-out in modal
- [ ] Gift to non-friend → "🎁 You need to be friends first"

### DMs
- [ ] Click peer bear → "Send DM" opens messages panel + selects that friend's thread
- [ ] Type 140 chars max, send → message appears in thread (out class, green-tinted)
- [ ] Recipient (online) gets toast preview + badge increments
- [ ] Recipient (offline) sees badge "N" on next login
- [ ] Open thread → marks as read on server, badge decrements
- [ ] DM to non-friend → "✉ Friends only"
- [ ] DM with blocklist word → "✉ Message blocked"
- [ ] Empty/oversized DM → "✉ 1-140 chars"

### Welcome hydration
- [ ] `welcome.gifts_received: [{from, from_name, item_id, sent_at}]` populates correctly
- [ ] `welcome.unread_dm_count: N` populates badge

### Rate limiting
- [ ] >3 gifts/min → "🎁 Slow down"
- [ ] >5 DMs/min → "✉ Slow down"

### Server
- [ ] WS `gift {to, item_id}` → `gift_sent_ok` or `gift_failed {reason}`
- [ ] WS `dm {to, text}` → `dm_sent_ok` or `dm_failed {reason}`
- [ ] WS `dm_thread {other}` → `dm_thread {other, messages}`
- [ ] WS `dm_read {from}` → `dm_read_ack`

## Lounge V4.2 (Player Homes)

### Home access
- [ ] Lobby south wall has a new door at tile (14, 19)
- [ ] Walking through south door → travels to `room_home_<your_short_id>`
- [ ] Home room is 320×192 (smaller than other rooms) with wood floor + brick walls + 2 plants flanking north door
- [ ] North door in home → back to Lobby `from_home` spawn

### Decorations
- [ ] In own home, open inventory (📦) → each collected pebble shows a "Place" button
- [ ] Click "Place" → place mode activated, inventory closes, indicator shows "Click floor to place '<name>'"
- [ ] Click empty floor → server places, sprite renders as golden pebble, "📦 Placed." toast
- [ ] Click already-placed pebble in own home → "📦 Picked up." toast, decoration removed
- [ ] Already-placed pebble shows "✓" instead of "Place" in inventory
- [ ] Place mode cancellable with Escape

### Constraints
- [ ] Place an item you don't own → "📦 You don't own this pebble"
- [ ] Place same item twice in same home → second is a no-op (already placed via UNIQUE)
- [ ] After placing 30 items → cap reached error

### Visit friend's home
- [ ] (Not in V4.2 — defer to V4.2.1 Homes-directory panel)
- [ ] Server-side support is in place: hi with `room: room_home_<other_short>` works
- [ ] Read-only in others' homes — Place button hidden, click on decoration does nothing

### Welcome hydration
- [ ] `welcome.my_home_room: "room_home_<short>"` populates
- [ ] `welcome.my_home_decorations: [{item_id, x, y}]` populates
- [ ] Cross-room welcome (e.g. last_room = home) triggers scene.restart → decorations render correctly

### Server protocol
- [ ] `place {item_id, x, y}` → `place_ok {item_id, x, y}` or `place_failed {reason}`
- [ ] `pickup {item_id}` → `pickup_ok` or `pickup_failed`
- [ ] `home_decorations {owner_visitor_id}` → `home_decorations {owner_visitor_id, decorations}`
- [ ] `home_decoration {owner, action, item_id, x?, y?}` broadcast to same-room peers

## Lounge V4.3 (Jam Pads — Era 3 finale)

### Pad rendering
- [ ] In DJ Floor, 4 colored pads visible at center: red (C), yellow (E), green (G), blue (B) in a 2×2 grid
- [ ] Walking near a pad → "🎵 jam" interaction prompt above own bear
- [ ] Pads have subtle border + 35% fill alpha when idle

### Tap mechanics
- [ ] Click a pad → bear walks to it + pad flashes (scale-up + opacity surge) + plays note
- [ ] Press E near pad → same behavior
- [ ] Other peers see the same flash + hear the note when you tap

### Co-op detection
- [ ] 2 visitors tap any pads within 4s → "🎵 Jam!" toast + each pair +2 friendship (`friend_update` push)
- [ ] 3 visitors tap → "✨ Jam Circle!" toast + each pair +5 friendship
- [ ] 4 distinct pads tapped from 2+ visitors within 4s → "🎵 Full Jam!" toast + sparkle burst particle effect + each pair +10
- [ ] Same tier only awards once per sliding window (no spam)

### Constraints
- [ ] Solo tapping → no jam_burst, no score
- [ ] Per-pair daily cap: 30 jam points (after which extra jams don't add)
- [ ] Per-visitor rate limit: 6 taps/min (excess silently dropped)

### Server
- [ ] WS `jam_tap {pad_index}` → broadcast `jam_tap {id, visitor_id, pad_index, region}` to room
- [ ] Co-op transitions → broadcast `jam_burst {tier, distinct_visitors, distinct_pads, bonus_per_pair, awarded_pairs}` + per-pair friend_update pushes

### Reduced motion
- [ ] Pad flash still happens (it's an info signal) but Full Jam particle burst is suppressed

## Lounge V5.0 (Beach biome — Era 4 begins)

### Beach room
- [ ] Balcony south wall has a new driftwood-plank door at tile (12, 14)
- [ ] Walking through Balcony south door → travels to `room_beach`
- [ ] Beach room is 480×320 with sand floor, cliff borders, 4 palm trees
- [ ] 2 driftwood logs as sit interactables (one east, one west)
- [ ] 2 beach umbrellas (decorative)
- [ ] Beach north door → back to Balcony at `from_beach` spawn

### Tileset
- [ ] `outdoor_beach_v0` tileset loads (visible: sand floor, cliff walls, driftwood, umbrella, palm)
- [ ] Tiles look distinct from indoor_lobby_v0

### Ambient + particles
- [ ] Waves ambient loop plays (filtered pink noise via tremolo)
- [ ] Seagulls (white particles) drift east across the sky every ~3.5s

### Pebbles
- [ ] 3 new pebbles: Coral / Driftwood / Tide at fixed spots
- [ ] Inventory total now 16

### Server
- [ ] `room_beach` in VALID_ROOMS + ROOM_FLOORS
- [ ] Welcome.last_room = 'room_beach' triggers client scene.restart

### Validator
- [ ] `npm run lounge:validate` reports "6 rooms, 2 tilesets, 16 pebbles"

## Lounge V5.1 (Letters / Notes)

### Drop a note
- [ ] Click own bear → emote menu shows new 📜 button
- [ ] Click 📜 → modal opens with textarea (1-80 char limit, live counter)
- [ ] Type + click Drop → server roundtrip → "📜 Note dropped" toast
- [ ] A 📜 icon appears at your bear's position with gentle bob animation
- [ ] One letter per room per author — dropping again overwrites + repositions

### Read notes
- [ ] Click any 📜 in the room → parchment-styled read card shows author / time-ago / content
- [ ] Close via Close button or Escape
- [ ] Letters from other peers appear via `letter_appeared` broadcast (real-time)

### Cross-room
- [ ] Walk to another room → new room's letters loaded via `letters {room}` request
- [ ] Previous room's letter sprites cleaned up

### Constraints
- [ ] >3 drops/hour → "📜 Slow down — too many notes"
- [ ] Empty content → modal error "Please write something"
- [ ] Content with blocklist word (script/fuck/shit) → "📜 Note blocked"
- [ ] Content >80 chars → maxlength caps; server rejects anyway with "1-80 chars"

### Server protocol
- [ ] `letter_drop {content, x, y}` → `letter_drop_ok` or `letter_drop_failed`
- [ ] `letters {room}` → `letters_in_room {room, letters: [...]}`
- [ ] `letter_appeared` broadcast on drop (visible to peers in same room)

## Lounge V5.2 (Wishboard)

### Submit
- [ ] 🌟 button (top-right cluster, leftmost) opens Wishboard panel
- [ ] Form has category select + textarea (1-140 char counter)
- [ ] Submit → toast "🌟 Wish submitted" → list refreshes with new wish on top (own wish highlighted)
- [ ] Resubmit by same author → upserts (overwrites prior wish)

### Vote
- [ ] Click ☆ button → toggles vote (★ filled green when voted)
- [ ] Vote count updates immediately
- [ ] Can un-vote by clicking again

### Server
- [ ] `wish_submit {category, content}` → `wish_submit_ok` + refreshed `wishes_list`
- [ ] `wish_vote {wish_id}` → `wish_vote_ok {voted}` + refreshed list
- [ ] Blocklist words rejected; >140 chars rejected; invalid category rejected

## Lounge V5.3 (Modding hooks — public API)

### Endpoints
- [ ] GET `/api/lounge/stats` → runtime room counts + DB row totals + generated_at
- [ ] GET `/api/lounge/manifest` → public asset manifests (rooms, sprites, NPCs, seasons, pebbles)
- [ ] GET `/api/lounge/wishes` → anonymized top wishes (no visitor_ids)

### CORS
- [ ] All public lounge endpoints return `Access-Control-Allow-Origin: *`
- [ ] OPTIONS preflight returns 204 for any Origin
- [ ] Cache-Control: public, max-age=30

## Lounge V6.0 (Navigation + visibility patch — Era 5 begins)

### Country flag
- [ ] Own bear label shows `🇨🇳 Name` instead of `Bear from asia`
- [ ] Peer bear with CC shows their flag
- [ ] Anonymous + no CC → `🌍 Bear`

### Minimap (bottom-left)
- [ ] Shows 6 rooms with connections (Library / Balcony / Lobby / DJ Floor / Beach / Home)
- [ ] Current room highlighted green
- [ ] Rooms with NPCs marked with gold border + small dot
- [ ] Refreshes every 30s for schedule drift

### Door labels
- [ ] Walking within 48px of a portal → `→ <Room Name>` floats above own bear
- [ ] Disappears when walking away
- [ ] Home portal shows "Home" not the dynamic room_home_<hash>

### NPC schedule widening
- [ ] Mio: 06-12 Lobby / 12-18 Balcony / 18-22 Library — covers 16h/day
- [ ] Kai: 14-04 DJ Floor — covers 14h
- [ ] Pip (new): 24/7 in Lobby — every visitor sees at least one NPC immediately
- [ ] Pip's dialog tells visitor about doors and basic mechanics

## Lounge V6.1 (Indoor tileset v1 — Lobby refactor)

### Tileset bake
- [ ] `node scripts/lounge/bake-tileset-v1.mjs` → emits `public/lounge/assets/tilesets/indoor_lobby_v1/{tiles.png,tiles.json}`
- [ ] Tileset is 8×4 grid = 32 tiles, 128×64 px total
- [ ] tiles.json declares `name: "indoor_lobby_v1"`, `columns: 8`, `tilecount: 32`
- [ ] Legacy IDs 1-6 (floor/wall/door/table/chair/plant) preserved with upgraded art

### Lobby refactor
- [ ] `node scripts/lounge/patch-lobby-v1.mjs` re-points `lobby.tmj` tileset to v1
- [ ] Floor variants (tiles 7/8/9) sprinkled across interior wood — visible color/grain variation
- [ ] Top wall has windows (light blue panes) and 2 sconces; library door tile preserved
- [ ] Left/right walls show painting + clock on top of brick
- [ ] Fireplace (top-left) renders: stone mantle + glowing logs (red/orange/yellow flame pixels)
- [ ] 2 bookshelves on right wall: top tile shows colored book spines, bottom tile shows cabinet doors with brass handles
- [ ] Floor lamp standing (cream shade + wood pole + dark base)
- [ ] Vase with flowers near top-right
- [ ] New 3-tile purple sofa (left/center/right) at bottom-left interior — sit interactable
- [ ] Existing centered table now has side-view chairs (tiles 28/29) flanking it
- [ ] 3 hanging lanterns visible at top of room (above-layer, brass + warm glow)
- [ ] Accent rug (tile 30) on floor near left

### Backward compat
- [ ] Existing collision/spawn/portal objects untouched (DJ Floor portal still works, balcony portal still works, etc)
- [ ] DJ Floor + Library + Balcony rooms still render correctly (still use `indoor_lobby_v0`)
- [ ] Bears still walk on floor without z-fighting against fireplace/bookshelves/lamp/vase/sofa (new collision rects added)
- [ ] Clicking new sofa triggers sit animation with bear at anchor 120,264 facing down

### Client loader
- [ ] `RoomScene.ts` preloads both `indoor_lobby_v0` AND `indoor_lobby_v1` images
- [ ] Tileset chosen by name from TMJ — no warnings in console about missing tilesets
- [ ] Build clean (`npm run build` passes); validate clean (`npm run lounge:validate` no new errors)

## Lounge V6.1.1 (DJ Floor + Library refactored to v1)

### Tileset extension
- [ ] `indoor_lobby_v1` now 40 tiles (8×5 grid, 128×80 px)
- [ ] New IDs 33-40 = speaker stack / turntable / dance-floor neon A (cyan) / dance-floor neon B (magenta) / disco ball / strobe panel / neon DJ sign / subwoofer
- [ ] All 32 V6.1 tiles still render correctly (no shift in tile IDs)

### DJ Floor refactor
- [ ] `node scripts/lounge/patch-dj-floor-v1.mjs` re-points `dj_floor.tmj` tileset to v1
- [ ] Dance floor at center: 10×3 checkered cyan/magenta neon squares
- [ ] 4 speaker stacks in 4 corners (black cabinets, green LED, woofer + tweeter cones)
- [ ] 2 subwoofers flanking the bottom couches
- [ ] 2 turntables on the booth (circular platters with magenta center label + tone arm)
- [ ] Top wall: 4 strobe panels (RGB light bars) + 1 neon "DJ" sign at center + 2 sconces
- [ ] Disco ball hangs in center of dance floor (above-layer, faceted sphere)
- [ ] Existing jam pads + couches + DJ booth interactables unaffected

### Library refactor
- [ ] `node scripts/lounge/patch-library-v1.mjs` re-points `library.tmj` tileset to v1
- [ ] Bookshelves drawn at all 16 north-wall + 8 side-wall positions (visible book spines)
- [ ] Top wall: 4 windows + 1 clock
- [ ] Side walls: 2 paintings + 2 sconces
- [ ] 2 reading nooks (bottom-left + bottom-right): 3-tile sofa + floor lamp + accent rug each
- [ ] 3 hanging lanterns in center
- [ ] 2 new sit interactables (`sofa_l_sit`, `sofa_r_sit`) functional
- [ ] Existing table + chairs + portal to lobby unaffected

---

## Lounge V10 (Era 9 — Living World)

> Spec: see V10.0–V10.8 commit messages on master.
> Smoke-test runner: `node scripts/lounge/_dev-shot-v10-smoke.mjs`

### V10.0 — 4 new NPC bedrooms (Marin/Cole/Wren/Dane)
- [ ] Walking into Lobby portal at (32, 16) loads `room_bedroom_marin`
- [ ] Library top-left + middle portals load `room_bedroom_cole` and `room_bedroom_wren`
- [ ] DJ Floor top-left portal loads `room_bedroom_dane`
- [ ] Minimap title shows "Marin's room" (not raw id) inside each new bedroom
- [ ] Each NPC's sleep bracket in `npcs.json` points at their own bedroom

### V10.1 — NPC heart system + 44 deep cutscenes
- [ ] Talking to an NPC awards +1 heart point (cap 5/day per NPC)
- [ ] Giving an item to an NPC awards +5 points (cap 1 gift/day per NPC)
- [ ] Completing an NPC's quest awards +15 points (once per quest id)
- [ ] At 30 points (heart 4), Mio's `mio_h4` cutscene fires on next Lobby entry
- [ ] At 200 points (heart 10), `*_h10` cutscene is reachable
- [ ] `findCutsceneForRoom` reads `getNpcHeartLevel`, not the player friendships map

### V10.2 / V10.8b — Pet system
- [ ] 🐾 top-bar button opens the adoption panel
- [ ] Picking kitten/puppy/bunny saves to `lounge_pet_v1`
- [ ] On next scene boot, the chosen pet sprite renders behind the player
- [ ] Each species uses its own atlas (kitten=cat, puppy=puppy, bunny=bunny) — NOT just a tint
- [ ] "Feed today" disables until next UTC day; +1 affection per feed
- [ ] At affection 10: kitten gives +10% gift shells, puppy +5 max energy, bunny +5% walk speed (cache invalidated immediately)

### V10.3 — Marriage
- [ ] Marriage Pebble 💍 buyable in Mio's shop for 100 shells; stack count shown in panel
- [ ] Clicking NPC at heart 10 holding a pebble shows propose confirm
- [ ] Accepting consumes pebble + sets `lounge_marriage_v1` + fires hearts cutscene
- [ ] Spouse renders in Home room during 07:00–10:00 and 18:00–22:00 game time
- [ ] First Home visit per UTC day shows a greeting bubble

### V10.4 + V10.7 — Achievement album (51 unlocks)
- [ ] 🏆 button opens album grouped by 7 categories
- [ ] Unlock fires a golden top-center toast + +5/15/30/50 shells by tier
- [ ] All 51 achievements have a recordEvent emit site (verified via smoke test)

### V10.5 — Photo mode
- [ ] Equip 📷, click in canvas → saves a 240×160 PNG to `lounge_photos_v1`
- [ ] White flash overlay appears AFTER the snapshot (so captured frame is clean)
- [ ] 🖼️ button opens album; click thumbnail opens lightbox; ✕ deletes
- [ ] Cap is 25 photos; oldest evicted on overflow

### V10.6 — Friend activity notifications
- [ ] Friend onJoin → 'online' mail (24h throttle per friend)
- [ ] Friend in your Home → 'home_visit' mail (30min throttle)
- [ ] Friend drops letter → 'sent_letter' mail (30min throttle)
- [ ] Info panel toggle 🔔/🔕 suppresses new mail when off
- [ ] Throttle map prunes entries older than 48h

### V10.8c — Pet multiplayer broadcast
- [ ] WS `hi` includes `pet_species` + `pet_name`
- [ ] Server relays `pet_species`/`pet_name` in `join` + `snap`
- [ ] Peer with adopted pet renders the pet sprite behind their bear
- [ ] Peer pet destroyed on `leave` + on scene shutdown (no leaks)
- [ ] Requires `./scripts/deploy-blog-api.sh` to ship the server side

### V10.8d — Smoke test runner
- [ ] `node scripts/lounge/_dev-shot-v10-smoke.mjs` exits 0 with all 4 cases ✅
- [ ] Tests cover: heart-4 gate, marriage flow, V10.7 new achievements, friend-notif toggle

## Nook Living World — briefing card

- [ ] nook briefing card — shows latest world briefing once/day, × dismisses, reappears next day
- [ ] GET briefing/latest returns `{body:null}` → card stays hidden (no console errors)
- [ ] GET briefing/latest returns valid body → card appears at bottom-right with ☀️ title + body text
- [ ] Clicking × hides card and sets `localStorage['nook-briefing-seen']` to `data.day`
- [ ] Refreshing same day → card does not reappear (localStorage gate)
- [ ] On mobile (≤600px): card sits above 70px (clear touch strip)

## Nook Living World — lobby ambient residents (replaces ghosts)

- [ ] Lobby shows real animal avatar figures (bear/rabbit/cat/fox/etc body shapes — NOT humanoid silhouettes) ≈ online count (`/api/online/count` site), capped at 5
- [ ] Residents are slightly faded (alpha ~0.85, like transit NPCs), clearly read as "presence not interactive players"
- [ ] Residents have NO name labels (label-less is the visual cue distinguishing them from real interactive peers)
- [ ] Residents wander the floor region only (not on walls/furniture), non-interactive (no click/hover response)
- [ ] Count reconciles on ~45s poll — residents fade in/out as online count changes
- [ ] Only in `room_lobby`; other rooms unaffected; no console errors from the fetch
- [ ] Transit NPC crossing frequency scales with online count: busier (online ≈ 12) → crossings ~20-40s apart; quiet (online ≈ 0) → crossings ~90-180s apart

## Agent Office (room_office) — /nook?room=office

- [ ] `/nook?room=office`（或 `?room=room_office`）直接进入办公室房间；URL 参数生效
- [ ] 地板用 A01 像素地砖平铺无缝；顶墙有 A04 窗；A02 协作区地砖；角色可走动+撞墙+相机跟随
- [ ] lobby 里有一扇干净现代玻璃门，点击进 office；office 底部门走入/点击回 lobby（"→ Lobby" 提示）
- [ ] 家具按 FLOOR_PLAN：12 工位（桌+显示器+椅）、Boss L 桌+老板椅+双屏、白板+圆桌+会议椅、咖啡+水吧、机柜、沙发+边几+跑步机、绿植；左下软阴影、深度在熊之下
- [ ] 顶窗投下冷色光池 + 工位冷光晕 + 缓慢尘埃；reduced-motion 下尘埃消失、不卡顿
- [ ] 本地 agent 服务（tools/agent-office :4500）在跑时：★You 主 Agent 坐 Boss，subAgent 按 state 落工位/机房/茶水/休息区
- [ ] 每只 Bear 头顶气泡显示「在干嘛」（emoji + 细节，如 "🗄️ querying Supabase"）；fiction（社交/idle）气泡灰化
- [ ] 同 agent_type 的 sub 物种稳定（同一张脸）；主 Agent = 用户 avatar；species 正确渲染（frog/bird 等非 bear 回退）
- [ ] subAgent spawn → 入场占工位；SubagentStop → 离场（done/failed/cancelled 有别），无残留
- [ ] 连不上本地服务 → 3.5s 后 demo 态（主+2 sub 循环），无报错、无白屏
- [ ] 离开 office 房间正确 teardown（家具/agent/气泡/SSE 全销毁，无泄漏）；其它房间（lobby/gallery）不受影响

## Reading Stream (`/reading/`)

- [ ] GET `/reading/` 200，页面标题、description、canonical 和 Reading RSS alternate 正确
- [ ] 桌面宽度下封面为三列；中屏两列；手机单列且无横向溢出；列表图片请求构建期 WebP 派生图而非 R2 原图
- [ ] Source 与 Archive 筛选可组合，条目计数和空状态同步更新
- [ ] 卡片封面/标题进入站内 `/reading/<slug>/`，`原文 ↗` 使用新窗口打开外部来源
- [ ] 详情页展示完整 3:2 海报、来源/作者/时间；摘要和主题为空时不渲染空区块
- [ ] 详情页首屏与分享弹窗使用压缩图；原始 R2 图片只在点击“查看原图”后请求，lightbox 支持背景/关闭按钮/Escape 关闭
- [ ] 详情页分享按钮打开与运动页一致的封面弹窗，提供站内 permalink、复制、Threads、X 和系统分享
- [ ] 分享弹窗支持关闭按钮、背景点击和 Escape，关闭后恢复页面滚动与按钮焦点；中英文文案正确
- [ ] 相邻阅读导航顺序正确；sitemap 包含列表和所有公开详情 URL
- [ ] 每周邮件表单成功、重复订阅和错误状态均有可读反馈
- [ ] 暗色与亮色主题下封面、文字、边框和按钮均清晰可读，“查看原图”浮层标签保持高对比度
- [ ] `/en/reading/` 使用 `Title EN`、`Summary EN`、`Cover EN`；单字段缺失时独立回退中文
- [ ] 中英文详情页互设 `hreflang`，LangSwitch 保持相同 slug，sitemap 同时包含两种 URL
- [ ] 英文 RSS 使用英文标题/摘要/封面与 `/en/reading/<slug>/` permalink
- [ ] 单条阅读流封面 404 或无法探测尺寸时，RSS / 列表 / 详情 / 首页 / 周刊条目 / 分享弹窗省略该图并打印带条目标题和 URL 的构建警告；不可达 URL 不会进入 Astro 构建期图片优化队列，整站构建继续成功；完好封面仍输出构建期派生图
- [ ] 封面被跳过时，详情页不渲染海报图框、放大提示、尺寸说明和 lightbox；列表卡片、首页条、周刊条目和分享弹窗也不留下空白封面框，版面收拢
- [ ] 英文周报订阅使用英文模板和英文 Feed 地址
- [ ] Reading 周报按订阅者默认语言发送；邮件顶部可一键切换中英文，切换后同时影响月刊与 Reading 后续邮件
- [ ] 卡片进入、来源跳转、组合筛选、查看原图、分享渠道和语言切换分别产生 Reading Umami 事件，且不携带邮箱
- [ ] Notion `公开=true` 的记录可同步；缺少页面封面但存在可信 `Cover EN` 时使用英文封面回退
- [ ] 每次 Notion Reading 同步成功或失败都立即写入 Telegram 主通知队列，并包含同步统计或失败原因

### Shared site header

- [ ] Blog / Moment / Notes / Reading / Photos / Friends 及其详情页、中英文路由均通过 `SiteHeader.astro` 渲染统一导航，包含 Reading 入口
- [ ] 375 / 768 / 1280px 下字体、页边距、顶线和导航尺寸一致；移动菜单可展开所有入口，Escape 收起后焦点回到按钮
- [ ] 英文导航跳往对应 `/en/` 路由，Photos 保持 `/photos/`；嵌套页高亮所属栏目，无英文翻译的文章不生成错误语言入口
- [ ] 周刊归档/详情使用相同 header；博客日期、文章数、在线人数、运动详情返回入口仍保留

### Reading Weekly archive (`/reading/weekly/`)

- [ ] Reading 详情底部“更新/更早一条”卡片，中英文、375/768/1280px 下均使用完整 3:2 横向缩略图；图片高度随宽度缩放，不继承 240px 高度、不裁成竖条；长标题不造成横向溢出

- [ ] GET `/reading/weekly/`、`/reading/weekly/2026-w36/` 及对应 `/en/` 路由均返回 200，canonical 与中英 `hreflang` 正确
- [ ] Reading 列表页的 Weekly letter 区同时提供周刊归档入口与订阅管理入口，中英文目标正确
- [ ] 归档页区分周刊名称与本期主题，展示封面、推荐语和三条专题入口；不展示内部编辑流程
- [ ] 归档专题入口和单期目录能跳到对应章节；手机普通读卡使用小图，正文推荐语恢复全宽
- [ ] 主题切换按钮沿用全站位置，不覆盖 header 导航或语言切换；手机左右页边距一致
- [ ] 归档与单期页均可打开 Reading 订阅弹窗，Escape 关闭后焦点返回入口；不在 UI 测试中实际提交订阅
- [ ] 草稿期显示“编辑预览”，不得伪装成已刊发内容；没有明确人工确认时不进入正式发布状态
- [ ] 单期页完整显示期号、日期、编者手记、头条、3 个主题章节和 8 篇精选；逐条推荐语与每日摘要有明确视觉区分
- [ ] 周刊封面全部请求构建期 WebP 派生图，不直接把 R2 原图作为列表或正文图片加载
- [ ] 375 / 768 / 1280px 下归档页和单期页均无横向溢出；中文标题无单字孤行，按钮与链接键盘焦点清晰
- [ ] 周刊期次、条目与来源跳转携带 Reading Umami 事件，且事件属性不含邮箱或其他个人信息

## Homepage — Reading Stream

- [ ] 阅读流模块位于频道与四格之间，沿用全宽横向滑动卡片布局
- [ ] 桌面约展示 3 张 3:2 海报，移动端约展示 1.4 张且可横向滑动
- [ ] 最新条目显示 NEW；来源、日期、作者和标题来自 `reading_items`
- [ ] `查看全部`、`实时 RSS`、`订阅每周邮件`链接目标正确

## Shared Subscription Dialog

- [ ] `/reading/` 右上角按钮文案为“订阅”，打开统一弹窗且默认勾选“阅读流精选”
- [ ] `/blog/` 侧栏订阅按钮打开同一弹窗，默认勾选“博客文章”
- [ ] Newsletter tab 可复选博客文章与阅读流精选，未选择内容时阻止提交并显示提示
- [ ] Newsletter 提交携带统一邮箱身份及 `subscriptions: ['blog'|'reading']`
- [ ] RSS tab 提供博客文章、阅读流、沉浸式笔记三个 Feed；阅读流使用静态地址 `/reading/feed.xml`（英文 `/en/reading/feed.xml`），不暴露 API 域名
- [ ] “复制所选 Feed”只复制勾选地址；“导出 OPML”生成可导入文件
- [ ] Reading 订阅弹窗打开、成功/重复/失败、复制 Reading Feed 和导出含 Reading 的 OPML 分别产生 Umami 事件
- [ ] Reading-only 新订阅和已有订阅者新增 Reading 均写入 Telegram 通知队列；完全重复订阅不重复通知
- [ ] 弹窗支持关闭按钮、背景点击、Escape，并在关闭后恢复页面滚动
- [ ] 中英文页面文案正确；暗色与亮色模式均清晰
- [ ] 390px 手机视口中弹窗不溢出，内容可滚动且操作按钮易于点击

## 日常箱庭 Demo (`/diorama/rainy-marina-bay/`)

- [ ] No.16《雨里的滨海湾》的第三格被真实 3D 场景还原，含熊猫、Moflow、两辆自行车、公交站、海湾与远处金沙
- [ ] 可拖动旋转、缩放，按钮及键盘方向键 / +/- / 0 可操作，恢复视角有效
- [ ] 3 个场景编号与下方记忆选项同步选中状态和文案；所有操作可通过键盘访问
- [ ] 暂停冻结雨滴和涟漪；系统减少动态时默认冻结；雨声默认关闭，按钮可开启与关闭
- [ ] 展开原故事可查看真实四格、原文及原作链接；无 WebGL 时有说明且原故事仍可阅读
- [ ] 375 / 768 / 1280px 无横向溢出、中文裁切或控件遮挡，Canvas 随容器自适应
- [ ] 主角细化：熊猫眼斑贴合头部、弯曲手臂和脚掌在旋转后仍完整；Moflow 是连续水滴轮廓，爱心和手指不脱离身体
- [ ] 主角细化：放大后可辨识眼睛高光、熊猫口鼻与舌头、Moflow 微笑和抱心姿态；恢复视角与手机布局仍可用

### 独立毛绒角色模型 /diorama/characters/
- [ ] 一起坐坐 / 熊猫 / Moflow 切换正确，独立角色居中，模型不是静态图片
- [ ] 正面、侧面、背面均可查看；鼠标拖动、键盘旋转、缩放与复位有效
- [ ] 眼斑和肚皮毛色分区正确；毛发没有拉长到原点，侧背面无脱落五官或断裂手臂
- [ ] 375 / 768 / 1280px 布局和操作可用，下载链接指向实际独立 GLB 文件
- [ ] 前往箱庭再返回时模型能继续显示；无法启动 WebGL 时有文字说明且下载仍可用
- [ ] 第二版：低矮坐姿、立体双瓣口鼻、张嘴吐舌、Moflow 厚爱心与圆润抱心手掌，在正面和侧面均保持完整
- [ ] 第二版：加载和下载均指向 v2 GLB；毛发双面着色不产生明显反面灰斑，角色侧背面仍正确

- [ ] 第三版熊猫：小眼睛贴合眼斑，抬高的口鼻、舌根遮挡在正面/侧面都自然；Moflow 保持 v2，熊猫加载和下载使用 v3

- [ ] 箱庭暴雨细化：金沙三座弧形塔楼、悬挑船形天台、泳池与立面楼层可辨识；斜雨、屋檐流水和落地水花同时可见，屋檐内没有雨穿过主角
- [ ] 箱庭暴雨细化：暂停冻结雨线/水花/涟漪，继续后恢复；手机视口可操作，减少动态默认暂停

- [ ] 箱庭载入熊猫 v3 / Moflow v2 毛绒 GLB，角色坐在长椅上，正面与转动后不穿出屋顶/后墙；加载失败有说明，离开后到达的模型资源释放
- [ ] 细雨版雨线短而稀疏、屋檐水帘减弱，暂停/继续和减少动态仍控制全部雨效

## 日常箱庭收藏入口

- [x] ~~首页四格模块之后显示日常箱庭横向收藏架，最多八件；“查看全部”打开 `/diorama/`。~~ 2026-10-26 起首页入口已下线（`DioramaShelf` 组件保留，`/diorama/` 照常在线）。
- [ ] 中文博客 `/blog/` 不展示箱庭收藏架；个人主页入口明暗模式文字可读。
- [ ] `/diorama/` 显示真实收藏数、故事日期、地点、封面和原四格；只有一件时无虚构卡片或无效筛选。
- [ ] 列表和首页只加载静态封面，不请求角色 GLB 或启动 WebGL。
- [ ] 封面 / 标题 / “走进这一天”打开 `/diorama/rainy-marina-bay/`；详情返回全部箱庭，原四格仍可访问。
- [ ] `/comics/16/` 显示关联箱庭入口；没有关联箱庭的四格不显示此入口。
- [ ] 桌面、平板、375px 手机下入口、列表、详情、四格入口无横向溢出，标题不出现孤字断行，键盘焦点可见。
- [ ] 为新场景添加独立页面、真实封面和 `src/data/dioramas.ts` 条目后，首页最近八件及列表自动收录。

## 釜山生日夜海与入口调整

- [ ] 个人主页显示两件箱庭；中文博客页不再展示日常箱庭模块；收藏列表的返回链接指向个人主页。
- [ ] `/diorama/busan-birthday-sea/` 为真实3D：开放海面、红灯塔、防波堤、小渔船、三间暖灯夜市店铺、海鲜车；没有雨和金沙酒店。
- [ ] 熊猫v3与Moflowv2坐在码头边，主角面部不被记忆标记遮挡；近景可见鱼、蟹、贝壳、遮棚条纹、灯串和招牌。
- [ ] 海浪和小船轻轻运动；暂停后波浪、小船、灯塔光点和反光冻结；减少动态时默认冻结且继续按钮禁用。
- [ ] 海浪音效默认关闭，开启/关闭有正确状态和文案；音效明确为合成海浪。
- [ ] 三个记忆同步更新标题/正文；原故事与四格15正确，四格15回链到釜山，四格16仍回链滨海湾。
- [ ] 列表两列真实收藏，按故事日期排列；个人主页紧凑横向卡片；列表手机单列无溢出。
- [ ] 共享详情迁移后滨海湾仍正常加载，原先雨声/细雨/三段记忆不混入釜山内容。
- [ ] 可见浪峰：白色浪花随真实起伏海面向岸边推进，贴合水面，不穿进码头；小船随所在位置波高上下浮动，暂停后全部冻结。

### 首页箱庭紧凑横向入口
- [ ] 首页箱庭沿用四格标题栏和卡片宽度，单行横向排列；不出现长描述、标签或大幅 CTA。
- [ ] 375px 手机下可水平滑到第二件收藏，标题和日期清楚，无整页横向溢出；Tab 可聚焦并露出第二张卡片。
- [ ] 桌面与平板维持紧凑单行；封面/标题链接分别进入对应箱庭，查看全部进入收藏列表。
- [ ] 箱庭列表仍保留完整介绍；博客页无箱庭入口。

### 首页横向滚动条
- [ ] 阅读流、四格、箱庭、照片和运动横向列表使用透明轨道与细圆角灰色滑块，深色模式没有白底滚动条。
- [ ] 明暗模式切换后所有横向滚动条同步适配；悬停/键盘焦点时滑块仍清晰，内容布局不变。
- [ ] 手机/桌面可继续横向滑动或用方向键浏览后续卡片，整页不横向溢出；高对比模式保留系统滚动条颜色。

### 博客侧栏箱庭预览
- [ ] 中英文博客作者栏订阅框下显示釜山箱庭002，原盆栽 iframe 不再加载；模型有真实熊猫/Moflow、灯塔和夜市。
- [ ] 模型与标题整体可点击/按Enter进入釜山详情，Canvas不进入Tab顺序，页面滚轮不被模型接管。
- [ ] 默认静止，悬停/键盘聚焦时海浪播放，离开后冻结；减少动态保持静止，离开可见区暂停。
- [ ] 1200px以下隐藏并释放预览，手机初次打开不创建Canvas；桌面恢复后模型可重新加载。
- [ ] 加载时有封面提示，模型加载失败保留可用的封面/详情链接；原箱庭详情旋转/缩放/播放不变。

### 新箱庭：南部山脊与小区桑拿房
- [ ] `/diorama/southern-ridges-sky/` 加载真实模型：熊猫躺在木桥上、Moflow 在身上，林间松鼠和三只飞鸟可见；不会误载滨海湾雨景。
- [ ] `/diorama/hidden-sauna/` 加载木屋剖面、长凳、石炉热气、木桶、小灯和门口的 Moflow；不会误播放雨声或海浪声。
- [ ] 两个新详情页的三个记忆点、原四格展开/链接、缩放、重置和键盘控制正常；暂停冻结飞鸟/热气，减少动态效果设置优先。
- [ ] 375 / 768 / 1440 宽度下模型完整、中文标题无单字孤行、控制按钮可点、页面没有横向溢出。
- [ ] 个人主页横滑列表与箱庭收藏显示四件收藏及真实场景封面；第 8 / 17 话原漫画出现对应箱庭入口。
- [ ] 已有滨海湾、釜山详情与博客侧栏釜山预览保持原有构图和交互。

### 箱庭姿态与森林细化
- [ ] 仰望使用专门的仰卧熊猫与仰面 Moflow，手脚舒展、脸部无遮挡，身体贴合木桥与肚子；桑拿熊猫后靠、Moflow 抬手，旧场景保持原姿态。
- [ ] 森林木纹、细叶树冠、蕨叶与苔地在缩放后仍有细节，默认桌面/手机视角包含完整树冠和三只飞鸟，记忆点不遮脸。
- [ ] 更新后的两张收藏封面与详情一致；暂停和系统减少动态效果仍能冻结飞鸟及热气。

### Pokopia 风格箱庭试版
- [ ] 《仰望》与《桑拿房》的角色表面光滑、姿态各不相同，脸与爱心清晰；旧滨海湾/釜山及角色工作室保留毛绒材质。
- [ ] 森林呈现饱满树冠、厚草簇与分层草土地形，桑拿房呈现明亮木材、青绿地砖和圆润植物；375/768/1280 宽度默认视角中主体完整。
- [ ] 旋转、缩放、重置、记忆点、暂停和减少动态效果正常；角色加载失败仍可阅读原漫画；列表封面对应实际新场景。

### 《仰望》飞鸟动画
- [ ] 默认打开页面，三只鸟在树冠上方沿不同相位绕行，飞行方向与身体朝向一致，有明显扇翅与滑翔；手机上可辨认且完整一圈不飞出默认画面。
- [ ] 点击定格后鸟的位置和翅膀完全停止，继续后衔接原位置；减少动态效果启用时保持静止；树冠没有脱离鸟体的固定鸟影。

- [ ] `/diorama/hidden-sauna/`：炉石上有柔软半透明蒸汽，持续上升、散开、淡出；手机和桌面能看清，转动场景时不变成硬边平面，不遮挡人物表情。
- [ ] 桑拿蒸汽随「定格」立即停止并可继续；系统减少动态效果时保持静止。
## Homepage interactive bear

- [ ] Run the built preview, not just dev: `/previews/bear-home/` includes the homepage styles and has the same card/typography layout as `/`.
- [ ] `/previews/bear-home/`: compact desk bear aligns above the existing weather and reader row at 375px, 768px and 1280px; intro remains visible in the first screen.
- [ ] `/` renders the interactive desk bear by default and remains indexable; only `/previews/bear-home/` has noindex metadata and a base URL.
- [ ] Homepage and preview: light/dark themes show a transparent typing/look-up loop with stable desk, cup, laptop and plant; no white rectangle, duplicate poster or layout shift.
- [ ] Watch a full loop: both ears remain complete at maximum head tilt (especially frames 55–65); the motion mask never clips the head.
- [ ] No play/pause toolbar or activity menu appears at rest, on hover, on touch, or while keyboard focus is inside the bear. Head/cup/laptop targets retain visible keyboard focus and at least 44×44px hit areas.
- [ ] Scrolling the bear out of view and switching to a background tab stop playback; returning resumes without a jump.
- [ ] Reduced motion starts still; head/cup/laptop interactions select still poses without starting playback. A live preference change to reduce resets the still.
- [ ] Failed atlas loading and disabled JavaScript retain the transparent poster, with no inert pause button.

### Homepage bear daily activities V2

- [ ] Homepage and preview automatically alternates daily activities; the book enters before reading and is put away before changing activity. No activity chooser is rendered.
- [ ] Typing finishes its current gesture at the next neutral checkpoint before switching; rapidly repeated choices keep only the latest pending action.
- [ ] Clicking the head pats an awake bear; clicking a sleeping bear plays waking. Clicking the mug plays one sip and returns to the selected activity; the laptop returns to typing.
- [ ] Inspect all five poses at desktop/mobile widths in both themes: complete ears/paws, one moving mug, stable laptop/plant/table, no white matte or horizontal overflow.
- [ ] Tab/Enter/Space activate the four scene hotspots; hover has no dashed button outline; keyboard focus remains visible; all targets are at least 44px.
- [ ] Under reduced motion interactions display static poses; offscreen playback stops. No explicit animation controls remain.
- [ ] Automatic changes wait 45–90 seconds of visible playback; Singapore 23:00–07:00 prefers sleep. Head/cup/laptop interactions reset the timer without permanently disabling the routine.
- [ ] Clicking the cup once requests a sip without a second activation. Head/cup/laptop interactions show no caption or native title tooltip; the hidden live region remains available to screen readers.
- [ ] An unavailable activity atlas leaves the current bear usable and announces retry feedback only to screen readers; other actions still work. Initial atlas failure or disabled JavaScript retains the poster.
- [ ] New atlases load on demand with a bounded cache; browser requests contain no generation token or video API call; the production homepage uses the same assets as the preview.

### Homepage bear second batch

- [ ] Listening is part of the daytime routine: headphones enter, the listening loop holds, and headphones are put away before watering/petting/another activity. No music actually autoplays.
- [ ] A daytime stretch plays once and returns to the selected activity; the night routine retains its sleep bias.
- [ ] One click/Enter/Space on the plant requests watering and returns to the previous activity. At 200px stage width its 44px target does not overlap the laptop target.
- [ ] Three head activations within five seconds trigger one shy reaction; further head activations are ignored for eight seconds. Spaced activations keep ordinary petting; waking resets the streak.
- [ ] New actions remain static under reduced motion and never show visible captions, titles, controls or a menu.
- [ ] Watch all new clips: headphones and both ears fit, stretching paws fit, watering leaves exactly one drinking mug and a separate can, and no generated floating hearts survive in the shy clip.
- [ ] All new poses remain transparent and compact in light/dark at desktop/tablet/mobile sizes; the existing desk, laptop and plant remain aligned.

### Singapore bear life

- [ ] At375/768/1280px, light/dark and reduced motion, the lamp base rests on the desk; switching the lamp and clicking the mug remain separate interactions. Drinking and returning the cup do not move the lamp or reveal a gap under its base.

- [ ] On first load, Singapore 07–11 holds coffee, 11–14 works, 14–18 reads, 18–23 reads quietly, 23–07 sleeps; visitor timezone does not change this schedule.
- [ ] A fresh rainy/thunder observation from the existing weather badge shows rain inside the window and selects indoor reading by day; night retains sleep. After 45 minutes or on malformed/missing data, it returns to the time routine. No timestamp-less localStorage weather drives the bear.
- [ ] At 19–07 the lamp lights automatically in either site theme; one click/Enter/Space toggles only the scene lamp. Offscreen/background/reduced-motion pause rain and authored motion.
- [ ] A recent article leaves an envelope on the low stool; one activation opens an article preview with an explicit link to the exact article. A recent travel upload leaves a camera; the arrival animation plays once then resumes daily life, and clicking the camera previews that photo before an explicit link opens it.
- [ ] Only non-Singapore places or explicit travel tags qualify; missing location is not guessed. New photo firstSyncedAt persists after binary replacements and metadata refresh.
- [ ] Content older than 14 days, future dates, and snapshots older than seven days remove associated props. Ordinary routine remains usable; old travel photos do not imply a current trip.
- [ ] Clicking the held book opens a dated reading excerpt with an explicit link to /reading/. All scene targets are at least 44px and do not overlap at 200px stage width; keyboard focus remains visible and there are no visible labels, tooltips, menus or playback controls.
- [ ] All 136px atlases draw unchanged at y=24 inside the 160px canvas; umbrella atlas uses full height. Both ears, canopy and paws fit; desk/laptop/plant remain aligned without image stretching.
- [ ] Validate morning, afternoon, rain, evening lamp, sleep and travel in light/dark at 375/768/1280; first-screen intro remains readable, with no white matte, hard glow rectangle, floating props or horizontal overflow.

### Homepage bear window, previews and garden V6

- [ ] Production preview at 375/768/1280: morning, indoor rain and night retain complete bear ears and transparent desk layers; window remains visible behind the desk. Rain stays inside the glass.
- [ ] Clicking the window closes/reopens its curtain; Space does the same with visible keyboard focus. Existing desk atlases remain unchanged.
- [ ] Letter, camera and held book open readable native content previews on the first click without changing the URL. Real title/date/excerpt/photo are shown; historical book excerpts are not presented as current activity.
- [ ] Escape, outside click and repeated trigger click close the preview; focus returns to a visible trigger. Open previews pause the owning bear. At all three widths and both themes, panels stay inside the viewport with no clipped CJK text.
- [ ] Camera freshness fixture changes only the publication timestamp for testing; production retains existing fresh-travel rules and loads preview photos only after activation.
- [ ] Footer scene occupies at most 340×240 CSS pixels, or 300×212 on mobile. Text and subscription form remain real responsive DOM beside/above the scene.
- [ ] Footer atlas is deferred until near the viewport. Watch reading/page/blink motion, click the bear to wave, and watch it return to reading. No visible playback/menu controls.
- [ ] Footer book opens the excerpt; mailbox expands the existing subscription form and focuses email. Opening the form never sends a request; verify explicit submit using an intercepted test response, not a real subscription.
- [ ] Offscreen/background/popup pauses the footer; reduced motion retains a still scene and functional book/mailbox. Failed animation loading retains the poster and functional content controls.

### Bear content preview polish V7

- [ ] Letter uses thin paper edges, a quiet sage envelope layer, readable title/excerpt and a separated signature/footer; ornament never covers text or links.
- [ ] Photo shows the full real image within its print, with compact camera/caption/date; initial activation still lazy-loads the image.
- [ ] Book uses a generous quote page on desktop and a single reading column at <=480px; title/author/date remain readable at320/375/768/1280, with no orphaned final character or page overflow.
- [ ] All three previews and footer book work in light/dark, with44px close targets, visible keyboard focus, first-click activation, repeated/outside/Escape dismissal and paused owner motion.
- [ ] Opening paper/page motion settles without shifting layout; reduced motion is immediate. Short viewports scroll inside the panel with reachable close and content links.

- [ ] Letter footer uses one small plain Airing signature aligned with the reading link, with no duplicate pixel a badge; inspect both themes at375/768/1280 and320px.

### V9 窗边访客与信箱（本地预览）
- [ ] 新鲜晴/阴天气、白天、窗帘开启且首屏可见时，停留20–40秒可遇见小鸟；点击仅歪头/跳动，无字幕、导航或声音。
- [ ] 窗帘关闭、进入夜晚、天气过期/下雨、打开预览弹层时，小鸟取消；顶部与页尾不同时出现，冷却时间共享。
- [ ] 首次等待期间滚离顶部再回来，已等待时间保留；切换标签页时等待/访问暂停，回来继续，不因后台错过小鸟。已出现的小鸟滚离视窗则离开，允许它之后到页尾。
- [ ] 本地场景演示注入 data-bird-preview 时约3秒出现；正常页面仍为20–40秒，不从网址参数开启快速模式。
- [ ] 减少动态模式不自动出现小鸟；窗帘、书摘、订阅仍可通过键盘操作。
- [ ] 关帘只使桌边收暗，台灯开启仍保留暖光；网站主题不变。
- [ ] 晴天云朵与雨天溅水仅在窗玻璃内；有效雨停后余滴12秒，暂停恢复正确，过期天气清除余滴。
- [ ] 页尾信箱与订阅展开状态同步；开箱不发送请求；提交等待、失败保留输入、重试成功投信及小熊回应均正确。
- [ ] 375/768/1280明暗视图无新增溢出，鸟脚接触窗台/树枝，按钮有44px点击区域及可见键盘焦点。
- [ ] 后续美术确认后的H3专项：小鸟啄玻璃后，小熊等待当前动作安全结束再抬头，用户主动交互优先，结束后回原活动。（当前预览未接入此动作）
- [ ] 同浏览器连续两个新加坡日期访问，第二天等待10–20秒；同日刷新保留，间隔一天恢复普通20–40秒；存储不可用不影响小鸟正常出现。

### 首页日常箱庭 i18n
- [ ] 英语浏览器首次访问、EN/CN反复切换与刷新保留偏好时，模块标题、查看全部、四个场景标题、图片alt和读屏名称同步翻译，无中文或翻译键残留。
- [ ] 375/768/1280宽度英文标题自然换行、日期整齐，横向滚动能访问全部卡片；原有图片和场景链接正常。

### Blog cover → article transition
- [ ] Chinese/English blog: click featured, small, popular and list cards; only that card's cover/title morph into the corresponding article, without stats/captions inside the moving cover.
- [ ] Back/Forward twice: restore original card, scroll and Latest/Top ordering, including after scrolling far into an article and after a history entry reload.
- [ ] 375/768/1280px, light/dark: no image distortion, title clipping, blank cover or persistent transition overlay. Capture intermediate animation and final state.
- [ ] Keyboard Enter and modified/new-tab clicks preserve native navigation; direct article, no-cover article and unrelated routes remain usable.
- [ ] Reduced motion, unsupported API, missing image and interrupted navigation: content/navigation remain available, no stuck hidden elements or stale snapshot names.
# Playbook interactive animation showcases

- [ ] `/playbook/living-scenes/` and `/playbook/reading-companion/`, plus `/en/` equivalents: verify 375/768/1280px, both themes, no horizontal page overflow, readable captions/recipes, working language and sibling links.
- [ ] Desk: morning/work/afternoon/rain/night change simulated context only; all 12 clips advance, safe transitions preserve art; head/mug/plant/lamp/curtain operate; pause/resume and reduced-motion stills work; real letter/photo/book previews close with Escape and restore focus.
- [ ] Window/garden bird: demo daytime uses shortened initial wait, night/rain/closed curtain cancel it; normal homepage retains real weather/time and normal scheduling.
- [ ] Footer: greet returns to reading, book preview works, mailbox opens the explicitly local rehearsal; successful demo shows a letter and greeting with zero subscription requests; pause/offscreen/hidden-tab and reduced-motion behavior verified.
- [ ] Panda: pointer circle and native direction slider select real frames, 53↔0 wraps naturally, frame inspection and pause work; touch and keyboard work, including when the stage has scrolled offscreen; reduced motion selects stills without pointer autoplay.
- [ ] Block atlas requests and disable JS: original posters/readable notes remain; no missing canvas hides the only fallback. Production article widget dismissal and narrow-screen policy stay unchanged. Theme button remains keyboard accessible while scrolled.

### Playbook workshop homepage
- [ ] ZH/EN375/768/1280 light/dark: whole room and both clear directory entries; no title/actor/label clipping.
- [ ] Mouse/raycast and native labels select both exhibits, camera approaches with interruptible motion; directory hover/focus highlights matching station; Escape/overview restores full view.
- [ ] Direct links reach same-language exhibit and breadcrumb returns to homepage; returning retains selection, including browser Back.
- [ ] Bird hop and curtains respond; pause/resume, hidden-tab/offscreen sleep, reduced-motion stills and phone scrolling/taps work.
- [ ] NoJS, WebGL/context loss, atlas or module failure: real room poster and native directory links remain available; no invisible focus trap.
- [ ] Workshop theme control stays beside header navigation and never overlaps exhibit entry links in selected phone states (390px touch); header links remain separate tap targets.

### Homepage bear analytics
- [ ] Real homepage only: header/footer50% visible for1s each emit one view; scroll away/hidden tab before1s cancels; scrolling back after exposure does not duplicate.
- [ ] Pointer/touch/keyboard interactions emit first engage once and each click with correct object; fast click orders view→engage→click; synthetic clicks and automatic responses emit no clicks.
- [ ] Header head/mug/laptop/plant/lamp/book/letter/camera/window/bird and footer bear/book/mailbox/bird map correctly; previews and subscription remain usable.
- [ ] Playbook, scene/preview queries, local/Tailscale do not emit bear events; tracker delayed/blocked/failed does not break controls or create duplicate counters. QA requests intercepted, not sent to business-event metrics.

### Reading book orientation
- [ ] Watch the complete reading entry, held page-turn loop and exit to typing/sip: green outer covers face the viewer throughout; inner pages never become an outward-facing spread; the book is fully put away before the next action.
- [ ] At 375/768/1280px and both themes, tap the visible green cover to open its preview, dismiss it, and tap the laptop/mug to switch action. Reduced motion keeps a correctly oriented still; the desk, lamp and other props remain aligned.

## Published photo motion and lost-page bear

- [ ] /photos/: compact camera-bear entry beside heading, unchanged grid at 375/768/1280 in light/dark; open, develop, flip, real photo link, close/Escape/outside click and focus return.
- [ ] Darkroom reduced motion shows still; failed photo can be retried; photographer has clean alpha across all frames.
- [ ] /blog/ and /en/blog/: monthly-36 sky moves on hover/focus or one touch dwell; original architecture and labels stay still; offscreen/reduced/failure preserve still.
- [ ] Cover click and Back retain original article transition/scroll; native modified clicks work.
- [ ] Unknown path returns HTTP404 with map bear; /en/404/ has complete English UI; locale/home/archive links work without waiting for animation and without JS.
- [ ] Lost bear plays once on arrival, click replays, reduced/failure stays poster, offscreen/hidden pause, no clipped ears/map/hands or white fringe.
- [ ] No article-picker component, trigger, route or public assets remain. Old picker preview resolves to 404.
- [ ] Normal photo/blog pages indexable; error pages and retained review aliases noindex.

## Four bear story acceptance previews

- [ ] `/previews/bear-stories/` and its English counterpart link all four complete stories; all preview routes are noindex and existing production pages remain unchanged.
- [ ] Wind: window activation starts the gust; paperweight help, window close, and no-input recovery have distinct complete outcomes; repeated taps do not stack actions or leave papers/cup suspended.
- [ ] Suitcase: clasp opens the miniature world, real photo hotspots and album links work, close restores the complete suitcase; keyboard and touch can finish the same flow.
- [ ] Workshop: both real project objects select their correct exhibit, the bear completes the test/repair reaction, selection never redirects automatically, and links stay available if media fails.
- [ ] Shared garden: watering succeeds only after the preview service accepts it; the same visitor/day cannot add water twice; two independent browsers observe the same persisted garden; preview growth controls are visibly separated from shared state.
- [ ] All stories: Chinese and English at 375/768/1280px in light/dark, clean matte and complete action boundaries, 44px separated hotspots, visible keyboard focus, no audio/playback toolbars or scene instruction bubbles.
- [ ] Reduced motion keeps complete stills and usable choices; failed media keeps real content links; offscreen/background pauses without skipped catch-up or frozen controls.
- [ ] Preview garden restart preserves state, malformed/cross-origin writes fail, API unavailability does not simulate a successful communal action.
- [ ] Idea 9 / DIY postcard guestbook stays deferred until Airing accepts the four previews.


### 小熊故事第二轮修订（预览）
- [ ] 四个场景在深浅色下检查整段动作，轮廓无灰白底污染；奶油色口鼻、书页、雪山与水花高光保留。
- [ ] 书桌风波的花盆全程不被误抠；窗帘与窗扇关系以第三轮修订的室内开窗设计验收。
- [ ] 首页融合后保留原窗帘、台灯、电脑交互（尚未接入：新镜头与旧片硬裁均未通过质量检查，本轮保持独立三分支预览；不得标记此项通过）。
- [ ] 工坊中央桌面锚点固定，角色保留表演但没有镜头校正造成的抖动。
- [ ] 花园复用一个 BearGardenFooter，点信箱展开同一订阅区；预览链接不发送订阅请求。
- [ ] 生产首页默认仍显示原读书页尾和订阅表单，预览替换场景不影响默认插槽。
- [ ] 花园匿名每日浇水、跨浏览器共享、静帧验收、断网与减少动态效果仍可用；测试不重置共享验收数据。

### 小熊故事第三轮：首页中的完整场景

- [ ] `/previews/bear-home/` 复用真实首页；375/768/1280 深浅色下，风波和日常两种场景的天气、在线信息及卡片位置与原首页一致，无新增横向溢出。
- [ ] 一次访问按 10% 风波、90% 原日常抽选；滚动、切主题、切语言和刷新不重新抽选，30 分钟无访问后可再抽选。`?bear=wind|daily` 只用于预览，不覆盖保存的选择。
- [ ] DOM 中只有一种活动头部场景，未选中的场景不请求动画图片。存储不可用仍显示一种场景；无 JS 时显示原日常海报。
- [ ] 新窗仅留左侧窗帘；窗扇从固定右门轴向室内打开，始终位于窗框内，关窗三分支完整，手、纸张、花盆不被窗层覆盖。检查暗色 1×/3× 全时序。
- [ ] 工坊第一次进入可视区域自动完整演示一次；点小熊或项目可重播，快速连点和加载中点击不重置/叠加；离屏返回不自动再演一次。
- [ ] 工坊减少动态模式不下载 atlas，项目链接仍可用；资源失败保留静帧和重试入口。真实离屏暂停无补帧跳跃；隐藏页面的模拟事件检查须与真实切标签检查分别记录。
- [ ] 页尾仅有一只小熊、一棵原树和原长凳；平时继续原读书动画，点水壶合书起身、浇水、回座读书，人物接缝、道具落点和暗色边缘自然。
- [ ] 读书、摸头、信箱继续可用，书摘关闭后恢复原活动；信箱只展开/聚焦同一订阅区，测试不实际发送订阅。
- [ ] 花园有显式 preview 才连接预览共享服务；真实首页默认不下载新照料动画、不发预览 API 请求。共享验收数据库不重置，所有自动写入测试使用隔离实例。
- [ ] 全首页 EN/CN 切换后，新场景状态、可访问名称和操作反馈同步切换；触屏、键盘、减少动态和动画加载失败可完成操作。
- [ ] 强制 `bear=wind` 时，页尾书摘和小鸟仍正常注册；书摘可打开、暂停照料动作，关闭后恢复。未挂载的日常模板不得吞掉共享组件脚本。
- [ ] 646px 宽的完整首页页尾采用上下布局；英中文标题和订阅链接不被挤成逐词窄列。

- [ ] Wind homepage retains exactly one original keepsake table at the same position as daily mode at 375/768/1280px. Letter opens the existing preview without navigation; Escape returns focus; scene pauses while the preview is open. Photo freshness and expired snapshot rules match daily mode; the table itself remains.
- [ ] No-JavaScript homepage fallback stays inside the reserved header and does not overlap the intro card.
- [ ] 花园照料 150 帧在深浅底逐帧复查：长凳缝隙无白线，小熊弯腰取书时左侧轮廓完整；奶油色口鼻、书页和蓝色水花不被去白边处理误删，水壶和花盆边缘透明。
- [ ] 书桌风波：无操作、压纸、关窗三个结局结束后继续安静待机，保留各自道具/窗户结果，不再永久定格或自动重播整场风波；循环不倒放翻页/叹气。滚离、后台、打开下方信件时暂停并原位恢复，减少动态效果与素材失败仍使用静态图；待机期间仍可点击道具或开窗触发下一次互动。

### Bear stories production rollout

- [ ] 首页新访问随机数0.099进入风波，0.1及以上进入日常；30分钟内刷新沿用选择，强制预览不污染保存的访问。
- [ ] 正式首页花园只请求https://chat.ursb.me/api/garden；预览仍请求4410独立存储。匿名Cookie、每天一次、重复点击不增加次数、离线反馈真实。
- [ ] 正式旅行箱、实验工坊、故事目录及中英切换链接可访问；从Photos/Playbook进入，无验收控制和noindex标记。

## Editorial footer performances

### Year retrieval, shared tree lamps, later-note preview (September 23)

- [ ] Blog CN/EN: opening any year immediately displays that year's actual article links and a small year bookmark. Recent years retrieve from the upper shelf; older years retrieve from the lower shelf. Switching years puts the old book back before taking the requested book; quick changes coalesce to the last selection.
- [ ] Cart arrival or an in-flight retrieve finishes at 3x after a new year request, then returns to normal speed. No poster flash, unbounded queue or random mishap interrupts a selected year. Closing the year returns the book. Reduced motion, hidden-tab resume, failed action and failed rest preserve usable archive navigation.
- [ ] Tree lamps remain part of the single original reading/garden footer. Six 44px lamp targets avoid the bird, bear, book, mailbox and plant controls. H3 closes the book, pulls the switch, and returns to the original reading scene; watering and lighting cannot overwrite each other.
- [ ] Shared lights use server Singapore time, 18:00–06:00. Two isolated visitors see the same lights; duplicate/concurrent requests count once per visitor/night, occupied lamps do not use a contribution, six is the cap, midnight retains the same night and dawn clears state. API failure never displays a new successful light.
- [ ] Preview SQLite and simulated clock remain isolated from production; production uses only the Supabase RPC and signed cookies, rejecting unauthorized origins and forged sessions. No production migration is applied during acceptance.
- [ ] Later-note preview: original title/date/excerpt remain intact. The paper tab starts closed; click/Enter/Space unfolds inline, collapse/Escape restores focus. CN/EN, 375/768/1280px, both themes, reduced motion and no-JS retain readable content. Fictional addendum copy never becomes published author content.
- [ ] New H3 assets: inspect full motion and seams on dark/light, no matte halos, hollow cream ears, clipped paws, shifting shelves/bench, duplicate books or abrupt background replacement. No audio, visible playback controls or extra footer scene.

- [ ] `/blog/` and `/en/blog/`: compact archive bookcart plays arrival once near viewport; each year opens real articles, translated titles/links and CN fallback labels are correct. Personal homepage garden is unchanged.
- [ ] Cart click cycles bookmark / bird / stubborn book / reversed book; no simultaneous actions. At most one automatic mishap per session after 18–35 cumulative visible idle seconds, with 25% eligibility; tab/scroll pauses do not reset waiting.
- [ ] H3 performances preserve full bodies and props, clean transparent edges across all phases on dark/light, opaque cream/white interiors, and natural quiet rest after each action. No freeze on an accidental tail pose, clipping, camera zoom or poster flash.
- [ ] Article desktop panda moves from its existing floating position into the coda once; only one panda is visible. Scrolling away restores the floating companion; dismissal survives. Mobile uses a compact inline panda with replay.
- [ ] Prev/next previews show real cover, excerpt, date and reading time; pointer hover, first-click pin, touch disclosure, Enter, Escape, outside close and actual navigation work. Missing/failed covers keep readable content.
- [ ] Subscription validates email, prevents duplicate pending requests, retains input on errors, distinguishes already subscribed, and plays the H3 paper-slip action only after confirmed new subscription. QA intercepts requests and creates no real subscribers.
- [ ] All new surfaces work in CN/EN at 375/768/1280px, light/dark, visible focus and 44px controls; no horizontal overflow. Reduced motion skips atlases and travel; media failures retain usable content and posters.
- [ ] Actors pause offscreen/in hidden tabs without skipping elapsed frames; replay can interrupt resting loops but not an active performance; atlas caching stays bounded. Preview routes are noindex and their explicit action controls never appear on production placements.

### Editorial footer revision 2
- [x] CN/EN article hero automatically plays existing H3 cover while visible; offscreen/hidden resumes, reduced-motion/Save-Data/error retain still; one view-transition target and card→article→Back work.
- [x] Subscription has no extra outside rule; compact receiving letter fits 375/768/1280 light/dark; visible counter runs new H3 idle without submitting.
- [x] Email validation/single-flight/duplicate/error preserve correct copy; only confirmed new subscription interrupts idle for H3 receipt, then returns to a moving rest. RSS and no-JS remain usable.
- [x] Next/previous links use compact rows, optional cover, disclosure via mouse/touch/keyboard and Escape/outside dismissal; no stacked borders; coda whitespace reduced.


### Article ending · accepted direction C (2026-09-19)
- [ ] Real like control remains centered and prominent above the ending; counts, visitors and feedback still work.
- [ ] Desktop: next story with real cover/title/excerpt and a compact subscription sidebar. Mobile: story then inline email row; no overflow in CN/EN or light/dark.
- [ ] Next story is the older neighbor, falling back to newer; a second neighbor remains a quiet link; missing/failed covers leave readable text; no neighbors still allows subscription.
- [ ] Direction C replaces the previous hover/disclosure preview; native story links support keyboard navigation.
- [ ] H3 bear idles when visible, pauses offscreen, celebrates only confirmed-new subscription; invalid/pending/error/already states remain functional. Reduced motion and asset failure retain a usable poster.

### Small delights production rollout (September 24)
- [ ] Blog CN/EN year selection retrieves the correct shelf; article links remain immediately usable.
- [ ] Homepage six tree lamps use production API and real Singapore 18:00–06:00; browser contributions persist, duplicate clicks cannot add a second lamp.
- [ ] Missing `laterNote` leaves existing article content and publication date unchanged. Valid author-supplied date/title/paragraphs render the approved paper tab in CN/EN; invalid/empty metadata fails validation.
- [ ] `/previews/later-note/` remains noindex and explicitly fictional; sample text is absent from real articles.

### SEO / GEO metadata and crawlable English (September 24)
- [ ] HTTP and the old GitHub Pages hostname redirect to the matching `https://ursb.me/` path. `www` has a valid hostname certificate before its HTTPS redirect is considered repaired.
- [ ] Every immersive article builds Chinese and English static HTML with localized title/description/OG metadata, one self-canonical, reciprocal hreflang, and Article JSON-LD with author, image, publication date and real modification date. All social images exist in the build.
- [ ] Direct `/en/immersive/<slug>/` remains English after initialization regardless of saved/browser language; language controls use real locale URLs and preserve the section hash. Old `?lang=en` and `?lang=zh` links retain their section on arrival.
- [ ] Both immersive variants remain readable without JavaScript. Existing diagrams, interactions, comments and theme controls still work; English notes cards, prose links and RSS target English immersive URLs.
- [ ] Sitemap lists final trailing-slash URLs, reciprocal existing translations, real published content timestamps, and no search, draft or preview URLs. Every listed local path resolves in the build.
- [ ] Home and Chinese/English blog, notes, archive, friends, moments and tag pages have their own descriptions. Search pages explicitly opt out of indexing. Metadata changes preserve current layout at desktop and mobile sizes.

### Like reception (September 25)
- [ ] Original like capsule dimensions and prominence remain intact. Pointer and keyboard press give a small compression/rebound; only confirmed new likes trigger heart pop, six glints, count lift and rose wash. Unlike, error and hydration never celebrate.
- [ ] H3 reception takes about 6.2–6.4 seconds, with the heart leaving the icon and reaching the authored receiving pose within one second of playback. Inspect catch, hug and complete return in CN/EN at 375/768/1280px and light/dark.
- [ ] Button decorations clean up after completion, unlike, hidden tab, reduced motion and navigation. Panda still uses the existing visible recipient, once per page; dismissal and offscreen/mobile rules remain intact. No extra pet, audio or production controls.

### AI 周刊独立试刊 V3：深入专栏与小熊 IP

- [x] Chrome 375 / 768 / 1280px 打开 `http://100.93.37.97:4387/`，16 篇正文、中文标题与图表完整可读，无横向溢出；两字重中文子集无缺字。
- [x] 四主题导航、全部 16 个目录入口、返回目录与回到报头正确跳转；目录和 16 处来源可用 Enter 展开、收起，焦点清晰。
- [x] 与 `output/ai-weekly/feed-week.json` 逐项核对：16 篇独立专栏、55 个小节均有来源，SynCraft 与 QA 保留，ART 两篇各有角度。
- [x] Jev 解释原语、概率校准、执行控制和四种应用；比较表、动画交付图及科研漏斗有口径和局限，不把厂商/作者报告当作本刊实测。
- [x] 三张主题插画沿用首页小熊身份，有 alt 和概念插画标注；真实信息仍用 HTML 文本/表格，手机正常重排。
- [x] 单文件 `ai-weekly-01.html` 在只有一个 HTML 的临时目录实际打开，正文、字体、图片、来源展开与导航正常；无相对资源依赖。
- [x] 三断点完整截图、全部来源展开和两路独立审核通过；证据见 `output/ai-weekly/qa/v3/`。

### AI 周刊独立试刊 V4：原文图像与阅读高亮

- [x] 原 16 篇、55 个小节全部保留；15 张原文／一手资料图像分别有中文读图说明、署名、出处与完整像素尺寸。
- [x] 三断点逐篇检查 48 处局部高亮与 16 处结论、数字、步骤、示例等重点表达；48 处背景实际为 `rgb(239, 224, 167)`，兼容 Cubox 的全局 mark 覆盖。
- [x] 点击全部 15 个图片按钮可打开真实原图；原尺寸可滚动，适应窗口不裁图，Esc／关闭退出并把焦点归还原按钮。
- [x] 375 / 768 / 1280px 全篇无横向溢出；手机全部 16 处来源展开后仍完整，中文两字重子集覆盖 1,064 字，无缺字。
- [x] 隔离单文件目录中实际验证 18 张内嵌图全部加载、48 处高亮可见、目录和来源正常、原图查看器工作；没有产品相对资源依赖。
- [x] 独立目录重新生成 `index.html`、`ai-weekly-01.html`、`longform.json`，与交付逐字节相同。
- [x] 最终两路独立审核通过当前高亮修正版本；完整截图与记录见 `output/ai-weekly/qa/v4/`。

### AI 趋势周刊独立试刊 V5：封面与刊物信息

- [x] 375 / 768 / 1280px 查看完整封面、编辑栏、主题目录及正文，无中文裁切和页面横向溢出。
- [x] 正式刊名、001 期号、09.21—09.27 周范围、09.26 素材截止与本周进行中提示均可读；编辑 Airing 链接到个人主页。
- [x] 顶部目录、封面两条导读、四主题目录与完整 16 篇目录正确跳转；目录展开/收起标签对应实际状态。
- [x] 16 篇、55 小节、48 处高亮、15 张原文图和三张主题插画完整保留；新增封面图带 alt 和 AI 概念插画标注。
- [x] 单文件内嵌全部 19 张图、字体、样式和查看器；源码包可隔离重建，当前两路独立视觉验收通过。证据见 `output/ai-weekly/qa/v5/`。

### AI 趋势周刊 V6（独立预览原型，2026-09-26）
- [x] 1280 / 768 / 375px：原图自然比例，通栏、旁注、伴读、分镜绕排、手机对照均不裁切或横向溢出。
- [x] 全部 16 篇、55 小节、48 处高亮、15 张原图保留；逐一打开原图，宽图可切原尺寸并滚动。
- [x] 顶部与期末分享入口；封面 PNG 与下载一致；链接为 Tailscale 预览且说明访问要求。
- [x] 复制成功反馈，拒绝时选中链接并显示手动复制；系统分享取消安静返回、失败可见提示（隔离浏览器模拟）。
- [x] 分享 Esc、关闭按钮、背景关闭、焦点返回；Tab / Shift+Tab 在首尾控件间循环。
- [x] 单文件内嵌封面与下载数据，打开分享并成功保存 PNG；社交编辑页仅核对 URL，不发布。

### AI 趋势周刊 V7：阅读流书架与归档入口

- [x] 阅读流标题下、每日收藏上方显示真实第 001 期封面、期号、日期、导读和翻刊入口；「全部周刊」打开归档。
- [x] 中英文入口与归档在 375 / 768 / 1280px、明暗主题下完整显示，封面保持比例，无页面横向溢出。
- [x] 归档按年份陈列已确认期刊，编辑 Airing 链接到个人主页，四个主题可直接定位本期对应章节。
- [x] 键盘 Tab 聚焦封面有清晰边框，Enter 翻刊；详情返回书架、归档返回阅读流正常。
- [x] 来源和月份筛选组合生效：GitHub 为 6 条，月份叠加仍为 6 条，恢复全部为 100 条，书架不参与筛选。
- [x] 正式路由 `/reading/weekly/001/` 的正文与已确认 V6 逐字节一致，16 篇完整保留；本地静态图片和字体资源无缺失。
- [x] 分享链接跟随当前站点与本期路径，Tailscale 预览有对应提示，保存封面和社交分享入口保留。
- [x] 完整 Astro / Pagefind 构建成功；阅读模块相关测试 5/5，新增目录数据严格 TypeScript 检查通过。证据见 `output/ai-weekly/qa/v7/`。
- [x] 最终两路独立视觉复核 PASS，24 张当前截图与 14 个源文件指纹匹配；中文标题词组完整，平板目录数字不被主题按钮遮挡。
- [x] 周刊更新时间文案：阅读流书架与周刊列表均加粗「每周一更新」，英文同步；375 / 768 / 1280px 明暗主题无遮挡或溢出，构建及两路复核通过（`output/ai-weekly/qa/monday-copy/`）。

### AI 趋势周刊 V8：分批阅读、完整英文版与周刊订阅

- [x] 阅读流首批仅显示 12 条，隐藏图片在首次访问时不加载；继续阅读按 12 条增加，来源与月份仍筛选全部 100 条。Web 18 条最后一批正常收尾，筛选会重置分页。
- [x] 中文与英文书架、归档在 375 / 768 / 1280px 和明暗主题中无横向溢出；订阅入口默认选择周刊，邮件语言默认跟随当前页面。
- [x] 第 001 期英文版保留全部 16 篇、55 小节、48 处高亮、15 张原图与完整引用，封面、图注、分享、目录和期末订阅入口均已翻译；语言切换保留章节定位。
- [x] 原图放大、原尺寸切换、英文分享复制反馈、Escape 关闭和关闭后焦点返回通过；全部 19 张正文图片已在浏览器加载。
- [x] 周刊 RSS 独立于每日阅读流 RSS，中文和英文各自输出封面与全部专栏入口；订阅弹窗默认选中对应语言的周刊源。
- [x] 在全网络隔离的真实 HTTP 进程验证新订阅、英文偏好、重复订阅、未选内容、语言切换、周刊单独退订与无效链接；未触发真实邮件或通知。
- [x] 正式周刊目录驱动邮件，覆盖全部 16 篇；无新期刊不发、同一期不重复寄送、失败重试仅补未送达者，中英文共用同一发布快照。
- [x] 站点测试 356/356、邮件相关测试 27/27、变更模块严格 TypeScript 检查、隔离 Astro / Pagefind 构建通过。
- [x] 两路独立视觉与功能复核 PASS；117 个页面状态，最终源文件指纹 `883917c2…`；证据位于 `output/ai-weekly/qa/v8/`。
- [ ] 发布后以真实邮件客户端检查收信与排版；本轮仅本地预览和隔离发送测试。

### AI 周刊日期与编辑缓冲
- [x] 中英文阅读流书架、周刊列表、详情封面与分享图均显示 2026.09.20–2026.09.26；出版日期为 2026.09.28（周一），不再显示单独的素材截至日期。
- [x] 每期按 UTC+8 周日至周六收录，周日编辑、周一出版；RSS 与邮件读取同一目录日期，出版日前不发送。
- [x] 本期 17 条阅读收藏对应 16 篇专栏；第 05 篇保留 9 月 20、21 日的两个 Made with Jev 阅读流入口。

### 首页 AI 趋势周刊入口
- [x] 首页阅读流正上方显示最新一期周刊，封面完整、标题与日期来自周刊目录，并明确每周一更新。
- [x] 首页 EN / CN 切换同时更新封面、文案及跳转地址；中文或英文的封面、标题、阅读按钮均进入对应语言详情，全部周刊进入对应语言归档。
- [x] 375 / 768 / 1280px、明暗主题无横向溢出或标题截断；手机保留封面与标题，说明和操作占满整行。
- [x] Tab 键可见焦点，Enter 可打开周刊；订阅周刊按钮打开既有弹窗并默认周刊邮件，语言跟随首页，Escape 关闭后焦点返回。不提交真实邮箱。

### AI 趋势周刊统计（2026-09-27）
- [ ] 中英文详情直达均加载 Umami；首页、阅读流书架、归档里的封面/标题/阅读按钮都记录入口与期号，单击不重复计数。
- [ ] 目录、专栏标题曝光、滚动里程碑、原文链接、图片放大和资料展开记录期号/语言/专栏；滚动深度不解释为读完率。
- [ ] 分享弹窗、复制成功/失败、封面下载、社交跳转及系统分享结果可区分。
- [ ] 中文页面选择英文邮件后，订阅事件分别记录页面语言和邮件语言；RSS/OPML 事件能区分周刊与阅读流。
- [ ] 邮件内封面、按钮、主题与全部专栏链接有期号/位置 UTM，保留锚点；不携带订阅者邮箱或凭证。
- [ ] 已签名的发送/投递/打开/点击/退信/投诉/延迟/失败/抑制回调正确归到周刊期号及语言；统计后端失败返回 503，非法签名拒绝。
- [ ] 点击退订/切换语言仅记录动作类别，事件与日志中不包含 token 或收件人地址。

### AI 趋势周刊上线加固与 A4 封面（2026-09-27）
- [x] 中英文详情在 375 / 768 / 1280px 保持 210:297 封面比例，标题、完整小熊、导读、编辑和日期无裁切；分享图为 1080×1528，书架图为 540×764。
- [x] 首页双语入口、阅读流书架、周刊归档、分享弹窗、双语邮件均使用完整 A4 封面，键盘仍能打开链接和关闭分享弹窗。
- [x] 双语 RSS 所有期刊及专栏链接带 rss 来源、期号、语言和专栏参数；GUID 保持无跟踪参数的永久地址，封面使用完整出版图。
- [x] 已验签回调的相同 Svix ID 只由一个请求持有；完成后重复回调不重复上报，并发、数据库重启和租约过期有真实 PostgreSQL 验证。
- [x] 发送前持久化每期每人投递记录；供应商已接受但日志失败时以相同载荷/幂等键重试，仅接受一封邮件；超过 23 小时及载荷变化均停止自动重发。
- [x] 完成事务原子写入投递记录与发送日志，重复确认仅一条成功日志；中文/英文、部分失败、并发、预览隔离、只读预演均有回归覆盖。
- [x] 首期 CLI 必须明确期号及 dry-run/send，错误参数及过期预约不初始化发信服务；systemd 预约配置固定 2026-09-28 08:00 UTC+8，不立即触发邮件。

### 周刊封面跨页与首页卡片对齐（2026-09-27）
- [x] 中英文详情页宽屏的 A4封面与完整编辑台上下对齐；窄屏自然堆叠，无文字截断或溢出。
- [x] 首页中英文、明暗主题下封面与内容底部操作对齐；阅读/订阅按钮同高，无分裂下划线或橙色长线。
- [x] 手机和平板保持可读字号与 44px 操作目标；目录、封面专题、分享、首页阅读及订阅弹窗键盘操作有效；不发送真实邮件。

### AI 趋势周刊链接预览（2026-09-27）
- [x] 中英文详情的初始 HTML 只有一组 title、description、canonical、Open Graph 和 X 卡片标签；语言、期号、链接、图片 alt 正确，无需 JavaScript。
- [x] 两种语言的链接预览为构建生成的 1200×600 JPEG，均小于 1 MB；完整封面、主题、日期、编辑署名无裁切或缺字。
- [x] 375 / 768 / 1280px 下详情及分享弹窗正常，复制/社交入口对应当前语言；封面下载、书架、RSS 和邮件继续使用原有 A4 图片。
- 上线复核：部署后以 Twitterbot User-Agent 请求双语页面及图片均返回 200，MIME 和图像尺寸正确；只确认站点响应，不声称已验证 X 平台缓存或实际帖子。

## Echo production journal and homepage entry (2026-09-27)

- [x] Issue 02 author preview: distinct slate/river opening and correspondence ledger preserve the same typography, content provenance, navigation and letter-reading principles as issue 01; 375/768/1280px, zh/en, no overflow or broken phrases.
- [x] Three Xingzhou exchanges show both original dates and distinguish actual offers from potential opportunities; Zhiqiu is visibly a separate reader; editorial summaries are labeled and link to the correct full original/reply.
- [x] Both issues and eight exchanges have translated routes, original redaction markers, correct cover mappings in archive/home/share, current-issue navigation and stable-identifier analytics. Preview carries noindex; no issue-02 source is pushed publicly before 2026-10-02.

- [x] Homepage write analytics: in zh/en, consultation CTA, paused-consultation dialog email CTA and footer email link each emit one `letter-write-open` with `surface=home` and their distinct `placement`; nested label clicks and keyboard activation work, Gmail destinations remain intact, and payloads contain no email address or letter text.
- [x] Echo PNG optimization: original illustrations and share covers retain dimensions and decoded RGBA pixels exactly; smaller optimized files only. Responsive WebP display derivatives remain distinct from lossless PNG originals.

- [ ] Canonical /echo/ and /en/echo/ archives, the first issue and four anonymized exchanges load; language switching retains the current exchange and anchor.
- [ ] Existing blog navigation includes English Echo; original favicon unchanged; no new blog-body promotional block.
- [ ] Homepage card is between letter consultation and guestbook, follows light/dark theme and zh/en toggle, and links to the corresponding issue/archive language at 375/768/1280px.
- [ ] Cover art stays 3:4, archive top/bottom alignment remains intact, full correspondence dates/aliases/redaction markers and English paragraph mapping match approved data.
- [ ] Canonical, alternate-language, OG/share-cover metadata and sitemap use production URLs. Search indexes the journal body; no prototype/research paths ship.
- [ ] Share open/copy/download/close/focus, issue/topic/original-letter navigation, reduced-motion animation and no-JavaScript reading remain usable.
- [ ] Navigation and homepage entry events plus journal/share events carry only stable identifiers and UI categories, never letter text, aliases or email addresses.
- [ ] All public contact destinations use airingdeng@gmail.com; old email survives only as a historical comment-avatar identity with a new Gmail alias.
- [ ] Build, Node 22 tests, browser screenshots, final independent review and production post-deployment smoke pass; publication date decision is recorded in the release evidence.

### 分享图片加载（2026-09-28）
- [ ] 中英文周刊分享弹窗展示完整 WebP 封面，关闭／重开正常；下载仍为 1080×1528 PNG。
- [ ] 桌面及手机：漫画、运动、相册分享弹窗使用本地构建 WebP，图片比例、文字与按钮正常。
- [ ] 单张照片分享继续使用 AVIF/WebP；所有分享预览带懒加载，打开后能正常显示。
- [ ] 运动无 OG 图时保留缺图提示；分享链接、埋点及页面 OG 元数据不变。
- [ ] 中英文阅读流 RSS 使用可公开访问的绝对 JPEG 预览地址；条目链接、日期、正文和语言回退不变，详情页点击仍能查看原图。

- [x] Echo editorial voice: both issues in Chinese and English use first person when narrating Airing’s own replies; original correspondence, quotes and attribution labels stay unchanged.
- [x] Echo 02 rewrite: four arguments are bilingual, hero/section quotations match their linked replies, related-source links open the right letters, and the condensed date index follows the essay beside the original letters. Archive, homepage and downloadable covers use the new title; original correspondence remains unchanged. Check 375/768/1280px, sharing, source navigation and missing glyphs.
- [x] Echo exercise typography: both issues in zh/en at 375/768/1280px retain the main sentence's font and color through its ending; only the hint wrapper starts a smaller muted block. Nested phrase endings stay inline, with no horizontal overflow or browser errors. Verified in the built preview on 2026-10-01.
- [x] Echo 02 release candidate: the clean production build exposes both languages, eight new letter routes and the correct canonical/share metadata without preview noindex or component showcase routes. Share copy/download and write clicks emit one matching event each; cover downloads match their PNG sources. English headline phrases retain a separating space at 375/768/1280px. Published after the normal publication boundary on 2026-10-02; deployment and live bilingual route smoke passed.

### Echo 03 · Time and living (2026-10-02)

- [x] Four first-person sections and one closing reflection have full English translations; every quoted reply matches its dated original and no later outcome is invented.
- [x] Three complete exchanges preserve all six dates and paragraph order; two letters belong to Yanxia, and Weiguang retains the alias used in issue 01. Identity details are explicitly redacted.
- [x] New opening, reflection and grouped envelopes work at 375/768/1280px in both languages; no clipped bear, broken title phrases, overlapping postmark, missing glyphs or horizontal overflow.
- [x] Archive, issue masthead, homepage and 3:4 covers show three exchanges for issue 03 and three issues / eleven exchanges overall; the middle issue is not mislabeled as the inaugural issue.
- [x] Chinese/English share covers match the visible title and art. PNG compression preserves decoded pixels; downloads return the correct image.
- [x] Source, chapter, issue and language navigation preserve their destinations; share/copy/download/write actions each emit exactly one stable-identifier event, without personal content.
- [x] Build, scoped Astro check, Echo content tests and browser QA pass. Author preview stays noindex; issue 03 remains unpublished pending the author's release instruction. Evidence: `output/echo-03-20261002/QA.md`; mobile performance audit values are recorded there separately.

### Echo editions 04–12 · Private author preview

- [x] Twelve bilingual issue pages and twenty unique exchange pages load at 375/768/1280 without horizontal overflow or missing visible images.
- [x] Latest issue and eleven shelf covers use correct 3:4 covers; the personal homepage shows the latest three issues in both languages.
- [x] English issue 02 has a readable full-width tablet quotation; dated quote captions on 02/03 lead to their original replies.
- [x] Shared originals return to the originating issue and its next exchange; language switching retains that issue and the selected sheet.
- [x] Reader follow-ups on record-and-return / study-purpose have their own sheets, speaker, navigation anchors and explicitly unknown independent dates.
- [x] Private-message dates on work-boundaries distinguish the record date from unknown message dates; no date is fabricated.
- [x] Per the author's 2026-10-02 request, the private-preview notice is absent from the bilingual archive, issue 10, its original transcript and component showcase, without leaving an empty card or gap. Evidence: `output/echo-04-12-20261002/notice-removed/checks.json` and screenshots.
- [x] Bilingual quotations match their dated reply text; translations preserve paragraph identities, redaction markers, sequence and follow-up roles.
- [x] All 24 share covers download correctly; share/copy/download/write interactions emit one event each with identifiers only.
- [x] Keyboard, Escape/focus return, no-JS reading, image alt text and reduced-motion states work.
- [x] Final Chinese font subsets have no missing glyphs in their intended text roles; PNG compression preserves decoded pixels.
- [x] Build, scoped Astro check and Echo content tests pass; final evidence is recorded in output/echo-04-12-20261002/QA.md.

### 周刊书架操作样式（2026-10-02）
- [x] 中英文阅读流书架：阅读和订阅入口使用与首页共用的实心／描边样式，无文字下划线或独立彩色底线；44px 等高，箭头对齐。
- [x] 375/768/1280px 和浅／深色模式下不溢出；键盘焦点可见；阅读链接和订阅弹窗正常。
- [x] 首页周刊卡片操作保持原有样式；路由和订阅埋点属性经 diff 确认未修改。
## Friends · published friendship forest (2026-10-03)

- [x] Chinese `/friends/` has5 distinct trees with short vertical bell ropes,51 eligible friends and44 archived addresses; all95 remain searchable.
- [x] 375/768/1280: no overflow, friend selection and tree changes work,32 avatar choices and stationery framing remain intact.
- [x] Guestbook reads real public comments,5 root threads per page; replies submit the parentID. Preview sends nothing; separate confirmation submits once.
- [x] Link applications include selected avatar and remain off-tree until manual blogroll approval. Email stays private; API failure preserves draft with retry.
- [ ] Verify production route/assets after deployment; normal H3 full-body sequence and pause state remain usable.

## Friends / Echo theme continuity and analytics (2026-10-03)

- [x] Saved dark/light mode applies before the first visible dark-mode paint; Friends and all66 bilingual Echo archive/issue/letter routes inherit it.
- [x] 375/768/1280: toggle, reload, headers, six friend papers, avatars, directory, guestbook and Echo handwriting retain readable contrast and no horizontal overflow.
- [x] Printed Echo covers retain their original paper colors; reading sheets and share dialog follow dark mode. Existing H3 artwork and controls remain usable.
- [x] Browser telemetry checks verify queued page-view delivery, one event per action, failed submission/retry/success separation and existing Echo share/write/read-depth events. Test requests are intercepted; no private draft fields enter analytics.
- [ ] Verify the deployed dark-mode routes, theme continuity across blog/Echo/Friends navigation and telemetry script assets.
- [x] A delayed analytics SDK plus immediate Echo→Friends navigation preserves the queued theme event and its origin route; repeated flush does not duplicate it. The bounded session queue expires old events and does not include drafted private fields.
- [x] Friends theme telemetry uses the button's own click listener: the site's propagation stop must not suppress it, the resulting mode is recorded, and two toggles emit exactly two events. Verified in the real built page;28/28 telemetry checks pass.

## Photo map shared basemap regression

- [ ] `/photos/world/` uses the homepage Mapbox base: real geography, 7 city markers / 21 photos for the current catalog, visible attribution, and no CARTO or Leaflet requests.
- [ ] World markers open the correct thumbnail/count/place link; keyboard activation and zoom work. Theme changes repaint the basemap without losing markers or current viewport.
- [ ] Located photo detail maps show the correct location and link to its place archive; absent coordinates omit the map. Check 375/768/1280px and both themes.
- [ ] Missing token, disabled WebGL and blocked Mapbox requests show usable place links instead of a blank canvas; restore requests and reload to recover.
- [ ] Homepage footprints still show the current/visited cities, popup, controls and theme changes after sharing map initialization.

- [ ] `/blog/` and `/en/blog/` no longer render or load the recent-keepsake preview; author/subscription/sidebar layout and standalone diorama/comic links remain intact.

### AI 趋势周刊 002 编辑预览

- [x] 中文 / 英文预览在 375、768、1280px 无横向溢出；A4 封面完整、桌面左右栏对齐。
- [x] 目录五个主题可跳转；中英文切换保留当前锚点；全部阅读可展开并保留 45 个来源。
- [x] 六篇专题与紧凑工具模块层次不同；十款工具没有扩写成长专题；Maestro 两条来源均保留。
- [x] 原项目三张图片按自身比例展示且有作者、样片与项目链接；除封面外图片懒加载。
- [x] 新中文字形完整，英文正文没有遗漏翻译；页码、时间范围、编辑链接与周一出版信息完整。
- [x] 编辑预览 noindex，不进入检索；正式 002 页面另行发布。网站上线不主动触发邮件推送。
- [x] `node --test tests/ai-weekly-draft.test.mjs` 来源覆盖、语言、产品详略与日历检查通过；完整构建通过。

- 验收记录：`output/weekly-002/qa/`；16 项周刊测试通过，完整 Astro / Pagefind 构建通过。

### AI 周刊 002：深度与可视化修订

- [x] 六篇核心专题采用不同图解，原文证据紧邻对应论点，产品架保持 10 款短读。
- [x] 电影分镜与时间轴明确为编者示例，45 秒轨道按时长比例绘制，1,080 帧明确为计算而非性能。
- [x] 上下文同时展示 63 题完成情况与总费用，成功任务摊销区分总费用下降，标明未控制题目难度。
- [x] 评测图只比较 14 条留出集，30 条优化样本及独立的 24 条演示截图不混淆，成本约数有标记。
- [x] 原文图片保留各自尺寸比例，lazy 加载，来源及全尺寸入口可用，不自动下载影片。
- [x] 中英文 375 / 768 / 1280px 可读、无页面或图解溢出；高亮、阅读旁注和恢复分支顺序正确。
- [x] 45 条收藏仍各有一个编辑归属；语言切换保留锚点，目录与来源清单正常。

### AI 周刊 002：小熊插画与分镜排版
- [x] 中英文在 375 / 768 / 1280px 下四幅分镜均为真实插画：手机全宽单列，平板 / 桌面两列，无裁切、文字挤压或页面横向溢出。
- [x] 制作流程与中断恢复的场景插画、HTML 解释和状态分支均清楚可读，概念插画不冒充原项目成片或实验数据。
- [x] 六幅新图都使用 480 / 960px WebP srcset、intrinsic width / height、lazy loading 和翻译后的 alt；可用键盘聚焦并打开完整图像，页面不加载原始 PNG。
- [x] 45 条来源仍全部覆盖，语言切换保留分镜锚点；完整构建及周刊测试通过。

- 验收记录：`output/weekly-002/illustration-revision/QA.md`；21/21 周刊测试通过，最终构建通过。

### AI 周刊 002：分流连线修复

- [x] 中英文 375 / 768 / 1280px：SVG 连线无填充，桌面 / 平板为 1px 细线，手机单列隐藏横向分叉；无页面或文字溢出。
- [x] 手机中文标题、结果核验与授权说明按完整短语换行；双语语义保持。
- [x] 最终构建及 21 项周刊测试通过，六组截图已逐一检查。证据：`output/weekly-002/routing-fix/QA.md`。

### AI 周刊 002：新品架产品原图（取代生成场景图）

- [x] 十款产品全部采用官网图片、项目演示或官网真实截图，保留原产品视觉；原图来源可点击，未使用生成图或仿造 UI。
- [x] 中英文 375 / 768 / 1280px：全部缩略图为 3:2，主体和产品标识保留，无变形、断图、文字溢出或卡片错位。
- [x] 原生 480 / 960px WebP、lazy loading 与尺寸占位有效；点击或键盘 Enter 打开未裁剪版本，长小票保留完整内容。
- [x] 语言切换保留 #tools，十款产品 / 十一条产品来源 / 四十五条阅读的编辑归属完整；六幅概念插画与分流连线不受影响。
- [x] 周刊测试、Astro / Pagefind 构建与浏览器自测通过，截图和来源记录写入 `output/weekly-002/product-originals/QA.md`。


### AI 趋势周刊 002 · Pi Agent 1.0（2026-10-04）

- [x] 中英文封面副题、工程目录和现有恢复专题明确出现 Pi 1.0；第 23 / 36 / 42 条收藏仍有唯一归属，45 条阅读、六篇专题与十款产品保持。
- [x] 0.99 与 1.0 的更新日期区分；终端助手与独立实验性 Pi Durable 两路说明清楚，提示 token 示例保留 GPT-5.6 / 默认工具 / Codemode 的配置口径，社区反馈标明性质。
- [x] 中英文 375 / 768 / 1280px 的两路线对照、官方终端截图、旁注与原恢复插画可读且无横向溢出；图片保持原比例，放大与官方出处可通过键盘访问。
- [x] 周刊测试、完整 Astro / Pagefind 构建和最终浏览器截图通过；编辑预览保持 noindex；正式发布沿用已验证的正文、日历与来源，网站上线不主动发送邮件。

### AI 趋势周刊 002 正式发布

- [x] 中英文正式页无 noindex，canonical / hreflang / OG / X 卡片完整；原预览保持 noindex。
- [x] 站点地图包含双语书架和全部已发布周刊，每个 URL 唯一且保留 hreflang，编辑预览不进入站点地图。
- [x] 阅读流、个人主页与书架展示 002；001 仍使用自己的日期、封面和 metadata，试刊标签仅用于 001。
- [x] 45 条阅读均保留，29 个专栏锚点逐一落到对应正文；中英文目录、Pi 1.0、产品原图与语言切换正常。
- [x] 中英文 375 / 768 / 1280px 无横向溢出；桌面封面与编辑栏对齐，产品图清楚、懒加载有效。
- [x] 分享弹窗可键盘操作、Escape 关闭且焦点归位；复制正式 URL、封面原版下载及小图预览正常，X / Threads 意图链接正确。
- [x] 订阅弹窗默认周刊、邮件语言正确；RSS / issues.json 双语完整，目录满足现有邮件调度器校验；网站发布不主动调用邮件发送。
- [x] 周刊导航、专栏、图片、分享及订阅事件归属 002，历史 001 事件仍兼容；构建、针对性测试与真实浏览器截图通过。
- [ ] master 部署成功，线上中英文正式页与分享图片返回 200，45 条阅读和首页入口复核通过。

- 发布前验收：生产 preview（4333），双语 375 / 768 / 1280px 截图、41 项检查通过；记录在 `output/weekly-002/release/`。

## Friends · 林间信笺（2026-10-04）

- [ ] /friends/ 在现有友人树下显示双列信笺，375px 单列，768/1280px 无横向溢出；明暗主题和登记处一致。
- [ ] 标题、作者、原文按钮打开真实小站；编辑便笺不冒充已经运行的 Agent；页面明确显示采集日期。
- [ ] 搜索作者/标题、7/30天/全部、旧信、本机收藏与每页6篇分页可组合；空结果可恢复。
- [ ] 收藏刷新后保留，取消与清空可恢复为空；散步路线提供三篇文章并可关闭。
- [ ] 登记表默认展开32个头像；清空后仍展开；预览、正式提交、人工审核上树和留言分页沿用原流程。
- [ ] 随机树、首次5–18秒随机风、小熊H3播放、主题切换与原友人名录仍工作。
- [ ] 新文章交互沿用友人页统计队列，统计不携带搜索词、收藏标题或登记内容。

### 首页软件推荐更新（2026-10-04）

- [x] 中文和英文首页的五组软件标签均保留；Notion、Herdr、Wispr Flow、Hemory、Grok Bot、MoneyWise 在对应分类正确显示。
- [x] 软件推荐区块不再包含 Obsidian、Warp、Typeless、AnyGen、NotebookLM、Voicenotes、OpenClaw、MoneyWiz；Astro 页与旧 HTML 模板的列表一致。
- [x] 手机和桌面下标签正常换行，长名称完整可见，没有横向溢出。

## Local-dev analytics guard (2026-10-11)

- [ ] localhost / 127.0.0.1 / 非生产 hostname 打开文章或笔记时，浏览器不请求 `https://analytics.ursb.me/script.js`，也不 POST `/api/posts/:slug/view`。
- [ ] 生产 hostname（ursb.me / www.ursb.me / airingursb.github.io）仍加载 Umami（websiteId `aa8d5a16-…`），文章页仍记录 pageview；GET `/views` 本地预览仍可显示阅读数。
- [ ] 服务端（blog-api）对 Referer/Origin 为 localhost / 127.0.0.1 的 `/view` 返回 200 但不写入 `post_views`；小时流量异常与日报 `blog_pv` 忽略这些 referrer。不删除历史行，不改 subscribe IP blocklist。

## 详情页统一修复（2026-10-18，fix/other-details）

- [x] 四格、阅读、运动、照片的分享都是原生 `<dialog>`：打开即见预览图，期号与标题在图下方；Tab 不出弹窗，Esc / 点遮罩关闭后焦点回到按钮；375px 链接框末尾显示期号或 slug；浅色、深色下输入框和按钮都清楚；打开时右下角主题按钮隐藏。
- [x] 四格深色下期号、元信息、引文、漫画外框都可读；漫画与引文之间有上一期 / 下一期；点漫画打开原图；375px 标签不从中间断行；英文版有「(Chinese)」箱庭入口。
- [x] 阅读封面按原图比例完整显示，说明里的尺寸是真实尺寸；日期为 `2026.10.05` / `Oct 5, 2026`。
- [x] 运动详情标题是 `<h1>`，375px 不被分享按钮压住；中文页指标标签是中文；地图先显示静态路线，点「加载地图」后才请求 mapbox。
- [x] 照片详情网格图标与页头左缘对齐，图标点击区 44px，有 `<main>` 和 `<h1>`，链接都带结尾斜杠。
- [x] 周刊 001/002/003 顶栏都是「← 周刊书架」、`中 · EN`、主题按钮；文末有上一期 / 全部期刊 / 下一期；深色下桌面变暗、纸张保持浅色，theme-color 跟随；`<h1>` 是本期标题。
- [x] 周刊 002/003 构建产物里有按期子集字体（`/reading/weekly/00x/fonts/`），页面不再请求 @fontsource 分片；英文版只加载 CJK 子集。
- [x] 箱庭：手机首屏是静态封面加「进入 3D 小世界」，点击前不请求 three.js 和 .glb；桌面直接加载；深色下外围、页头、页脚变暗，场景纸张保持浅色，有 44px 主题按钮。
- [x] Echo 单封信「收录专题」标签与链接对齐，375px 标签单独一行；分享按钮与信封有间距；邮票是 2× WebP，纸纹是 256px 平铺；构建后每封信的手写字体是自己的子集。
- [x] 笔记页正文已有「进入完整版」时不再重复显示「进入沉浸式阅读」，入口在当前标签页打开。
- [x] 打开不存在的 `/en/...` 地址时显示英文 404，并标出请求的路径；中文 404 不受影响。
- [x] 语言切换 中 / EN 的点击区约 44px，键盘焦点可见；右下角主题按钮在触屏上是 44px、底色不透，滚动离开首屏或接近页尾（评论区、页脚）时隐藏。

## AI 趋势周刊 005 编辑预览（2026-10-26）

- [x] 10 月 18–24 日的 17 条收藏均有唯一板块归属；01、02 标明与 004 周日补记衔接，中英文目录与日期一致。
- [x] 中英文预览 390 / 768 / 1440 / 1920px 无横向溢出；390 / 1440 / 1920px 明暗主题全页验证，纸张、A4 封面、熊猫形象沿用 004 规范。
- [x] 17 条中文阅读流记录返回 HTTP 200，正文锚点均存在；引用自动展开阅读目录，语言切换保留锚点；键盘焦点、主题切换与 Newsletter 展开可用，披露栏和主题按钮有按压反馈。
- [x] 八款产品使用原始产品图，统一 3:2 预览并可看完整原图；十个 Grok Bot 保留全清单；封面图片与中文字体按尺寸、按期加载。
- [x] Jev 94% 的分母、TheoPhysEval 50 道题、基金股权条件明确；示意图与观察数据区分；中英文全文通过复核。
- [x] 构建及 005 针对性检查通过，预览别名保持 noindex；公开目录与 RSS 使用正式版地址。

## AI 趋势周刊 005 发布（2026-10-26）

- [x] 正式中英文详情页接入首页、阅读流书架、周刊目录及 004 下一期导航；本期编辑仅显示 Airing，保留个人主页链接。
- [x] 17 条阅读映射到 23 个可达的专栏锚点，五个主题数量一致；RSS、分享、来源点击、图片点击和阅读统计携带期号及语言。
- [x] 手机及桌面明暗主题下，分享弹窗预览加载 WebP，保存封面链接指向原始 PNG；Tab 留在弹窗，Esc 关闭并恢复按钮焦点。
- [x] 订阅弹窗默认勾选周刊并匹配页面语言；本地验证未提交订阅或触发邮件发送。
- [x] 390 / 768 / 1440 / 1920px 中英文正式页面无溢出、缺图或无效内链；iPhone 14 的 DPR 3 首屏仅请求响应式封面 WebP，正文图片懒加载。

## 首页「来信 · 回声」亚克力杂志架（2026-10-30）

- [x] 航空信封、付费咨询暂停弹窗、umami 埋点与 ids 不变；信封下接磨砂亚克力投信口（130+ 封来信 → N 期回声）和 `$ ls ~/echo` 杂志架，合成一张全宽卡。
- [x] 杂志架由期刊数据生成：期数、往返组数、来信者人数、「新一期」角标与每本链接都随数据变化；宽屏 4 列、卡宽 ≤560px 时 3 列，前排最新、后排只露上沿（英文多露一点）。
- [x] 封面来自 `public/echo/rack/NN-{zh,en}.jpg`（360×480），由 `scripts/echo-covers/rack.mjs` 在 dev 启动与 build 时从 share 卡补齐；中英文按 html[lang] 切换，隐藏的一套不加载图片。
- [x] 每本有完整标题的 `title` 与 `aria-label`，悬停 / 键盘聚焦抽出；reduced-motion 下无入场动画；320px 信封邮箱不再断行。
- [x] 900 / 375 / 320 × 明暗 × 中英截图无溢出、无缺图；`npx astro build` 通过。

## 文章详情页：读完区与 IP 熊猫（2026-11-01，feat/terminal-cards-2）

- [ ] 胶片 C：只有 frontmatter `filmstrip: true` 的文章在评论栏出现 `$ ranger figures/`（预览 + 列表 + 状态栏），默认关闭；少于 3 张图不出现。滚动时当前行跟随，↑↓ / Enter 可用，手动滚列表后 2.5s 内不抢；被划线评论卡挡住时下移或淡到 14%。
- [ ] 胶片 C 灯箱：点图放大后底部有 `$ feh` 胶片条，← / → 和缩略图切换，点胶片条不关闭灯箱，Esc 仍关闭。
- [x] L3 点赞卡在结尾日期正下方：左圆心按钮、中间标题 + 「点一下，让作者知道」，点后变「谢谢，作者收到了 ✓」，右边大数字 +「人喜欢」（计数只在这里）；下方地区旗帜只在样本够大时出现。验证点赞必须拦截 `/like`，不要真的打到生产 API。
- [x] 阅读票 B：日期、用时、已读节数、座位（第 N 位）、来自（国旗 + 国家）、配图数 / 字数 / 读者地区；拿不到的格子整格隐藏。存根 8/8 节 · 读完 + 用时 + 条码；点赞后存根「8/8」右上出现半透明斜印章。
- [x] 存根分享：悬停右移约 4px、转 1.5°，打孔线和文字变绿；Tab 能聚焦，Enter / Space 打开，aria-label「分享这张阅读票」。有 `navigator.share` 走系统分享（带票根 PNG）；否则在存根旁弹纸面板：复制链接 / 保存票根图片 / 分享到 X，Esc 关闭并把焦点还给存根。票外没有其他分享入口。
- [x] 丝带书签 A：读到 5%–95% 之间离开，再进来标题线下挂丝带（上次读到 · 第 N 节 · 还剩 N 分钟），点击回到那段并标「从这里继续」；读到结尾清除。隐私模式 / 禁用 storage 不报错。
- [x] IP 熊猫（桌面 > 1100px）：文末原地转到 0 帧、合书一次后循环 close-rest；把点赞卡滚到视口下方 40px 外，3 倍速倒放回到注视。点击不透明像素：先转到 0 帧再随机反应（不连续重复、不含 dizzy），播放中最多排一个；2 秒内点 5 次以上 dizzy；合书 / 休息时点击只轻压一下。点透明像素不触发、光标不变手形。Tab 可聚焦，Enter / Space 触发，aria-label「戳一下熊猫」。
- [x] 窄屏（≤ 1100px）：熊猫坐在 L3 卡上，进入视口时播放合书一次；reduced-motion 下只显示静帧，无合书、无反应动画。
- [x] 暗色模式下熊猫不吃文章图片的滤镜和背景；390px 无横向滚动；所有文章页控制台无报错。

接手复验：相关 34 项单测通过；全量 480/483 通过，余下 3 项在原 master 同样失败（周刊字体清单、图标声明、当前 Node 缺少 registerHooks）。类型检查与基线相同的 85 个错误，本次无新增。中英文、1280 / 390px、明暗主题、慢查询覆盖点赞、重复点击、PNG 下载、分享参数、Esc 返回焦点、书签恢复及减少动态模式均已验证。系统分享用桩截获 PNG / 标题 / 链接，未在真机上操作系统弹窗。

## 文章详情页在读文案（2026-11-01）

- [x] 点赞卡下方先显示点赞地区国旗，再显示实时在读文案；12px 弱化排版，无额外卡片；无点赞地区时人数仍独立显示。
- [x] 使用该篇文章的人数，保留中英文 1 / 2–9 / 10–19 / 20–29 / 30–99 / 100+ 分档；0 人或尚未拿到数据时隐藏，轮询后可更新。
- [x] 在读文字不打开国家分布弹窗；票根和导出的 PNG 均不再重复显示实时人数。
- [x] 1280 / 390px 明暗主题显示正常，长英文文案可换行，无横向溢出。

## Work Sessions · Rize API (2026-11-09)

- [ ] 数据来自 `src/data/rize.json`；`node scripts/fetch-rize.mjs` 无 key 时退出 0 且不改文件；部署 workflow 每日拉取，失败不阻塞
- [ ] JSON 中不含公司工具与娱乐应用（lark / feishu / bytedance / tiktok / coze / 爱奇艺 / bilibili / youtube / netflix 等）
- [ ] 顶部：365 天 `time` 读数（real / build / talk / write / read / idle）+ 最近一个有记录日的工时条，08:00 构建时不显示空的当天
- [ ] 年历：桌面 52 周，卡片宽 ≤520px 时 26 周；任何宽度都没有横向滚动
- [ ] 按月构成 13 根柱 + 星期×小时作息点阵；日晷内圈最近一天、外圈 60 天平均，中心显示活跃时段
- [ ] 常用软件 Top 10 带 12 个月小柱；悬停各格子有 tooltip
- [ ] 「同步于 Xh 前」与「今天 / 昨天」按访问时实时计算；切换中英文后文案跟着变
- [ ] 1280 / 390px、明暗主题显示正常

## 首页窄屏不能左右滑（2026-11-20）

- [ ] 视口 320px（iPhone 折叠屏折叠态）打开首页，`document.documentElement.scrollWidth === clientWidth`，`scrollTo(300,0)` 后 `scrollX === 0`
- [ ] 漫画卡片「previously」列表：长标题末尾省略号，不撑宽卡片
- [ ] 足迹卡片标题行：「N cities · N countries · N continents」窄屏可换行
- [ ] 兜底：临时插入 900px 宽元素，页面仍不能横向滚动

## 首页 · Alice 新作卡片
- [ ] 桌面（≥768px）：Alice 卡片通栏，位于「~/building」章节第一张、Projects 卡片之前；左文案右三机扇形截图，截图不压文字
- [ ] 「~/building」章节头的卡片数随之 +1
- [ ] hover 卡片：三张截图扇形展开；「即将上架」徽标圆点有呼吸动画（prefers-reduced-motion 下关闭）
- [ ] 移动端（390px / 320px）：截图在文案下方，订阅按钮不折行，无横向滚动
- [ ] 中英切换：sec_project_new / al_* 文案正确切换
- [ ] 链接指向 https://alice.ursb.me；「订阅上架通知 / Notify me at launch」按钮跳到 https://alice.ursb.me/#notify
- [ ] 英文模式下 Alice 三张截图切换为 `*.en.webp`（真实英文界面），alt 也切换为英文；切回中文恢复中文截图
- [ ] 英文模式下 Alice 卡片 4 个链接都指向 https://alice.ursb.me/en/（订阅按钮指向 /en/#notify），切回中文恢复中文站
- [ ] Projects 卡片：MoFlow 官网为 https://moflow.ursb.me，MoneyWise 官网为 https://moneywise.ursb.me/

### 马六甲微缩老城
- [ ] 中英文博客订阅框下的马六甲入口分别打开 `/diorama/melaka/`、`/en/diorama/melaka/`，列表页不加载模型，返回博客链接语言一致。
- [ ] 桌面和手机默认视角能看到完整底座、红教堂、钟楼、彩色店屋、游船和花车。
- [ ] 拖动旋转、滚轮或双指缩放、加减按钮和复位有效。聚焦画布后方向键、加减键和 0 也可操作。
- [ ] GLB 下载可用。禁用 WebGL 或模拟模型请求失败时保留静态预览和下载链接。

### 交互文章 · 从 Kopi 到 Nguyễn（2026-12-27）
- [ ] `/notes/sea-type/` 与 `/en/notes/sea-type/` 均可打开，中英切换互相指向；各有 10 个交互实验与 4 张静态图（Zawgyi、Kami/Kita、Taglish、订单汇总）。
- [ ] 英文版实验的标题、控件、提示、读屏标签均为英文，仅保留作为示例的中文（加入购物车、老巴刹、新加坡华语界面）。
- [ ] 切换奶、甜度、冷热后点单名称和杯子更新，炼乳时「不加糖」不可选；文末恢复点单原名可找回同一杯，验收 4 / 4。
- [ ] 泰语默认 16 px 字号配 20 px 行高时削顶，拖到 36 px 不裁，关闭裁剪后溢出但完整；Nguyễn 在 NFC / NFD 下分别是 6 / 8 个码点、6 个字素簇。
- [ ] 订单汇总的 6 个链接都能跳到本页对应章节（改标题后要同步 `Static.tsx` 里的锚点）。
- [ ] 1440 / 375 px、明暗主题下无页面横向滚动，除刻意演示外文字不被裁切。
- [ ] 英文版在 320 / 375 / 1440 px 下，实验里的单词不从中间断开（如 Indonesian、Download），图题不被截断。
- [ ] 中英文 Notes RSS 各有这篇的标题、摘要和新地址，博客 RSS 与博客列表里不再出现。

### 交互文章 · 从 Kopi O 到 Xanh（2026-12-28）
- [ ] `/notes/sea-color/` 与 `/en/notes/sea-color/` 均可打开，中英切换互相指向；各有 8 个交互实验和封面、结尾两张插画。
- [ ] 英文版实验的标题、控件、提示、读屏标签均为英文，仅保留作为示例的中文（绿、青、蓝、恭喜发财、福）。
- [ ] 开头选的主题色刷新后仍在，并带到颜色地图、表单、灰度实验；在地图里手动换色后不再跟随。
- [ ] 颜色地图 6 种颜色的编号点互不遮挡，点编号和点列表选中同一条。
- [ ] 星期色上下两排只有星期日相同；切换「今天 / 诗里」时活动页配色跟着变。
- [ ] filter 加在 body 时滚动手机框，顶栏和结账按钮会滚走；加在 html 时保持固定。「把整篇文章变灰」可从开关和悬浮按钮两处恢复。
- [ ] 1440 / 375 px、明暗主题下无页面横向滚动，英文单词不从中间断开。
- [ ] 这篇是列表页最新一篇，封面占首行整幅；中英文 Notes RSS 都有它。
