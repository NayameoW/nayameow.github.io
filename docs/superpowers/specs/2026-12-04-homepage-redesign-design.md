# 个人主页改版设计文档（Kyoto Swiss）

- **日期**：2026-12-04
- **项目**：`nayameow.github.io`（Tiancheng Xing / 邢天骋 个人学术主页）
- **状态**：待审阅

## 1. 目标与设计定位

当前主页几乎直接沿用 `al-folio` 默认主题（默认紫/青配色、`Roboto Slab` 字体、顶部搜索栏、底部模板声明及竖版头像浮动排布），整体观感缺乏辨识度，同时存在作者高亮反写、顶部死链、会议徽标未配置等细节问题。

本次改版目标是打造一套**「高级学术极简 + 日系胶片摄影氛围」**的个人主页，定位为 **Kyoto Swiss（极简瑞士建筑年鉴风）**：

1. **学术优先、极高扫描效率**：桌面端采用左侧固定名片栏 + 右侧纯白流式阅读，导师、合作者与审稿人打开 2 秒内即可看清身份、研究方向、论文成果与联系方式。
2. **克制的个人辨识度**：以日本现代美术馆导览与胶片画册为灵感，用极细线条、等宽编号元信息（`01 / OVERVIEW`、`ACL '26`、`OTARU · 35MM`）和低占比的「靛蓝 + 柿红印章」点缀色拉开差距，并自然融入个人摄影作品集。
3. **零额外运维负担**：保留现有 Jekyll + `jekyll-scholar` + `jekyll-imagemagick`（自动生成响应式 WebP）+ GitHub Actions 自动部署至 `gh-pages` 的工作流。日后维护论文仅需编辑 `_bibliography/papers.bib`，新增新闻仅需编辑 `_news/`，新增摄影作品仅需放图并追加 `_data/photos.yml`。

## 2. 视觉系统（Visual System）

### 2.1 双主题色板（浅色默认 + 深色暗房模式）

主色大面积保持纯白/石墨黑，点缀色占比严格控制在 5% 以内，将视觉重心留给论文框架图与摄影作品。

| 语义变量 | Light Mode（Gallery White，默认） | Dark Mode（Darkroom Slate） | 用途 |
| --- | --- | --- | --- |
| `--ks-bg` / `--global-bg-color` | `#FFFFFF` | `#121417` | 主内容区背景 |
| `--ks-surface` / `--global-card-bg-color` | `#FAFAFA` | `#181B20` | 左侧固定栏、相纸装裱底、卡片微底 |
| `--ks-text` / `--global-text-color` | `#111315` | `#ECEDF0` | 标题、正文、作者高亮 |
| `--ks-text-muted` / `--global-text-color-light` | `#6B7280` | `#8B929E` | 次要说明、年份、作者列表、图注 |
| `--ks-border` / `--global-divider-color` | `#EAECEF` | `#272B33` | 1px 极细分割线与边框 |
| `--ks-accent` / `--global-theme-color` | `#1D3557` | `#84A9D4` | 学术链接、正式会议标、悬停状态 |
| `--ks-stamp` | `#C44536` | `#DF6B5B` | 编号前缀、当前导航激活态、作者下划线、合作提示竖条 |

深色模式保留 `assets/js/theme.js` 的 `system / light / dark` 三态切换机制与 `localStorage` 持久化，并通过 `html[data-theme="dark"]` 驱动上述变量切换。

### 2.2 字体体系

在 `_config.yml` 的 `third_party_libraries.google_fonts.url.fonts` 中替换默认 `Roboto / Roboto Slab`，加载：

- **正文字体**：`Inter`（300 / 400 / 500 / 600）+ 中文回退 `Noto Sans SC`（400 / 500）+ 系统无衬线回退。
- **元信息等宽字体**：`IBM Plex Mono`（400 / 500），专用于板块编号（`01 / OVERVIEW`）、求学轨迹条、日期、会议标签、论文操作按钮与摄影图注。

字号与行高规范：正文 `15px`（行高 `1.7`）、页面主标题 `24px`（`font-weight: 600`，`letter-spacing: -0.02em`）、板块等宽标签 `11px`（全大写、`letter-spacing: 0.08em`）、元信息/图注 `12px`。

## 3. 全局布局与响应式骨架

### 3.1 桌面端（`>= 960px`）

移除原有顶部 Bootstrap 固定导航栏（`header.liquid` 的 navbar）、冗余的 `ctrl k` 搜索框与底部全宽黑底固定页脚，改为居中双栏 CSS Grid 壳层（最大容器宽 `1080px`，左右留白自适应）：

