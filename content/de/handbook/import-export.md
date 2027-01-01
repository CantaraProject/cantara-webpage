---
title: Import und Export
description: Abläufe speichern, nach PowerPoint und PDF exportieren, Liedblätter drucken und Dateien übernehmen.
weight: 90
part: 3
---

Beide Schaltflächen finden Sie unten im Auswahlfenster.

{{< shot name="import-export" alt="Untere Leiste mit Importieren und Exportieren" >}}
1. *Importieren…* öffnet Abläufe, Designs und einzelne Dateien.
2. *Exportieren…* gibt den aktuellen Ablauf aus.
{{< /shot >}}

## Einen Ablauf speichern und exportieren {#exportieren}

{{< shot name="export" alt="Exportdialog mit markierten Kategorien" >}}
1. Wählen Sie links die Art des Exports.
2. *Als Datei speichern…* schreibt die Datei.
{{< /shot >}}

| Kategorie | Ergebnis | Geeignet für |
|---|---|---|
| Cantara-Folien | `.cantara.zip` mit allen Dateien, Designs und Einstellungen | Speichern, Sichern, Weitergeben |
| Markup-Text | Liedtexte als einfacher Text, Markdown, Telegram-Format oder nach eigener Vorlage | Ablaufzettel und Nachrichten |
| Notation | Noten als LilyPond- oder ABC-Datei, eine je Lied | Notensatzprogramme |
| PowerPoint | `.pptx` im gewählten Design | Vorführen ohne Cantara |
| PDF | eine Seite je Folie, nur im installierten Programm | Ausdrucken und Verschicken |

**Cantara-Folien** ist das richtige Format, wenn Sie am Samstag vorbereiten und am Sonntag vorführen. Die Datei enthält alles Nötige und lässt sich auf jedem Computer mit Cantara 3 öffnen. Für Cantara 2 gibt es im selben Dialog die Formate `.songtex` und `.json`. Sie nehmen nur Lieder auf.

Beim **PowerPoint**-Export werden Folien aus vorhandenen `.pptx`-Dateien samt Animationen übernommen. Weichen sie im Seitenformat ab oder stammen sie aus einer `.odp`-Datei, werden sie als Bilder eingefügt.

Akkorde über dem Text erscheinen weder im PowerPoint-Export noch im PDF der Folien, dort steht nur der Text. Bibelstellen speichert Cantara mit ihrem Wortlaut. Sie lassen sich deshalb auch auf einem Computer zeigen, auf dem die Übersetzung fehlt.

### Eigene Textvorlagen

Mit *Eigene Vorlage (Handlebars)* bestimmen Sie die Form der Texte selbst:

```handlebars
{{title}} – {{author}}
{{#each parts}}
{{text}}

{{/each}}
```

## Ein Liedblatt drucken {#liedblatt}

Öffnen Sie das Lied in der [Detailansicht](handbook/songs) und klicken Sie auf *Exportieren*.

{{< shot name="detail-export" alt="Dialog zum Export eines einzelnen Liedes" >}}{{< /shot >}}

*PDF mit Noten* und *PDF ohne Noten* erzeugen druckfertige Seiten. Seitengröße, Ausrichtung und Notengröße lassen sich wählen. Es gilt die Tonart, in der Sie das Lied gerade ansehen. Ist auf Ihrem Computer LilyPond installiert, bietet Cantara zusätzlich *PDF über LilyPond* an. *Quelldatei* gibt die Datei unverändert aus.

## Importieren {#importieren}

*Importieren…* und das Ziehen einer Datei in das Fenster führen zum selben Ziel. Cantara erkennt selbst, was die Datei enthält.

### Einen Ablauf öffnen

Vor dem Öffnen zeigt Cantara, was in der Datei steckt: wie viele Elemente Sie bereits haben, wie viele neu sind und welche fehlen. Dann entscheiden Sie:

- **Fehlende Elemente in meine Quellen übernehmen** legt neue Lieder und Dateien dauerhaft in einem Ordner Ihrer Wahl ab. Mit *Nur für diese Sitzung* bleibt Ihre Sammlung unberührt.
- **Präsentationsdesigns und Liedfolieneinstellungen ebenfalls übernehmen** nimmt sie in Ihre eigene Liste auf. Der Ablauf sieht auch ohne diesen Schritt so aus, wie sein Autor ihn gestaltet hat.

Vorhandene Dateien werden dabei nicht überschrieben.

### Einzelne Dateien übernehmen

Bei Liedern, Bildern und anderen Dateien fragt Cantara, ob sie zu einer Sammlung hinzugefügt werden sollen. Verneinen Sie das, gehören sie nur zum aktuellen Ablauf.

In der Detailansicht führt auch *Neues Element* zum Ziel. Unter *Vorhandene Dateien* wählen Sie mehrere Dateien auf einmal aus. Cantara kopiert sie, die Originale bleiben an ihrem Platz.

### Aus anderen Programmen

- **CCLI SongSelect:** Textdatei herunterladen, die Endung in `.ccli` ändern und in den Liederordner legen.
- **SongBeamer:** `.sng`-Dateien liest Cantara unmittelbar. Kopieren Sie sie in den Liederordner.
- **Texte aus dem Internet:** einfügen, wie unter [Ein neues Lied anlegen](handbook/songs#neu) beschrieben.
