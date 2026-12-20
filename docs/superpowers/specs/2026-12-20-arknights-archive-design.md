# 个人主页改版设计文档（Rhodes Archive / A1）

- **日期**：2026-12-20
- **项目**：`nayameow.github.io`（Tiancheng Xing / 邢天骋 个人学术主页）
- **基线方案**：在现有 Kyoto Swiss（`2026-12-04-homepage-redesign-design.md`）布局与数据契约上原位演进
- **状态**：待审阅

## 1. 目标与设计定位

在保留现有学术极简双栏骨架、高扫描效率与零额外运维负担的前提下，将视觉系统演进为 **A1 · 罗德岛学术档案（Rhodes Archive）**：

1. **学术稳妥优先**：默认浅色工程纸灰白底，正文与论文条目维持纯粹的学术英文表达，不引入中二台词、立绘或开屏加载遮罩，确保导师、合作者与审稿人体验丝滑克制。
2. **明确的明日方舟工业基因**：通过 1px 工程方格底纹、45° 微切角、四角 L 型取景标尺、极细斜纹警戒条、PRTS 青蓝 + 警戒黄微点缀、以及克制的档案编号元信息（`STATUS: ACTIVE`、`NODE // ISCT · TOKYO`、`FILE // 01`）建立一眼可辨的罗德岛档案质感；深色模式自然切换为 **PRTS 暗灰终端** 氛围。
3. **零数据与构建迁移成本**：不修改 `_bibliography/papers.bib`、`_news/`、`_data/photos.yml`、`_config.yml`、JS 脚本（`theme.js` / `bibsearch.js` / `common.js`）以及 GitHub Actions 部署流程。

## 2. 已确认的设计决策

- **风格浓度**：方案 A（罗德岛学术档案，轻度致敬）。
- **色板方案**：**A1 · 罗德岛经典**（Light 工程灰白 + Dark PRTS 暗灰终端）。
- **保留的 7 项细节元素**：
  1. 工程方格底纹（`grid`）
  2. 45° 微切角（`chamfer`）
  3. 四角取景标尺（`brackets`）
  4. 极细斜纹警戒条（`stripe`）
  5. 档案编号元信息（`codes`）
  6. 摄影页纯净装裱（`photo_clean`）
  7. 轻量终端微动效（`motion`）
- **明确不包含**：极淡大字水印（`watermark`）、全屏开屏加载动画、立绘/角色背景图、中二化正文文案。

## 3. 视觉系统（Visual System）

### 3.1 双主题色板（Light Engineering / Dark PRTS）

主视觉大面积保持灰白或深炭灰，彩色点缀占比严格控制在 5% 以内。所有 `--global-*` 兼容变量保持 6 位 hex 格式以兼容 `al-folio` 与 `medium-zoom`。

