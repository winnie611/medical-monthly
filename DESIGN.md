---
name: 医学资讯月报 · 临床处方集
description: 单文件移动端 H5 医学月报：宋体刊头、目录页与细线条目组成的“可滑动临床处方集”，无阴影、无卡片。
colors:
  paper: "#F1F3EC"
  paper-2: "#E4E9DF"
  surface: "#FAFBF7"
  ink: "#142019"
  ink-2: "#3F4F47"
  ink-3: "#56665E"
  rule: "#C6D0C6"
  rule-strong: "#9EADA3"
  line-control: "#7C8C83"
  forest: "#0E2A21"
  forest-2: "#173A2F"
  cream: "#F4EEDF"
  cream-dim: "#C3D0C6"
  accent: "#D2471E"
  accent-strong: "#B23A17"
  accent-soft: "#F29B76"
  verify: "#0F6B57"
typography:
  display:
    fontFamily: "Songti SC, STSong, Noto Serif SC, Source Han Serif SC, STZhongsong, SimSun, serif"
    fontSize: "clamp(42px, 12vw, 76px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "0.04em"
  headline:
    fontFamily: "Songti SC, STSong, Noto Serif SC, Source Han Serif SC, STZhongsong, SimSun, serif"
    fontSize: "clamp(25px, 6.4vw, 29px)"
    fontWeight: 700
    lineHeight: 1.35
    letterSpacing: "0.05em"
  section-title:
    fontFamily: "Songti SC, STSong, Noto Serif SC, Source Han Serif SC, STZhongsong, SimSun, serif"
    fontSize: "clamp(28px, 7vw, 32px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "0.05em"
  entry-title:
    fontFamily: "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans SC, sans-serif"
    fontSize: "clamp(17.5px, 4.6vw, 19px)"
    fontWeight: 600
    lineHeight: 1.55
    letterSpacing: "0.005em"
  body:
    fontFamily: "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans SC, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "PingFang SC, Hiragino Sans GB, Microsoft YaHei, Noto Sans SC, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.12em"
  meta:
    fontFamily: "SFMono-Regular, Menlo, Consolas, Liberation Mono, monospace"
    fontSize: "12.5px"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0.03em"
rounded:
  xs: "3px"
  sm: "4px"
  md: "6px"
  lg: "8px"
  pill: "999px"
  circle: "50%"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "34px"
  "10": "46px"
  "14": "60px"
components:
  button-primary:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
    typography: "{typography.body}"
  button-primary-hover:
    backgroundColor: "{colors.forest-2}"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 16px"
  button-ghost-hover:
    backgroundColor: "{colors.paper-2}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    height: "44px"
  share-button:
    backgroundColor: "transparent"
    textColor: "{colors.cream}"
    rounded: "{rounded.md}"
    height: "44px"
    padding: "0 14px"
  rail-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.sm}"
    height: "44px"
    padding: "0 12px"
  rail-chip-active:
    backgroundColor: "{colors.forest}"
    textColor: "{colors.cream}"
    rounded: "{rounded.sm}"
    height: "44px"
  type-tag:
    backgroundColor: "transparent"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.pill}"
    height: "22px"
    padding: "0 9px"
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    height: "56px"
    padding: "0 6px 0 14px"
  toc-item:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "0"
    height: "46px"
    padding: "11px 0 10px"
---

# Design System: 医学资讯月报 · 临床处方集

## Overview

**Creative North Star: "临床处方集"（Clinical Formulary Ledger）**

这本月报被设计成一本可以滑动的处方集，而不是一个资讯 App。首屏是一张深墨绿的封面：大号宋体刊头、等宽日期区间、一枚略向左倾斜的朱红“核对章”与一个压在封面暗色边缘上的搜索框；紧接着就是两列“本期目录”，16 个科室带点线与条数。目录本身就是首屏的主视觉，医生打开链接的第一眼就能看见“本期覆盖哪些科室、各有多少条”。

