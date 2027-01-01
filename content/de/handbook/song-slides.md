---
title: "Liedfolien: wie Lieder aufgeteilt werden"
linkTitle: Liedfolien
description: Zeilen je Folie, mehrere Sprachen, Noten, Titelfolie und Angaben zum Lied.
weight: 80
part: 3
---

Die **Liedfolieneinstellungen** legen fest, wie aus einem Lied Folien werden. Sie finden sie unter *Einstellungen → Liedfolieneinstellungen*. Legen Sie durch *Duplizieren* mehrere an, zum Beispiel „Vier Zeilen“ und „Deutsch und Chinesisch“, und wählen Sie im Auswahlfenster die passende aus.

## Die wichtigsten Schalter

{{< shot name="slide-settings" alt="Liedfolieneinstellungen mit drei markierten Schaltern" >}}
1. *Titelfolie anzeigen* beginnt jedes Lied mit einer Folie, auf der nur der Titel steht.
2. *Vorschau anzeigen* zeigt klein die ersten Zeilen der nächsten Folie. Die Gemeinde weiß dann, wie es weitergeht.
3. *Leere Folie am Ende* lässt den Hintergrund stehen, bis das nächste Element beginnt.
{{< /shot >}}

**Maximale Zeilen pro Folie** teilt lange Strophen auf. Bleibt das Feld leer, steht jede Strophe vollständig auf einer Folie. Für große Räume haben sich vier Zeilen bewährt.

## Sprachen und Noten

Unter *Layout* wählen Sie eine von drei Möglichkeiten:

- **Eine Sprache:** Ohne weitere Angabe nimmt Cantara die Standardsprache des Liedes. Ein Sprachcode wie `de` oder `zh` legt sie fest.
- **Mehrere Sprachen:** Die Texte stehen untereinander, wahlweise alle vorhandenen oder nur die genannten.
- **Noten und Sprachen:** Sie stellen Zeile für Zeile zusammen, was erscheint. Die Noten enthalten den Text der ersten Sprache, weitere Sprachen folgen darunter.

Fehlt einem Lied die gewünschte Sprache, zeigt Cantara die Standardsprache an. Der Schalter für *Jianpu* ersetzt auf den Folien die Notenlinien durch Ziffern.

Mit dem Schalter *Text mit Akkorden* stehen auf den Folien die Akkorde über den Silben. Meist ist das nicht für den Beamer gedacht, sondern für einen Bildschirm der Band: Legen Sie dafür eigene Liedfolieneinstellungen an und weisen Sie sie der passenden [Darstellung](handbook/network#darstellungen) zu.

### Beispiel: Deutsch und Englisch zusammen {#bilingual}

1. Markieren Sie eine der Einstellungen, klicken Sie auf *Duplizieren* und nennen Sie die Kopie „Deutsch und Englisch“.
2. Wählen Sie unter *Layout* die Möglichkeit *Mehrere Sprachen* und geben Sie nacheinander `de` und `en` ein.
3. Setzen Sie *Maximale Zeilen pro Folie* auf 2. Jede Folie enthält dann zwei Zeilen je Sprache.
4. Wählen Sie diese Einstellung im Auswahlfenster unter *Allgemein*.

Das Lied selbst muss den Text in beiden Sprachen enthalten. Wie Sie die zweite ergänzen, steht in [Lieder bearbeiten](handbook/songs) und [Die Liedformate](handbook/song-format).

## Metainformationen: Autor, Copyright und mehr {#metainformationen}

Unter *Vorlage für Metainformationen* bestimmen Sie, welche Angaben zum Lied erscheinen. In doppelten geschweiften Klammern steht der Name eines [Tags](handbook/songs#tags):

```handlebars
{{title}}{{#if author}} ({{author}}){{/if}}
```

Bei einem Lied mit bekanntem Autor ergibt das „Amazing Grace (John Newton)“, sonst nur „Amazing Grace“. Mit `{{#if …}}` vermeiden Sie leere Klammern. Eine Vorlage darf mehrere Zeilen haben:

```handlebars
{{#if author}}Text: {{author}}{{/if}}
{{#if composer}}Melodie: {{composer}}{{/if}}
{{#if copyright}}© {{copyright}}{{/if}}
{{#if ccli_song_number}}CCLI-Liednummer {{ccli_song_number}}{{/if}}
```

Die Vorschau daneben zeigt das Ergebnis an einem Beispiel. Darunter wählen Sie, ob die Angaben auf jeder Folie, auf der Titelfolie, auf der ersten oder auf der letzten Folie stehen.

> [!TIP]
> Bei Liedern unter CCLI-Lizenz müssen gewöhnlich Titel, Urheber, Copyright und Ihre Lizenznummer genannt werden. Eine feste Lizenznummer schreiben Sie einfach als Text in die Vorlage.

## Einstellungen weitergeben

*Exportieren…* speichert eine Datei mit der Endung `.cantara-slides.json`. Auch sie wird mit *Importieren…* im Auswahlfenster geöffnet.