| 语义变量 | Light Mode（默认） | Dark Mode（PRTS） | 用途 |
| --- | --- | --- | --- |
| `--ks-bg` / `--global-bg-color` | `#F2F3F5` | `#16191F` | 全局底色与工程网格承载层 |
| `--ks-main-bg` | `rgba(255, 255, 255, 0.72)` | `rgba(22, 25, 31, 0.86)` | 主内容流半透明底，保证正文对比度同时透出极淡网格 |
| `--ks-surface` / `--global-card-bg-color` | `#ECEEF1` | `#1B1F27` | 左侧固定栏、移动端顶栏、次要底色 |
| `--ks-card` | `#FFFFFF` | `#1F242D` | 论文卡片、兴趣标签、切换按钮与头像装裱框 |
| `--ks-text` / `--global-text-color` | `#181A1F` | `#EEF1F5` | 标题、正文、作者高亮与编号底色（Light） |
| `--ks-text-muted` / `--global-text-color-light` | `#5B6370` | `#939CA8` | 辅助说明、作者列表、元信息与脚注 |
| `--ks-border` / `--global-divider-color` | `#D5D8DE` | `#2E3440` | 1px 极细分割线与卡片边框 |
| `--ks-accent` / `--global-theme-color` | `#0098DC` | `#22BBFF` | PRTS 青蓝：链接、激活竖条、悬停角标、作者下划线 |
| `--ks-accent-text` | `#006FA3` | `#56CCFF` | 小字号文本链接与按钮文字（白底与 `#ECEEF1` 底对比度均 >= 4.6:1） |
| `--ks-accent-fg` | `#FFFFFF` | `#0F1216` | 实心强调块反白/深色文字 |
| `--ks-stamp` | `#0098DC` | `#22BBFF` | 导航激活与作者高亮下划线（对齐 PRTS 青蓝） |
| `--ks-amber` | `#EAB308` | `#FFD426` | 警戒黄：协作提示左竖条、深色模式会议标底色与斜纹条 |
| `--ks-amber-bg` | `#F4F1DF` | `rgba(255, 212, 38, 0.09)` | 协作提示条浅底 |
| `--ks-badge-bg` / `--ks-badge-fg` | `#181A1F` / `#FFFFFF` | `#FFD426` / `#12151A` | 正式会议徽标（`ACL` / `ICCV` / `VLDB`） |
| `--ks-grid-line` | `rgba(24, 26, 31, 0.036)` | `rgba(255, 255, 255, 0.03)` | `24px × 24px` 1px 背景工程方格线 |
| `--ks-top-rule` | `linear-gradient(90deg, #181A1F 0 68%, #0098DC 68% 92%, #EAB308 92% 100%)` | `repeating-linear-gradient(-45deg, #FFD426 0 7px, #16191F 7px 14px)` | 侧栏顶部与移动端顶栏顶部 3px 装饰条 |

### 3.2 字体与排印

复用当前 `_config.yml` 已加载的字体（不新增外部请求）：

- 正文：`Inter` + `Noto Sans SC` + 系统无衬线回退（`--ks-font-sans`）。
- 元信息 / 档案编号：`IBM Plex Mono` + 系统等宽回退（`--ks-font-mono`）。
- 仅强化等宽元信息区的字距（`0.06em–0.08em`）与大小写规范，保持正文字号与行高（`1rem` / `1.72`）。

## 4. 七项细节元素实现规范

1. **工程方格底纹（`grid`）**：
   - 施加于 `body.ks-body` 背景，使用双方向 `1px` 线性渐变，网格尺寸 `24px 24px`；`.ks-main` 使用 `--ks-main-bg` 半透明层，让网格在两侧与留白处隐约可见、在正文下极度克制。
2. **45° 微切角（`chamfer`）**：
   - 使用 `clip-path: polygon(0 0, calc(100% - var(--cut)) 0, 100% var(--cut), 100% 100%, 0 100%)`：
     - 头像外框 `.ks-avatar`（`10px`）与内部图片（`8px`）；移动端头像（`7px`）
     - 板块编号徽标 `.ks-num`（`4px`）
     - 会议 / 预印本徽标 `.ks-badge`（`4px`）
     - 研究兴趣标签 `.ks-tag`（`5px`）
     - 论文操作按钮 `.links a.btn`（`3px`）与主题切换按钮 `.ks-theme-btn`（`5px`）
   - 避免对包含 `::before` / `::after` 外角标的元素直接叠加 `clip-path`，防止角标被裁切。
3. **四角取景标尺（`brackets`）**：
   - 在论文卡片 `.ks-pub-row`（改造为带 `--ks-card` 背景、`1px solid var(--ks-border)` 与 `2px` 左青竖条的档案条目卡）上使用 `::before`（左上）和 `::after`（右下）绘制 `7px × 7px` 的 `1.5px` L 型角标，默认 `--ks-text-muted`，悬停时切换为 `--ks-accent`。
   - 预印本卡片通过 `_layouts/bib.liquid` 在 `.ks-pub-row` 上追加 `is-preprint` 类，左竖条保持中性色 `--ks-border`（悬停时同样高亮为 `--ks-accent`），区分正式发表与预印本。
