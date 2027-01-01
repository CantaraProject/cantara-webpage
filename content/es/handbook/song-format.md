---
title: "Los formatos de canción"
description: "Estructura de los archivos .song y .song.yml con partitura, acordes, idiomas y órdenes."
weight: 140
part: 5
---

Las canciones son archivos de texto normales. Casi siempre basta con el [editor](handbook/songs) de Cantara. Este capítulo ayuda si quiere escribir los archivos usted mismo o crear muchos a la vez.

## El formato sencillo: `.song`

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

- Las líneas que empiezan con `#` contienen datos de la canción.
- Una línea en blanco empieza una parte nueva.
- Las partes están en el orden en que se cantan. Escriba el estribillo cada vez. Si una parte aparece varias veces con las mismas palabras, Cantara la reconoce como estribillo.
- Un segundo idioma sigue tras una línea con `---`:

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
奇异恩典，何等甘甜，
我罪已得赦免。
```

Este formato no admite partituras.

## El formato completo: `.song.yml`

Este formato se basa en YAML. La sangría con espacios forma parte de la estructura. No se permiten tabuladores.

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

| Campo | Significado |
|---|---|
| `version` | versión del formato, actualmente `0.1` |
| `title` | título de la canción |
| `default_language` | idioma de los textos que no indican otro |
| `tags` | [datos](handbook/songs#tags) que usted elige |
| `score` | tonalidad (`key`), compás (`time`) y anacrusa (`partial`, donde `4` es una negra) |
| `orders` | órdenes para cantar |
| `parts` | las partes de la canción |

### Partes

`type` indica el tipo: `stanza` o `verse` para las estrofas, `refrain` o `chorus`, y además `bridge`, `intro`, `outro`, `interlude`, `instrumental`, `solo`, `prechorus` y `postchorus`.

Cada parte contiene en `contents` cualquier número de entradas:

- `voice`: la melodía en la notación de [LilyPond](https://lilypond.org), con alturas absolutas y nombres de notas neerlandeses, es decir, `fis` para fa sostenido y `bes` para si bemol.
- `chords`: acordes, por ejemplo `d1 | b2:m d2:7 | a2:7`. Tras los dos puntos va el tipo de acorde.
- `lyrics`: la letra. `number` es el número de la estrofa y `language` un código de idioma como `en` o `zh`. Las sílabas se separan con ` -- ` para que queden bajo las notas correctas. En las diapositivas de solo texto, los separadores desaparecen.

Las estrofas con la misma melodía son más entradas `lyrics` en la misma parte.

### Órdenes

`stanza-refrain-stanza` pone el estribillo después de cada estrofa; `refrain-stanza-refrain` empieza por él. Un orden propio recibe un nombre:

```yaml
orders:
  - stanza-refrain-stanza
  - name: short
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## Otros formatos

Cantara lee directamente `.ccli` (CCLI SongSelect) y `.sng` (SongBeamer). Para editarlos, conviértalos a `.song.yml`.
