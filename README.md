## 设置

| 字段 | 必填 | 说明 |
| --- | :---: | --- |
| `name` | 是 | 入口名称，显示在卡片上 |
| `description` | 否 | 一句简短说明，建议不超过 16 个汉字 |
| `url` | 是 | 目标地址，完整 `http://` 或 `https://` 地址 |
| `icon` | 否 | 内置图标名，默认使用 `link`；名称见下方「内置图标」 |
| `tone` | 否 | 图标配色：`ink`、`blue`、`rose`、`teal`、`orange`、`violet`、`gold`、`green`；默认 `blue` |


`icon` 可以直接使用下面任意名称；无效名称会自动回退为 `link`。想增加图标，可在 [`assets/js/icons.js`](assets/js/icons.js) 的 `window.NAV_ICONS` 中新增一个条目。

- **标志与界面**：`mark`、`sparkle`、`search`、`monitor`、`sun`、`moon`、`arrow-up-right`、`arrow-right`、`chevron-down`、`x`、`link`
- **通用**：`mail`、`globe`、`code`、`terminal`、`cloud`、`music`、`headphones`、`video`、`camera`、`image`、`palette`、`pen-tool`、`layers`、`folder`、`bookmark`、`star`、`heart`、`compass`、`map-pin`、`calendar`、`clock`、`zap`、`book`、`book-open`、`graduation-cap`、`briefcase`、`shopping-bag`、`coffee`、`settings`、`rss`、`database`、`cpu`、`download`、`file-text`、`users`、`send`、`shield`、`play`、`message-circle`、`newspaper`
- **品牌**：`github`、`deepseek`、`bilibili`、`zhihu`、`figma`、`notion`、`douban`、`dribbble`、`gmail`、`youtube`、`anthropic`、`google-gemini`、`google-scholar`、`xiaohongshu`、`x-twitter`、`wechat`、`weibo`、`qq`、`alipay`、`taobao`、`netease-music`

> `x` 是关闭风格的界面图标，品牌 X 请使用 `x-twitter`。品牌图标是其各自权利人的商标，仅作标识之用。


## 第三方图标

- 界面图标来自 [Lucide](https://lucide.dev/)，ISC 许可。
- 品牌标识来自 [Simple Icons](https://simpleicons.org/)，CC0 1.0。
- 许可文本位于 [`assets/licenses/`](assets/licenses/)。
- 页面字体全部取自访问者操作系统，不附带字体文件。

## 许可

本项目采用 [MIT + NO CLAUDE License（MITNC-1.0）](LICENSE)。SPDX 标识符为 `LicenseRef-MITNC-1.0`；完整条款以 [LICENSE](LICENSE) 为准。