4. **极细斜纹警戒条（`stripe`）**：
   - 通过 `--ks-top-rule` 渲染于桌面端 `.ks-sidebar::before` 与移动端 `.ks-mobile-header::before` 顶部，高度严格为 `3px`。
   - Light 模式为「石墨黑 + PRTS 青 + 警戒黄」分段实条；Dark 模式切换为 `45°` 黄黑斜纹警戒条。
5. **档案编号元信息（`codes`）**：
   - 桌面侧栏单位块下方增加等宽小标：`NODE // ISCT · TOKYO`。
   - 桌面侧栏底部主题按钮旁增加极简模式标识：`PRTS-LIGHT` / `PRTS-DARK`（随 `html[data-theme="dark"]` 切换显隐，或统一使用 `PRTS-ARCHIVE` 避免与 `system` 三态语义冲突——选定使用静态 `REF // PRTS` 搭配主题按钮上现有的 `System / Light / Dark` 标签，确保三态切换文案始终准确）。
   - 首页 `.ks-top-meta` 左侧更新为 `ROUTE: NJU → NUS → SCIENCE TOKYO`，右侧为带 5px 青蓝方块指示点的 `STATUS: ACTIVE · TOKYO`。
   - 首页板块标题 `.ks-section-label` 保留 `01`–`04` 编号，编号包裹在切角深底方块内，标题右侧延伸 `1px` 细横线至 `All Publications →` / `Gallery →`。
   - 页脚 `.ks-footer` 右侧更新为 `FILE // {{ page.section_num | default: '01' }} · TOKYO`。
   - 首页简介、News 正文与论文标题/作者等主体内容保持不变。
6. **摄影页纯净装裱（`photo_clean`）**：
   - 在 `_layouts/default.liquid` 中，当 `page.clean_gallery == true` 或 `page.url contains '/photography'` 时为 `<body>` 添加 `ks-clean-surface` 类。
   - `body.ks-clean-surface` 自动移除工程方格底纹（回退为纯色 `--ks-bg`），并将 `.ks-sidebar::before` / `.ks-mobile-header::before` 弱化为 `1px` 单色边框；摄影卡片 `.ks-photo-mat` 仅保留纯净相纸装裱框与细微 hover 提亮，不叠加斜纹或粗角标。
7. **轻量终端微动效（`motion`）**：
   - 首页主要板块与子页主体容器首次渲染执行 `0.28s ease-out` 的轻微上浮淡入（`opacity: 0 → 1`, `translateY(8px) → 0`），板块间仅做 `0.05s` 级递增错峰，绝无遮罩或阻塞。
   - 论文卡片 `.ks-pub-row` 悬停时 `transform: translateX(2px)`、左青条由 `2px` 过渡至 `4px`、四角标尺与边框高亮为 `--ks-accent`。
   - 侧栏导航 `.ks-nav-link` 悬停时左竖条由透明渐显为 `--ks-accent`。
   - 所有动画与过渡规则均包裹在 `@media (prefers-reduced-motion: reduce)` 降级保护中（禁用位移动画与入场关键帧）。

## 5. 组件与页面影响边界

### 5.1 桌面端与移动端壳层

- **桌面端（`>= 960px`）**：沿用现有 `max-width: 1360px` 双栏 CSS Grid（`288px` 固定左栏 + `minmax(0, 1fr)` 主内容流）。
- **移动端（`< 960px`）**：沿用粘性顶栏与首页紧凑名片卡；顶栏增加 3px `--ks-top-rule`，移动端头像同步微切角，论文卡片自动折为单列并保持清晰留白。

### 5.2 论文区域（首页 Selected Publications & `/publications/`）

- 保持 `h2.bibliography`、`ol.bibliography > li`、`#bibsearch`、`.links`、`.bibtex.hidden`、`.abstract.hidden`、`medium-zoom` 全部 DOM 契约不变。
- 论文条目间去掉冗余底部 `border-bottom` 分割线，改为 `gap` / `margin-bottom: 1rem` 的独立档案卡片行 `.ks-pub-row`（含 `padding: 0.9rem`、`border: 1px solid var(--ks-border)`、左竖条与四角标尺）。
- 论文缩略图容器 `.ks-pub-thumb` 在 Light 与 Dark 模式下均维持 `#FFFFFF` 纯净白底（Dark 模式下图片 `opacity: 0.92`），避免白底学术架构图在暗底上出现刺眼反差。

