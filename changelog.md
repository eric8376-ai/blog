# blog · 变更记录

## 2026-12-14 栏目（category）支持 — 配合 desk「个人博客」后台

- `src/content.config.ts`：文章 frontmatter 新增可选字段 `category`（一篇文章至多一个栏目）
- 新增页面 `src/pages/categories/index.astro`（栏目索引）与 `src/pages/categories/[category].astro`（栏目文章列表）
- `src/pages/posts/[...slug].astro`：文章页 meta 区显示栏目标记，链接到栏目页
- `src/components/Header.astro`：主导航加「栏目」
- `src/styles/global.css`：`.post__category` 样式（鎏金描边圆角标记）
- 内容与主题分离约定不变：`category` 只是数据字段，栏目页属于主题层可随样式更换

管理入口：书桌 desk（`Crawler2/web/desk`）自媒体组「个人博客」，文章存在 MySQL、发布时经 GitHub 接口写本仓库 `src/content/blog/`。
