---
title: "日记 Local Journal"
published: 2026-11-07
order: 75
description: "完全运行在浏览器里的本地 Markdown 日记本。没有账号、没有云端、没有后端——你的日记就是你自己文件夹里的几个 .md 文件。"
image: "https://opengraph.githubassets.com/1/WWKKX2/Local-Journal"
status: "developing"
tags:
  - Markdown
  - HTML
  - 本地优先
link:
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/Local-Journal"
---

## 它解决什么问题

市面上的日记应用，数据大多躺在别人的服务器上。导出功能常常是残的，格式往往是私有的，服务哪天关了，记录也就没了。

Local Journal 把这件事彻底反过来：日记是**你本地文件夹里的 `.md` 文件**，应用只是一个编辑器。

## 核心特性

- **数据是你的文件**：直接用浏览器文件系统接口读写本地 Markdown，不经过任何服务器
- **没有账号**：打开页面选个文件夹就开始写，换电脑把文件夹拷走即可
- **没有构建**：纯静态页面，不需要 npm install、不需要打包
- **实时预览**：左边写 Markdown，右边同步渲染
- **零依赖 + 联网可选**：默认离线可用，联网只在你主动开启时发生

## 状态

目前仍在打磨中，浏览器支持以 Chrome / Edge 为主（依赖 File System Access API）。README 里记录了部署到 GitHub Pages 的步骤，但还没有正式上线地址。
