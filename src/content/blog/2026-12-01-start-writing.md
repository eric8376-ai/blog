---
title: 开始写作：这个博客怎么用
description: 三分钟说明：文章放在哪、图片怎么放、草稿怎么存、怎么发布。
pubDate: 2026-12-01
tags: [博客]
---

## 一篇文章 = 一个 Markdown 文件

所有文章都在 `src/content/blog/` 目录下，写完 `git push` 自动发布，一分钟左右上线。

**纯文字的文章**，直接放一个 `.md` 文件：

```
src/content/blog/
└── 2026-12-01-my-first-post.md
```

**带图片的文章**，建一个同名文件夹，图片放里面，正文用 `./文件名` 引用：

```
src/content/blog/
└── 2026-12-01-my-photos/
    ├── index.md          ← 正文里写 ![](./img-01.jpg)
    ├── img-01.jpg
    └── img-02.png
```

图片在构建时会自动压缩、转 WebP、按屏幕尺寸生成多档，不用手动处理体积。

## 文件头的写法

每篇文章开头用一段 frontmatter 声明元信息：

```markdown
---
title: 文章标题（必填）
description: 一句话摘要，会显示在列表和搜索引擎里
pubDate: 2026-12-01
tags: [随笔, 技术]
draft: false
---

正文……
```

常用字段就这几个：

- `title` / `description` / `pubDate`：标题、摘要、发布日期
- `tags`：标签，会自动生成标签页
- `draft: true`：草稿。写了但不想发布时用，构建时会被跳过
- `repost`：转载别人文章时标注原作者和原文链接（本站第一篇文章就是示例）

## 发布

```bash
git add . && git commit -m "新文章：xxx" && git push
```

推送到 `main` 分支后 GitHub Actions 自动构建发布，不需要其他操作。

## 换主题会动到文章吗

不会。文章（`src/content/blog/`）和外观（`src/layouts/`、`src/components/`、`src/styles/`）是分开的两层，换主题只改后者。Markdown 是通用格式，哪天想换 Hugo / Hexo，文件原样搬走就行。
