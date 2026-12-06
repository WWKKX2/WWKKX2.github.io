---
title: "Office 自动备份"
published: 2026-11-07
order: 80
description: "自动备份正在编辑的 Office / WPS 文档。定时扫描当前打开的 Word、Excel、PowerPoint 和 WPS 文件，把带时间戳的副本存到指定目录并自动清理旧版本。纯标准库实现，带图形界面与命令行两种用法。"
image: "https://opengraph.githubassets.com/1/WWKKX2/office_backup"
status: "published"
tags:
  - Python
  - Windows
  - 自动化
link:
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/office_backup"
---

## 为什么做这个

写长文档时最常见的几种事故：忘了保存、误覆盖、断电崩溃、改错了想回滚。Word 的自动恢复只保最近一版，版本历史又要 OneDrive，而 WPS 与 MS Office 各有一套。

与其指望软件，不如定时把「正在编辑的文件」整份复制出来。

## 特性

- **零第三方依赖**：主引擎是纯 `ctypes` 实现，装好 Python 就能跑，不用 pywin32
- **同时支持 MS Office 与 WPS**：直接读系统句柄表，不依赖 COM 接口是否可用
- **同名文件不打架**：按源目录分桶存放，两个「总结.docx」互不影响
- **不会刷爆版本**：内容没变不备份，且有冷却期，避免自动保存产生大量重复副本
- **单实例保护**：重复启动会自动退出，不会出现两个进程互相覆盖

## 用法

- **图形界面**：`run_gui.bat` 或 `python gui.py`，选目录、设间隔、看日志
- **命令行 / 静默**：`run.bat`、`start_silent.vbs`，配合 `install_autostart.py` 开机自启
- **配置**：`config.example.json` 复制为 `config.json` 后按需改

环境要求 Windows 10 / 11 + Python 3.8+，建议以管理员身份运行（否则看不到其他用户进程里的文档）。
