# 个人主页改版设计文档 V2（Arknights L1 Operator HUD — All-English）

- **日期**：2026-12-22
- **项目**：`nayameow.github.io`（Tiancheng Xing 个人学术主页）
- **演进说明**：取代初版轻度致敬方案（`2026-12-20-arknights-archive-design.md`），升级为**一眼可辨的明日方舟干员详情面板（L1 左栏干员 HUD + 右侧等高线档案流，全英文 UI）**
- **状态**：已确认并进入实现

## 1. 核心破局思路与「博士（DOCTOR）」双关锚点

初版 A1 因左右栏同为浅灰白，整体剪影仍像普通白底网页。本版直击《明日方舟》最具辨识度的视觉基因，并围绕作者真实的 **Ph.D. Student（博士生 = 刀客塔 / DOCTOR）** 身份建立双关核心：

1. **强明暗撞色剪影（0.5 秒认出）**：桌面端左侧采用**常驻黑曜石干员养成面板（`#171B22 → #0F1217` + `3px` PRTS 青右边界）**，右侧主内容区在浅色模式下采用**冷灰等高线地形底板（`#E6E9EF`）+ 纯白硬阴影层叠档案卡（`#FFFFFF`, `4px 4px 0` 硬投影）**；切换深色模式时，右侧无缝变为 **PRTS 黑曜石暗色等高线终端（`#12151B` + `#1A1F28` 卡片）**。
2. **干员详情页标志性组件（参考涤火杰西卡面板，100% 纯英文 UI）**：
   - **`LV · Ph.D` 等级进度圆环 + `EXP ISCT/2026 [+]` + `ELITE II` 精二折翼徽章 + `MAX` 潜能标**：`B.Eng (NJU) → M.Comp (NUS) → Ph.D. (Science Tokyo)` 三个学位阶段恰好对应初始 → 精一 → **精英化二（`ELITE II`）**。
   - **无字通透头像 + 实心纯白 `+13.5°` 顺时针倾角咬合六星**：照片上不压任何文字，完整保留船見坂人像与路牌；左下角放置按原版像素测算的 **`+13.5°` 顺时针旋转实心纯白五角星 × 6**（锯齿错位负间距咬合 + 独立深色投影）。
   - **白底橙线 `TRUST ▸▸ 200%` 满信赖条**：位于姓名与三联战术方格之间，底部带 `2.5px` 暖橙进度线（`#F07818 → #FFAA44`）。
   - **左下三联战术方框**：`DOCTOR`（国际象棋骑士 SVG） | `RANGE`（`■ ■ □` 三格求学轨迹：两格已点亮 NJU/NUS + 一格在读 ISCT） | `TOKYO · ISCT / SAFETY · PRIVACY`。
3. **右侧 D2 顶栏 + 理智槽 + 斜切黑底标题 + `DOCTOR` 背景裁切巨字**：
   - 顶部左为 `PRTS // DOCTOR · XING · NJU → NUS → SCIENCE TOKYO` 斜切黑条，右为可交互的 **`SANITY 135/135 [+]`** 斜切计数器（点击 `+` 可恢复/递增理智）。
   - 每个板块标题采用 **黑底斜切标签块（`01 // OVERVIEW`）+ `//////` `-55°` 斜纹阵列 + 延伸细线**，首屏背景压半透明粗黑裁切巨字 `DOCTOR`。
4. **全站零中文 UI 与正文**：移除侧栏、移动端名片卡及 `_pages/about.md` 简介中的中文名与中文标签，统一为地道英文（Arknights EN 国际服质感 + 国际学术规范）。

## 2. 视觉系统与色板变量

左栏（`.ks-sidebar` 与移动端 `.ks-mobile-header` / `.ks-mobile-profile`）保持恒定深色黑曜石干员面板变量；右栏主内容区随 `html[data-theme="dark"]` 切换浅/深双主题：

