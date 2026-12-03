export type Site = {
  id: string;
  tag: string;
  title: string;
  description: string;
  href: string;
  domain: string;
};

export const sites: Site[] = [
  {
    id: "dmp",
    tag: "SERVER",
    title: "饥荒管理平台",
    description: "服务器管理、开服与玩家治理的一站式平台。",
    href: "https://dmp.miraclesses.top",
    domain: "dmp.miraclesses.top",
  },
  {
    id: "cloud",
    tag: "CLOUD",
    title: "云账号",
    description: "云端账号，随时随地接入你的服务器。",
    href: "https://dmp-cloud.miraclesses.top",
    domain: "dmp-cloud.miraclesses.top",
  },
  {
    id: "docs",
    tag: "DOCS",
    title: "使用文档",
    description: "从安装配置到开发实践的完整文档。",
    href: "https://docs.miraclesses.top",
    domain: "docs.miraclesses.top",
  },
  {
    id: "block",
    tag: "BLOCK",
    title: "玩家黑名单",
    description: "社区共同维护的玩家黑名单，避开糟糕体验。",
    href: "https://dst-block.miraclesses.top",
    domain: "dst-block.miraclesses.top",
  },
  {
    id: "search",
    tag: "SEARCH",
    title: "房间查询",
    description: "不必进入游戏，也能查询房间信息。",
    href: "https://dst-search.miraclesses.top",
    domain: "dst-search.miraclesses.top",
  },
  {
    id: "status",
    tag: "STATUS",
    title: "运行状态",
    description: "所有站点的实时健康度与历史可用性。",
    href: "https://status.miraclesses.top",
    domain: "status.miraclesses.top",
  },
  // TODO: 换成新站点的真实信息（id 唯一即可，其余字段按需替换）
  {
    id: "new-site",
    tag: "NEW",
    title: "待补充",
    description: "新增站点的介绍，替换这一句即可。",
    href: "https://example.com",
    domain: "example.com",
  },

];
