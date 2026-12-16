/**
 * 主题注册表与加载器。
 *
 * 各主题在 src/themes/<名>/ 下，统一出口 index.ts 导出：
 *   BaseLayout / Header / Footer / PostCard / PostList / Home
 * 页面层不直接 import 主题，而是经 src/layouts/、src/components/ 的转发器
 * （转发器内部 await getTheme()），因此换主题不需要改任何页面。
 *
 * 用 import.meta.glob 懒加载（而不是静态 import 注册表）：只有当前主题的
 * 组件与样式会被加载，其他主题的 CSS 不会进入页面（静态全量 import 会把
 * 六套样式打进一个共享 bundle，互相覆盖）。
 */
import { site } from '../data/site';

export type ThemeModule = {
  BaseLayout: any;
  Header: any;
  Footer: any;
  PostCard: any;
  PostList: any;
  Home: any;
};

const modules = import.meta.glob<ThemeModule>('../themes/*/index.ts');

export const THEME_NAMES = Object.keys(modules)
  .map((k) => k.split('/')[3])
  .sort();

function loaderFor(name: string) {
  // glob 的键格式随打包器版本变化（相对/带前缀），统一按后缀匹配
  const entry = Object.entries(modules).find(([k]) => k.endsWith(`/${name}/index.ts`));
  return entry ? entry[1] : undefined;
}

export async function getTheme(): Promise<ThemeModule> {
  const load = loaderFor(site.theme) ?? loaderFor('ink'); // 配置了不存在的名字时兜底墨白
  if (!load) throw new Error('没有任何可用主题（src/themes/ 为空？）');
  return await load();
}
