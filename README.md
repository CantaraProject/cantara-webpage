# Webseite für Cantara 3

Startseite und Handbuch von [Cantara 3](https://github.com/CantaraProject/Cantara) in zehn Sprachen: Englisch, Deutsch, Spanisch, Portugiesisch, Französisch, Ukrainisch, Russisch, Arabisch, Farsi und Chinesisch. Unter der Startadresse öffnet sich die Sprache, die im Browser eingestellt ist, sonst Englisch. Die Seite wird mit [Hugo](https://gohugo.io) aus Markdown-Dateien erzeugt und braucht weder ein fremdes Theme noch Node.js.

## Lokal ansehen

Nötig ist Hugo *extended*, getestet mit Version 0.173.2.

```bash
hugo server
```

Die Seite steht dann unter <http://localhost:1313>. `hugo` ohne weitere Angaben schreibt sie nach `public/`.

## Aufbau

| Pfad | Inhalt |
|---|---|
| `content/<sprache>` | alle Texte, das Handbuch unter `handbook/` |
| `i18n/` | kurze Beschriftungen wie „Nächstes Kapitel“ |
| `layouts/`, `assets/css`, `assets/js` | Vorlagen, Gestaltung, Suche |
| `assets/img/shots/<sprache>` | Bildschirmfotos für das Handbuch |
| `tools/shots` | Programme, die diese Bildschirmfotos aufnehmen, siehe [Anleitung](tools/shots/README.md) |
| `static/media` | Vorführvideo |
| `hugo.toml` | Sprachen, Adressen und Einstellungen |

## Texte schreiben

Ein Handbuchkapitel beginnt mit diesen Angaben:

```yaml
---
title: Überschrift der Seite
linkTitle: Kurzer Name für die Navigation
description: Ein Satz zum Inhalt.
weight: 50  # Reihenfolge, in Zehnerschritten
part: 2     # Abschnitt in der Navigation, Namen in i18n/*.toml
---
```

Verweise auf andere Seiten nennen den Pfad ohne Sprache: `[Designs](handbook/designs#monitor)`. Fehlt die Zielseite, bricht der Bau mit einer Meldung ab. Sprungmarken werden nicht geprüft.

Hinweise schreibt man als `> [!NOTE]`, `> [!TIP]` oder `> [!WARNING]`.

Ein Bildschirmfoto mit Erklärung der roten Nummern:

```markdown
{{< shot name="selection" alt="Beschreibung des Bildes" >}}
1. Erklärung zur ersten Markierung
2. Erklärung zur zweiten Markierung
{{< /shot >}}
```

Die Markierungen gehören zum Bild. Die Startseite und die Beispiele verwenden eigene Bilder ohne Markierungen (`plain-…`). Ändert sich die Oberfläche von Cantara, nehmen die Programme in [`tools/shots`](tools/shots/README.md) die Bilder in allen Sprachen neu auf. Fehlt ein Bild in einer Sprache, erscheint das englische. Das gilt nur noch für `share` (aus dem englischen Vorführvideo).

Schräg gesetzte Namen wie `*Einstellungen*` stehen so in der Oberfläche von Cantara. Ändert sich dort eine Übersetzung, muss auch das Handbuch angepasst werden.

## Eine Sprache hinzufügen

1. In `hugo.toml` einen Abschnitt `[languages.xx]` nach dem Muster der vorhandenen anlegen. `shots` nennt den Ordner mit den Bildschirmfotos. Sprachen, die von rechts nach links geschrieben werden, brauchen zusätzlich `direction = "rtl"`.
2. `i18n/en.toml` nach `i18n/xx.toml` kopieren und übersetzen.
3. `content/en` nach `content/xx` kopieren und übersetzen. Die Dateinamen bleiben gleich, damit die Sprachauswahl die passende Seite findet.

## Veröffentlichen

`.github/workflows/pages.yml` baut die Seite bei jedem Push auf `master` oder `main` und veröffentlicht sie auf GitHub Pages. Dafür muss im Repository unter *Settings → Pages* als Quelle „GitHub Actions“ gewählt sein. Die Adresse übernimmt der Workflow von GitHub, auch bei einer eigenen Domain oder einem Unterpfad.

Die Seite erscheint zunächst unter `new.cantara.app`. Sobald Cantara 3 als stabile Version veröffentlicht ist, übernimmt sie `cantara.app`, und die bisherige Webseite zieht auf `old.cantara.app` um. Dann sind anzupassen:

1. in `hugo.toml` `baseURL` auf `https://cantara.app/` und `oldsite` auf `https://old.cantara.app`,
2. in `.github/workflows/pages.yml` die Ersatzadresse hinter `BASE_URL`,
3. im Repository unter *Settings → Pages* die eigene Domain.