### 5.3 文件改动清单

仅改动 3 个样式文件与 5 个 Liquid 模板，零新增依赖：

| 文件 | 改动内容 |
| --- | --- |
| `_sass/_variables.scss` | 将 Kyoto Swiss 色板变量更新为 A1 罗德岛浅/深双主题变量，新增 `$ks-amber-*`、`$ks-main-bg-*`、`$ks-card-*`、`$ks-accent-text-*`、`$ks-badge-*`、`$ks-grid-*` |
| `_sass/_themes.scss` | 在 `:root` 与 `html[data-theme="dark"]`（受 `purgecss ignore` 保护）中映射新增 CSS 变量及 `--ks-top-rule`，同步更新 `--ks-accent-fg`、`--global-highlight-color` 与警示块颜色 |
| `_sass/_kyoto_swiss.scss` | 加入工程方格底纹、纯净画廊模式覆盖 `ks-clean-surface`、顶部 3px 警戒条、45° 微切角、四角取景标尺、档案式论文卡片、编号标题延伸线、状态指示点及受 `prefers-reduced-motion` 保护的轻量微动效 |
| `_layouts/default.liquid` | 在 `<body>` 上按 `page.clean_gallery` 或 `/photography` 路径追加 `ks-clean-surface` 类 |
| `_layouts/about.liquid` | 更新 `.ks-top-meta` 为 `ROUTE: NJU → NUS → SCIENCE TOKYO` 与带状态点的 `STATUS: ACTIVE · TOKYO` |
| `_layouts/bib.liquid` | 预判 `is_preprint` 并在 `.ks-pub-row` 上追加 `is-preprint` 类，供中性左竖条样式区分正式发表与预印本 |
| `_includes/sidebar.liquid` | 在单位下方增加 `NODE // ISCT · TOKYO`，在底部主题按钮旁增加 `REF // PRTS` |
| `_includes/footer.liquid` | 将右侧 `Tokyo` 更新为 `FILE // {{ page.section_num | default: '01' }} · TOKYO` |

## 6. PurgeCSS、无障碍与构建验证

1. **PurgeCSS 安全**：所有 JS 动态状态选择器（`html[data-theme="dark"]`、`html[data-theme-setting=...]`、`[aria-pressed="true"]`、`.open`、`.unloaded`、`[hidden]`）及新增的 `body.ks-clean-surface` 规则均位于 `/*! purgecss start ignore */ ... /* purgecss end ignore */` 块内。
2. **对比度与无障碍**：小字号链接与等宽日期统一使用 `--ks-accent-text`（浅色 `#006FA3` 在 `#FFFFFF` 上对比度 > 5.3:1、在 `#ECEEF1` 上 > 4.6:1，深色 `#56CCFF` 在暗底上 > 8:1）；保留键盘 `:focus-visible` 外框与 `prefers-reduced-motion: reduce` 降级。
3. **验证清单**：
   - 运行 `bundle exec jekyll build` 验证模板、Sass 与资源构建零报错（若本机已安装 Node/PurgeCSS 则同步校验，无则说明环境限制）。
   - 在桌面（`1280px`）与移动端（`390px`）下分别检查 Light / Dark 双主题：
     - `/`：网格、切角、斜纹条、四角标尺、微动效、`Selected Publications` 交互与作者高亮。
     - `/publications/`：全部 5 篇论文完整渲染、`#bibsearch` 实时筛选、`BibTeX` 展开与图片放大。
     - `/photography/`（若当前 `_data/photos.yml` 为空，可通过临时验证确认 `ks-clean-surface` 渲染无网格且不影响生产数据）：纯净装裱模式生效。
   - 检查 `git diff` 确认未改动任何内容数据文件、`docs/` 或 `.superpowers/` 以外的无干文件。
