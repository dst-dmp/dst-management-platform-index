# 导航页 · DST Management Platform Index

饥荒管理平台生态的导航页。**React 19 + Vite + TypeScript**，
动效全部来自 [`React Bits`](https://reactbits.dev)：极光背景、逐字入场、光标描边辉光、
点击火花、域名跑马灯。整页一屏，深/浅两套主题。

| 深色 | 浅色 |
| --- | --- |
| ![深色桌面端](docs/preview/desktop-dark.jpg) | ![浅色桌面端](docs/preview/desktop-light.jpg) |

![悬停状态](docs/preview/desktop-dark-hover.jpg)

![移动端](docs/preview/mobile-dark.jpg)

## 用了哪些 React Bits

组件源码已复制到 `src/reactbits/<组件名>/`（TS + CSS 版本），可以随意改：

| 组件 | 位置 | 用在哪 |
| --- | --- | --- |
| [`Aurora`](https://reactbits.dev/backgrounds/aurora) | `src/reactbits/Aurora` | 全屏极光背景，鼠标视差，深/浅各一层交叉淡入 |
| [`SplitText`](https://reactbits.dev/text-animations/split-text) | `src/reactbits/SplitText` | 主标题「饥荒宇宙」逐字上升入场，悬停有磁吸感 |
| [`ShinyText`](https://reactbits.dev/text-animations/shiny-text) | `src/reactbits/ShinyText` | 副标题「一站直达」循环扫光 |
| [`DecryptedText`](https://reactbits.dev/text-animations/decrypted-text) | `src/reactbits/DecryptedText` | 顶部徽标 `MIRACLE · DST ECOSYSTEM INDEX` 乱码解密 |
| [`BorderGlow`](https://reactbits.dev/components/border-glow) | `src/reactbits/BorderGlow` | 每张卡片的网格渐变描边 + 跟随光标的外发光 |
| [`ClickSpark`](https://reactbits.dev/animations/click-spark) | `src/reactbits/ClickSpark` | 页面任意位置点击迸出火花 |
| [`LogoLoop`](https://reactbits.dev/components/logo-loop) | `src/reactbits/LogoLoop` | 主标题下方的域名跑马灯 |

## 设计

- **一屏的星图**：背景是一张铺满视口的 `Aurora`，深色主题是紫/青/品红的极光，
  浅色主题换成饱和的浅紫/青/粉；两套各渲染一层，用 CSS `opacity` 交叉淡入，
  非当前主题那层 `paused`，完全不跑帧。
- **标题即动效**：`SplitText` 逐字上升（带遮罩），鼠标划过字母会被「吸」起来；
  第二行 `ShinyText` 让一道高光循环扫过「一站直达」。
- **玻璃 + 光**：每张卡片是一块半透明玻璃面板（`backdrop-filter`），
  底下垫一团自身主色的光晕，`BorderGlow` 再在指针靠近边缘时点亮彩色描边，
  内部还有一束跟随光标的聚光和一次斜向扫光。
- **浅色主题也是「有光的」**：极光的亮带在亮底上会很快褪掉，所以浅色主题额外铺了一层
  低透明度的彩色雾气（`.backdrop::after`，只在 `[data-theme="light"]` 下生效），
  并把白色蒙版/压暗层调到最轻，整页保持通透的淡紫/青/粉，而不是一张白纸。
- **文字永远压得住背景**：极光一直在流动，亮带飘到标题后面时对比度会掉到 4:1 以下。
  所以「标题 + 域名跑马灯」共用一层径向 `--intro-scrim`（深色压暗 / 浅色提亮），
  实测副标题和跑马灯的对比度稳定在 10:1（深色）/ 8:1（浅色）以上。
- **点击有反馈**：`ClickSpark` 在整个页面上监听点击，火花会自动取主题色。
- **小细节**：品牌环形渐变自转、状态卡的心跳光晕、特性卡里滚动的「一键开服 / 智能运维 / 面板托管」、
  页脚实时本地时间。

## 关于 BorderGlow 的一处改写

React Bits 的 `BorderGlow` 默认有两层内部装饰，在**半透明**面板上会露馅：

1. `::after` 用 conic 遮罩在卡片中间挖一个洞做「边缘填充」，指针移到卡片边缘时看起来像
   **中间有一块把光挡住了**；
2. `::before` 会用卡片底色再涂一遍 padding-box，半透明底色叠两次会变暗，形成一道扫过的暗楔。

所以 `src/styles.css` 里把它们改掉了：`fillOpacity` 设为 `0` 关掉 `::after`；
`::before` 重写成用 `mask: … content-box, …; mask-composite: exclude` 的 **1px 渐变描边环**
（`background` 仍是组件注入的 `--gradient-*` 网格）。卡片的内部光改由 `.card__glow`（跟随光标）
和 `.card::before`（常驻主色调）负责，中间不再出现「挡光」的边界。

## 技术要点

- **主题**：三态（浅色 / 深色 / 跟随系统），右上角分段开关（滑块用 `--slot` 位移）。
  `index.html` 里的首帧脚本在 bundle 之前就把 `data-theme` 写进 `<html>`，不闪白；
  键名仍是 `theme-mode`（兼容迁移旧的 `theme`）。
- **依赖**：`gsap` + `@gsap/react`（`SplitText` 用）、`motion`（`DecryptedText` 用），
  其余组件零依赖、纯 Canvas/CSS。
- **性能**：整页只有 **2 个 WebGL context**（背景深浅两层），卡片全部是 CSS；
  `Aurora` 自带可见性/离屏暂停，`dpr` 上限 1.5。
- **降级**：探测不到 WebGL2 时，背景回退成纯 CSS 渐变；`prefers-reduced-motion: reduce`
  下冻结所有 shader 与动画，`SplitText`/`DecryptedText` 直接输出静态文本。
- **可访问性**：卡片是原生 `<a target="_blank" rel="noopener noreferrer">`，焦点环取卡片主色；
  乱码文本带 `sr-only` 原文，装饰性 canvas 全部 `aria-hidden`。
- **响应式**：12 列 Bento 栅格，1000 / 880 / 620px 三档断点，窄屏全部堆成一列。

## 开发

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # tsc -b && vite build → dist/
npm run preview    # 预览构建产物
npm run typecheck  # 仅类型检查
```

## 目录

```
index.html              入口 + 首帧主题脚本
public/img/             favicon、跟随系统图标

src/main.tsx            挂载入口（StrictMode + createRoot，仅此而已）
src/App.tsx             页面装配：背景 / 顶栏 / 主视觉 / 跑马灯 / 卡片 / 页脚
src/sites.ts       ⭐️ 站点数据 —— 加新入口只改这里
src/theme.ts            主题状态（浅/深/跟随系统）与每张卡片的底色
src/hooks.ts            媒体查询、本地时钟、WebGL2 探测
src/lib/color.ts        颜色工具（hex → rgba / HSL）
src/components/
  Backdrop.tsx          React Bits <Aurora /> 背景（深浅两层交叉淡入）
  Hero.tsx              <SplitText /> + <ShinyText /> + <DecryptedText />
  Ticker.tsx            React Bits <LogoLoop /> 域名跑马灯
  SiteCard.tsx          React Bits <BorderGlow /> 卡片 + 内部聚光/扫光
  TopBar.tsx            品牌 + 「N entries」+ 主题开关
  ThemeSwitch.tsx       三态分段开关
  Footer.tsx            版权 / 本地时间 / 技术署名
  Icon.tsx              站点图标与箭头（24×24 描边路径）
src/styles.css          设计变量（深/浅两套）+ 布局 + 动效
src/reactbits/          从 React Bits 复制来的组件（可自由修改）
```

## 维护站点

编辑 **`src/sites.ts`** 里的 `SITES` 数组即可（顺序 = 页面顺序，编号自动生成）：

```ts
{
  id: 'status',
  href: 'https://status.miraclesses.top',
  name: '服务状态',
  desc: '各系统的可用性与运行指标。',
  domain: 'status.miraclesses.top',
  icon: 'pulse',                 // home | book | cloud | shield | search | pulse
  colors: ['#34d399', '#22d3ee'],// 卡片描边 + 光晕的两个主色
  size: 'strip',                 // featured | tall | third | strip（对应栅格占位）
}
```

`featured` 卡片额外支持 `words: ['一键开服', ...]`，会渲染成滚动的小终端行。
新增图标时在 `src/components/Icon.tsx` 的 `ICON_PATHS` 里补一条 24×24 描边路径，
同时把名字加进 `src/sites.ts` 的 `IconName`。

## 部署

`npm run build` 生成 `dist/`（`index.html` + `assets/` + `img/`），整目录上传到域名根目录即可。
资源使用根路径（`/img/...`），因此站点需要部署在根目录。

## 与旧版

旧版是单个 `index.html`（内联 CSS/JS，纯 CSS 光斑背景），仍在 git 历史：
`git show a74be61:index.html`。主题行为与 localStorage 键名保持一致，视觉上完全重做。
