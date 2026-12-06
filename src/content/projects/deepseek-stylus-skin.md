---
title: "DeepSeek Stylus 皮肤"
published: 2026-08-23
order: 70
description: "给 DeepSeek 网页版做的几套 Stylus 主题皮肤：暗紫玻璃拟态、优雅、亮色无模糊、Matugen 粉。纯 CSS，装个 Stylus 扩展导入即可。"
image: "https://opengraph.githubassets.com/1/WWKKX2/DeepSeek-Stylus-Skin"
status: "published"
tags:
  - CSS
  - Stylus
  - 主题
link:
  - label: "GitHub"
    icon: "fa7-brands:github"
    value: "https://github.com/WWKKX2/DeepSeek-Stylus-Skin"
---

## 是什么

几套给 [chat.deepseek.com](https://chat.deepseek.com) 换皮的 UserStyle。全部是纯 CSS（Stylus 语法），不改页面结构，只覆盖配色、圆角、阴影和模糊。

## 四套皮肤

| 文件 | 风格 |
|---|---|
| `DeepSeek Dark Purple Glassmorphism.css` | 暗色 + 紫色玻璃拟态，磨砂半透明层叠 |
| `Deepseek Elegence.css` | 克制的优雅风，低饱和紫调，细节更收敛 |
| `Deepseek Light Elegant (No Blur).css` | 亮色版，去掉毛玻璃，适合低性能设备 |
| `Deepseek-Matugen-Pink.css` | Matugen 取色思路的粉色主题 |

## 怎么用

1. 浏览器装 [Stylus](https://github.com/openstyles/stylus) 扩展
2. 打开 [userstyles.world](https://userstyles.world/) 或直接在 Stylus 里「新建样式」
3. 把对应 `.css` 的内容整段粘进去，作用域已写在 `@-moz-document domain("chat.deepseek.com")` 里
4. 保存即生效，可在 Stylus 面板里随时开关

## 说明

样式里的颜色都收在 `:root` 变量里（`--main-color` 等），想换主色改一两行就够。MIT 协议，随意改。