- **左侧固定名片栏（`.ks-sidebar`，宽 `260px`，`position: sticky; top: 0; height: 100vh`）**：
  - **头像**：`assets/img/prof_pic.jpg` 采用 `1 / 1` 居中裁切（`object-fit: cover; object-position: 45% 42%`），完整保留人物与「船見坂」路牌主体，外加 1px 极细边框和 `4px` 微圆角。
  - **身份块**：英文名 `Tiancheng Xing`、中文名 `邢天骋`、单位 `Ph.D. Student · School of Computing, Institute of Science Tokyo`。
  - **三页主导航**：等宽编号垂直列表：
    - `01 / About`（`/`）
    - `02 / Publications`（`/publications/`）
    - `03 / Photography`（`/photography/`）
    当前页激活态将编号高亮为 `--ks-stamp`（柿红），文字加粗。
  - **平台链接区**：位于导航下方、以 1px 细线分隔，直接复用 `{% include social.liquid %}` 渲染 `_data/socials.yml` 中的全部入口（Email、Google Scholar、GitHub、DBLP、LinkedIn）。采用紧凑单色图标行（`1.1rem`、带 `title` 悬停提示），hover 切换为 `--ks-accent`。
  - **底部工具行**：浅/深色切换按钮（使用 `data-theme-toggle` 属性及 `.theme-icon-system / .theme-icon-dark / .theme-icon-light` 类控制三态图标显隐），避免与页面主内容区页脚重复显示版权信息。
- **右侧主内容流（`.ks-main`，最大阅读宽 `740px`）**：
  - 顶部保留一行极细轨迹元信息条：`NJU → NUS → SCIENCE TOKYO`（左）与 `TOKYO, JAPAN`（右）。
  - 主内容末尾配极简单行页脚 `© {{ site.time | date: '%Y' }} Tiancheng Xing · Tokyo`（桌面端与移动端统一在主内容流底部呈现，彻底去除 `al-folio / Unsplash` 默认文案）。

### 3.2 移动端（`< 960px`）

单栏垂直布局，避免左栏挤压阅读空间：

1. **顶部精简导航条（sticky）**：左侧显示姓名 `Tiancheng Xing`，右侧显示 `About · Pubs · Photo` 三项链接与明暗切换按钮（同样使用 `data-theme-toggle` 与 `.theme-icon-*` 类）。
2. **首页紧凑名片卡**：在首页主内容顶部展开横向名片（左侧 `64×64px` 裁切头像，右侧姓名、东京科学大学身份及紧跟的一行 `Email · Scholar · GitHub · DBLP · LinkedIn` 图标链接），保证手机打开首屏即可触达简介、平台链接与最新动态；在 Publications 与 Photography 子页隐藏该名片卡，直接展示页面标题与内容。

为保证桌面端与移动端明暗切换按钮均可用且无重复 `id`，更新 `assets/js/theme.js` 的点击监听，统一绑定所有 `[data-theme-toggle]` 按钮并做好空值保护，同时更新 `_sass/_themes.scss` 改用 `.theme-icon-system / .theme-icon-dark / .theme-icon-light` 类控制显隐。

## 4. 页面与内容模块设计

### 4.1 首页 `About`（`/`，`_pages/about.md` + `_layouts/about.liquid`）

按 4 个编号板块自上而下展开：

1. **`01 / OVERVIEW`**：
   - 精简清晰的英文个人简介，修正当前 `_pages/about.md` 的格式与死链问题：补齐中英文括号与称谓空格（`Tiancheng Xing (邢天骋)`、`National University of Singapore (NUS)`、`Prof. Manuel Rigger`、`Nanjing University (NJU)`）；将 `Institute of Science Tokyo` 的死链 `#` 替换为正式官网链接 `https://www.isct.ac.jp/en`。
   - 研究兴趣以 2 枚克制等宽标签呈现：`LLM / VLA / WM Safety`、`Video Privacy & Security`。
   - 将原刺眼红色 `[Open to Collaboration]` 替换为左侧带 `2px` 柿红竖线的浅底提示条：`Open to Research Collaboration — Email me with a brief project description.`（直接链向 `mailto:xing.t.13fb@m.isct.ac.jp`）。
2. **`02 / NEWS`**：
   - 继续读取 `_news/*.md`（倒序，默认最多展示 5 条）。
   - 重写 `_includes/news.liquid`，移除原有的嵌套 Bootstrap `table-responsive` 与固定高度滚动框，改为两列细线列表（左侧 `78px` 等宽日期如 `2026.07`，右侧正文）。
