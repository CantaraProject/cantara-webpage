---
title: "Форматы песен"
description: "Устройство файлов .song и .song.yml с нотами, аккордами, языками и порядком частей."
weight: 140
part: 5
---

Песни — обычные текстовые файлы. Чаще всего хватает [редактора](handbook/songs) в Cantara. Эта глава поможет, если вы хотите писать файлы сами или создать сразу много.

## Простой формат: `.song`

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

- Строки, которые начинаются с `#`, содержат сведения о песне.
- Пустая строка начинает новую часть.
- Части стоят в том порядке, в каком их поют. Припев пишите каждый раз заново. Если часть с одинаковыми словами встречается несколько раз, Cantara распознаёт её как припев.
- Второй язык следует после строки с `---`:

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
奇异恩典，何等甘甜，
我罪已得赦免。
```

Нот в этом формате быть не может.

## Полный формат: `.song.yml`

Этот формат основан на YAML. Отступы пробелами — часть структуры. Табуляция не допускается.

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

| Поле | Значение |
|---|---|
| `version` | версия формата, сейчас `0.1` |
| `title` | название песни |
| `default_language` | язык текстов, у которых не указан другой |
| `tags` | любые [сведения](handbook/songs#tags) |
| `score` | тональность (`key`), размер (`time`) и затакт (`partial`, где `4` — четверть) |
| `orders` | порядки исполнения |
| `parts` | части песни |

### Части

`type` указывает вид части: `stanza` или `verse` для куплетов, `refrain` или `chorus`, а также `bridge`, `intro`, `outro`, `interlude`, `instrumental`, `solo`, `prechorus` и `postchorus`.

В каждой части в поле `contents` может быть сколько угодно записей:

- `voice`: мелодия в записи [LilyPond](https://lilypond.org) с абсолютной высотой и нидерландскими названиями нот, то есть `fis` — фа-диез, а `bes` — си-бемоль.
- `chords`: аккорды, например `d1 | b2:m d2:7 | a2:7`. После двоеточия стоит вид аккорда.
- `lyrics`: слова. `number` — номер куплета, `language` — код языка, например `en` или `zh`. Слоги разделяются знаком ` -- `, чтобы они оказались под нужными нотами. На слайдах без нот разделители исчезают.

Куплеты на ту же мелодию — это дополнительные записи `lyrics` в той же части.

### Порядок частей

`stanza-refrain-stanza` ставит припев после каждого куплета, `refrain-stanza-refrain` начинает с него. Собственному порядку даётся название:

```yaml
orders:
  - stanza-refrain-stanza
  - name: short
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## Другие форматы

Файлы `.ccli` (CCLI SongSelect) и `.sng` (SongBeamer) Cantara читает напрямую. Чтобы править их, преобразуйте их в `.song.yml`.
