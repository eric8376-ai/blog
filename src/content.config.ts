import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/**
 * 文章集合。这里只定义「数据长什么样」，与外观完全无关——
 * 换主题时这个文件和 src/content/ 都不用动。
 *
 * 文件即文章：src/content/blog/ 下任意 .md；
 * 带图的文章建议用文件夹：my-post/index.md + 图片放同目录，
 * 正文里 ![](./img.png) 引用，构建时自动压缩优化。
 */
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    pubDate: z.coerce.date(),
    updated: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** 栏目：一篇文章至多属于一个栏目（后台管理，可选） */
    category: z.string().optional(),
    /** true = 草稿，不会构建上线 */
    draft: z.boolean().default(false),
    /** 转载信息：标注原作者与原文出处 */
    repost: z
      .object({
        author: z.string(),
        source: z.string(),
        url: z.string().url(),
      })
      .optional(),
  }),
});

export const collections = { blog };