目录之下是“核查说明”，然后是粘在顶部的科室导航轨，以及按科室分组的 46 条资讯条目。每条条目都像处方笺上的一行记录：等宽日期与来源、细线分隔、一个可展开的“原文重点”区（字段表 + 带朱红小方块的要点 + 原始链接）。没有卡片、没有圆角容器、没有投影、没有插画；层级完全靠字体、留白和 1px 细线建立。信息密度中等偏高，但每条要点保持 15px/1.8 的行高，适合手机短时精读。

**Key Characteristics:**
- 冷灰绿纸张底 + 深墨绿封面与页脚，首尾呼应成一册书的开合。
- 宋体只承担刊头、章节标题与“核对章”数字；条目标题和正文用黑体，日期、DOI 与计数用等宽字体。
- 没有投影和卡片：条目之间只有 1px 细线，状态靠颜色、下划线与朱红小方块表达。
- 所有交互控件触控高度 ≥44px；正文与浅底文字对比度 ≥4.5:1。

## Colors

冷灰绿纸张与深墨绿墨色构成安静的阅读底色，朱红是唯一的高饱和色，只出现在“核对、标记、当前位置”三类语义上。

### Primary
- **朱红核对色 / Seal Vermilion** (`accent`): 封面核对章的圆环与虚线内环、刊头“月报”后的方形句点、科室标题前的方块、要点列表的方块标记、阅读进度条与搜索框聚焦底线。只做装饰性标记、图形与 ≥3:1 的大号数字。
- **朱红文字色 / Seal Vermilion Deep** (`accent-strong`): 浅底上的朱红文字与链接式按钮（目录悬停、`展开全部条目`、`展开本专科`），以及焦点环；在纸张底上保持 ≥4.5:1。
- **浅朱红 / Seal Vermilion Tint** (`accent-soft`): 深墨绿封面与页脚上的印章文字、焦点环。
- **处方绿 / Formulary Green** (`verify`): “原文重点”字段标签与方块、“核查说明”标题方块、未收录说明的展开按钮、`命中` 提示；在纸张底上对比度 5.76:1。

### Neutral
- **诊室纸张 / Clinic Paper** (`paper`): 页面主背景、粘性导航轨背景、页脚以上的全部内容区。
- **纸背 / Paper Shadow Tone** (`paper-2`): 次级按钮与标签的悬停底色。
- **处方笺白 / Form Surface** (`surface`): 搜索框、导航轨胶囊（chip）的底色。
- **墨绿黑 / Forest Ink** (`ink`): 正文、条目标题、目录科室名、分区标题。
- **次墨 / Secondary Ink** (`ink-2`): 核查说明正文、来源摘要、未展开的导航胶囊文字。
- **淡墨 / Tertiary Ink** (`ink-3`): 等宽日期、条数、字段名、原文链接的 URL 文本。
- **深墨绿 / Deep Forest** (`forest`): 封面与页脚背景、主按钮、折叠态加号按钮、提示条。
- **墨绿浅阶 / Deep Forest Raised** (`forest-2`): 深底按钮与提示条悬停。
- **奶油纸 / Cream** (`cream`): 深底上的标题、按钮文字、印章外的刊头字。
- **奶油灰 / Cream Dim** (`cream-dim`): 深底上的说明文字、期号标签、封面次要信息。
- **细线 / Hairline** (`rule`): 目录行、条目之间、科室列表底部的 1px 分隔线。
- **强线 / Strong Hairline** (`rule-strong`): 章节标题下的粗线以下的虚线分隔、模块上下边线、目录点线。
- **控件描边 / Control Stroke** (`line-control`): 搜索框、导航胶囊、次级按钮的 1px 边框（对纸底 3.16:1，满足非文本对比要求）。

### Named Rules
**The Verification Ink Rule.** 朱红只用于“核对与定位”：印章、方块标记、进度条、聚焦底线。大面积朱红底色被禁止；浅底上的朱红文字一律使用 `accent-strong`，`accent` 只做图形或 ≥24px 的大字。
**The Ink-on-Dark Rule.** 深墨绿底上的次级文字使用 `cream-dim`，严禁直接把 `ink-3` 放到深底上；浅底上的正文禁止使用 `accent` 原文色。

