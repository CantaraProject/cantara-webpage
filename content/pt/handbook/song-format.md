---
title: "Os formatos de cântico"
description: "Estrutura dos ficheiros .song e .song.yml com partitura, acordes, idiomas e ordens."
weight: 140
part: 5
---

Os cânticos são ficheiros de texto normais. Quase sempre basta o [editor](handbook/songs) do Cantara. Este capítulo ajuda se quiser escrever os ficheiros por si ou criar muitos de uma vez.

## O formato simples: `.song`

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

- As linhas que começam por `#` contêm dados do cântico.
- Uma linha em branco começa uma nova parte.
- As partes estão pela ordem em que são cantadas. Escreva o refrão de cada vez. Se uma parte aparecer várias vezes com as mesmas palavras, o Cantara reconhece-a como refrão.
- Um segundo idioma segue-se a uma linha com `---`:

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
奇异恩典，何等甘甜，
我罪已得赦免。
```

Este formato não aceita partituras.

## O formato completo: `.song.yml`

Este formato baseia-se em YAML. O avanço com espaços faz parte da estrutura. Não são permitidas tabulações.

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
| `version` | versão do formato, atualmente `0.1` |
| `title` | título do cântico |
| `default_language` | idioma dos textos que não indicam outro |
| `tags` | [dados](handbook/songs#tags) à sua escolha |
| `score` | tonalidade (`key`), compasso (`time`) e anacruse (`partial`, em que `4` é uma semínima) |
| `orders` | ordens para cantar |
| `parts` | as partes do cântico |

### Partes

`type` indica o tipo: `stanza` ou `verse` para as estrofes, `refrain` ou `chorus`, e ainda `bridge`, `intro`, `outro`, `interlude`, `instrumental`, `solo`, `prechorus` e `postchorus`.

Cada parte contém em `contents` qualquer número de entradas:

- `voice`: a melodia na notação do [LilyPond](https://lilypond.org), com alturas absolutas e nomes de notas neerlandeses, ou seja, `fis` para fá sustenido e `bes` para si bemol.
- `chords`: acordes, por exemplo `d1 | b2:m d2:7 | a2:7`. Depois dos dois pontos vem o tipo de acorde.
- `lyrics`: a letra. `number` é o número da estrofe e `language` um código de idioma como `en` ou `zh`. As sílabas separam-se com ` -- `, para que fiquem sob as notas certas. Nos diapositivos só com texto, os separadores desaparecem.

As estrofes com a mesma melodia são mais entradas `lyrics` na mesma parte.

### Ordens

`stanza-refrain-stanza` põe o refrão depois de cada estrofe; `refrain-stanza-refrain` começa por ele. Uma ordem própria recebe um nome:

```yaml
orders:
  - stanza-refrain-stanza
  - name: short
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## Outros formatos

O Cantara lê diretamente `.ccli` (CCLI SongSelect) e `.sng` (SongBeamer). Para os editar, converta-os para `.song.yml`.
