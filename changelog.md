# blog · 变更记录

## 2026-12-18 功能：页脚加「管理后台」链接（用户需求：博客上能跳到管理端）

- `src/data/site.ts` 的 `links` 加一项「管理后台」→ `https://desk.xmsrv.tech/blog`（书桌 desk 的「个人博客」，需要登录）。六套主题的页脚都是遍历 `site.links` 渲染的，不用改主题
- 同日 desk 的博客后台做了手机适配并部署到线上 desk（https://desk.xmsrv.tech），记录在 desk 的 changelog

## 2026-12-16 修复：五套新主题页头/页脚/卡片外壳样式丢失（用户报障"样式都是乱的"）

- 根因：主题生成脚本把**主题目录名**当成类名前缀拼进模板（页面是 `minimal-header`、`minimal-footer`），CSS 选择器写的却是 `.min-header`、`.min-footer`——五套新主题的页头、页脚、卡片外壳全部对不上样式（导航挤在站名下面、链接粘连、页脚不居中）。ink 主题是原文件迁移，不受影响
- 之前为什么没发现：验证脚本只查了卡片内部的类名（在模板里写死、恰好正确），没查外壳类名；截图里明明看得到页头是断的，被当成"设计如此"放过；复核 AI 报了"页脚链接粘连"，我只 grep 了 CSS 文本（存在）就判为误报，没核对 HTML 里的类名。上一轮"线上现在是正常的"的结论是错的
- 修复：生成脚本加 `PREFIX` 映射（minimal→min、dark→dk、magazine→mg、fresh→fr、cozy→cz）；补 `.mg-card`、`.cz-brand__mark` 两条漏写的规则；手账主题去掉首页重复的第二组导航
- 验证（改为不会漏的办法）：①逐主题构建后，**页面里出现的每个 class 都必须在 CSS 里有对应选择器**（6 套 × 6 类页面全过）；②真实浏览器量计算样式：站名与导航同一行、导航为 flex 且有间距、页脚链接间距 19~26px、浅色主题在系统深色偏好下背景仍为浅色、无横向溢出；③自己逐张看截图；④推送后轮询等线上换成新版，再用真实浏览器对线上做同样的量测和截图

- 根因：minimal 等五套浅色主题带 `prefers-color-scheme: dark` 变量覆盖，访客系统为深色时整站变黑。首版截图验收时截图机恰是深色系统，把"全黑"误判为预期行为放过了——**验收必须在浅色/深色两种系统偏好下都看**
- 修复：五套浅色主题（ink/minimal/magazine/fresh/cozy）删除暗色媒体查询、`color-scheme` 固定 `light`；明暗改为由主题决定（要深色切 `dark` 主题），不再跟系统
- 验证：puppeteer 模拟深色/浅色两种系统偏好截图**字节级一致**（39345=39345），确认浅色固定；AI 视觉复核白底黑字、布局正常；线上抓取确认暗色变量残留 0（剩余 1 处 prefers-color-scheme 仅在 theme-color meta，只影响手机状态栏色）

## 2026-12-16 多主题体系（六套风格可切换，约 1 分钟生效）

- **主题机制**：新增 `src/themes/<名>/`（ink 墨白、minimal 极简、dark 暗夜、magazine 杂志、fresh 清新卡片、cozy 暖屋手账），每套含 BaseLayout / Header / Footer / PostCard / PostList / Home + global.css，统一出口 index.ts
- **切换方法**：改 `src/data/site.ts` 里 `theme: 'xxx'` 一个字段 → git push → Actions 构建后约 1 分钟生效。文章、栏目、标签、RSS、desk 后台发文全部不受影响
- **页面层零感知**：`src/layouts/BaseLayout.astro`、`src/components/{PostCard,PostList,Home}.astro` 改为转发器（内部 `await getTheme()`），所有 pages 不直接依赖任何主题
- **CSS 隔离（关键坑）**：主题样式经 `import css from './styles/global.css?raw'` + `<style set:html={css}>` 注入——只有被渲染主题的样式进页面。模块级 `import './styles/global.css'` 和 `<style is:global>@import` 都会被 Vite 合并进共享 bundle、六套样式互相覆盖（实测踩过）
- **主题加载**：`src/lib/theme.ts` 用 `import.meta.glob` 懒加载 + 按路径后缀匹配（glob 键格式随打包器版本变化，不能字符串全等匹配），配置不存在的主题名兜底 ink
- 原 layouts/components/styles 迁入 `themes/ink/`（原墨白风），原 Header/Footer 删除；FormattedDate 保持全局共用
- 除 ink 外五套均带 `prefers-color-scheme` 暗色自适应（dark 固定深色）；magazine 复用标题衬线字体子集并 preload
- 验证：六套逐一切换构建，页面含本主题特征类名、无其他主题特征（零泄漏）；每套截首页+文章页过视觉检查（布局正常、风格到位；fresh 卡片上叠渐变头、页脚贴底、暗色跟随系统均为设计意图）
- 默认主题切为 minimal（用户选定极简为日常形态）
