---
title: 查看、新建和编辑诗歌
linkTitle: 编辑诗歌
description: 详细视图、用粘贴的歌词新建诗歌、乐谱、移调和诗歌本编号。
weight: 6
part: 3
---

查看和编辑诗歌都在详细视图中进行。单击选择窗口下方的 *Detail View...* 打开，单击 *Selection* 返回。

{{< shot name="detail" alt="详细视图，显示乐谱并标出三个按钮" >}}
1. *Edit* 打开编辑器。
2. *Add to Selection* 把诗歌加入流程。
3. *Export* 用这首诗歌生成歌谱或其他文件，见[导入与导出](handbook/import-export#songsheet)。
{{< /shot >}}

如果诗歌带有乐谱，可以用 *Text* 和 *Notation* 切换显示，两者的大小都可以调整。

## 新建诗歌 {#new}

您需要一个自己的文件夹作为诗歌库，或者服务器上的一个库。

1. 在详细视图中单击 *New element*，选择 *Song*。
2. 输入标题，选择保存位置。
3. 如果已有歌词，粘贴进去。
4. 在 *What was found* 下面检查 Cantara 对歌词的理解是否正确，然后单击 *Create*。

Cantara 按以下规则理解粘贴的歌词：

- 空行分隔各个部分。
- 以 `2.` 这样的编号或 `Verse 2` 开头的部分是相应的节。
- 以 `Refrain`、`Chorus` 或 `Bridge` 开头的部分按相应类型归类。这些标记请用英文书写。
- 第一节之前的 `Author: …`、`Copyright: …` 等行作为诗歌信息。

```text
奇异恩典
Author: John Newton

1. 奇异恩典，何等甘甜，
我罪已得赦免；

2. 如此恩典，使我敬畏，
使我心得安慰；
```

歌词不会丢失。如果归类有误，之后可以在编辑器中更改。

> [!WARNING]
> 许多较新的诗歌受版权保护。教会投影或复制这些诗歌需要获得授权，例如 CCLI 许可。

## 编辑诗歌

在编辑器中可以增加、移动或删除节、副歌、桥段等部分，也可以加入其他语言的歌词。*Orders* 决定演唱时各部分的先后顺序。除默认顺序外，还可以命名其他顺序，例如短版。

完整编辑只适用于 `.song.yml` 格式。对于旧格式，Cantara 提供 *Convert to song.yml*。转换成功后才会删除原文件。如果转换会丢失内容，诗歌就保持原样。

离开尚未保存的诗歌时，Cantara 会提醒您。

## 诗歌信息 {#tags}

作者、作曲者、版权等信息称为**标签**（tag）。左边填写名称，右边填写内容，例如 `composer` 和 `Johann Crüger`。这些信息可以显示在幻灯片上，见[诗歌幻灯片](handbook/song-slides#meta)。

### 诗歌本编号

以 `reference.` 开头的标签记录诗歌在诗歌本中的编号：

| 标签 | 诗歌本 | 搜索 |
|---|---|---|
| `reference.de-eg` | Evangelisches Gesangbuch（德国新教诗歌本） | `EG 331` |
| `reference.de-gl` | Glaubenslieder I | `GL 199` |

已知诗歌本的列表[公开维护](https://github.com/CantaraProject/song-repository-directory)，欢迎登记中文诗歌本。

### 统一不同的名称 {#tag-mapping}

作者在一个诗歌库中叫 `author`，在另一个中可能叫 `writer`。在 *Settings → Tag mapping* 中，可以让一个名称当作另一个来读取。规则只填补空缺，不会覆盖已有的信息，文件本身也不会改变。

## 移调 {#transpose}

在乐谱视图中，*Key* 旁边的按钮每次移动一个半音。这只影响当前的显示。勾选 *Always show like this* 后，Cantara 会记住这首诗歌的调。文件不会改变。

如果只为某一次聚会移调，最好在[流程](handbook/running-order#single)中设置。所有长期移调的诗歌都列在设置的 *Notes* 部分，可以在那里恢复原调。

## 简谱 {#jianpu}

在 *Settings → Notes* 中打开 Jianpu（简谱）后，详细视图、控制台、同工视图和打印的歌谱都用简谱代替五线谱。幻灯片在[诗歌幻灯片设置](handbook/song-slides)中有单独的开关，所以投影仪可以显示五线谱，平板则显示简谱。

## 移动、复制与合并 {#move}

在 *Repository* 部分，可以把诗歌移动或复制到另一个可写入的诗歌库，或上传到服务器。已有的文件不会被覆盖。

如果同一首诗歌有两个不同的版本，*Compare* 或 *Bring together* 会把它们并排显示。每处差异都可以选左边、右边，或两者都保留。