3. **`03 / SELECTED PUBLICATIONS`**：
   - 展示 `_bibliography/papers.bib` 中 `selected={true}` 的论文，右上角提供 `All Publications →` 链往 `/publications/`（不硬编码论文总数，避免新增论文后文案过期）。
   - 复用统一的 3 列瑞士网格论文行组件（见 4.2）。
4. **`04 / THROUGH THE LENS`**：
   - 首页摄影精选条，从 `_data/photos.yml` 读取 `featured: true` 的前 3 张照片，右上角提供 `Gallery →` 链往 `/photography/`。
   - **少图/空数据兜底**：若 `_data/photos.yml` 为空，整个板块不渲染；若仅 1–2 张精选图，网格自动按实际数量设置列数（`repeat(auto-fit, minmax(180px, 1fr))` 且最大 3 列），避免出现空缺坑位。

### 4.2 论文全览页 `Publications`（`/publications/`，`_pages/publications.md` + `_layouts/bib.liquid`）

- **头部**：显示 `02 / PUBLICATIONS` 标题与右侧精简底线过滤框（保留 `#bibsearch` ID 与 `assets/js/bibsearch.js` 所需的 `h2.bibliography`、`ol.bibliography > li`、`.unloaded` 契约，保证实时关键词检索零故障）。
- **论文行组件（`_layouts/bib.liquid`）**：
  - **左列（`78px`）**：会议/预印本徽标。正式会议（`ACL`、`ICCV`、`VLDB`）采用 `--ks-accent` 深靛蓝底白字小标；预印本（`preprint` / `arXiv`）采用浅灰底 + 细边框中性标。
  - **中列（自适应）**：论文标题、作者列表（本人姓名加粗 + `1.5px` 柿红底线）、简明出处行、以及等宽细边框按钮（`Paper` / `arXiv` / `DOI` / `Code` / `BibTeX` / `Abs`）。保持 `.links` 与 `.bibtex.hidden` / `.abstract.hidden` 共用同一父容器，确保 `assets/js/common.js` 的展开/收起交互无缝兼容。
  - **右列（`116px`，移动端自动折行到下方）**：论文示意图，沿用 `figure.liquid` 的 `zoomable=true`（支持 `medium-zoom` 点击放大），外加 1px 边框与极轻圆角。
- **现有数据与配置修复**：
  - `_config.yml`：修正 `scholar.last_name: [Xing]` 与 `scholar.first_name: [Tiancheng]`（当前反写导致本人姓名无法高亮）。
  - `_data/venues.yml`：替换默认 `AJP / PhysRev / Vision`，配置 `ACL`、`ICCV`、`VLDB`、`preprint` 的专属样式与会议链接。
  - `_bibliography/papers.bib`：为所有条目开启 `bibtex_show={true}`；修正 `gu2024isovista` 的 `VLDP Endowment` 拼写为 `VLDB Endowment`；为 `lin2026sditsemanticregionadaptivediffusion` 添加 `arxiv={2601.12283}`（替换不触发按钮渲染的 `url`），为 `gao2026reasoningdivergeslocalizedmultiagent` 将 `html` 统一为 `arxiv={2608.01463}`，使两篇 arXiv 预印本均一致渲染 `arXiv` 按钮。

### 4.3 摄影画廊页 `Photography`（`/photography/`，`_pages/photography.md` + `_includes/photo_grid.liquid` + `_data/photos.yml`）

- **数据结构（`_data/photos.yml`）**：
  所有照片统一存放在 `assets/img/photography/` 目录下，`_data/photos.yml` 中的 `file` 字段始终为相对 `assets/img/photography/` 的文件名：
  ```yaml
  - file: funamizaka_otaru.jpg
    title: Funamizaka Slope
    location: Otaru, Hokkaido
    series: Hokkaido
    meta: Winter · 35mm
    featured: true
  ```
  初始阶段将现有 `assets/img/prof_pic.jpg` 复制一份至 `assets/img/photography/funamizaka_otaru.jpg` 作为第一帧默认条目，日后新增照片只需放入该目录并在 `_data/photos.yml` 追加一条记录。
