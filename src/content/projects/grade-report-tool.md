---
title: "成绩报告工具"
published: 2026-10-02
order: 100
description: "面向新高一 / 高二 / 高三的成绩记录与分析工具。支持「3+1+2」新高考选科，六科成绩录入、雷达图、趋势折线、单科与总分统计、院校层次参考。单文件 HTML，双击即用，数据只存在本机。"
image: "https://opengraph.githubassets.com/1/WWKKX2/Grade-Report-Tool"
status: "published"
tags:
  - HTML
  - Canvas
  - 本地优先
link:
  - label: "在线使用"
    icon: "material-symbols:open-in-new"
    value: "https://wwkkx2.github.io/Grade-Report-Tool/"
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/Grade-Report-Tool"
---

## 为什么做这个

高中三年考了那么多次试，成绩散在成绩单、班级群和自己的记忆里，想知道「这学期到底有没有进步」「哪一科在拖后腿」，往往得手工翻一堆纸。

这个工具把每次考试的六科成绩录进去，剩下的交给图表和统计。

## 功能

- **六科成绩录入**：语文 / 数学 / 外语 / 首选二选一 / 再选四选二，按「3+1+2」组合来
- **概览**：总分平均、最近一次完整考试总分、院校层次参考、六科平均横向条形
- **成绩**：按考试 / 按科目双视角查看
- **图表**：自研 Canvas 雷达图（得分率归一）+ 趋势折线，缺考自动断线、绝不补 0
- **统计**：单科平均（含不完整考试的已录科目）、总分平均（仅统计完整考试）
- **设置**：选科组合、自定义满分、院校层次区间编辑器、导出 / 导入 / 清空
- **深色模式 + 响应式**：跟随系统切换，桌面 / 平板 / 手机都能用

## 技术形态

单个 `.html` 文件（约 3200 行，HTML + CSS + JS 全内联）。没有 CDN、没有 `fetch`、没有 ES Module、不需要服务器、不需要构建，Chrome / Edge / Firefox 双击就能开。

数据存在浏览器 `localStorage`，同一台电脑、同一个浏览器、同一个文件路径下打开，数据就还在。设置里可以导出 JSON 备份。

> 用隐私模式打开、或浏览器禁用了本地存储时，页面顶部会弹出橙色警告条——此时数据只在内存里，记得先导出备份。
