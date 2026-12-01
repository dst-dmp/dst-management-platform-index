/* ══════════════════════════════════════════════════════════════════════════
   站点数据 —— 想加一个新入口，只改这个文件
   ══════════════════════════════════════════════════════════════════════════

   1. 在 SITES 末尾追加一条（顺序 = 页面顺序，编号自动生成）；
   2. 需要新图标就去 src/components/Icon.tsx 的 ICON_PATHS 里加一条 24×24 路径。

   字段说明：
   - size   'featured' 大卡（第一行左侧）| 'tall' 第一行右侧
            'third'    三宫格之一      | 'strip' 通栏服务状态条
   - colors 卡片描边 / 光晕 / 图标的两个主色
   - words  只对 featured 有效：卡片内滚动的那行小终端
   ══════════════════════════════════════════════════════════════════════════ */

export type IconName = 'home' | 'book' | 'cloud' | 'shield' | 'search' | 'pulse'

export interface Site {
  id: string
  href: string
  name: string
  desc: string
  domain: string
  icon: IconName
  /** Two accent colors: they feed the border glow, the ambient halo and the icon. */
  colors: [string, string]
  /** Grid footprint. */
  size: 'featured' | 'tall' | 'third' | 'strip'
  badge?: string
  /** Featured card only: a rotating list of capabilities. */
  words?: string[]
}

export const SITES: Site[] = [
  {
    id: 'dmp',
    href: 'https://dmp.miraclesses.top',
    name: '饥荒管理平台',
    desc: '一站式饥荒专用服务器管理方案 —— 一键开服、智能运维、面板化托管。',
    domain: 'dmp.miraclesses.top',
    icon: 'home',
    colors: ['#a78bfa', '#e879f9'],
    size: 'featured',
    badge: '',
  },
  {
    id: 'cloud',
    href: 'https://dmp-cloud.miraclesses.top',
    name: '云账号',
    desc: '登录云端，管理自己的服务器。',
    domain: 'dmp-cloud.miraclesses.top',
    icon: 'cloud',
    colors: ['#22d3ee', '#818cf8'],
    size: 'tall',
  },
  {
    id: 'docs',
    href: 'https://docs.miraclesses.top',
    name: '使用文档',
    desc: '安装、部署与常见问题，一切写在这里。',
    domain: 'docs.miraclesses.top',
    icon: 'book',
    colors: ['#60a5fa', '#22d3ee'],
    size: 'third',
  },
  {
    id: 'block',
    href: 'https://dst-block.miraclesses.top',
    name: 'DST Block',
    desc: '社区驱动的联机版黑名单。',
    domain: 'dst-block.miraclesses.top',
    icon: 'shield',
    colors: ['#fb7185', '#fb923c'],
    size: 'third',
  },
  {
    id: 'search',
    href: 'https://dst-search.miraclesses.top',
    name: 'DST Search',
    desc: '按条件查询饥荒房间。',
    domain: 'dst-search.miraclesses.top',
    icon: 'search',
    colors: ['#fbbf24', '#f472b6'],
    size: 'third',
  },
  {
    id: 'status',
    href: 'https://status.miraclesses.top',
    name: '服务状态',
    desc: '各系统的可用性与运行指标。',
    domain: 'status.miraclesses.top',
    icon: 'pulse',
    colors: ['#34d399', '#22d3ee'],
    size: 'strip',
  },
]

export const GRID_CLASS: Record<Site['size'], string> = {
  featured: 'cell cell--featured',
  tall: 'cell cell--tall',
  third: 'cell cell--third',
  strip: 'cell cell--strip',
}
