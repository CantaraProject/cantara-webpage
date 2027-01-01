---
title: Den Ablauf zusammenstellen
linkTitle: Ablauf zusammenstellen
description: Lieder suchen, Bilder, Videos, PDF und PowerPoint einreihen und jedes Element einzeln einstellen.
weight: 40
part: 2
---

Das Auswahlfenster hat drei Bereiche: links die Bibliothek, in der Mitte den Ablauf und rechts die Präsentationsoptionen. Auf einem schmalen Bildschirm liegen sie nebeneinander, und Sie wischen von einem zum nächsten.

## Suchen {#suchen}

Sie müssen das Suchfeld nicht erst anklicken. Tippen Sie einfach los.

{{< shot name="search" alt="Suche nach EG 331 mit einem Treffer" >}}
1. Gesucht wird in Titeln, Liedtexten, PDF-Dateien und Markdown-Texten. Kleine Tippfehler im Titel schaden nicht.
2. Auch Gesangbuchnummern werden gefunden, sofern sie im Lied vermerkt sind. Hier führt „EG 331“ zum gesuchten Lied.
{{< /shot >}}

Mit <kbd>↓</kbd> und <kbd>↑</kbd> wandern Sie durch die Treffer, <kbd>Enter</kbd> übernimmt den markierten. <kbd>Alt</kbd> zusammen mit einer Ziffer nimmt den Treffer mit dieser Nummer, <kbd>Esc</kbd> leert das Suchfeld.

