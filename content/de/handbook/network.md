---
title: Andere Geräte im Netzwerk
linkTitle: Andere Geräte
description: Präsentationen im lokalen Netzwerk zeigen und steuern, Mitarbeiteransicht und Bühnenmonitor.
weight: 100
part: 4
---

Das installierte Cantara kann eine Präsentation an Telefone, Tablets und Computer im selben WLAN oder Kabelnetz weitergeben. Auf diesen Geräten ist nur ein Browser nötig.

## Einschalten {#zum-ansehen}

Öffnen Sie im Auswahlfenster unter *Allgemein* den Abschnitt *Auf anderen Geräten zeigen und steuern*. Das Bild stammt aus dem Vorführvideo und zeigt die englische Oberfläche.

{{< shot name="share" class="narrow" alt="Abschnitt zum Teilen mit Schaltern für lokales Netzwerk und Server" >}}
1. *Zum Ansehen* gibt die Folien frei.
2. Diese Adresse öffnen die anderen Geräte im Browser. Ein Klick kopiert sie.
3. *Zum Steuern (Konsole)* gibt die Moderatorenkonsole frei.
4. *Cantara-Server* teilt die Präsentation über das Internet, siehe [Einen Cantara-Server nutzen](handbook/server-use#teilen).
{{< /shot >}}

Für jeden Zweck gibt es eine eigene Adresse. `192.168.1.20` steht im Beispiel für den Computer, auf dem Cantara läuft:

| Zweck | Adresse |
|---|---|
| Zum Ansehen | `http://192.168.1.20:8420` |
| Zum Steuern | `http://192.168.1.20:8420/console` |
| Zum Mitspielen und Mitsingen | `http://192.168.1.20:8420/teamview` |

Die Schalter können Sie schon vor der Präsentation betätigen. Die Geräte warten dann, bis sie beginnt.

## Passwörter

Für das Ansehen, das Steuern und die Mitarbeiteransicht vergeben Sie getrennte Passwörter, entweder beim Einschalten oder unter *Einstellungen → Netzwerk*. Dort ändern Sie bei Bedarf auch den Port.

> [!WARNING]
> Ohne Passwort kann jeder im selben Netzwerk die freigegebene Seite öffnen, die Konsole eingeschlossen. Setzen Sie für das Steuern immer ein Passwort, wenn auch Gäste das WLAN nutzen. Die Übertragung selbst ist nicht verschlüsselt.

## Vom Telefon aus steuern

Die Adresse mit `/console` öffnet dieselbe Moderatorenkonsole wie am Computer. So blättert zum Beispiel die Pianistin vom Tablet aus weiter. Mehrere Personen können gleichzeitig steuern.

## Die Mitarbeiteransicht {#mitarbeiteransicht}

Die Mitarbeiteransicht ist für alle gedacht, die spielen und singen. Sie steuert die Präsentation nicht.

{{< shot name="team" alt="Mitarbeiteransicht mit drei markierten Bedienelementen" >}}
1. Mit den Pfeilen blättern Sie durch die Elemente.
2. *Mit Präsentation synchronisieren* folgt dem Geschehen im Raum und hebt die aktuelle Strophe rot hervor. Eigenes Blättern schaltet die Synchronisierung aus.
3. Die Größe stellt jeder für sich ein. Das Gerät merkt sie sich.
{{< /shot >}}

Dazwischen wählen Sie, was zu sehen ist: *Noten*, *Text*, *Text mit Akkorden*, *Folien* oder die *Übersicht*.

### Noten kompakt oder nacheinander {#notendarstellung}

Für die Noten gibt es zwei Darstellungen:

{{< shot name="team-notes" alt="Mitarbeiteransicht in der Darstellung Wie gesungen, die aktuelle Strophe ist rot umrandet" >}}
1. *Kompakt* zeigt jede Melodie nur einmal, mit allen Strophen darunter, wie in einem Gesangbuch. Das Lied braucht wenig Platz, und Sie müssen kaum blättern.
2. *Wie gesungen* schreibt alle Strophen und Refrains nacheinander aus, mit allen Wiederholungen. Unter den Noten steht immer nur der Text, der gerade an der Reihe ist.
{{< /shot >}}

*Kompakt* passt, wenn Sie das Lied kennen und den Überblick behalten möchten. *Wie gesungen* ist bequemer bei vielen Strophen oder einem ungewohnten Ablauf, weil Sie nur von oben nach unten lesen. In beiden Darstellungen hebt die Synchronisierung hervor, was gerade gesungen wird. Auf schmalen Bildschirmen stehen beide in einem gemeinsamen Auswahlfeld, zum Beispiel als *Noten · Kompakt*.

### Text mit Akkorden und Spalten {#chords}

{{< shot name="team-chords" alt="Mitarbeiteransicht mit Akkorden über dem Text in zwei Spalten" >}}
1. *Text mit Akkorden* setzt die Akkorde über die Silben. Die Ansicht wird bei Liedern angeboten, die Akkorde und eine Melodie enthalten.
2. Der Regler *Breite der Spalten* macht Noten und Text schmaler. Ist genug Platz, stehen mehrere Spalten nebeneinander, und Sie müssen weniger scrollen.
{{< /shot >}}

Den Regler öffnet die Schaltfläche mit dem Doppelpfeil, auf sehr breiten Bildschirmen ist er immer zu sehen. Das Gerät merkt sich Größe und Breite für jede Ansicht getrennt.

Auf dem Computer mit Cantara öffnen Sie die Ansicht über *Mitarbeiteransicht öffnen*. Solange keine Präsentation läuft, zeigt sie dort den aktuellen Ablauf und eignet sich damit auch für die Probe.

## Eine Präsentation von einem anderen Computer öffnen {#remote}

Auch ein Computer mit installiertem Cantara kann mitlesen oder steuern. Er zeichnet die Folien selbst und überträgt deshalb nur wenige Daten.

1. Geben Sie die Adresse der Präsentation in das Suchfeld ein, zum Beispiel `192.168.1.20:8420` oder den Link eines [Cantara-Servers](handbook/server-use#teilen).
2. Cantara zeigt an, was unter dieser Adresse freigegeben ist: die Präsentation, die Moderatorenkonsole und die Mitarbeiteransicht.
3. Klicken Sie auf das Gewünschte. Es öffnet sich in einem eigenen Fenster, auch neben einer eigenen Präsentation.

Ist ein Passwort nötig, fragt Cantara danach. Bricht die Verbindung ab, bleibt die letzte Folie stehen, und Cantara verbindet sich von selbst wieder. Auf dem Telefon und in der Browser-Version öffnet sich stattdessen die Internetseite der Präsentation. Im lokalen Netzwerk muss auf beiden Computern eine aktuelle Version laufen.

## Darstellungen: für jeden Bildschirm das Passende {#darstellungen}

Eine **Darstellung** verbindet einen Ort mit einem Aussehen. *Darstellungen bearbeiten…* öffnet diese Liste:

{{< shot name="views" alt="Dialog Darstellungen mit Projektion und Übertragung" >}}{{< /shot >}}

Zwei Darstellungen sind eingerichtet: *Projektion* für den Beamer und *Übertragung* für das Netzwerk. Die Hauptdarstellung gibt die Foliennummern vor und lässt sich nicht entfernen. Für jede wählen Sie Bildschirm oder Netzwerkadresse, Design und Liedfolieneinstellungen.

### Beispiel: ein Bühnenmonitor

1. Legen Sie ein [Design mit Monitordarstellung](handbook/designs#monitor) an, etwa eine Sprecheransicht mit Uhrzeit.
2. Klicken Sie auf *Darstellung hinzufügen* und nennen Sie sie „Bühne“.
3. Hängt der Monitor am Computer, wählen Sie *Einem Bildschirm*. Hat er einen eigenen Browser, wählen Sie *Dem Netzwerk* und geben eine Adresse wie `/buehne` ein.
4. Weisen Sie das neue Design zu.

Die Adresse lautet dann zum Beispiel `http://192.168.1.20:8420/buehne`.

### Beispiel: ganze Strophen auf dem Telefon

Der Beamer zeigt zwei Zeilen, auf Telefonen ist Platz für mehr. Geben Sie der Übertragung eigene Liedfolieneinstellungen mit vier Zeilen. Cantara rundet auf ein Vielfaches der projizierten Zeilen, damit beide im Gleichlauf bleiben.

## Einbinden in einen Livestream

Programme wie OBS können eine Webseite als Quelle anzeigen. Tragen Sie dort die Adresse zum Ansehen ein. Mit einer eigenen Darstellung erhält der Stream ein anderes Design als der Beamer.
