---
title: 诗歌文件格式
linkTitle: 诗歌格式
description: .song 和 .song.yml 文件的结构，包括乐谱、和弦、语言和演唱顺序。
weight: 140
part: 5
---

诗歌是普通的文本文件。一般使用 Cantara 的[编辑器](handbook/songs)就够了。如果您想自己编写文件，或一次生成许多文件，请参考本章。

## 简单格式：`.song`

```text
#title: Rock of Ages
#author: Augustus Toplady (1776)
#copyright: Public Domain

Rock of Ages, cleft for me,
Let me hide myself in Thee;
Let the water and the blood,
From Thy riven side which flowed.

Not the labour of my hands
Can fulfil Thy law's demands;
```

- 以 `#` 开头的行是诗歌信息。
- 空行表示新的部分开始。
- 各部分按演唱顺序书写，副歌每次都要完整写出。内容完全相同的部分重复出现时，Cantara 会把它当作副歌。
- 第二种语言写在一行 `---` 之后：

```text
奇异恩典，何等甘甜，
我罪已得赦免。
---
Amazing grace, how sweet the sound
that saved a wretch like me.
```

这种格式不能记录乐谱。

## 完整格式：`.song.yml`

这种格式以 YAML 为基础。缩进必须使用空格，不能使用制表符。

```yaml
version: 0.1
title: Amazing Grace
default_language: en
tags:
  author: John Newton (1779)
  melody: New Britain (1829)
  copyright: Public Domain
score:
  key: f major
  time: 3/4
  partial: 4
orders:
  - stanza-refrain-stanza
parts:
- type: stanza
  contents:
  - type: voice
    number: 1
    content: |
      c4 | f2 a8( f) | a2 g4 | f2 d4 | c2 c4 |
      f2 a8( f) | a2 g4 | c2.~ | c2 a4 |
      c2 a8( f ) | a2 g4 | f2 d4 | c2 c4 |
      f2 a8( f ) | a2 g4 | f2. \bar "|."
  - type: lyrics
    number: 1
    language: en
    content: |
      A -- ma -- zing grace! how sweet the sound,
      That saved a wretch like me!
      I once was lost, but now am found,
      Was blind, but now I see.
```

| 字段 | 含义 |
|---|---|
| `version` | 格式版本，目前是 `0.1` |
| `title` | 歌名 |
| `default_language` | 未注明语言的歌词所用的语言 |
| `tags` | 可自由填写的[诗歌信息](handbook/songs#tags) |
| `score` | 调（`key`）、拍号（`time`）和弱起（`partial`，`4` 表示一个四分音符） |
| `orders` | 演唱顺序 |
| `parts` | 诗歌的各个部分 |

### 各个部分

`type` 表示类型：节用 `stanza` 或 `verse`，副歌用 `refrain` 或 `chorus`，另有 `bridge`、`intro`、`outro`、`interlude`、`instrumental`、`solo`、`prechorus` 和 `postchorus`。

每个部分的 `contents` 下可以有任意多项：

- `voice`：旋律，采用 [LilyPond](https://lilypond.org) 的记法，使用绝对音高和荷兰语音名，例如升 F 写作 `fis`，降 B 写作 `bes`。
- `chords`：和弦，例如 `d1 | b2:m d2:7 | a2:7`。冒号后面是和弦类型。
- `lyrics`：歌词。`number` 是节的编号，`language` 是语言代码，例如 `zh` 或 `en`。英文音节用 ` -- ` 分开，才能对准音符。只显示歌词时，分隔符不会出现。

旋律相同的各节，写成同一部分中的多个 `lyrics` 项。

### 演唱顺序

`stanza-refrain-stanza` 在每一节之后唱副歌，`refrain-stanza-refrain` 则先唱副歌。自定义的顺序需要一个名称：

```yaml
orders:
  - stanza-refrain-stanza
  - name: 短版
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## 其他格式

Cantara 可以直接读取 `.ccli`（CCLI SongSelect）和 `.sng`（SongBeamer）文件。如需编辑，请先转换为 `.song.yml`。
