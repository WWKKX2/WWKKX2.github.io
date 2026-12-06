---
title: "Lash Todo"
published: 2026-12-06
order: 95
description: "用地图代替列表的 todo 应用。横轴是可无限缩放的混合时间轴，纵轴是生活 / 工作 / 学习 / 健康四条泳道——「15 分钟后倒垃圾」和「明年高考」能铺在同一张画布上。"
image: "https://opengraph.githubassets.com/1/WWKKX2/Lash-todo"
status: "published"
tags:
  - Canvas 2D
  - HTML
  - 时间管理
link:
  - label: "在线使用"
    icon: "material-symbols:open-in-new"
    value: "https://wwkkx2.github.io/Lash-todo/"
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/Lash-todo"
---

## 它解决什么问题

普通 todo 应用默认「todo = 可以完成的动作」。但「高考」不是动作，是**一个时间点 + 围绕它的一堆准备动作**。而 1 小时和 1 年之间差了 8760 倍——任何线性时间轴都装不下这个尺度差。

Lash Todo 的答案是**二维化**：

- **横轴 = 时间**，用 asinh 混合投影（`u = asinh(d / S)`，S = 1 天）。近处近似线性，1 小时能看清；远处近似对数，1 年能塞进一屏
- **纵轴 = 领域泳道**：生活 / 工作 / 学习 / 健康
- **点的大小 = 事件分量**（todo / task / milestone），颜色 = 领域，圈 = 里程碑
- **渐进浮现**：距离越远越小越淡，里程碑永远满亮——远处的石头有存在感，但不抢戏

## 功能

| 模块 | 说明 |
|---|---|
| 缩放与平移 | 滚轮 / 捏合以光标为锚点缩放，拖拽平移，今天 / 本周 / 本月 / 今年四档快捷 |
| 刻度尺 | 几何级数刻度（1h → 2h → 4h → … → 1y），随缩放自动切换 |
| 事件管理 | 新建、拖拽改时间、跨泳道移动、多行备注 |
| 提醒 | 到期提醒与结束提醒 |
| 搜索 | 标题与备注全文筛选 |
| 导入导出 | JSON 备份，数据存在浏览器本地（IndexedDB） |

## 技术形态

单文件 HTML + Canvas 2D，零依赖、双击即开，全部渲染自绘，没有框架也没有构建步骤。