| 语义变量 | Light Mode（默认：等高线冷灰板） | Dark Mode（PRTS 暗色终端） | 用途 |
| --- | --- | --- | --- |
| `--ks-bg` / `--global-bg-color` | `#E6E9EF` | `#12151B` | 右侧主区底色（兼容 `medium-zoom` 6 位 hex） |
| `--ks-surface` / `--global-card-bg-color` | `#DCE1E9` | `#171C24` | 次级底色、按钮浅底 |
| `--ks-card` | `#FFFFFF` | `#1A1F28` | 简介卡、News 卡、论文卡实体底色 |
| `--ks-text` / `--global-text-color` | `#14171D` | `#EEF2F8` | 正文与标题主文字 |
| `--ks-text-muted` / `--global-text-color-light` | `#5A6372` | `#939EAE` | 作者列表、出处与辅助元信息 |
| `--ks-border` / `--global-divider-color` | `#C4CBD6` | `#2D3544` | 卡片边框与分割细线 |
| `--ks-shadow` | `rgba(20, 23, 29, 0.09)` | `rgba(0, 0, 0, 0.36)` | `4px 4px 0` 硬朗层叠偏移投影 |
| `--ks-accent` / `--global-theme-color` | `#00A8E8` | `#22BBFF` | PRTS 青蓝主强调色（边框、光条、作者下划线） |
| `--ks-accent-text` | `#006FA3` | `#56CCFF` | 正文链接、日期、操作按钮文字（满足 AA 对比度） |
| `--ks-tab-bg` / `--ks-tab-fg` | `#14171D` / `#FFFFFF` | `#232A36` / `#FFFFFF` | 板块斜切标题块 |
| `--ks-hatch` | `rgba(20, 23, 29, 0.28)` | `rgba(255, 255, 255, 0.22)` | 标题旁 `-55°` 斜线阵列纹 |
| `--ks-ghost` | `rgba(20, 23, 29, 0.055)` | `rgba(255, 255, 255, 0.04)` | 右上角超大裁切背景字（`DOCTOR` / `ARCHIVE`） |
| `--ks-ring-stroke` | `#E2E8F0` | `#56CCFF` | 左栏 `LV · Ph.D` 圆环进度弧颜色 |

## 3. 组件与布局细则

### 3.1 左侧固定干员面板（`.ks-sidebar`，桌面宽 `312px`）

自上而下由 7 个紧凑模块构成：

1. **等级与精英化栏（`.ks-op-top`）**：`54px` SVG 圆环（`LV` / `Ph.D`）+ 右侧 `EXP ISCT/2026 [+]` 条与双徽章（`ELITE II` 折翼 SVG、`✦ MAX`）。
2. **头像与实心纯白六星（`.ks-avatar`）**：`prof_pic.jpg` 无文字遮挡，底部仅 `42px` 轻暗角；左下角叠放 6 颗 `25px` 实心纯白 SVG 五角星（顺时针 `+13.5°` 顶点：`14.61,1.11 15.38,9.11 23.17,11.12 15.79,14.33 16.29,22.35 10.96,16.33 3.48,19.27 7.56,12.35 2.45,6.15 10.30,7.89`，`margin-right: -4.8px` 咬合，配深色 `drop-shadow`）。
3. **身份文字块（`.ks-identity`）**：纯英文 `Tiancheng Xing` 与 `Ph.D. Student · School of Computing, Institute of Science Tokyo`。
4. **满信赖条（`.ks-trust-bar`）**：`TRUST ▸▸` + 深色胶囊 `200%` + `2.5px` 橙色渐变底边。
5. **三联战术方框（`.ks-tactical-grid`）**：`DOCTOR`（国际象棋骑士 SVG）、`RANGE`（`■ ■ □` 网格，`title` 提示 `NJU → NUS → Science Tokyo`）、`TOKYO · ISCT` + `SAFETY · PRIVACY`。
6. **装甲块主导航（`.ks-nav`）**：`01 // ABOUT`（右标 `INFO`）、`02 // PUBLICATIONS`（右标 `FILES`）、`03 // PHOTOGRAPHY`（有照片时自动显示，右标 `LENS`）；当前激活项为亮银白实心底 `#EEF2F7` + 深色粗体字 + `3px` 青色左竖条。
7. **底部平台图标与主题切换（`.ks-sidebar-bottom`）**：复用 `{% include social.liquid %}` 单色图标行，右侧保留 `[data-theme-toggle]` 三态主题切换按钮。

### 3.2 右侧主内容流（`.ks-main`）与子页

