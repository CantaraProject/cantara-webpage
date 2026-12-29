---
title: 从 Cantara 2 升级
description: Cantara 3 会接收哪些设置，与旧版本有什么不同。
weight: 13
part: 5
---

## 自动完成的部分

如果首次启动时找到 Cantara 2 的设置，Cantara 3 会照此配置，并跳过向导。接收的内容包括：

- 诗歌文件夹；
- 颜色、字体、对齐方式、边距和背景图片，保存为名为“Cantara 2”的外观设计；
- 标题页、预览、诗歌信息和换行，保存为名为“Cantara 2”的诗歌幻灯片设置。

一个窗口会列出找到的内容。Cantara 3 不再支持下划线和删除线。

> [!NOTE]
> 只有第一次启动时才会接收设置。在 Linux 上，Flatpak 版只能找到 Flatpak 版的设置。其他情况请按[诗歌库](handbook/repositories)一章手动添加诗歌文件夹。

## 您的文件

Cantara 3 仍然可以读取 `.song` 文件，也不会擅自修改。两个版本可以使用同一个文件夹。但转换为 `.song.yml` 时会删除原文件，所以请在不再需要 Cantara 2 之后再转换。

Cantara 2 保存的 `.songtex` 和 `.json` 流程文件，可以用 *Import...* 打开。

## 有哪些不同

| Cantara 2 | Cantara 3 |
|---|---|
| 一个诗歌文件夹 | 任意多个[诗歌库](handbook/repositories) |
| 一种演示样式 | 多个[外观设计](handbook/designs)和[诗歌幻灯片设置](handbook/song-slides) |
| 诗歌信息中写 `{author}`（视版本而定） | `{{author}}` |
| `{%author%}词：{author}{%end%}`（视版本而定） | `{{#if author}}词：{{author}}{{/if}}` |
| 用第二个窗口控制 | [演示控制台](handbook/presenting#console)，也可以用手机控制 |
| 只有诗歌 | 另有图片、PDF、PowerPoint、视频和 Markdown |