## Typography

**Display Font:** Songti SC / STSong / Noto Serif SC / SimSun（宋体栈）
**Body Font:** PingFang SC / Hiragino Sans GB / Microsoft YaHei / Noto Sans SC（黑体栈）
**Label/Mono Font:** SFMono-Regular / Menlo / Consolas / Liberation Mono（等宽栈）

**Character:** 宋体承担“刊头与章节”的书籍感，黑体承担“阅读与操作”的清晰度，等宽字体负责日期、期号、条数与 URL 的可核对感。三套字体各司其职，不混用角色；全部为系统字体，不加载外部字体文件。

### Hierarchy
- **Display**（700，`clamp(42px, 12vw, 76px)`，1.08，字距 .04em）：仅用于封面刊头“医学资讯 / 月报”两行。
- **Section Title**（宋体 700，28→32px，1.2，字距 .05em）：`本期目录`、`核查说明` 标题与各科室标题（科室 25→29px，1.35）。
- **Entry Title**（黑体 600，17.5→19px，1.55）：资讯标题，整行可点击展开；手机端最多 2–3 行。
- **Body**（黑体 400，15px 手机 / 15.5px 宽屏，1.8）：展开后的“原文重点”列表；字段值 14–14.5px/1.7；核查说明 13.5px/1.8。
- **Label**（黑体 600，12px，字距 .12em）：`原文重点` 字段标签；类型标签 11.5px、字距 .08em。
- **Meta**（等宽 400，12.5px，字距 .03em）：条目日期、封面日期区间、`原文链接` URL、目录与胶囊中的条数。

### Named Rules
**The Display-Only Serif Rule.** 宋体只出现在刊头、章节标题、核对章数字与页脚“本期完”；条目标题、按钮、标签一律黑体，避免小字号宋体在 Windows/Android 上发虚。
**The Tabular Meta Rule.** 所有日期、期号、条数与 URL 使用等宽字体；日期展示为 `YYYY.MM.DD`，同时在 `<time datetime>` 中保留 ISO 原值。

## Layout

- **容器**：单列居中，最大宽度 760px（`--wrap`），左右安全内边距 20px（≤359px 时 16px），内容区 720px。
- **首屏顺序**：深墨绿封面（20px 顶距 + 1px 细线 + 刊头/核对章 + 日期行 + 说明）→ 搜索框以 `-30px` 负外边距压在封面下缘 → `本期目录`（两列网格，列距 32px，`医疗政策与行业动态` 一项横跨两列）→ `核查说明`（上下细线，不需要卡片）。
- **粘性导航轨**：位于目录与核查说明之后、第一个科室之前，`position: sticky; top: 0`，高 56px（44px 胶囊 + 上下 5px + 2px 边线），横向可滑动并隐藏滚动条。科室区块设置 `scroll-margin-top: calc(--rail-h + 16px)`，点击目录或胶囊跳转时标题不会被导航轨遮挡。
- **科室区块**：上间距 38px（≥640px 时 46px），标题行下为 1.5px 墨色实线，条目间 1px 细线，列表底部 1px 细线。
- **条目内部**：折叠时显示 日期 + 类型标签 + 标题 + 来源摘要；展开时来源摘要折叠消失，依次出现字段表（发布日期 / 发布机构/期刊 / 资讯类型，左列 92px）、虚线分隔的“原文重点”列表、等宽原文 URL、主次按钮。
- **响应式断点**：`max-width: 359px`（收窄内边距、字段表改单列）、`min-width: 640px`（放大标题与条目字号）、桌面端仍保持 760px 单列阅读宽度。
- **间距节奏**：4 / 8 / 12 / 16 / 20 / 24 / 34 / 46 / 60px；条目头部内边距 18px 0 16px（宽屏 22px 0 20px），展开区底部 24px。

## Elevation & Depth

