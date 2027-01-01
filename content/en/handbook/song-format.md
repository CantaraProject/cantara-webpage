---
title: The song formats
description: Structure of .song and .song.yml files with notes, chords, languages and orders.
weight: 140
part: 5
---

Songs are ordinary text files. The [editor](handbook/songs) in Cantara is usually all you need. This chapter helps if you want to write files yourself or create many at once.

## The simple format: `.song`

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

- Lines beginning with `#` contain details about the song.
- A blank line begins a new part.
- The parts appear in the order in which they are sung. Write out a refrain every time. If a part occurs several times with exactly the same words, Cantara recognizes it as the refrain.
- A second language follows after a line with `---`:

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
奇异恩典，何等甘甜，
我罪已得赦免。
```

This format cannot contain notes.

## The full format: `.song.yml`

This format is based on YAML. Indentation with spaces is part of the structure. Tabs are not allowed.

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

| Field | Meaning |
|---|---|
| `version` | version of the format, currently `0.1` |
| `title` | title of the song |
| `default_language` | language of lyrics that do not name one |
| `tags` | [details](handbook/songs#tags) of your choice |
| `score` | key (`key`), time signature (`time`) and pickup (`partial`, where `4` is a quarter note) |
| `orders` | orders for singing |
| `parts` | the parts of the song |

### Parts

`type` names the kind: `stanza` or `verse` for verses, `refrain` or `chorus`, as well as `bridge`, `intro`, `outro`, `interlude`, `instrumental`, `solo`, `prechorus` and `postchorus`.

Under `contents`, each part has any number of entries:

- `voice`: the melody in [LilyPond](https://lilypond.org) syntax with absolute pitches and Dutch note names, so `fis` for F sharp and `bes` for B flat.
- `chords`: chords, for example `d1 | b2:m d2:7 | a2:7`. The kind of chord follows the colon.
- `lyrics`: the words. `number` is the number of the verse, `language` a language code such as `en` or `zh`. Syllables are separated by ` -- ` so that they stand under the right notes. The separators disappear on slides that show only text.

Verses with the same melody are further `lyrics` entries in the same part.

### Orders

`stanza-refrain-stanza` puts the refrain after every verse, `refrain-stanza-refrain` begins with it. An order of your own is given a name:

```yaml
orders:
  - stanza-refrain-stanza
  - name: short
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## Other formats

Cantara reads `.ccli` (CCLI SongSelect) and `.sng` (SongBeamer) directly. To edit them, convert them to `.song.yml`.
