---
title: "قالب‌های سرود"
description: "ساختار پرونده‌های .song و .song.yml با نت، آکورد، زبان و ترتیب."
weight: 140
part: 5
---

سرودها پرونده‌های متنی معمولی هستند. بیشتر وقت‌ها [ویرایشگر](handbook/songs) Cantara کافی است. این فصل وقتی به کار می‌آید که بخواهید پرونده‌ها را خودتان بنویسید یا تعداد زیادی را یکجا بسازید.

## قالب ساده: `.song`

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

- سطرهایی که با `#` آغاز می‌شوند اطلاعات سرود را دارند.
- سطر خالی بخش تازه‌ای آغاز می‌کند.
- بخش‌ها به ترتیب خواندن می‌آیند. ترجیع‌بند را هر بار بنویسید. اگر بخشی چند بار با همان واژه‌ها بیاید، Cantara آن را ترجیع‌بند می‌شناسد.
- زبان دوم پس از سطری با `---` می‌آید:

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
奇异恩典，何等甘甜，
我罪已得赦免。
```

این قالب جایی برای نت ندارد.

## قالب کامل: `.song.yml`

این قالب بر پایهٔ YAML است. تورفتگی با فاصله بخشی از ساختار است. نویسهٔ جهش (tab) مجاز نیست.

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

| فیلد | معنا |
|---|---|
| `version` | نسخهٔ قالب، اکنون `0.1` |
| `title` | عنوان سرود |
| `default_language` | زبان متن‌هایی که زبان دیگری برایشان نوشته نشده است |
| `tags` | [اطلاعات](handbook/songs#tags) دلخواه |
| `score` | گام (`key`)، میزان (`time`) و ضرب بالا (`partial`، که در آن `4` یک نت سیاه است) |
| `orders` | ترتیب‌های خواندن |
| `parts` | بخش‌های سرود |

### بخش‌ها

`type` نوع بخش را تعیین می‌کند: `stanza` یا `verse` برای بندها، `refrain` یا `chorus`، و نیز `bridge`، `intro`، `outro`، `interlude`، `instrumental`، `solo`، `prechorus` و `postchorus`.

هر بخش زیر `contents` هر تعداد مدخل می‌تواند داشته باشد:

- `voice`: ملودی به نگارش [LilyPond](https://lilypond.org) با زیروبمی مطلق و نام‌های هلندی نت‌ها، یعنی `fis` برای فا دیز و `bes` برای سی بمل.
- `chords`: آکوردها، برای نمونه `d1 | b2:m d2:7 | a2:7`. نوع آکورد پس از دونقطه می‌آید.
- `lyrics`: متن. `number` شمارهٔ بند و `language` کد زبان است، مانند `en` یا `zh`. هجاها با ` -- ` جدا می‌شوند تا زیر نت درست قرار گیرند. در اسلایدهای بدون نت این جداکننده‌ها دیده نمی‌شوند.

بندهایی با همان ملودی، مدخل‌های `lyrics` دیگری در همان بخش هستند.

### ترتیب‌ها

`stanza-refrain-stanza` ترجیع‌بند را پس از هر بند می‌آورد و `refrain-stanza-refrain` با آن آغاز می‌کند. ترتیب خودتان نامی می‌گیرد:

```yaml
orders:
  - stanza-refrain-stanza
  - name: short
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## قالب‌های دیگر

Cantara پرونده‌های `.ccli` (CCLI SongSelect) و `.sng` (SongBeamer) را مستقیم می‌خواند. برای ویرایش، آن‌ها را به `.song.yml` تبدیل کنید.
