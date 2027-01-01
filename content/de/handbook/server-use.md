---
title: Einen Cantara-Server nutzen
linkTitle: Einen Server nutzen
description: Gemeinsame Bibliotheken, Abläufe und Designs verwenden und Präsentationen über das Internet teilen.
weight: 110
part: 4
---

Ein Cantara-Server ist der gemeinsame Ort für Lieder, Designs und Abläufe einer Gemeinde. Dieses Kapitel richtet sich an alle, die einen vorhandenen Server benutzen. Wie man ihn aufsetzt, beschreibt das [nächste Kapitel](handbook/server-host).

Brauchen Sie einen Server? Für eine Person mit einem Computer genügt ein Ordner. Ein Server lohnt sich, wenn mehrere Menschen an derselben Sammlung arbeiten, wenn Abläufe gemeinsam vorbereitet werden oder wenn jemand außerhalb des Gebäudes zusehen soll.

## Im Browser anmelden

Öffnen Sie die Adresse des Servers. Mit einer Einladung legen Sie über den zugeschickten Link Ihr Konto an. Nach der Anmeldung steht Ihnen Cantara im Browser zur Verfügung, mit den Bibliotheken, die für Sie freigegeben sind.

Haben Sie Ihr Passwort vergessen, fordern Sie auf der Anmeldeseite einen Link für ein neues an. Verschickt der Server keine E-Mails, erstellt die Person, die ihn verwaltet, einen solchen Link für Sie.

## Das installierte Programm verbinden {#anmelden}

1. Öffnen Sie *Einstellungen → Netzwerk* und dort *Cantara-Server*.
2. Klicken Sie auf *Anmelden* und geben Sie die Adresse ein, zum Beispiel `lieder.example.org`.
3. Ihr Browser öffnet die Anmeldeseite. Melden Sie sich dort an und kehren Sie zu Cantara zurück.
4. Wählen Sie die Bibliotheken aus, die Sie verwenden möchten.

Auf einem Gerät ohne brauchbaren Browser wählen Sie *Mit Code anmelden*. Cantara zeigt dann einen Code, den Sie auf einem anderen Gerät eingeben.

Eine Bibliothek vom Server verhält sich wie jede andere [Quelle](handbook/repositories). Sie wird auf Ihrem Gerät gespeichert und steht auch bereit, wenn das Internet ausfällt. Bei großen Bibliotheken können Sie *Bilder, PDFs und Videos offline verfügbar halten* ausschalten, um Platz zu sparen.

> [!TIP]
> Haben Sie diesen Schalter ausgeschaltet, stellen Sie den Ablauf zusammen, solange Sie Internet haben. Cantara lädt die Dateien, sobald sie in den Ablauf aufgenommen werden.

## Lieder gemeinsam bearbeiten

Dürfen Sie in einer Bibliothek schreiben, bearbeiten Sie deren Lieder wie [eigene](handbook/songs). Beim Speichern entsteht auf dem Server eine neue Version. Ohne Verbindung merkt sich Cantara die Änderung und schickt sie später.

- **Versionen** zeigt frühere Fassungen. *Wiederherstellen* macht eine davon für alle wieder zur aktuellen.
- **Konflikte** entstehen, wenn jemand dasselbe Lied inzwischen geändert hat. Sie behalten Ihre Fassung, übernehmen die des Servers oder vergleichen beide Zeile für Zeile.
- **Hochladen** bringt ein Lied aus Ihrem Ordner in eine Bibliothek auf dem Server.

## Abläufe gemeinsam vorbereiten

Sobald Sie angemeldet sind, erscheint im Auswahlfenster die Schaltfläche *Server*. Dort speichern Sie den aktuellen Ablauf unter einem Namen wie „3. Advent“ und öffnen die Abläufe anderer. Die Liste lässt sich nach Name, Datum und Person durchsuchen. *Durch diesen ersetzen* überschreibt einen gespeicherten Ablauf mit dem aktuellen.

Meldet Cantara beim Öffnen fehlende Elemente, ist auf Ihrem Gerät vermutlich die Bibliothek nicht eingebunden, aus der sie stammen.

## Designs der Gemeinde

Unter *Designs und Liedfolieneinstellungen* in den Servereinstellungen holen Sie mit *Übernehmen* die Vorgaben Ihrer Gemeinde. Dort lassen sich auch eigene bereitstellen. Hintergrundbild und Schriften werden mitgeliefert.

## Eine Präsentation über den Server teilen {#teilen}

Im Unterschied zum [lokalen Netzwerk](handbook/network) dürfen die Zuschauer hier überall sein.

1. Öffnen Sie im Auswahlfenster *Auf anderen Geräten zeigen und steuern*.
2. Schalten Sie unter *Cantara-Server* den Schalter *Zum Ansehen und Steuern* ein.
3. Geben Sie den Link weiter. Es gibt je einen zum Ansehen und einen zum Steuern.

Wer den Link zum Ansehen hat, sieht die Präsentation ohne Konto und kann auch die Mitarbeiteransicht öffnen. Zum Steuern ist eine Anmeldung nötig, solange Sie *Steuern ohne Anmeldung* nicht einschalten. Endet die Präsentation, wird der Link ungültig.

### Die Präsentation mit ihrem Ablauf verbinden {#order}

Ist der Ablauf auf dem Server gespeichert, kann die geteilte Präsentation ihm zugeordnet werden. Dann brauchen Mitglieder Ihrer Gemeinde keinen Link mehr.

{{< shot name="server-share" alt="Teilen über den Server mit Ablauf und Berechtigungen" >}}
1. *Gehört zum Ablauf* nennt den Ablauf. Haben Sie ihn vom Server geöffnet oder dort gespeichert, ist er bereits ausgewählt.
2. Unter *Berechtigungen für Mitglieder* legen Sie fest, wer was darf. Die Vorgaben stammen von Ihrer Gemeinde.
{{< /shot >}}

| Berechtigung | Erlaubt |
|---|---|
| *Kein Zugriff* | nichts, der Ablauf zeigt aber, dass er gerade präsentiert wird |
| *Ansehen* | die Präsentation mitverfolgen |
| *Ansehen und Mitarbeiteransicht* | zusätzlich Noten, Texte und Folien in der Mitarbeiteransicht |
| *Steuern* | zusätzlich die Moderatorenkonsole |

Die Berechtigung gilt für alle Mitglieder, für eine Gruppe oder für einzelne Personen. Trifft mehreres zu, zählt die weitreichendste. Wer die Präsentation teilt, darf sie immer steuern, ebenso die Administratoren.

### Einer laufenden Präsentation beitreten {#join}

{{< shot name="server-join" alt="Liste der Abläufe auf dem Server, einer wird gerade präsentiert" >}}
1. Hinter *Server* sehen Sie bei jedem Ablauf, ob und von wem er gerade präsentiert wird.
2. Mit *Beitreten*, *Steuern* oder *Mitarbeiteransicht* öffnen Sie, was für Sie freigegeben ist.
{{< /shot >}}

Dieselben Schaltflächen stehen über dem Ablauf, sobald Sie ihn geöffnet haben. Beginnt die Präsentation erst später, erscheinen sie nach kurzer Zeit von selbst.

## Abmelden

*Abmelden* entfernt die Bibliotheken dieses Servers aus Ihren Quellen und löscht ihre gespeicherten Dateien vom Gerät. Auf dem Server bleibt alles erhalten. Warten Sie, bis noch ausstehende Änderungen übertragen sind.
