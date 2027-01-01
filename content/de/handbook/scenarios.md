---
title: Beispiele aus der Praxis
linkTitle: Beispiele aus der Praxis
description: Hauskreis, Gottesdienst mit Ankündigungen in Dauerschleife, Musikteam, zweisprachige Gemeinde und Vorbereitung im Team.
weight: 55
part: 2
---

Dieses Kapitel zeigt an typischen Situationen, wie die Funktionen von Cantara zusammenspielen. Jedes Beispiel steht für sich. Wandeln Sie ab, was bei Ihnen anders ist.

| Situation | Das brauchen Sie |
|---|---|
| [Spontanes Liedersingen im Hauskreis](#homegroup) | einen Laptop, dazu einen Fernseher oder die Telefone der Teilnehmer |
| [Ein vollständiger Gottesdienst](#service) | einen Computer und einen Beamer |
| [Musiker spielen nach der Mitarbeiteransicht](#musicians) | zusätzlich ein WLAN und Tablets |
| [Gottesdienst in zwei Sprachen](#bilingual) | mehrsprachige Lieder |
| [Im Team vorbereiten, in einen zweiten Raum übertragen](#team) | einen Cantara-Server |

## Spontanes Liedersingen im Hauskreis {#homegroup}

*Acht Leute sitzen im Wohnzimmer. Niemand hat Lieder vorbereitet, jeder darf sich eines wünschen. Einer spielt Gitarre.*

**Vorher, nur einmal:** Binden Sie eine [Liedersammlung](handbook/repositories) ein. Sie wird auf dem Laptop gespeichert und steht auch ohne Internet bereit. Wählen Sie ein ruhiges Design, für einen kleinen Fernseher zum Beispiel *Große Schrift*.

**Am Abend:**

1. Schließen Sie den Fernseher an, fügen Sie das erste Lied hinzu und starten Sie die Präsentation.
2. Wünscht sich jemand ein Lied, klicken Sie in der Konsole auf *Auswahl bearbeiten*. Das aktuelle Lied bleibt solange auf dem Fernseher stehen.
3. Tippen Sie ein paar Wörter aus dem Titel oder aus dem Text, oder die Nummer im Gesangbuch. <kbd>Enter</kbd> nimmt den Treffer in den Ablauf auf.
4. Klicken Sie auf *Präsentation aktualisieren* und kehren Sie zur Konsole zurück. Ein Klick auf das neue Lied zeigt es an.

{{< shot name="plain-search" alt="Suche nach einem gewünschten Lied" >}}{{< /shot >}}

**Für die Gitarre** schalten Sie in der Konsole *Text mit Akkorden* ein. Die Akkorde stehen dann auf dem Laptop, auf dem Fernseher nur der Text. Liegt ein Lied zu hoch, ändern Sie seine *Tonart* im Ablauf unter *Spezifisch*. Die Akkorde ändern sich mit.

**Ohne Fernseher** geht es auch: Schalten Sie *Zum Ansehen* ein und geben Sie die Adresse weiter. Alle im selben WLAN lesen dann auf ihren Telefonen mit. Das beschreibt [Andere Geräte im Netzwerk](handbook/network).

## Ein vollständiger Gottesdienst {#service}

*Vor Beginn laufen Ankündigungen und Werbung für die Sommerfreizeit. Im Gottesdienst wechseln sich Lieder, Lesung, gesprochene Liturgie und Predigt ab. Danach laufen die Ankündigungen wieder.*

{{< shot name="service" alt="Ablauf eines Gottesdienstes, das automatische Weiterblättern der Ankündigungen ist markiert" >}}
1. Der Ablauf enthält alles in der richtigen Reihenfolge, die Ankündigungen stehen am Anfang und am Ende.
2. Die Ankündigungen blättern von selbst weiter und beginnen immer wieder von vorn.
{{< /shot >}}

| Teil | Element | Einstellung |
|---|---|---|
| Vor dem Gottesdienst | Präsentationsdatei mit Ankündigungen und Werbung | blättert von selbst, wiederholt sich |
| Begrüßung, Gebete, Glaubensbekenntnis | Markdown-Text | |
| Lieder | Lieder | Strophen und Tonart nach Bedarf |
| Bibellesung | Bibelstelle | Titel „Lesung“, Versnummern |
| Predigt | Präsentationsdatei, also PDF, PowerPoint oder LibreOffice | Design *Schwarz ohne Rahmen* |
| Nach dem Gottesdienst | dieselben Ankündigungen noch einmal | blättert von selbst, wiederholt sich |

### Die Ankündigungen in Dauerschleife {#loop}

1. Gestalten Sie die Ankündigungen in PowerPoint oder LibreOffice, eine Folie je Hinweis. Auch ein PDF ist möglich.
2. Nehmen Sie die Datei als erstes Element in den Ablauf auf.
3. Schalten Sie im Bereich *Spezifisch* die Einstellung *Automatisch weiterblättern* ein. Tragen Sie bei *Sekunden je Folie* zum Beispiel 10 ein und wählen Sie bei *Nach letzter Folie* die Möglichkeit *Aktuelles Kapitel wiederholen*.
4. Klicken Sie die Datei in der Bibliothek ein zweites Mal an. Sie steht dann auch am Ende des Ablaufs. Stellen Sie dort dasselbe ein, denn jedes Element hat eigene Einstellungen.

Starten Sie die Präsentation eine halbe Stunde vor Beginn. Die Schleife läuft, bis Sie in der Konsole links auf das nächste Element klicken. Nach dem Segen klicken Sie ebenso auf die Ankündigungen am Ende.

### Liturgische Texte mit Markdown {#liturgy}

Für gesprochene Teile brauchen Sie keine Präsentation. Schreiben Sie sie [als Markdown-Text](handbook/running-order#markdown). Drei Bindestriche beginnen eine neue Folie, zwei Leerzeichen am Zeilenende eine neue Zeile:

```markdown
## Glaubensbekenntnis

Ich glaube an Gott,  
den Vater, den Allmächtigen,  
den Schöpfer des Himmels und der Erde.

---

Und an Jesus Christus,  
seinen eingeborenen Sohn, unsern Herrn …
```

Texte, die jede Woche vorkommen, legen Sie als `.md`-Dateien in Ihren Liederordner. Dann genügt ein Klick.

### Lesung und Predigt {#sermon}

Die Lesung fügen Sie als [Bibelstelle](handbook/bible) hinzu. Die Predigtfolien ziehen Sie als Datei in das Fenster. Blättern Sie sie vorher einmal durch, weil [nicht jeder Effekt](handbook/running-order#powerpoint) wiedergegeben wird. Damit Lieder, Lesung und Predigt je ihr eigenes Aussehen haben, legen Sie das [Design nach der Art des Inhalts](handbook/designs) fest.

{{< shot name="service-console" alt="Moderatorenkonsole mit der Übersicht aller Folien des Gottesdienstes" >}}
1. Links stehen alle Teile des Gottesdienstes. So springen Sie aus der Dauerschleife zum nächsten Teil.
{{< /shot >}}

Speichern Sie den fertigen Ablauf als [`.cantara.zip`](handbook/import-export#exportieren). Für den nächsten Sonntag öffnen Sie ihn wieder und tauschen nur Lieder, Lesung und Predigt aus.

## Musiker spielen nach der Mitarbeiteransicht {#musicians}

*Auf dem Beamer steht der Liedtext. Der Pianist braucht Noten, der Gitarrist Akkorde, die Sänger wollen Text oder Melodie sehen. Alle haben ein Tablet oder Telefon dabei.*

1. Öffnen Sie am Computer *Auf anderen Geräten zeigen und steuern* und schalten Sie *Zum Mitspielen und Mitsingen (Mitarbeiteransicht)* ein. Vergeben Sie ein Passwort, wenn auch Gäste im WLAN sind.
2. Die Musiker öffnen die angezeigte Adresse im Browser, etwa `http://192.168.1.20:8420/teamview`, und speichern sie als Lesezeichen.
3. Jeder wählt seine Ansicht und Größe. Das Gerät merkt sich beides.

| Aufgabe | Passende Ansicht |
|---|---|
| Klavier, Orgel, Melodieinstrumente | *Noten*, *Wie gesungen* |
| Gitarre, Bass | *Text mit Akkorden*, schmale Spalten |
| Gesang | *Text* oder *Noten*, *Kompakt* |
| Technik, Leitung | *Übersicht* |

{{< shot name="plain-chords" alt="Mitarbeiteransicht mit Akkorden über dem Text" >}}{{< /shot >}}

**Im Gottesdienst** bleibt *Mit Präsentation synchronisieren* eingeschaltet. Die Ansicht wechselt dann selbst zum nächsten Lied und umrandet die aktuelle Strophe rot. Wer schon das nächste Lied ansehen möchte, blättert einfach weiter. Damit endet die Synchronisierung auf diesem Gerät, auf dem Beamer ändert sich nichts. Mit dem Schalter kehrt man zur aktuellen Stelle zurück.

**Strophen und Tonart** übernimmt die Ansicht aus dem Ablauf. Lassen Sie dort Strophe 3 weg oder setzen Sie ein Lied einen Ton tiefer, sehen das alle Musiker.

**Zur Probe** starten Sie die Präsentation wie am Sonntag. Auf dem Computer selbst zeigt *Mitarbeiteransicht öffnen* den Ablauf auch ohne laufende Präsentation.

> [!TIP]
> Stellen Sie an den Tablets die automatische Bildschirmsperre ab und bringen Sie Ladekabel mit. Wer auch weiterblättern soll, erhält die Adresse der Konsole statt der Mitarbeiteransicht.

## Gottesdienst in zwei Sprachen {#bilingual}

*Ein Teil der Gemeinde spricht Deutsch, ein anderer Englisch.*

- **Lieder:** Legen Sie Liedfolieneinstellungen an, die [beide Sprachen untereinander](handbook/song-slides#bilingual) zeigen.
- **Lesung:** Haken Sie bei der [Bibelstelle](handbook/bible#choose) zwei Übersetzungen an. Cantara ordnet die Verse einander zu, auch wo sie verschieden gezählt werden.
- **Eine Sprache je Gerät:** Auf dem Beamer stehen beide Sprachen, auf den Telefonen nur eine? Fügen Sie eine [Darstellung](handbook/network#darstellungen) für das Netzwerk mit der Adresse `/english` hinzu und geben Sie ihr Liedfolieneinstellungen mit nur dieser Sprache.

## Im Team vorbereiten, in einen zweiten Raum übertragen {#team}

*Die Liedauswahl trifft das Musikteam, die Predigtfolien kommen am Samstagabend, und im Nebenraum sollen Eltern mit kleinen Kindern zusehen können.*

1. Das Musikteam stellt die Lieder zusammen und speichert den Ablauf [auf dem Server](handbook/server-use), etwa als „3. Advent“.
2. Der Prediger öffnet ihn zu Hause, fügt seine Folien und die Lesung hinzu und ersetzt die gespeicherte Fassung.
3. Am Sonntag öffnet der Techniker den Ablauf und teilt die Präsentation über den Server. Sie ist dabei bereits [mit dem Ablauf verbunden](handbook/server-use#order).
4. Im Nebenraum öffnet jemand denselben Ablauf und klickt auf *Beitreten*. Ein Link muss nicht verschickt werden.

Mit den Berechtigungen legen Sie fest, dass alle Mitglieder zusehen, das Musikteam die Mitarbeiteransicht öffnet und nur die Techniker steuern dürfen.