**完全扁平，零投影。** 整个系统没有任何 `box-shadow`、`text-shadow`、渐变或毛玻璃。深度由三件事表达：深墨绿封面与页脚的“墨块”对比、细线分隔的纸张层次、以及搜索框跨在深色封面与浅色纸面交界处的叠压关系。折叠/展开是唯一带位移感的变化（箭头旋转 45°、内容以 `grid-template-rows: 0fr → 1fr` 展开）。

### Named Rules
**The Flat Ledger Rule.** 禁止卡片、阴影、渐变与模糊；需要区分模块时，用 1px/1.5px 细线、上下留白或整块深墨绿底色，而不是浮起的面板。

## Shapes

- 直角是默认：条目、字段表、目录行、要点列表均无圆角。
- 小圆角只给控件：导航胶囊与次级按钮 4px，主按钮/分享按钮/回到顶部/提示条 6px，搜索框 8px，期号标签 3px，焦点环 2px。
- 胶囊形（999px）只用于 22px 高的类型标签（指南 / 共识 / 研究 / 政策…）。
- 圆形只用于三处：封面核对章（旋转 -6°，1.5px 实线外环 + 虚线内环）、条目右侧 22px 的加号按钮（展开后旋转成 × 并填充墨绿）、空状态图标。
- 朱红方块是品牌记号：刊头“月报”后的方形句点、科室标题前的 8px 方块、要点前的 5px 方块、目录与核查说明的 7px 方块。禁止用 >1px 的彩色左边框来做强调。

## Components

### Buttons
- **Shape:** 6px 圆角，最小高度 44px，水平内边距 16px，内联 SVG 图标 15px 与文字间距 8px。
- **Primary（打开原文）:** `forest` 底 + `cream` 字 + 1px `forest` 边框；悬停 `forest-2`，按下 `#0A1F18`；外链图标在文字左侧，`target="_blank"` + `rel="noopener noreferrer"`。
- **Ghost（复制链接）:** 透明底 + 1px `line-control` 描边 + `ink` 字；悬停 `paper-2` 底 + `ink-3` 描边；按下 `rule` 底。
- **Share（分享本期）:** 封面与页脚上的描边按钮，透明底 + `cream` 字 + `rgba(244,238,223,.42)` 描边；悬停 `forest-2`。手机上优先调用系统分享，不可用时复制当前页面 URL 并提示。
- **Text button（展开全部条目 / 展开本专科）:** 无边框，`accent-strong` 字，下划线用 `rule-strong` 并在悬停时变实色；最小高度 44px。

### Chips (科室导航胶囊)
- **Style:** 44px 高、4px 圆角、`surface` 底、1px `line-control` 描边、`ink-2` 文字 13.5px，右侧等宽条数 11.5px。
- **State:** 悬停 `paper-2` 底 + `ink` 字；当前科室用 `forest` 底 + `cream` 字（`aria-current="true"`），条数改为 `cream-dim`；条目的高亮随滚动位置更新，并自动把当前胶囊滑到导航轨中间。

### Type Tag (类型标签)
- **Style:** 22px 高、999px 胶囊、透明底、1px 边框；默认 `ink-2` 字 + `rule-strong` 边框；`指南 / 共识` 用 `accent-strong` 字与同色边框；`政策` 用 `verify` 字与同色边框。
- **Behavior:** 只读状态标识，不可点击；文案使用数据中的 `tag` 字段。

### Search Field (搜索框)
- **Style:** 56px 高、8px 圆角、`surface` 底、1px `line-control` 描边；左侧 18px 放大镜图标，输入文字 16px（避免 iOS 聚焦缩放），占位文字 `ink-3`。
- **Focus:** 边框转为 `forest`，底边出现 2px `accent` 线条（从左向右展开）。
- **Clear:** 输入非空时显示 44×44 的清除按钮；`Esc` 也可清空。搜索激活时隐藏目录与核查说明，只保留命中科室与条目，并在条目下方显示“命中要点 / 命中来源 / 命中分类”的一行提示（`verify` 色标签 + 最多两行摘要）。

