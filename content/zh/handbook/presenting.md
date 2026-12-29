---
title: 演示
description: 演示控制台、按键、多个屏幕，以及演示过程中的修改。
weight: 5
part: 2
---

单击 *Start Presentation...* 后，幻灯片窗口打开，主窗口则变为演示控制台，一切都在这里控制。

## 演示控制台 {#console}

{{< shot name="console" alt="演示控制台，标出五个区域" >}}
1. 流程中的所有内容，单击即可跳转。
2. *Previous* 显示上一张。
3. *Next* 显示下一张。两个按钮之间显示当前是第几张。
4. *Black Screen* 隐藏幻灯片，再单击一次恢复。
5. *Edit Selection* 返回流程，演示不会中断。
{{< /shot >}}

中间是完整歌词，单击其中一段就会显示对应的幻灯片。

*Overview* 以缩略图显示所有幻灯片，上方的滑块调整大小。

{{< shot name="grid" alt="所有幻灯片的缩略图" >}}
1. 在这里切换歌词和缩略图。
{{< /shot >}}

### 在控制台中显示乐谱 {#notes}

如果您一边控制演示一边伴奏或领唱，可以直接在控制台中看谱。投影仪上的画面不受影响。

{{< shot name="console-notes" alt="演示控制台，显示第一节的乐谱，旁边是实时预览" >}}
1. *Notes* 把诗歌的文字换成带歌词的乐谱，再单击一次恢复为纯文字。
{{< /shot >}}

各节和副歌按演唱顺序排列，单击其中一节就会显示对应的幻灯片。如果一节分成几张幻灯片，乐谱只在上方出现一次，下面是可以单击的各段歌词。没有乐谱的诗歌仍显示文字。

流程中至少有一首带乐谱的诗歌时，*Text* 视图中才会出现这个按钮。Cantara 会记住它是否打开。如果要在自己的设备上看谱演奏，[同工视图](handbook/network#teamview)更合适。

## 按键

| 按键 | 作用 |
|---|---|
| <kbd>→</kbd> <kbd>↓</kbd> <kbd>Page Down</kbd> <kbd>空格</kbd> <kbd>Enter</kbd> | 下一张 |
| <kbd>←</kbd> <kbd>↑</kbd> <kbd>Page Up</kbd> | 上一张 |
| <kbd>B</kbd> 或 <kbd>.</kbd> | 黑屏 |
| <kbd>F5</kbd> 或 <kbd>F11</kbd> | 全屏（在幻灯片窗口中） |
| <kbd>Esc</kbd> | 结束演示 |

翻页笔通常发送相同的按键，因此不需要设置。在幻灯片窗口中单击右键会打开菜单，可以跳到下一项或第一张等位置。

## 演示过程中修改流程 {#change}

如果临时要加唱一首诗歌：

1. 单击 *Edit Selection*。投影仪上的幻灯片保持不变。
2. 加入诗歌，或调整顺序。
3. 单击 *Update Presentation*。新的流程此时才生效。
4. 单击 *Return to Presenter Console* 返回控制台。

## 多个屏幕 {#screens}

通常 Cantara 会自行选择显示幻灯片的屏幕。如需指定，请打开 *Settings → Screen Settings*。那里按实际位置画出了各个屏幕，把窗口拖到想用的屏幕上，或拖到 *Automatic* 上。

如果之后才连接投影仪，请单击 *Refresh*。指定的屏幕没有连接时，Cantara 会暂时改用其他屏幕，等它重新连接后再恢复。演示已经开始时，*Apply now* 会立即移动窗口，画面会黑一下。

这里还有两个开关：

- *Show Presenter Console*：关闭后不显示控制台，直接在幻灯片窗口中控制。
- *Presenter Console in Main Window*：关闭后控制台使用单独的窗口。

*Always Start Fullscreen by Default* 在 *Presentation Settings* 中。经常使用投影仪的话，建议打开。

## 聚会之前

- 连接投影仪，选择“扩展”显示模式，然后启动 Cantara。
- 把流程从头到尾翻一遍，尤其是 PowerPoint 文件和视频。
- 关闭电脑的睡眠模式、屏幕保护和通知。
- 把流程[保存](handbook/import-export)为 `.cantara.zip`。万一电脑出故障，可以在另一台电脑上打开。
