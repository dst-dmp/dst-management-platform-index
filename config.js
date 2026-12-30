/*!
 * 一方导航 · 全站配置
 * ------------------------------------------------------------
 * 日常维护只需要改这个文件，不需要改 HTML、CSS 或 app.js。
 *
 * 1. 改入口：编辑下面的 links 数组。增删一项，就是增删一个入口。
 * 2. 改搜索：在 search.engines 里增删搜索引擎，{query} 是搜索词占位符。
 * 3. 改主题：appearance.defaultMode 可填 system / light / dark。
 *    访客仍可随时通过右上角按钮切换“跟随 / 明亮 / 黑暗”，选择会保存在浏览器中。
 */
window.NAV_CONFIG = {
  /* ── 品牌信息 ───────────────────────────────────────────── */
  site: {
    name: '星海一隅',
    latinName: 'Miracle',
    tagline: 'Miracle',
    // 浏览器标签标题；可用 {name} 和 {tagline}
    title: '{name} · {tagline}',
    description: '一方导航：把常用的网站收在一处，每一次抵达都只需轻轻一点。',
    // 顶部标志使用的内置图标名，默认 'mark'；也可换成 sparkle、compass 等
    icon: 'sparkle',
  },

  /* ── 首屏文案 ───────────────────────────────────────────── */
  hero: {
    eyebrow: 'A SMALL CORNER OF THE COSMOS',
    title: {
      lead: '去你常去的', // 无衬线
      accent: '地方。', // 细体 + 强调色，与第一行形成层次
    },
    description: '于浩瀚藏一方微光，让目光有处可栖。',
  },

  /* ── 外观 ───────────────────────────────────────────────── */
  appearance: {
    defaultMode: 'system', // 'system' | 'light' | 'dark'
  },

  /* ── 搜索 ───────────────────────────────────────────────── */
  search: {
    enabled: true,
    placeholder: '搜索网页，或输入网址',
    hint: '按 / 快速聚焦 · 输入网址可直接访问',
    hintTouch: '输入网址可直接访问', // 触屏设备上展示的提示
    engines: [
      { id: 'bing', name: 'Bing', url: 'https://www.bing.com/search?q={query}' },
      { id: 'google', name: 'Google', url: 'https://www.google.com/search?q={query}' },
    ],
    defaultEngine: 'bing',
  },

  /* ── 入口列表（建议不超过 10 项） ────────────────────────── */
  linksTitle: '常去常往',
  linksNote: '{count} 个入口 · 点击直达',
  links: [
    {
      name: 'GitHub',
      description: '代码、开源与无限灵感',
      url: 'https://github.com/',
      icon: 'github',
      tone: 'ink',
    },
    {
      name: 'DeepSeek',
      description: '与 AI 对话，探索未至之境',
      url: 'https://chat.deepseek.com/',
      icon: 'deepseek',
      tone: 'blue',
    },
    {
      name: '哔哩哔哩',
      description: '有趣的知识，热爱的生活',
      url: 'https://www.bilibili.com/',
      icon: 'bilibili',
      tone: 'rose',
    },
    {
      name: 'DMP 官网',
      description: 'DMP 唯一指定官网',
      url: 'https://dmp.miraclesses.top/',
      icon: 'bookmark',
      tone: 'violet',
    },
    {
      name: 'DMP 云账号',
      description: '为 DMP 准备的云账号服务',
      url: 'https://dmp-cloud.miraclesses.top/',
      icon: 'cloud',
      tone: 'orange',
    },
    {
      name: 'DMP 文档',
      description: '帮助你快速搭建专服',
      url: 'https://docs.miraclesses.top/',
      icon: 'newspaper',
      tone: 'green',
    },
    {
      name: '橘鸦AI早报',
      description: 'AI大人今天统治人类了吗',
      url: 'https://daily.juya.uk/',
      icon: 'coffee',
      tone: 'gold',
    },
    {
      name: '腾讯云',
      description: '开服基础设施',
      url: 'https://curl.qcloud.com/2hqqUCWI',
      icon: 'terminal',
      tone: 'teal',
    },
    {
      name: '渡口',
      description: '在手机和电视上观看电脑上的视频与图片',
      url: 'https://github.com/miracleEverywhere/Dukou',
      icon: 'send',
      tone: 'orange',
    },
  ],

  /* ── 页脚 ───────────────────────────────────────────────── */
  footer: {
    text: '保持好奇，常去常往',
    copyright: '© {year} · {name} · Miracle',
  },
};
