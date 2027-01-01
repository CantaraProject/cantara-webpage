---
title: "صيغ الترانيم"
description: "بنية ملفات .song و.song.yml بالنوتة والتآلفات واللغات والترتيبات."
weight: 140
part: 5
---

الترانيم ملفات نصية عادية. ويكفي في معظم الأحيان [محرر](handbook/songs) Cantara. ويفيدك هذا الفصل إذا أردت كتابة الملفات بنفسك أو إنشاء كثير منها دفعة واحدة.

## الصيغة البسيطة: `.song`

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

- الأسطر التي تبدأ بـ `#` فيها بيانات الترنيمة.
- يبدأ السطر الفارغ جزءًا جديدًا.
- الأجزاء مرتبة كما تُرنَّم. اكتب اللازمة في كل مرة. وإذا تكرر جزء بالكلمات نفسها، تعرّف عليه Cantara لازمةً.
- تأتي لغة ثانية بعد سطر فيه `---`:

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
奇异恩典，何等甘甜，
我罪已得赦免。
```

لا تتسع هذه الصيغة للنوتة.

## الصيغة الكاملة: `.song.yml`

تقوم هذه الصيغة على YAML. والإزاحة بالمسافات جزء من البنية، ولا يُسمح بعلامات الجدولة.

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

| الحقل | المعنى |
|---|---|
| `version` | إصدار الصيغة، وهو الآن `0.1` |
| `title` | عنوان الترنيمة |
| `default_language` | لغة النصوص التي لا تحدد لغة أخرى |
| `tags` | [بيانات](handbook/songs#tags) تختارها أنت |
| `score` | المقام (`key`) والميزان (`time`) والنبضة التمهيدية (`partial`، حيث `4` ربع نغمة) |
| `orders` | ترتيبات الترنيم |
| `parts` | أجزاء الترنيمة |

### الأجزاء

يحدد `type` النوع: `stanza` أو `verse` للمقاطع، و`refrain` أو `chorus`، وكذلك `bridge` و`intro` و`outro` و`interlude` و`instrumental` و`solo` و`prechorus` و`postchorus`.

ويضم كل جزء تحت `contents` أي عدد من المدخلات:

- `voice`: اللحن بتدوين [LilyPond](https://lilypond.org)، بارتفاعات مطلقة وبأسماء النغمات الهولندية، أي `fis` لفا دييز و`bes` لسي بيمول.
- `chords`: التآلفات، مثل `d1 | b2:m d2:7 | a2:7`. ويأتي نوع التآلف بعد النقطتين.
- `lyrics`: الكلمات. `number` رقم المقطع، و`language` رمز لغة مثل `en` أو `zh`. وتُفصل المقاطع اللفظية بـ ` -- ` لتقع تحت النغمات الصحيحة. وتختفي هذه الفواصل على الشرائح التي ليس فيها نوتة.

المقاطع التي لها اللحن نفسه مدخلات `lyrics` إضافية في الجزء نفسه.

### الترتيبات

يضع `stanza-refrain-stanza` اللازمة بعد كل مقطع، ويبدأ `refrain-stanza-refrain` بها. وللترتيب الخاص اسم:

```yaml
orders:
  - stanza-refrain-stanza
  - name: short
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## صيغ أخرى

يقرأ Cantara ملفات `.ccli` (CCLI SongSelect) و`.sng` (SongBeamer) مباشرة. ولتحريرها حوّلها إلى `.song.yml`.
