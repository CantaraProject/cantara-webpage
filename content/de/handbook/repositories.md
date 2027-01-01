---
title: Liederverzeichnisse einrichten
linkTitle: Liederverzeichnisse
description: Ordner, öffentliche Sammlungen, GitHub und ZIP-Archive als Quellen einbinden.
weight: 30
part: 1
---

Cantara liest Lieder und andere Dateien aus **Quellen**. Eine Quelle kann ein Ordner auf Ihrem Computer sein oder eine Sammlung im Internet. Sie können beliebig viele nebeneinander verwenden. Im Auswahlfenster erscheinen alle Inhalte in einer gemeinsamen Liste.

Die Quellen verwalten Sie unter *Einstellungen → Quellen*.

{{< shot name="sources" alt="Einstellungen, Abschnitt Quellen, mit vier markierten Schaltflächen" >}}
1. *Entferntes Repository hinzufügen* bindet ein ZIP-Archiv über seine Internetadresse ein.
2. *Öffentliche Verzeichnisse hinzufügen* zeigt fertige Sammlungen gemeinfreier Lieder.
3. *GitHub-Repository hinzufügen* bindet eine Sammlung von GitHub ein.
4. *Quellen aktualisieren* liest alle Quellen neu ein und holt entfernte Sammlungen frisch aus dem Internet.
{{< /shot >}}

Im installierten Programm steht dort außerdem *Verzeichnis hinzufügen*.

## Ein Ordner auf dem Computer

Am einfachsten ist ein gewöhnlicher Ordner. Klicken Sie auf *Verzeichnis hinzufügen* und wählen Sie ihn aus. Cantara findet alle lesbaren Dateien darin, auch in Unterordnern bis zu sechs Ebenen tief.

Nur in einen solchen Ordner oder in eine Bibliothek auf einem [Cantara-Server](handbook/server-use) kann Cantara auch schreiben. Möchten Sie eigene Lieder anlegen, brauchen Sie also mindestens eine Quelle dieser Art.

> [!TIP]
> Liegt der Ordner in einem Cloudspeicher wie Nextcloud, haben alle Computer Ihrer Gemeinde dieselben Lieder.

## Öffentliche Sammlungen

Zurzeit gibt es zwei Sammlungen: geistliche Lieder in deutscher Sprache, überwiegend aus dem Evangelischen Gesangbuch und den Glaubensliedern, und englische Hymns. Die Liste wird unabhängig vom Programm gepflegt und kann wachsen, ohne dass Sie Cantara aktualisieren müssen.

Die Lieder darin sollen gemeinfrei sein. Verantwortlich sind die Betreiber der jeweiligen Sammlung. Prüfen Sie die Rechte, bevor Sie ein Lied weiterverbreiten.

## GitHub und ZIP-Archive

Für ein GitHub-Verzeichnis geben Sie `besitzer/name` oder die vollständige Adresse ein. Bei einem privaten Verzeichnis fragt Cantara zusätzlich nach einem persönlichen Zugriffstoken. Bei öffentlichen lassen Sie dieses Feld leer.

Für ein ZIP-Archiv genügt die Adresse der Datei.

Beide Arten werden auf Ihrem Gerät gespeichert und funktionieren deshalb auch ohne Internet. Ändern können Sie ihre Dateien nicht. Kopieren Sie ein Lied dafür in einen eigenen Ordner, wie unter [Lieder bearbeiten](handbook/songs#verschieben) beschrieben.

## Welche Dateien Cantara erkennt {#dateiarten}

| Inhalt | Dateiendungen |
|---|---|
| Lieder | `.song`, `.song.yml`, `.song.yaml`, `.ccli` (CCLI SongSelect), `.sng` (SongBeamer) |
| Bilder | `.png`, `.jpg`, `.jpeg` |
| Videos | `.mp4`, `.m4v`, `.webm`, `.ogv`, `.mov` |
| Präsentationsdateien | `.pdf`, `.pptx`, `.ppsx`, `.pptm`, `.ppsm`, `.potx`, `.odp`, `.otp` |
| Markdown | `.md` |
| [Bibelübersetzungen](handbook/bible) | `.bible.json`, `.osis`, `.osis.xml`, `.usfm`, `.sfm`, `_usfm.zip`, `.usfm.zip` |

Dateien von CCLI SongSelect werden oft mit der Endung `.txt` heruntergeladen. Benennen Sie sie in `.ccli` um, damit Cantara sie findet.

## Die Symbole in der Liste

Neben jedem Eintrag sehen Sie, wo er liegt: auf diesem Gerät, in der Cloud oder an beiden Orten. Ein Notenschlüssel kennzeichnet Lieder mit Noten. Liegt dasselbe Lied in mehreren Quellen, zeigt Cantara es nach Möglichkeit nur einmal an.
