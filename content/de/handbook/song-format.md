---
title: Die Liedformate
description: Aufbau der Dateien .song und .song.yml mit Noten, Akkorden, Sprachen und Reihenfolgen.
weight: 140
part: 5
---

Lieder sind gewöhnliche Textdateien. Meist genügt der [Editor](handbook/songs) in Cantara. Dieses Kapitel hilft, wenn Sie Dateien selbst schreiben oder viele auf einmal erzeugen möchten.

## Das einfache Format: `.song`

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

- Zeilen mit `#` am Anfang enthalten Angaben zum Lied.
- Eine Leerzeile beginnt einen neuen Teil.
- Die Teile stehen in der Reihenfolge, in der sie gesungen werden. Einen Refrain schreiben Sie jedes Mal aus. Kommt ein Teil mehrfach wortgleich vor, erkennt Cantara ihn als Refrain.
- Eine zweite Sprache folgt nach einer Zeile mit `---`:

```text
Amazing grace, how sweet the sound
that saved a wretch like me.
---
O Gnade Gottes, wunderbar
hast du errettet mich.
```

Noten kennt dieses Format nicht.

## Das vollständige Format: `.song.yml`

Dieses Format beruht auf YAML. Die Einrückung mit Leerzeichen gehört zum Aufbau. Tabulatoren sind nicht erlaubt.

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

| Feld | Bedeutung |
|---|---|
| `version` | Version des Formats, zurzeit `0.1` |
| `title` | Titel des Liedes |
| `default_language` | Sprache von Texten ohne eigene Angabe |
| `tags` | frei wählbare [Angaben](handbook/songs#tags) |
| `score` | Tonart (`key`), Taktart (`time`) und Auftakt (`partial`, bei `4` ein Viertel) |
| `orders` | Reihenfolgen beim Singen |
| `parts` | die Teile des Liedes |

### Teile

`type` nennt die Art: `stanza` oder `verse` für Strophen, `refrain` oder `chorus`, außerdem `bridge`, `intro`, `outro`, `interlude`, `instrumental`, `solo`, `prechorus` und `postchorus`.

Jeder Teil enthält unter `contents` beliebig viele Einträge:

- `voice`: die Melodie in der Schreibweise von [LilyPond](https://lilypond.org) mit absoluten Tonhöhen und niederländischen Notennamen, also `fis` für Fis und `bes` für B.
- `chords`: Akkorde, zum Beispiel `d1 | b2:m d2:7 | a2:7`. Nach dem Doppelpunkt steht die Art des Akkords.
- `lyrics`: der Text. `number` ist die Nummer der Strophe, `language` ein Sprachcode wie `de` oder `zh`. Silben trennt man mit ` -- `, damit sie unter den richtigen Noten stehen. Auf reinen Textfolien verschwinden die Trennzeichen.

Strophen mit derselben Melodie stehen als weitere `lyrics`-Einträge im selben Teil.

### Reihenfolgen

`stanza-refrain-stanza` setzt den Refrain nach jeder Strophe, `refrain-stanza-refrain` beginnt mit ihm. Eine eigene Folge erhält einen Namen:

```yaml
orders:
  - stanza-refrain-stanza
  - name: kurz
    parts: [verse.1, refrain.1, verse.3, refrain.1]
```

## Weitere Formate

`.ccli` (CCLI SongSelect) und `.sng` (SongBeamer) liest Cantara unmittelbar. Zum Bearbeiten wandeln Sie sie in `.song.yml` um.