1. **等高线背景与裁切背景字**：`.ks-main` 通过内联编码 SVG 背景铺设极淡等高线纹理；`.ks-main-inner` 右上角渲染 `pointer-events: none` 的裁切大字（首页为 `DOCTOR`，论文页为 `ARCHIVE`，摄影页隐藏）。
2. **顶部 PRTS 遥测与理智槽（`.ks-top-hud`）**：置于 `_layouts/default.liquid` 主内容顶部，左侧为黑底青边斜切条 `PRTS // DOCTOR · XING · NJU → NUS → SCIENCE TOKYO`，右侧为 `-12°` 斜切按钮 `SANITY | 135/135 | +`（点击 `+` 在 `135/135 → 136/135 → 200/135 → MAX/135` 间循环恢复理智）。
3. **首页 4 板块（`_layouts/about.liquid`）**：
   - `01 // OVERVIEW`：硬阴影白/暗卡片包裹个人简介、带黑底几何前缀图标的研究方向芯片（`◈ LLM / VLA / WM Safety`、`▣ Video Privacy & Security`）及合作邀请提示条。
   - `02 // NEWS`：硬阴影卡片包裹等宽日期动态列表。
   - `03 // SELECTED PUBLICATIONS` & `/publications/`：每篇论文为独立硬阴影作战记录卡（`.ks-pub-row`），右上角贴斜切会议角标（`ACL '26`、`ICCV '25`、`VLDB '24` 为黑底白字青边，`arXiv` 为中性灰标），左侧 `3.5px` PRTS 青竖条（预印本中性灰竖条），完整保留 `#bibsearch`、`BibTeX` 展开与 `medium-zoom` 缩略图放大契约。
   - `04 // THROUGH THE LENS` & `/photography/`：`body.ks-clean-surface` 在摄影画廊页自动关闭等高线与裁切背景字，保持纯净画册浏览体验。

### 3.3 移动端（`< 960px`）

- 顶部固定黑曜石导航条（`DOCTOR // T. XING` + `ABOUT · PUBS` + 主题切换按钮）。
- 首页顶部展开紧凑版黑曜石干员卡（左侧头像叠放缩略版 `+13.5°` 纯白六星，右侧 `LV · Ph.D / ELITE II` 标签、`Tiancheng Xing`、东京科学大学身份、`TRUST ▸▸ 200%` 细条与社交图标行）。

## 4. 文件变更清单

| 文件 | 变更说明 |
| --- | --- |
| `_pages/about.md` | 将 `**Tiancheng Xing (邢天骋)**` 改为纯英文 `**Tiancheng Xing**` |
| `_sass/_variables.scss` | 更新为 L1 等高线冷灰浅色 / PRTS 暗色双主题色板变量 |
| `_sass/_themes.scss` | 映射 `--ks-card`、`--ks-shadow`、`--ks-tab-*`、`--ks-hatch`、`--ks-ghost`、`--ks-ring-stroke` 与等高线 SVG 变量 |
| `_sass/_kyoto_swiss.scss` | 实现黑曜石干员侧栏（`LV` 环、六星头像、`TRUST` 条、三联战术框、装甲块导航）、右侧等高线底板、顶部 `SANITY` HUD、斜切黑底标题配斜线阵、硬阴影档案卡片、右上角会议斜标与移动端黑曜石干员卡 |
| `_includes/sidebar.liquid` | 重构为全英文 L1 干员养成面板（含共享 `#ak-exact-star` SVG 定义） |
| `_includes/mobile_header.liquid` | 品牌文案更新为全英文 `DOCTOR // T. XING`，导航全大写等宽 |
| `_layouts/default.liquid` | 在 `.ks-main-inner` 顶部注入全局 `.ks-top-hud`（含交互式 `SANITY` 按钮）与页面专属裁切背景大字（`DOCTOR` / `ARCHIVE`） |
| `_layouts/about.liquid` | 移除旧 `.ks-top-meta` 与移动端中文名，升级移动端黑曜石干员名片卡，为 Overview 与 News 包裹硬阴影档案卡容器、研究兴趣升级为带前缀图标框芯片、板块头加入斜纹元素 |
| `_layouts/bib.liquid` | 将会议徽标调整为卡片右上角斜切章结构，同时保持全部 `jekyll-scholar` / `common.js` DOM 契约 |
| `_includes/footer.liquid` | 全英文终端页脚 `PRTS // FILE 01 · TOKYO` |

## 5. 护栏与校验

- **PurgeCSS 安全**：所有 `html[data-theme="dark"]`、交互态、`ks-clean-surface` 与 `prefers-reduced-motion` 规则均位于 `/*! purgecss start ignore */ ... /* purgecss end ignore */` 内。
- **全英文校验**：扫描全部渲染模板与 `_pages/about.md`，确保 0 处中文字符残留。
- **静态完整性校验**：校验全部 SCSS 变量引用、大括号配对、PurgeCSS 注释闭合与 Liquid 标签闭合后提交推送。