In dasselbe Feld können Sie auch die Adresse einer Präsentation eingeben, die auf einem anderen Computer läuft. Cantara bietet dann an, ihr beizutreten, siehe [Andere Geräte im Netzwerk](handbook/network#remote).

## Die Arten von Inhalten

Die Symbole am linken Rand wechseln zwischen Liedern, Bildern, Videos, Präsentationsdateien, Markdown-Texten und der Bibel. Hinzugefügt wird fast alles auf dieselbe Weise, nämlich mit einem Klick. Nur bei der Bibel wählen Sie zuerst die Stelle aus, siehe [Bibelstellen](handbook/bible).

Dateien, die in keiner Quelle liegen, ziehen Sie aus dem Dateimanager in das Fenster. Sie gehören dann nur zum aktuellen Ablauf und sind nach dem Beenden von Cantara nicht mehr vorhanden. Dauerhaft übernehmen Sie sie mit [*Importieren…*](handbook/import-export#importieren).

Ein Rechtsklick auf ein Element öffnet es in der Detailansicht oder zeigt Informationen zur Datei.

## Die ganze Präsentation einstellen

{{< shot name="general" alt="Bereich Allgemein mit markierter Designauswahl, Darstellungen und Mitarbeiteransicht" >}}
1. Unter *Allgemein* wählen Sie das [Design](handbook/designs) und die [Liedfolieneinstellungen](handbook/song-slides) für alle Elemente.
2. *Darstellungen bearbeiten…* legt fest, auf welchen Bildschirmen und Adressen etwas gezeigt wird. Das Kapitel [Andere Geräte im Netzwerk](handbook/network#darstellungen) erklärt es.
3. *Mitarbeiteransicht öffnen* zeigt Noten und Texte aller Elemente, auch zum Proben vor der Präsentation.
{{< /shot >}}

## Ein einzelnes Element einstellen {#einzeln}

Klicken Sie im Ablauf auf ein Element. Der Bereich *Spezifisch* zeigt dann, was sich dafür abweichend einstellen lässt.

{{< shot name="song-options" alt="Bereich Spezifisch mit den Strophen eines Liedes" >}}
1. Alles unter *Spezifisch* gilt nur für das markierte Element an dieser Stelle des Ablaufs.
2. Unter *Ablauf* stehen die Teile des Liedes so, wie sie gesungen werden. Ziehen Sie einen Teil an eine andere Stelle, verdoppeln Sie ihn oder nehmen Sie ihn heraus.
{{< /shot >}}

Herausgenommene Teile stehen darunter bei *Nicht im Ablauf* und lassen sich von dort zurückholen. Hat ein Lied mehrere gespeicherte Reihenfolgen, wählen Sie sie über der Liste aus.

Für Lieder gibt es außerdem:

- **Sprachen:** welche Sprachen eines mehrsprachigen Liedes erscheinen und in welcher Reihenfolge.
- **Text und Noten:** nur Text, *Text mit Akkorden*, Noten oder Noten mit Akkorden. Angeboten wird, was das Lied enthält. Ohne Noten erscheint der Text.
- **Tonart:** in Halbtonschritten höher oder tiefer.

Für alle Elemente einstellbar sind:

- **Präsentations-Design:** Die Einstellung *Standard* übernimmt die Wahl aus *Allgemein*.
- **Folien-Übergang:** Einblenden, Einschieben, Einzoomen oder Morphen, bei dem sich eine Folie in die nächste verwandelt.
- **Automatisch weiterblättern:** Sie geben die Sekunden je Folie an und legen fest, ob nach der letzten Folie das nächste Element folgt oder das aktuelle von vorn beginnt. Mit einem Bild pro Ansage wird daraus eine Endlosschleife vor dem Gottesdienst.

Ein ausführliches Beispiel für eine solche Endlosschleife steht unter [Ein vollständiger Gottesdienst](handbook/scenarios#service).

## Präsentationsdateien: PDF, PowerPoint und LibreOffice {#powerpoint}

PDF-Dateien und Präsentationen stehen gemeinsam in der Liste *Präsentationsdateien*. Für den Ablauf macht es keinen Unterschied, in welchem Format eine Predigt vorliegt: Sie wird angeklickt, erscheint Folie für Folie und lässt sich gleich einstellen.

### PDF

Jede Seite wird zu einer Folie. Soll nur ein Teil gezeigt werden, tragen Sie ihn unter *Spezifisch* im Feld *Seiten* ein, zum Beispiel `1-4`, `1,3-5` oder `1-3+6`. Ein leeres Feld zeigt das ganze Dokument.

### PowerPoint und LibreOffice

Cantara zeigt Präsentationen im Format `.pptx` und `.odp` selbst an. PowerPoint oder LibreOffice müssen nicht installiert sein. Animationen laufen mit: *Weiter* spielt zuerst den nächsten Effekt ab und blättert um, wenn keiner mehr übrig ist.

Einiges wird nicht wiedergegeben:

- Filme und Ton innerhalb einer Folie. An ihrer Stelle steht ein Standbild.
- Effekte, die beim Anklicken eines bestimmten Objekts beginnen, sowie Farbwechsel.
- Folien, die nach einer festgelegten Zeit von selbst weiterschalten.
- Das alte Format `.ppt`. Speichern Sie solche Dateien vorher als `.pptx`.

> [!TIP]
> Sehen Sie sich eine fremde Präsentation vor dem Gottesdienst einmal vollständig in Cantara an. Das mitgelieferte Design „Schwarz ohne Rahmen“ zeigt sie bis an den Bildschirmrand.

## Bilder und Videos

Bei Videos wählen Sie unter *Spezifisch*, ob sie von selbst beginnen und ob sie wiederholt werden. Die Moderatorenkonsole enthält Tasten für Abspielen, Pause, Spulen und Lautstärke.

Die Formate MP4 und WebM sind die sichere Wahl. Dateien mit den Endungen `.mkv`, `.avi` oder `.wmv` werden nicht angeboten.

## Kurze Texte mit Markdown {#markdown}

Für eine Ansage oder einen Bibelvers brauchen Sie keine Datei. Öffnen Sie links die Markdown-Texte, schreiben Sie in das Feld *Markdown-Text hinzufügen* und klicken Sie auf *Zur Auswahl hinzufügen*. Eine Zeile mit drei Bindestrichen beginnt eine neue Folie:

```markdown
# Herzlich willkommen

Der Gottesdienst beginnt um **10 Uhr**.

---

## Nach dem Gottesdienst

- Kirchenkaffee im Foyer
- Probe des Chors um 12 Uhr
```

Auch Gebete, das Glaubensbekenntnis und andere liturgische Texte passen gut hierher. Für Bibeltexte gibt es [eigene Elemente](handbook/bible), die Verszahlen und Übersetzung kennen.
