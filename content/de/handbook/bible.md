---
title: Bibelstellen zeigen und lesen
linkTitle: Bibelstellen
description: Übersetzungen hinzufügen, Bibelstellen in den Ablauf aufnehmen, Übersetzungen vergleichen und die Bibel lesen.
weight: 45
part: 2
---

Eine Bibelstelle ist ein eigenes Element im Ablauf. Cantara verteilt den Text selbst auf Folien und zeigt ihn auf Wunsch in mehreren Übersetzungen zugleich.

## Eine Übersetzung hinzufügen {#add}

Cantara bringt keine Bibel mit. Mindestens eine Übersetzung richten Sie einmalig unter *Einstellungen → Bibel* ein.

{{< shot name="bible-settings" alt="Einstellungen, Abschnitt Bibel, mit vorhandenen Übersetzungen und Katalog" >}}
1. *Aus einer Datei hinzufügen (USFM, OSIS oder JSON)* liest eine Datei, die Sie schon haben.
2. In dieser Liste stehen über 30 Übersetzungen von eBible.org, die weitergegeben werden dürfen, darunter die Lutherbibel 1912, Schlachter 1951 und die unrevidierte Elberfelder.
3. *Herunterladen* holt die ausgewählte Übersetzung.
{{< /shot >}}

Im installierten Programm ist die Übersetzung danach sofort da. Im Browser wird nur die Datei heruntergeladen. Fügen Sie sie anschließend über die erste Schaltfläche hinzu.

Haben Sie einen eigenen Ordner oder eine Bibliothek auf einem [Cantara-Server](handbook/server-use), können Sie die Übersetzung mit *Neue Übersetzungen hinzufügen zu* auch dort ablegen. Übersetzungen, die in Ihren [Quellen](handbook/repositories#dateiarten) liegen, findet Cantara ohne weiteres Zutun.

> [!WARNING]
> Neuere Übersetzungen sind meist urheberrechtlich geschützt. Klären Sie mit dem Verlag, ob Sie den Text speichern und im Gottesdienst zeigen dürfen.

## Eine Bibelstelle in den Ablauf aufnehmen {#choose}

{{< shot name="bible" alt="Auswahlfenster mit geöffneter Bibel und einer Bibelstelle im Ablauf" >}}
1. Das Buchsymbol links öffnet die Bibel.
2. Tippen Sie die Stelle ein, zum Beispiel `Joh 15,1-8`, und drücken Sie <kbd>Enter</kbd>. Oder wählen Sie Buch, Kapitel und Verse aus den Listen darunter.
3. Haken Sie die Übersetzungen an. Bei mehreren zeigt eine Zahl die Reihenfolge.
4. Weiter unten bestimmen Sie Anordnung und Angaben. *Bibelstelle hinzufügen* nimmt die Stelle dann in den Ablauf auf.
{{< /shot >}}

Diese Angaben sind möglich:

- **Anordnung:** *Nebeneinander* eignet sich zum Vergleichen, *Untereinander* lässt mehr Platz für lange Zeilen.
- **Quellenangabe:** *Bibelstelle anzeigen* und *Namen der Übersetzung anzeigen* schalten Sie einzeln ein, ebenso die Versnummern.
- *Maximale Verse pro Folie*: Bleibt das Feld leer, passt Cantara die Menge dem Platz an.
- **Titel:** steht auf einer eigenen Folie vor dem Text, etwa „Schriftlesung“.
- **Überschrift:** steht auf jeder Folie über dem Text.

Alles außer der Stelle selbst ändern Sie auch später noch im Bereich *Spezifisch*. Für eine andere Stelle entfernen Sie das Element und fügen ein neues hinzu.

## So wird der Text aufgeteilt {#slides}

{{< shot name="plain-bible" alt="Folie mit einer Bibelstelle in zwei Übersetzungen nebeneinander" >}}{{< /shot >}}

Wie viel auf eine Folie passt, errechnet Cantara aus Schriftgröße und Rändern des [Designs](handbook/designs). Umgebrochen wird möglichst am Ende eines Absatzes oder Satzes, und alle Übersetzungen wechseln beim selben Vers. Soll weniger Text auf einer Folie stehen, wählen Sie eine größere Schrift oder begrenzen die Zahl der Verse.

Nicht jede Bibel zählt die Verse gleich. Viele deutsche Ausgaben zählen die Überschrift eines Psalms mit, englische nicht. Cantara stellt trotzdem denselben Text nebeneinander und gibt zu jeder Übersetzung ihre eigene Zählung an, zum Beispiel *Psalm 51,3* neben *Psalm 51:1*.

## Die Bibel lesen und Übersetzungen vergleichen {#read}

{{< shot name="bible-read" alt="Detailansicht mit einem Bibelkapitel in zwei Übersetzungen" >}}
1. Wählen Sie in der Detailansicht eine Übersetzung, dann Buch und Kapitel. Am Ende des Textes blättern Sie zum nächsten Kapitel.
2. *Vergleichen* stellt weitere Übersetzungen daneben.
{{< /shot >}}

Die Schriftgröße ist einstellbar. An der laufenden Präsentation ändert das Lesen nichts.

## Gut zu wissen

- Im gespeicherten Ablauf steht der Wortlaut der Bibelstelle. Er erscheint auch auf einem Computer ohne diese Übersetzung.
- Die Volltextsuche im Auswahlfenster durchsucht die Bibel nicht.
- Anmerkungen, Querverweise und die Spätschriften des Alten Testaments zeigt Cantara nicht an.
