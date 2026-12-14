# blog · 个人博客

Astro 静态博客，托管在 GitHub Pages。

- 线上地址：<https://blog.xmsrv.tech>
- 发布方式：写 Markdown → `git push` → GitHub Actions 自动构建发布

## 内容与主题分离（这个仓库的核心约定）

```
src/
├── content/blog/     ← ★ 全部文章（Markdown + 图片）。换主题、改样式都不动这里
├── data/site.ts      ← 站点名、作者、链接等站点配置
├── content.config.ts ← 文章 frontmatter 的字段定义（数据层）
│
├── layouts/          ← 主题层：页面骨架
├── components/       ← 主题层：组件
├── styles/           ← 主题层：样式
└── pages/            ← 路由
```

以后想换界面：改 `layouts/ components/ styles/` 三个目录即可；
甚至换到 Hugo / Hexo，`content/blog/` 里的 MD 原样搬走。

## 写文章

纯文字：`src/content/blog/2026-12-01-my-post.md`；
带图：建同名文件夹 `my-post/index.md` + 图片同目录，正文 `![](./img-01.jpg)` 引用（构建时自动压缩优化）。

```markdown
---
title: 标题
description: 一句话摘要
pubDate: 2026-12-01
tags: [随笔]
category: 随想       # 栏目，可选（一篇文章一个栏目）
draft: false        # true = 草稿，不构建上线
repost:             # 转载时标注（可选）
  author: 原作者
  source: 来源
  url: https://...
---

正文……
```

发布：`git add . && git commit -m "新文章" && git push`。

也可以在书桌（desk）后台写：自媒体组「个人博客」里编辑、传图、点发布，
后台会经 GitHub 接口把 MD 写进本仓库并自动触发构建（MD 仍是唯一数据源，
两边同时改同一篇时后保存的覆盖先保存的）。


## 本地开发

要求 Node ≥ 22.22.0（锁定 `astro@7.4.1`）。

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # 构建到 dist/，并重生成标题字体子集
npm run preview
```

## 部署与域名

推送 `main` 自动发布（`.github/workflows/deploy.yml`）。

| 位置 | 值 |
| --- | --- |
| `public/CNAME` / 仓库 Pages 设置 | `blog.xmsrv.tech` |
| DNS（阿里云） | `blog` CNAME → `eric8376-ai.github.io` |

证书由 GitHub Pages 自动签发与续期（Let's Encrypt）。

## 目录补充说明

- `scripts/subset-fonts.mjs`：构建后扫描产物，把思源宋体（SIL OFL 1.1，许可见 `LICENSES/`）裁成标题用字子集（约几十 KB）；源字体放 `assets/fonts/source/`（不入库，下载方式见脚本注释）
- `assets/fonts/source/`：字体源文件目录，`.gitignore` 已排除