- **画册布局**：
  - 顶部为 `03 / PHOTOGRAPHY` 标题、简短一句话导语，以及按 `series` 自动生成的等宽筛选条（`All` + 各不重复系列名）。当不重复系列数量 `<= 1` 时，自动隐藏筛选条以保持极简。
  - 下方采用 **2 列 CSS Columns 瀑布流（移动端自动 1 列）**，完整保留每张照片的原始横/竖画幅而不强制裁切；每张照片套用 `--ks-surface` 相纸装裱外框（`8px` 内边距 + `1px` 细边），底部一行等宽图注（左：`编号 · 标题 / 地点`，右：`meta`）。
  - 每张图片通过 `figure.liquid` 渲染，自动享受 `jekyll-imagemagick` 生成的多尺寸 WebP 与 `medium-zoom` 点击灯箱大图预览。
- **PurgeCSS 安全筛选与动态态样式**：
  - 系列筛选通过原生 `element.hidden` 属性控制卡片显隐，并通过 `aria-pressed="true"` 控制筛选按钮激活态。
  - 在 `_sass/_kyoto_swiss.scss` 和 `_sass/_themes.scss` 中，将所有由 JS 动态切换的状态规则（`[data-theme="dark"]`、`[data-theme-setting=...]`、`[aria-pressed="true"]`、`.open`、`.unloaded`）包裹在 `/* purgecss start ignore */ ... /* purgecss end ignore */` 中，彻底防止构建阶段的 `purgecss` 误删。

## 5. 技术架构与文件变更边界

为避免在 1,400 行的旧 `_sass/_base.scss` 中散落难以维护的覆盖补丁，采用清晰隔离的模块边界：

| 类别 | 文件路径 | 职责与改动说明 |
| --- | --- | --- |
| 新增样式模块 | `_sass/_kyoto_swiss.scss` | 集中定义 Kyoto Swiss 全部布局、侧栏、移动端顶栏、论文行、News 列表与摄影画册样式 |
| 样式入口与变量 | `assets/css/main.scss`、`_sass/_variables.scss`、`_sass/_themes.scss` | 更新明暗主题 CSS 变量，在 `main.scss` 末尾引入 `kyoto_swiss` |
| 全局壳与侧栏 | `_includes/sidebar.liquid`（新增）、`_layouts/default.liquid`、`_includes/footer.liquid` | 构建桌面固定左栏 + 移动端精简顶栏，移除旧顶栏与固定黑底页脚 |
| 页面布局与组件 | `_layouts/about.liquid`、`_layouts/bib.liquid`、`_includes/news.liquid`、`_includes/photo_grid.liquid`（新增） | 实现 4 板块首页、瑞士网格论文行、细线 News 轴与可复用摄影网格 |
| 页面与数据 | `_pages/about.md`、`_pages/publications.md`、`_pages/photography.md`（新增）、`_data/photos.yml`（新增）、`_data/venues.yml`、`_bibliography/papers.bib` | 内容清理、bug 修复与摄影画廊数据 |
| 主题切换脚本 | `assets/js/theme.js` | 将单 `#light-toggle` 监听扩展为支持多触发点 `[data-theme-toggle]` 且带空值保护 |
| 构建与仓库配置 | `_config.yml`、`.gitignore` | 切换 Google Fonts、修正 `scholar` 姓名、关闭 `search_enabled` 与 `footer_fixed`、在 `exclude` 中加入 `docs/` 与 `.superpowers/`，在 `.gitignore` 中加入 `.superpowers/` |

## 6. 验证计划

1. **构建验证**：运行 `bundle exec jekyll build`（及在可用环境下验证 `purgecss`）确认无 Liquid 语法错误、无 Sass 编译报错、无缺失图片引用，且 `docs/` 与 `.superpowers/` 未被打入 `_site/`。
2. **页面与交互验收**（桌面 `1280px` 与移动端 `390px` 双视口 + 明/暗双主题）：
   - 首页 `/`: 左侧栏固定可见，5 个社交平台链接可点击且链接正确；作者名 `Tiancheng Xing` 在 Selected Publications 中正确加粗带柿红下划线；无死链、无亮红文字、无默认紫标。
   - 论文页 `/publications/`: 全部 5 篇论文展示完整，实时关键词搜索与 `BibTeX` 展开正常，缩略图点击可放大。
   - 摄影页 `/photography/`: 图片自然画幅显示无变形，点击灯箱放大正常，系列筛选（含单系列自动隐藏与多系列切换）正常。
3. **部署兼容性**：不修改 `.github/workflows/deploy.yml`，确认所有修改均处于触发路径且兼容 GitHub Actions `ubuntu-latest` + Ruby 3.3 + PurgeCSS 流程。