### TOC Item (目录行)
- **Style:** 两列网格 `auto 1fr auto`：科室名 15px/500 + 点线（`1px dotted rule-strong`）+ 等宽条数 12.5px；行高 46px、底部 1px `rule` 细线。
- **State:** 悬停时科室名与条数转为 `accent-strong`、点线变色；整行可点击，平滑滚动到对应科室并把该科室标记为当前。
- **Wide variant:** `is-wide` 横跨两列，仅用于名称最长的 `医疗政策与行业动态`。

### Ledger Entry (资讯条目 · 签名组件)
- **Header:** 等宽日期 + 可选日期说明 + 类型标签 → 标题（黑体 600）+ 右侧 22px 圆形加号 → 来源摘要 13px `ink-3`。
- **Interaction:** 标题按钮带 `aria-expanded` / `aria-controls`，其 `::after` 覆盖整个头部，使日期、标题、来源摘要均可点击；展开后加号旋转 45° 并填充 `forest`，来源摘要平滑折叠，正文区 `aria-hidden` 与 `inert` 同步切换。
- **Expanded body:** 字段表（发布日期 / 发布机构/期刊 / 资讯类型）+ 虚线上边框的 `原文重点` 列表 + 等宽 URL 行 + `打开原文` / `复制链接` 按钮。要点列表项左侧 5px 朱红方块，15px/1.8。
- **Special case:** 日期说明（如“网络预发表，刊于2027年第1期”）同时出现在条目头部与展开后的发布日期旁。

### Seal (核对章 · 签名组件)
- 直径 `clamp(94px, 27vw, 122px)` 的圆形印章，`rotate(-6deg)`，1.5px `accent` 外环 + 5px 内缩的虚线内环；内部自上而下为宋体数字（刊总条数）、`条已核原文`、等宽月份。数字与文字取自 `REPORT_DATA.meta.total`，不写死在 DOM 中。

### Sticky Rail & Reading Progress
- 2px 高的固定阅读进度条位于最顶层，`accent` 色，用 `transform: scaleX()` 更新。
- 右下角 46px 方形回到顶部按钮，滚动超过 600px 后出现；提示条（toast）固定在底部 78px 处，2.2 秒后自动消失，避免遮挡回到顶部按钮。

## Do's and Don'ts

### Do:
- **Do** 用 1px `rule` / 1.5px `ink` 细线和留白划分模块，保持“纸面账本”的平面感。
- **Do** 保持每个可点击控件（目录行、胶囊、按钮、搜索清除、回到顶部）≥44px 的触控高度。
- **Do** 深底文字使用 `cream` / `cream-dim`，浅底正文使用 `ink` / `ink-2` / `ink-3`；朱红文字在浅底上只用 `accent-strong`。
- **Do** 让日期、来源、原文链接在折叠与展开两种状态下都能被看到或一步到达；URL 原文以等宽字体完整显示，`复制链接` 在失败时回退到 `execCommand` 并给出提示。
- **Do** 用 `aria-expanded`、`aria-controls`、`aria-current`、`aria-live`、`inert` 与 `<time datetime>` 表达状态；在 `prefers-reduced-motion: reduce` 下关闭过渡并改用即时滚动。
- **Do** 通过 `src/data.js` 更新条目的标题、要点、日期与链接，再运行 `node src/build.mjs` 重新生成单文件 `index.html`。

### Don't:
- **Don't** 给条目、目录或搜索框加投影、渐变、毛玻璃或大圆角卡片；不要嵌套卡片。
- **Don't** 用 >1px 的彩色左边框/右边框做强调，也不要用 emoji 代替图标；图标一律内联 SVG。
- **Don't** 在刊头上方添加小标签式眉标（kicker），或给标题使用渐变文字。
- **Don't** 把宋体用于 17px 以下的正文或按钮文字。
- **Don't** 在数据中编造来源、日期、链接或研究结论；每条要点保持 100–200 字并保留原文的适用人群与限定条件。
