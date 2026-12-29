---
title: 导入与导出
description: 保存流程，导出 PowerPoint 和 PDF，打印歌谱，导入文件。
weight: 9
part: 3
---

两个按钮都在选择窗口下方。

{{< shot name="import-export" alt="下方工具栏的导入和导出按钮" >}}
1. *Import...* 打开流程、外观设计和单个文件。
2. *Export...* 输出当前流程。
{{< /shot >}}

## 保存和导出流程 {#export}

{{< shot name="export" alt="导出对话框，标出类别" >}}
1. 在左边选择导出类别。
2. *Save as file...* 保存文件。
{{< /shot >}}

| 类别 | 结果 | 用途 |
|---|---|---|
| *Cantara selection* | `.cantara.zip`，包含所有文件、设计和设置 | 保存、备份、交给他人 |
| *Markup text* | 歌词，格式为纯文本、Markdown、Telegram 或自定义模板 | 流程单和消息 |
| *Notation* | LilyPond 或 ABC 乐谱文件，每首一个 | 打谱软件 |
| *PowerPoint* | 使用所选设计的 `.pptx` | 在没有 Cantara 的电脑上演示 |
| *PDF* | 每张幻灯片一页，仅限安装版 | 打印和发送 |

如果周六准备、主日使用，请选择 *Cantara selection*。文件包含所需的一切，可以在任何装有 Cantara 3 的电脑上打开。同一对话框中还有供 Cantara 2 使用的 `.songtex` 和 `.json` 格式，它们只能包含诗歌。

导出 **PowerPoint** 时，原有 `.pptx` 文件的幻灯片会连同动画一起保留。如果页面比例不同，或来自 `.odp` 文件，则以图片形式加入。

### 自定义文本模板

选择 *Custom template (Handlebars)*，可以自己决定文本的格式：

```handlebars
{{title}} – {{author}}
{{#each parts}}
{{text}}

{{/each}}
```

## 打印歌谱 {#songsheet}

在[详细视图](handbook/songs)中打开诗歌，单击 *Export*。

{{< shot name="detail-export" alt="单首诗歌的导出对话框" >}}{{< /shot >}}

*PDF with notes* 和 *PDF without notes* 生成可以直接打印的页面，纸张大小、方向和乐谱大小都可以选择。调与您当前查看的一致。如果电脑装有 LilyPond，还会提供 *PDF by LilyPond*。*Source file* 原样输出诗歌文件。

## 导入 {#import}

单击 *Import...* 或把文件拖进窗口，效果相同。Cantara 会自行识别文件内容。

### 打开流程

打开之前，Cantara 会显示文件的内容：哪些您已经有，哪些是新的，哪些缺失。然后由您决定：

- *Add the missing elements to my repositories*：把新的诗歌和文件长期保存到您选择的文件夹。如果选择仅在本次使用，您的诗歌库不会改变。
- *Add the presentation designs and song slide settings as well*：把它们加入您自己的列表。不加入也没有关系，流程仍会显示制作者设定的外观。

已有的文件不会被覆盖。

### 导入单个文件

对于诗歌、图片等文件，Cantara 会询问是否加入诗歌库。如果不加入，它们只属于当前流程。

也可以在详细视图中单击 *New element*，一次选择多个现有文件。Cantara 会复制它们，原文件留在原处。

### 来自其他软件

- **CCLI SongSelect**：下载文本文件，把扩展名改为 `.ccli`，放入诗歌文件夹。
- **SongBeamer**：Cantara 可以直接读取 `.sng` 文件，复制到诗歌文件夹即可。
- **网上的歌词**：粘贴即可，见[新建诗歌](handbook/songs#new)。
