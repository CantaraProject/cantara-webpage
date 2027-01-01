---
title: "Формати пісень"
description: "Будова файлів .song і .song.yml з нотами, акордами, мовами та порядком частин."
weight: 140
part: 5
---

Пісні — звичайні текстові файли. Здебільшого вистачає [редактора](handbook/songs) в Cantara. Цей розділ допоможе, якщо ви хочете писати файли самі або створити одразу багато.

## Простий формат: `.song`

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

- Рядки, що починаються з `#`, містять відомості про пісню.
- Порожній рядок починає нову частину.
- Частини стоять у тому порядку, у якому їх співають. Приспів пишіть щоразу заново. Якщо частина з однаковими словами трапляється кілька разів, Cantara розпізнає її як приспів.
- Друга мова йде після рядка з `---`:

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
奇异恩典，何等甘甜，
我罪已得赦免。
```

Нот у цьому форматі бути не може.

## Повний формат: `.song.yml`

Цей формат ґрунтується на YAML. Відступи пробілами — частина структури. Табуляція не дозволяється.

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

| Поле | Значення |
|---|---|
| `version` | версія формату, зараз `0.1` |
| `title` | назва пісні |
| `default_language` | мова текстів, у яких не вказано іншої |
| `tags` | довільні [відомості](handbook/songs#tags) |
| `score` | тональність (`key`), розмір (`time`) і затакт (`partial`, де `4` — чвертка) |
| `orders` | порядки виконання |
| `parts` | частини пісні |

### Частини

`type` вказує вид частини: `stanza` або `verse` для куплетів, `refrain` або `chorus`, а також `bridge`, `intro`, `outro`, `interlude`, `instrumental`, `solo`, `prechorus` і `postchorus`.

Кожна частина в полі `contents` може мати скільки завгодно записів:

- `voice`: мелодія в записі [LilyPond](https://lilypond.org) з абсолютною висотою та нідерландськими назвами нот, тобто `fis` — фа-дієз, а `bes` — сі-бемоль.
- `chords`: акорди, наприклад `d1 | b2:m d2:7 | a2:7`. Після двокрапки стоїть вид акорду.
- `lyrics`: слова. `number` — номер куплета, `language` — код мови, наприклад `en` або `zh`. Склади розділяються знаком ` -- `, щоб вони опинилися під потрібними нотами. На слайдах без нот роздільники зникають.

Куплети на ту саму мелодію — це додаткові записи `lyrics` у тій самій частині.

### Порядок частин

`stanza-refrain-stanza` ставить приспів після кожного куплета, `refrain-stanza-refrain` починає з нього. Власному порядку дають назву:

```yaml
orders:
  - stanza-refrain-stanza
  - name: short
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## Інші формати

Файли `.ccli` (CCLI SongSelect) і `.sng` (SongBeamer) Cantara читає напряму. Щоб редагувати їх, перетворіть їх на `.song.yml`.
