/**
 * 站点信息——整个博客唯一需要你日常关注的配置文件。
 * 站名、简介、社交链接都在这里改。
 */
export const site = {
  /**
   * 当前主题（快速切换：改成下面任意一个，git push 后约 1 分钟生效）
   * ink 墨白 · minimal 极简 · dark 暗夜 · magazine 杂志 · fresh 清新卡片 · cozy 暖屋手账
   */
  theme: 'dark',
  /** 站名 */
  title: "Eric's Blog",
  /** 副标题 / 一句话介绍 */
  subtitle: '智周万物，邃见未来',
  /** 站长（文章默认作者） */
  author: 'Eric Lee',
  /** 线上地址 */
  url: 'https://blog.xmsrv.tech',
  locale: 'zh-CN',
  /** 每个页面 head 里的默认描述 */
  description: '个人博客：技术与思考的记录。',
  /** 社交/外链，页脚展示 */
  links: [
    { label: 'GitHub', href: 'https://github.com/eric8376-ai' },
    { label: 'RSS', href: '/rss.xml' },
    // 文章后台（书桌的「个人博客」，需要登录）
    { label: '管理后台', href: 'https://desk.xmsrv.tech/blog' },
  ],
} as const;
