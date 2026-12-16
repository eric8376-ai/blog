# blog · 变更记录

## 2026-12-16 修复：浅色主题不再跟随系统深色模式（用户报障"全黑色很难看"）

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
