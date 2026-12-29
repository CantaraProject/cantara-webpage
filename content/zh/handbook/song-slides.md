---
title: 诗歌幻灯片：如何划分歌词
linkTitle: 诗歌幻灯片
description: 每张行数、多种语言、乐谱、标题页和诗歌信息。
weight: 8
part: 3
---

**诗歌幻灯片设置** *Song slide settings* 决定一首诗歌如何分成幻灯片，位置在设置中的同名部分。您可以用 *Duplicate* 建立多套设置，例如“每张四行”和“中英对照”，然后在选择窗口中选用。

## 最重要的开关

{{< shot name="slide-settings" alt="诗歌幻灯片设置，标出三个开关" >}}
1. *Show title slide*：每首诗歌先显示一张只有标题的幻灯片。
2. *Show spoiler*：用小字显示下一张的开头几行，让会众知道接下来唱什么。
3. *Empty slide at the end*：诗歌结束后只留背景，直到下一项开始。
{{< /shot >}}

*Maximum lines per slide* 会把较长的节分开。留空则每一节完整显示在一张幻灯片上。会场较大时，四行比较合适。

## 语言与乐谱

*Layout* 有三种选择：

- *One language*：不另外指定时，使用诗歌的默认语言。也可以填写语言代码，例如 `zh` 或 `en`。
- *Several languages*：几种语言上下排列，可以显示全部，也可以只显示指定的语言。
- *Notation and languages*：逐行安排显示的内容。乐谱中带有第一种语言的歌词，其他语言排在下面。

诗歌没有所选语言时，Cantara 显示默认语言。*Jianpu* 开关让幻灯片用简谱代替五线谱。

### 示例：中英对照 {#bilingual}

1. 选中一套设置，单击 *Duplicate*，命名为“中英对照”。
2. 在 *Layout* 中选择 *Several languages*，依次指定 `zh` 和 `en`。
3. 把 *Maximum lines per slide* 设为 2，这样每张有两行中文和两行英文。
4. 在选择窗口的 *General* 中选用这套设置。

诗歌本身必须含有两种语言的歌词。如何加入第二种语言，见[编辑诗歌](handbook/songs)和[诗歌格式](handbook/song-format)。

## 诗歌信息：作者、版权等 {#meta}

*Meta information template* 决定显示哪些诗歌信息。双花括号中填写[标签](handbook/songs#tags)的名称：

```handlebars
{{title}}{{#if author}} ({{author}}){{/if}}
```

有作者的诗歌会显示为“Amazing Grace (John Newton)”，没有的只显示“Amazing Grace”。`{{#if …}}` 用来避免空括号。模板可以有多行：

```handlebars
{{#if author}}词：{{author}}{{/if}}
{{#if composer}}曲：{{composer}}{{/if}}
{{#if copyright}}© {{copyright}}{{/if}}
{{#if ccli_song_number}}CCLI 编号 {{ccli_song_number}}{{/if}}
```

旁边的预览用一个例子显示效果。下面可以选择诗歌信息出现在每一张、标题页、第一张还是最后一张。

> [!TIP]
> 使用 CCLI 许可的诗歌，通常必须注明歌名、作者、版权和教会的许可编号。许可编号固定不变，直接写进模板即可。

## 分享设置

*Export...* 会保存扩展名为 `.cantara-slides.json` 的文件，同样在选择窗口中用 *Import...* 打开。
