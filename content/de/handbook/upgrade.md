---
title: Umstieg von Cantara 2
description: Was Cantara 3 übernimmt und was sich gegenüber der Vorgängerversion ändert.
weight: 130
part: 5
---

## Was von selbst geschieht

Findet Cantara 3 beim ersten Start eine Konfiguration von Cantara 2, richtet es sich danach ein und überspringt den Assistenten. Übernommen werden:

- Ihr Liederverzeichnis,
- Farben, Schrift, Ausrichtung, Ränder und Hintergrundbild als Design „Cantara 2“,
- Titelfolie, Vorschau, Metadatenzeile und Zeilenumbrüche als Liedfolieneinstellungen „Cantara 2“.

Ein Fenster zeigt an, was gefunden wurde. Unterstrichene und durchgestrichene Schrift gibt es in Cantara 3 nicht mehr.

> [!NOTE]
> Die Übernahme geschieht nur beim allerersten Start. Unter Linux findet eine Flatpak-Version nur die Einstellungen einer Flatpak-Version. In anderen Fällen richten Sie das Liederverzeichnis unter [Quellen](handbook/repositories) von Hand ein.

## Ihre Dateien

Cantara 3 liest `.song`-Dateien weiterhin und verändert sie nicht von sich aus. Beide Versionen können denselben Ordner verwenden. Wandeln Sie Lieder aber erst in `.song.yml` um, wenn Sie Cantara 2 nicht mehr brauchen, denn das Original wird dabei gelöscht.

Gespeicherte Abläufe aus Cantara 2 mit den Endungen `.songtex` und `.json` öffnen Sie über die Schaltfläche *Importieren…* im Auswahlfenster.

## Was anders heißt oder anders funktioniert

| Cantara 2 | Cantara 3 |
|---|---|
| ein Song-Repository-Ordner | beliebig viele [Quellen](handbook/repositories) |
| ein Präsentationsstil | mehrere [Designs](handbook/designs) und [Liedfolieneinstellungen](handbook/song-slides) |
| `{author}` in der Metadatenzeile (je nach Version) | `{{author}}` |
| `{%author%}Autor: {author}{%end%}` (je nach Version) | `{{#if author}}Autor: {{author}}{{/if}}` |
| zweites Fenster zur Steuerung | [Moderatorenkonsole](handbook/presenting#konsole), auch vom Telefon aus |
| nur Lieder | zusätzlich Bibelstellen, Bilder, PDF, PowerPoint, Videos und Markdown |
