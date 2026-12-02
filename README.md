# Miracles · DST Index

一个**单屏、无滚动条**的极简导航页，支持 **跟随系统 / 明亮 / 黑暗** 三种主题。把 Miracles 生态里的六座站点收进一张干净的索引：开服管理、云账号、文档、黑名单、房间查询与运行状态。

冷白 / 近黑两种画布、1px 细线网格、无衬线大标题、超大编号水印，以及唯一的一处信号橙。没有纹理、没有阴影、没有多余装饰。

| 明亮 | 黑暗 |
| --- | --- |
| ![明亮模式](preview/light-desktop-1440x900.png) | ![黑暗模式](preview/dark-desktop-1440x900.png) |

## 设计

- **一张索引，而不是一堆卡片**：六个入口共用 1px 细线网格，静止时与画布融为一体，只有结构本身。
- **超大编号**：右侧 `06` 是水印，也是交互——悬停任意站点会变成它的编号，标签同步切换成 `SERVER / CLOUD / …`。
- **克制的颜色**：明亮模式 `#F7F7F8` 画布、`#111113` 墨色；黑暗模式 `#0A0A0B` 画布、`#F4F4F5` 墨色。唯一强调色明亮为 `#CF3D04`、黑暗为 `#FF5A1F`，只出现在状态点、句号、悬停编号与顶部 2px 横线。
- **悬停即点亮**：格子变纯白（黑暗下为 `#141416`）、顶部信号橙横线从左展开、箭头变橙并轻微位移。
- **Aceternity UI 的轻量化**：`Spotlight` 只留一层微光，`Grid` 只留极淡的 64px 网格，`Card Spotlight` 只留极淡橙色光斑，`TextGenerateEffect` 用于副标题的逐句浮现。

## 三态主题

页头右上角是 **系统 / 明亮 / 黑暗** 分段开关，滑块用 Framer Motion 的 `layoutId` 切换。

- 默认 `system`，实时跟随 `prefers-color-scheme`；系统切换时页面立即响应。
- 选择会写入 `localStorage`（键名 `miracles-theme`），刷新后保持。
- `index.html` 里有一段首帧脚本，在 bundle 之前就把 `data-theme` 写到 `<html>`，**不会闪白**。
- 全站颜色由 CSS 变量驱动，`<html data-theme="dark">` 覆盖一套暗色调色板；`theme-color` meta 同步更新。
- 多标签页之间通过 `storage` 事件同步。
- 开关是三个原生 `<button>`，带 `aria-label`、`aria-pressed` 和键盘焦点环；焦点在开关上时，方向键不会误触发站点选择。

## 特性

- **严格一屏**：`100dvh` + `overflow: hidden`，任何目标尺寸下都不出现滚动条。
- **六个入口**：全部为真实站点，整格可点击。
- **键盘导航**：`← ↑ ↓ →` 选择，`Enter` 打开，`Esc` 取消；鼠标移动自动退出键盘高亮。
- **响应式**：桌面 3 列、平板 2 列、手机 2 列；矮屏 / 横屏自动收进 3 列并隐藏次要文案。
- **安全区**：`env(safe-area-inset-*)`，刘海屏横屏不贴边。
- **可访问性**：语义化结构、可见焦点环、`prefers-reduced-motion` 降级。

## 本地运行

```bash
pnpm install
pnpm dev      # http://127.0.0.1:5273
pnpm build
pnpm preview  # http://127.0.0.1:5274
```

## 目录结构

```text
src/
├── App.tsx                      # 页面骨架、Hero、编号交互、键盘导航
├── index.css                    # 明亮 / 黑暗变量、网格、排版、响应式
├── data/sites.ts                # 六个站点的标题 / 描述 / 链接 / 标签
├── hooks/use-theme.ts           # 三态主题、持久化、跟随系统
├── components/
│   ├── site-entry.tsx           # 单个索引格（悬停光斑、橙色横线、箭头）
│   ├── minimal-backdrop.tsx     # 画布 + 淡网格 + 微光
│   ├── theme-switch.tsx         # 系统 / 明亮 / 黑暗分段开关
│   ├── brand.tsx
│   ├── status-chip.tsx
│   └── ui/
│       ├── spotlight.tsx        # 中性微光 Spotlight
│       └── text-generate-effect.tsx
└── lib/utils.ts                 # cn()
```

## 定制

- 增删站点：编辑 `src/data/sites.ts`，每项包含 `tag / title / description / href / domain`。
- 调色板：`src/index.css` 顶部的 `:root` 与 `:root[data-theme="dark"]`。
- 主题逻辑：`src/hooks/use-theme.ts`；存储键名与首帧脚本保持一致。
- 布局与断点：`src/index.css` 中的 `@media (max-width: …)` 与 `@media (max-height: …)`。

> 更早的一版「羊皮纸 / 衬线标题」设计已存档在 `.archive/parchment-2026-12-02/`，不会参与构建。

## 站点

- <https://dmp.miraclesses.top>
- <https://dmp-cloud.miraclesses.top>
- <https://docs.miraclesses.top>
- <https://dst-block.miraclesses.top>
- <https://dst-search.miraclesses.top>
- <https://status.miraclesses.top>

技术栈：Vite 5 · React 18 · TypeScript · Tailwind CSS 3 · Framer Motion · Lucide Icons。
