---
title: "Les formats de chant"
description: "Structure des fichiers .song et .song.yml avec partition, accords, langues et ordres."
weight: 140
part: 5
---

Les chants sont des fichiers texte ordinaires. Le plus souvent, l’[éditeur](handbook/songs) de Cantara suffit. Ce chapitre vous aide si vous voulez écrire les fichiers vous-même ou en créer beaucoup à la fois.

## Le format simple : `.song`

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

- Les lignes qui commencent par `#` contiennent des informations sur le chant.
- Une ligne vide commence une nouvelle partie.
- Les parties se suivent dans l’ordre où on les chante. Écrivez le refrain à chaque fois. Si une partie revient plusieurs fois avec les mêmes mots, Cantara y reconnaît le refrain.
- Une seconde langue suit après une ligne contenant `---` :

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
奇异恩典，何等甘甜，
我罪已得赦免。
```

Ce format ne peut pas contenir de partition.

## Le format complet : `.song.yml`

Ce format repose sur YAML. Le retrait par des espaces fait partie de la structure. Les tabulations ne sont pas permises.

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

| Champ | Signification |
|---|---|
| `version` | version du format, actuellement `0.1` |
| `title` | titre du chant |
| `default_language` | langue des textes qui n’en indiquent pas d’autre |
| `tags` | [informations](handbook/songs#tags) de votre choix |
| `score` | tonalité (`key`), mesure (`time`) et anacrouse (`partial`, où `4` est une noire) |
| `orders` | ordres de chant |
| `parts` | les parties du chant |

### Parties

`type` indique la nature : `stanza` ou `verse` pour les strophes, `refrain` ou `chorus`, ainsi que `bridge`, `intro`, `outro`, `interlude`, `instrumental`, `solo`, `prechorus` et `postchorus`.

Chaque partie contient sous `contents` autant d’entrées que l’on veut :

- `voice` : la mélodie dans la notation de [LilyPond](https://lilypond.org), avec des hauteurs absolues et les noms de notes néerlandais, donc `fis` pour fa dièse et `bes` pour si bémol.
- `chords` : les accords, par exemple `d1 | b2:m d2:7 | a2:7`. Le type d’accord suit les deux-points.
- `lyrics` : les paroles. `number` est le numéro de la strophe et `language` un code de langue comme `en` ou `zh`. Les syllabes se séparent par ` -- ` pour se placer sous les bonnes notes. Sur les diapositives sans partition, ces séparateurs disparaissent.

Les strophes chantées sur la même mélodie sont d’autres entrées `lyrics` dans la même partie.

### Ordres

`stanza-refrain-stanza` place le refrain après chaque strophe ; `refrain-stanza-refrain` commence par lui. Un ordre à vous reçoit un nom :

```yaml
orders:
  - stanza-refrain-stanza
  - name: short
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## Autres formats

Cantara lit directement `.ccli` (CCLI SongSelect) et `.sng` (SongBeamer). Pour les modifier, convertissez-les en `.song.yml`.
