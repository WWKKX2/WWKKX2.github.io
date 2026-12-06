---
title: "Virshow 博客（本站）"
published: 2026-11-28
order: 110
description: "你正在看的这个站。基于 Firefly 主题二次定制的 Astro 静态博客，自建访客统计、本地音乐播放器、LQIP 图片占位与 GitHub 仓库卡片，由 GitHub Actions 发布到 GitHub Pages。"
image: "https://opengraph.githubassets.com/1/WWKKX2/Lash-Blog"
status: "published"
tags:
  - Astro
  - Svelte
  - Tailwind CSS
link:
  - label: "本站"
    icon: "material-symbols:home"
    value: "https://wwkkx2.github.io/"
  - label: "源码"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/Lash-Blog"
---

## 技术栈

| 分类 | 选型 |
|---|---|
| 框架 | Astro 7.x（静态输出） |
| UI | Svelte 5、Tailwind CSS 4 |
| 内容 | Markdown / MDX（`src/content/posts`） |
| 搜索 | Pagefind 本地全文索引 |
| 代码高亮 | Expressive Code |
| 格式化 / 静态检查 | Biome |
| 包管理 | pnpm（版本锁定在 `package.json`） |

## 在模板基础上改了什么

- **视觉**：暖黄晚霞色相（OKLCH 58）+ 落日壁纸，单侧栏布局，卡片去边框
- **访客统计**：自建计数服务 + 前端组件，默认关闭，可在配置里开
- **音乐播放器**：本地模式，8 首音频与封面全部自托管，播放列表构建时写进 HTML
- **图片**：正文图片懒加载，构建期生成 LQIP 占位；壁纸压缩、动图 GIF 换 WebP
- **仓库卡片**：构建前抓取 GitHub 仓库数据并缓存，避免每次请求 API

## 构建流水线

`pnpm build` 不是单纯的 `astro build`，而是一条链：

1. `generate-github-card-data` —— 生成 GitHub 仓库卡片数据（带缓存）
2. `generate-lqips` —— 生成 LQIP 图片占位
3. `generate-vndb-covers` —— 生成 VNDB 封面（该页面关闭时跳过）
4. `astro build --force` —— 主构建

## 部署

源码在 `Lash-Blog` 仓库，构建产物发布到用户站点仓库 `WWKKX2.github.io`，访问地址即根域名 `https://wwkkx2.github.io/`。

发布走 GitHub Actions（`.github/workflows/deploy.yml`）：pnpm 安装依赖 → 构建 → 补 `.nojekyll` → 上传 artifact → `deploy-pages`，手动触发即可。仓库 Settings → Pages 的 Source 需选 GitHub Actions。

环境要求 Node.js ≥ 22.23.0、pnpm 11.22.0；Windows 下双击 `start.bat` 也能跑 dev / build / preview。
