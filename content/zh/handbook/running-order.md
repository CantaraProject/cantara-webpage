---
title: 编排流程
description: 搜索诗歌，加入图片、视频、PDF 和 PowerPoint，并为每一项单独设置。
weight: 4
part: 2
---

选择窗口分为三个部分：左边是诗歌库，中间是流程，右边是演示选项。在较窄的屏幕上，它们左右排列，滑动即可切换。

## 搜索 {#search}

不必先单击搜索框，直接输入即可。

{{< shot name="search" alt="搜索一句英文歌词，找到结果" >}}
1. 搜索范围包括标题、歌词、PDF 和 Markdown 文本。标题中的少量错字不影响查找。
2. 单击结果即可加入流程。如果诗歌中记有诗歌本编号，也可以按编号查找，例如“EG 331”。
{{< /shot >}}

用 <kbd>↓</kbd> 和 <kbd>↑</kbd> 在结果中移动，<kbd>Enter</kbd> 加入选中的一项。<kbd>Alt</kbd> 加数字直接加入相应编号的结果，<kbd>Esc</kbd> 清空搜索框。

## 各类内容

左侧的图标用来切换诗歌、图片、视频、PDF、演示文稿和 Markdown 文本。加入的方法都一样，单击即可。

不在任何诗歌库中的文件，可以从文件管理器拖进窗口。它们只属于当前流程，退出 Cantara 后不再保留。如需长期保存，请使用 [*Import...*](handbook/import-export#import) 。

右键单击某一项，可以在详细视图中打开它，或查看文件信息。

## 设置整场演示

{{< shot name="general" alt="General 部分，标出设计选择、视图和同工视图" >}}
1. 在 *General* 中为所有内容选择[外观设计](handbook/designs)和[诗歌幻灯片设置](handbook/song-slides)。
2. *Edit views…* 决定哪些屏幕和网址显示什么内容，详见[网络中的其他设备](handbook/network#views)。
3. *Open the team view* 显示所有内容的乐谱和歌词，也可以在演示之前用来练习。
{{< /shot >}}

## 设置单独一项 {#single}

单击流程中的一项，*Specific* 部分就会显示可以为它单独调整的选项。

{{< shot name="song-options" alt="Specific 部分，列出诗歌的各节" >}}
1. *Specific* 中的设置只对流程中选中的这一项有效。
2. 取消勾选不唱的节。
{{< /shot >}}

诗歌还有以下选项：

- **语言** *Languages*：多语言诗歌显示哪些语言，以及先后顺序。
- **歌词与乐谱** *Text and notes*：只显示歌词，显示乐谱和歌词，或再加上和弦。没有乐谱的诗歌只显示歌词。
- **调** *Key*：以半音为单位升高或降低。

所有内容都可以设置：

- **外观设计** *Presentation Design*：选 *Default* 则沿用 *General* 中的选择。
- **切换效果** *Slide Transition*：淡入、滑入、缩放或变形（一张幻灯片逐渐变为下一张）。
- **自动翻页** *Advance automatically*：设定每张停留的秒数，以及最后一张之后是进入下一项，还是从头重复这一项。用几张报告事项的图片，就可以在聚会开始前循环播放。

## PDF 文件

每一页成为一张幻灯片。如果只显示一部分，请在 *Specific* 的 *Pages* 中填写页码，例如 `1-4`、`1,3-5` 或 `1-3+6`。留空则显示整个文件。

## PowerPoint 与 LibreOffice {#powerpoint}

Cantara 可以自行显示 `.pptx` 和 `.odp` 文件，不需要安装 PowerPoint 或 LibreOffice。动画也会播放：翻页时先播放下一个动画，全部播放完才进入下一张。

以下内容无法显示：

- 幻灯片中嵌入的影片和声音，影片的位置只显示静止画面。
- 单击特定对象才触发的动画，以及颜色变化。
- 定时自动切换。
- 旧的 `.ppt` 格式，请先另存为 `.pptx`。

> [!TIP]
> 别人制作的演示文稿，请在聚会前用 Cantara 完整看一遍。自带的“Black without borders”设计可以让它铺满屏幕。

## 图片与视频

在 *Specific* 中可以选择视频是否自动播放、是否循环。演示控制台有播放、暂停、快进、快退和音量控制。

建议使用 MP4 或 WebM 格式。`.mkv`、`.avi` 和 `.wmv` 文件不会出现在列表中。

## 用 Markdown 写简短文字 {#markdown}

报告事项或经文不需要另建文件。单击左侧的 Markdown 图标，在 *Add Markdown Text* 一栏中输入文字，再单击 *Add to Selection*。单独一行的三个连字符表示开始新的一张：

```markdown
# 欢迎您

聚会 **上午 10 点** 开始。

---

## 聚会之后

- 在大厅用茶点
- 12 点诗班练习
```
