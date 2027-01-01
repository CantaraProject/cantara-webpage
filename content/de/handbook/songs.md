---
title: Lieder ansehen, anlegen und bearbeiten
linkTitle: Lieder bearbeiten
description: Die Detailansicht, neue Lieder aus eingefügtem Text, Noten, Transponieren und Liederbuchnummern.
weight: 60
part: 3
---

Zum Ansehen und Bearbeiten dient die Detailansicht. Sie öffnen sie mit der Schaltfläche *Detailansicht* unten im Auswahlfenster. *Auswahl* führt zurück.

{{< shot name="detail" alt="Detailansicht mit Noten und drei markierten Schaltflächen" >}}
1. *Bearbeiten* öffnet den Editor.
2. *Zur Auswahl hinzufügen* nimmt das Lied in den Ablauf auf.
3. *Exportieren* erzeugt ein Liedblatt oder eine andere Datei aus diesem Lied, siehe [Import und Export](handbook/import-export#liedblatt).
{{< /shot >}}

Oben wechseln Sie zwischen *Text*, *Text mit Akkorden* und *Noten*, je nachdem, was das Lied enthält. Die Größe lässt sich jeweils einstellen.

### Text mit Akkorden {#chords}

{{< shot name="chords" alt="Lied in der Detailansicht, die Akkorde stehen über den Silben" >}}
1. *Text mit Akkorden* zeigt die Akkorde genau über den Silben, auf denen sie gespielt werden.
{{< /shot >}}

Cantara berechnet diese Stellen aus den Noten. Ein Lied braucht dafür also Akkorde und eine Melodie. Beim Transponieren ändern sich die Akkorde mit. Dieselbe Darstellung gibt es in der [Moderatorenkonsole](handbook/presenting#chords), in der [Mitarbeiteransicht](handbook/network#mitarbeiteransicht) und auf den [Folien](handbook/song-slides).

## Ein neues Lied anlegen {#neu}

Sie brauchen dafür einen eigenen Ordner als Quelle oder eine Bibliothek auf einem Server.

1. Klicken Sie in der Detailansicht auf *Neues Element* und wählen Sie *Lied*.
2. Geben Sie den Titel ein und wählen Sie, wo das Lied gespeichert wird.
3. Fügen Sie den Liedtext ein, falls Sie ihn schon haben.
4. Prüfen Sie unter *Was gefunden wurde*, wie Cantara den Text verstanden hat, und klicken Sie auf *Anlegen*.

Beim eingefügten Text richtet sich Cantara nach diesen Regeln:

- Eine Leerzeile trennt die Teile voneinander.
- Beginnt ein Teil mit einer Zahl wie `2.` oder mit `Strophe 2`, ist es diese Strophe.
- Beginnt er mit `Refrain`, `Kehrvers` oder `Bridge`, wird er so eingeordnet.
- Zeilen wie `Autor: …` oder `Copyright: …` vor der ersten Strophe werden zu Angaben über das Lied.

```text
Nun danket alle Gott
Autor: Martin Rinckart

1. Nun danket alle Gott
mit Herzen, Mund und Händen,

2. Der ewigreiche Gott
woll uns bei unserm Leben
```

Es geht dabei nichts verloren. Ist eine Zuordnung falsch, ändern Sie sie anschließend im Editor.

> [!WARNING]
> Viele neuere Lieder sind urheberrechtlich geschützt. Für das Projizieren und Vervielfältigen brauchen Gemeinden dann eine Lizenz, etwa von CCLI.

## Ein Lied bearbeiten

Im Editor ergänzen Sie Strophen, Refrain, Bridge und andere Teile, verschieben oder entfernen sie und fügen Texte in weiteren Sprachen hinzu. Unter *Reihenfolgen* legen Sie fest, wie die Teile beim Singen aufeinander folgen. Neben der Standardreihenfolge sind benannte Alternativen möglich, zum Beispiel eine Kurzfassung.

Vollständig bearbeiten lassen sich Lieder im Format `.song.yml`. Bei älteren Formaten bietet Cantara *In song.yml umwandeln* an. Das Original wird erst gelöscht, wenn die Umwandlung gelungen ist. Würde dabei etwas verloren gehen, bleibt das Lied, wie es war.

Wenn Sie das Lied verlassen, ohne zu speichern, fragt Cantara nach.

## Angaben zum Lied {#tags}

Autor, Komponist, Copyright und Ähnliches heißen in Cantara **Tags**. Unter den vorhandenen Angaben tragen Sie links den Namen und rechts den Wert ein, etwa `composer` und `Johann Crüger`. Diese Angaben können auf den Folien erscheinen, siehe [Liedfolien](handbook/song-slides#metainformationen).

### Nummern in Liederbüchern

Mit einem Tag, das mit `reference.` beginnt, vermerken Sie die Nummer in einem Liederbuch:

| Tag | Liederbuch | Suche |
|---|---|---|
| `reference.de-eg` | Evangelisches Gesangbuch | `EG 331` |
| `reference.de-gl` | Glaubenslieder I | `GL 199` |

Die Liste der bekannten Liederbücher wird [öffentlich gepflegt](https://github.com/CantaraProject/song-repository-directory) und nimmt weitere auf.

### Unterschiedliche Bezeichnungen angleichen {#tag-zuordnung}

In der einen Sammlung heißt der Verfasser `author`, in der nächsten `writer`. Unter *Einstellungen → Tag-Zuordnung* lassen Sie den einen Namen als den anderen lesen. Die Regel füllt nur Lücken, überschreibt also keine vorhandene Angabe. Die Dateien selbst ändern sich nicht.

## Transponieren {#transponieren}

In der Notenansicht verschieben die Schaltflächen neben *Tonart* das Lied um jeweils einen Halbton. Das gilt zunächst nur für diese Ansicht. Setzen Sie den Haken bei *Immer so anzeigen*, merkt sich Cantara die Tonart für dieses Lied. Die Datei bleibt unverändert.

Für einen einzelnen Gottesdienst wählen Sie die Tonart besser im [Ablauf](handbook/running-order#einzeln). Alle dauerhaft transponierten Lieder stehen in den Einstellungen unter *Noten* und lassen sich dort zurücksetzen.

## Jianpu, die chinesische Ziffernnotation

Unter *Einstellungen → Noten* schalten Sie Jianpu (简谱) ein. Es ersetzt die Notenlinien in der Detailansicht, in der Konsole, in der Mitarbeiteransicht und auf Liedblättern. Für die Folien gibt es einen eigenen Schalter in den [Liedfolieneinstellungen](handbook/song-slides). So kann der Beamer Notenlinien zeigen und ein Tablet Ziffern.

## Verschieben, kopieren, zusammenführen {#verschieben}

Im Abschnitt *Repository* verschieben oder kopieren Sie ein Element in eine andere beschreibbare Quelle oder laden es auf einen Server hoch. Vorhandene Dateien werden dabei nicht überschrieben.

Gibt es ein Lied in zwei abweichenden Fassungen, stellt *Vergleichen* oder *Zusammenführen* sie nebeneinander. Bei jeder Abweichung nehmen Sie die linke Fassung, die rechte oder beide.
