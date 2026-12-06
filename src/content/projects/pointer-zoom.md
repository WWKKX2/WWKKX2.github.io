---
title: "指针缩放 Pointer Zoom"
published: 2026-10-01
order: 85
description: "Windows 下的鼠标指针点击缩放动画工具：平时指针大，按下时按缓动曲线缩小、松开动画恢复。动画全程是真正的系统光标，可自由移动、正常点击，适合录屏和演示。"
image: "https://opengraph.githubassets.com/1/WWKKX2/pointer-zoom"
status: "published"
tags:
  - Windows
  - Python
  - 演示工具
link:
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/pointer-zoom"
  - label: "下载 v1.2.0"
    icon: "material-symbols:download"
    value: "https://github.com/WWKKX2/pointer-zoom/releases"
---

## 为什么做这个

录屏演示的时候，观众常常看不清鼠标点在了哪里。系统自带的「显示指针位置」只有一圈同心圆，不解决「指针太大挡住内容、太小又找不到」的矛盾。

指针缩放的思路是反过来的：**平时把指针放大，按下鼠标的那一刻缩小**。按下本身就是一个动作信号，缩小既强调了「我正在点」，又让指针不再遮挡点击位置。

```
平时 48px  ──按下（80ms ease_in_quad）───►  25px
    ▲                                         │
    └────── 松开（83ms ease_out_quad）────────┘
```

## 特性

- **按下缩小、松开恢复**，两个方向各自独立配置时长与缓动曲线
- **24 条内置缓动曲线**，含 `back` / `elastic` / `bounce` 等过冲曲线、Material Design 3 曲线与 sine / smootherstep
- **现代化图形界面**：圆角卡片排版 + 自绘滑块 / 开关 / 分段选择器，日间 / 夜间双主题一键切换；拖滑块即时生效，曲线预览画出真实尺寸轨迹
- **丝滑动效**：窗口淡入淡出、开关与分段选择器滑动、按钮按压缩放、滚轮缓动滚动
- **后台运行**：关窗不退出，缩到通知栏；左键点托盘图标显示 / 隐藏窗口，右键退出
- **指针全程可用**：动画期间指针照常移动、点击、拖拽，交互零影响
- **系统原生缩放**：不隐藏光标、不自绘、不转发输入，热区由系统按比例处理
- **四层安全兜底**：即使进程崩溃，也不会把指针卡在大尺寸
- 另有纯快捷键操作的无界面后台版

## 环境

Windows 10 / 11 + Python 3.8+，也可直接从 Releases 下载打包好的版本。
